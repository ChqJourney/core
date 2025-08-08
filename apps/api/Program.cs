using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Serve static files if present (e.g., built SPA in wwwroot)
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok", ts = DateTimeOffset.UtcNow }))
   .WithName("Health")
   .WithOpenApi();

app.MapGet("/api/greeting", (string? name) =>
{
    name ??= "world";
    return Results.Ok(new { message = $"Hello, {name}!" });
}).WithName("Greeting").WithOpenApi();

// Fallback to SPA index.html for client-side routing
app.MapFallbackToFile("index.html");

app.Run();

public partial class Program { }
