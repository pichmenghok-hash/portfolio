using System.Net;
using System.Net.Http.Json;
using MenghokDigital.Api;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace MenghokDigital.Api.Tests;

public class ContactEndpointTests
{
    private sealed class FakeNotifier(bool configured = true, bool delivers = true) : IContactNotifier
    {
        public List<ContactRequest> Sent { get; } = [];
        public bool IsConfigured => configured;
        public Task<bool> SendAsync(ContactRequest request, CancellationToken ct)
        {
            Sent.Add(request);
            return Task.FromResult(delivers);
        }
    }

    private static HttpClient CreateClient(FakeNotifier notifier) =>
        new WebApplicationFactory<Program>()
            .WithWebHostBuilder(b => b.ConfigureServices(s =>
            {
                s.RemoveAll<IContactNotifier>();
                s.AddSingleton<IContactNotifier>(notifier);
            }))
            .CreateClient();

    private static object Valid(string? website = null) => new
    {
        name = "Sokha",
        contact = "012 345 678",
        service = "Website & E-commerce",
        message = "I need a catalog for my shop.",
        website,
    };

    [Fact]
    public async Task Valid_message_is_delivered()
    {
        var notifier = new FakeNotifier();
        var response = await CreateClient(notifier).PostAsJsonAsync("/api/contact", Valid());

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("Sokha", Assert.Single(notifier.Sent).Name);
    }

    [Fact]
    public async Task Missing_fields_are_rejected_and_nothing_is_sent()
    {
        var notifier = new FakeNotifier();
        var response = await CreateClient(notifier).PostAsJsonAsync("/api/contact", new { name = "", contact = "", message = "short" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var body = await response.Content.ReadAsStringAsync();
        Assert.Contains("name", body);
        Assert.Contains("contact", body);
        Assert.Contains("message", body);
        Assert.Empty(notifier.Sent);
    }

    [Fact]
    public async Task Bot_filled_hidden_field_is_accepted_but_not_sent()
    {
        var notifier = new FakeNotifier();
        var response = await CreateClient(notifier).PostAsJsonAsync("/api/contact", Valid(website: "http://spam.example"));

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Empty(notifier.Sent);
    }

    [Fact]
    public async Task Returns_503_when_delivery_is_not_configured()
    {
        var response = await CreateClient(new FakeNotifier(configured: false)).PostAsJsonAsync("/api/contact", Valid());
        Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
    }

    [Fact]
    public async Task Returns_502_when_delivery_fails()
    {
        var response = await CreateClient(new FakeNotifier(delivers: false)).PostAsJsonAsync("/api/contact", Valid());
        Assert.Equal(HttpStatusCode.BadGateway, response.StatusCode);
    }

    [Fact]
    public async Task Sixth_message_in_the_window_is_rate_limited()
    {
        var client = CreateClient(new FakeNotifier());
        for (var i = 0; i < 5; i++)
            Assert.Equal(HttpStatusCode.OK, (await client.PostAsJsonAsync("/api/contact", Valid())).StatusCode);

        Assert.Equal(HttpStatusCode.TooManyRequests, (await client.PostAsJsonAsync("/api/contact", Valid())).StatusCode);
    }
}
