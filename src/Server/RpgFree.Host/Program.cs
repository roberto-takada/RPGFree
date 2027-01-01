// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using RpgFree.Host.Client;
using RpgFree.Host.Health;

// The executable may be started from anywhere, so files resolve next to it, not in the current directory.
var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    ContentRootPath = AppContext.BaseDirectory,
});

builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();
builder.Services.AddWebClient();

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();
app.UseWebClient();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapHealthEndpoints();

await app.RunAsync();
