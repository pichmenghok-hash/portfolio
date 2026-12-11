using System.Net.Http.Json;
using Microsoft.Extensions.Options;

namespace MenghokDigital.Api;

public sealed record ContactRequest(string? Name, string? Contact, string? Service, string? Message, string? Website)
{
    public const int MaxName = 100, MaxContact = 120, MaxService = 60, MinMessage = 10, MaxMessage = 2000;

    public Dictionary<string, string[]> Validate()
    {
        var errors = new Dictionary<string, string[]>();
        var name = Name?.Trim() ?? "";
        var contact = Contact?.Trim() ?? "";
        var message = Message?.Trim() ?? "";

        if (name.Length == 0) errors["name"] = ["Please enter your name."];
        else if (name.Length > MaxName) errors["name"] = [$"Name must be {MaxName} characters or fewer."];

        if (contact.Length == 0) errors["contact"] = ["Please enter a phone number, Telegram username or email."];
        else if (contact.Length > MaxContact) errors["contact"] = [$"Contact must be {MaxContact} characters or fewer."];

        if ((Service?.Trim().Length ?? 0) > MaxService) errors["service"] = [$"Service must be {MaxService} characters or fewer."];

        if (message.Length < MinMessage) errors["message"] = [$"Please write at least {MinMessage} characters."];
        else if (message.Length > MaxMessage) errors["message"] = [$"Message must be {MaxMessage} characters or fewer."];

        return errors;
    }
}

public sealed class TelegramOptions
{
    public string BotToken { get; set; } = "";
    public string ChatId { get; set; } = "";
}

public interface IContactNotifier
{
    bool IsConfigured { get; }
    Task<bool> SendAsync(ContactRequest request, CancellationToken ct);
}

/// <summary>Delivers a contact message to the owner's Telegram chat through a bot.</summary>
public sealed class TelegramContactNotifier(HttpClient http, IOptions<TelegramOptions> options, ILogger<TelegramContactNotifier> logger) : IContactNotifier
{
    private readonly TelegramOptions _options = options.Value;

    public bool IsConfigured => _options.BotToken.Length > 0 && _options.ChatId.Length > 0;

    public async Task<bool> SendAsync(ContactRequest request, CancellationToken ct)
    {
        var service = string.IsNullOrWhiteSpace(request.Service) ? "Not specified" : request.Service.Trim();
        // Sent as plain text (no parse_mode), so nothing a visitor types is treated as formatting.
        var text =
            "New enquiry from the Menghok Digital website\n\n" +
            $"Name: {request.Name!.Trim()}\n" +
            $"Contact: {request.Contact!.Trim()}\n" +
            $"Interested in: {service}\n\n" +
            request.Message!.Trim();

        try
        {
            // The leading slash matters: a token looks like "123:ABC", and without the
            // slash "bot123:ABC/..." is read as an address of its own with "bot123" as the scheme.
            using var response = await http.PostAsJsonAsync(
                $"/bot{_options.BotToken}/sendMessage",
                new { chat_id = _options.ChatId, text, disable_web_page_preview = true },
                ct);
            if (response.IsSuccessStatusCode) return true;
            logger.LogError("Telegram rejected the contact message with status {Status}.", (int)response.StatusCode);
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException)
        {
            // The request URL contains the bot token, so log the exception type only.
            logger.LogError("Could not reach Telegram: {Error}.", ex.GetType().Name);
        }
        return false;
    }
}
