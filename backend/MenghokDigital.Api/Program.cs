using System.Threading.RateLimiting;
using MenghokDigital.Api;
using Microsoft.AspNetCore.HttpOverrides;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<TelegramOptions>(builder.Configuration.GetSection("Telegram"));
builder.Services.AddHttpClient<IContactNotifier, TelegramContactNotifier>(client =>
{
    client.BaseAddress = new Uri("https://api.telegram.org/");
    client.Timeout = TimeSpan.FromSeconds(10);
});
builder.Services.AddProblemDetails();

// Only the website's own addresses may call the API from a browser.
var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins(allowedOrigins).WithMethods("POST").WithHeaders("Content-Type")));

// At most 5 messages per visitor every 10 minutes.
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("contact", context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 5, Window = TimeSpan.FromMinutes(10) }));
});

// The host (for example Render) sits in front of the app, so the visitor's
// address arrives in X-Forwarded-For.
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});

var app = builder.Build();

app.UseForwardedHeaders();
app.UseCors();
app.UseRateLimiter();

app.MapGet("/health", () => Results.Ok(new { status = "ok" }));

app.MapPost("/api/contact", async (ContactRequest request, IContactNotifier notifier, ILogger<Program> logger, CancellationToken ct) =>
{
    // Hidden field that people never see; only bots fill it in. Pretend it worked.
    if (!string.IsNullOrWhiteSpace(request.Website))
        return Results.Ok(new { ok = true });

    var errors = request.Validate();
    if (errors.Count > 0)
        return Results.ValidationProblem(errors);

    if (!notifier.IsConfigured)
    {
        logger.LogWarning("Contact message received but Telegram delivery is not configured.");
        return Results.Problem("The contact form is not available right now.", statusCode: StatusCodes.Status503ServiceUnavailable);
    }

    var delivered = await notifier.SendAsync(request, ct);
    return delivered
        ? Results.Ok(new { ok = true })
        : Results.Problem("The message could not be delivered.", statusCode: StatusCodes.Status502BadGateway);
}).RequireRateLimiting("contact");

app.Run();

public partial class Program;
