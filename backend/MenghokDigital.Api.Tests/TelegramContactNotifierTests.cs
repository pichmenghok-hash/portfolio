using System.Net;
using MenghokDigital.Api;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;

namespace MenghokDigital.Api.Tests;

public class TelegramContactNotifierTests
{
    /// <summary>Stands in for Telegram: records the request and answers with a fixed status.</summary>
    private sealed class StubHandler(HttpStatusCode status) : HttpMessageHandler
    {
        public Uri? RequestUri { get; private set; }
        public string Body { get; private set; } = "";

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
        {
            RequestUri = request.RequestUri;
            Body = await request.Content!.ReadAsStringAsync(ct);
            return new HttpResponseMessage(status);
        }
    }

    // Real tokens look like this: digits, a colon, then letters.
    private const string Token = "1234567890:AAHabcDEF-ghi_JKL";

    private static TelegramContactNotifier CreateNotifier(StubHandler handler) =>
        new(
            new HttpClient(handler) { BaseAddress = new Uri("https://api.telegram.org/") },
            Options.Create(new TelegramOptions { BotToken = Token, ChatId = "42" }),
            NullLogger<TelegramContactNotifier>.Instance);

    private static readonly ContactRequest Request = new("Sokha", "012 345 678", null, "I need a catalog for my shop.", null);

    [Fact]
    public async Task Sends_the_message_to_the_bot_address_on_Telegram()
    {
        var handler = new StubHandler(HttpStatusCode.OK);

        Assert.True(await CreateNotifier(handler).SendAsync(Request, CancellationToken.None));

        Assert.Equal($"https://api.telegram.org/bot{Token}/sendMessage", handler.RequestUri!.AbsoluteUri);
        Assert.Contains("\"chat_id\":\"42\"", handler.Body);
        Assert.Contains("Sokha", handler.Body);
    }

    [Fact]
    public async Task Reports_failure_when_Telegram_rejects_the_message()
    {
        Assert.False(await CreateNotifier(new StubHandler(HttpStatusCode.Unauthorized)).SendAsync(Request, CancellationToken.None));
    }
}
