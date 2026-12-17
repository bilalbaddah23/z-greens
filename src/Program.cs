var app = WebApplication.CreateBuilder(args).Build();
app.Use(async (context, next) =>
{
    var headers = context.Response.Headers;
    headers["X-Robots-Tag"] = "noindex, nofollow";
    headers["X-Content-Type-Options"] = "nosniff";
    headers["Content-Security-Policy"] = "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'";
    await next();
});
app.UseDefaultFiles();
app.UseStaticFiles();
app.Run();
