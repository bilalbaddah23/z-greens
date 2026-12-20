# Z Greens

A multi-page demo storefront for Z Greens, built on the WebBloom shop template (ASP.NET Core 10 Razor Pages).

Pages: home, shop with search, filters and sorting, a page for every product, our story, visual diary, how to order, contact, favourites and privacy.

Products, photos and USD prices come from Z Greens's listings on Made by Nature (checked 16 December 2026). Every product has a "Buy now" button that opens it on Made by Nature. The content is in `src/Content/catalog.json`.

Run locally: `dotnet run --project src/Storefront.csproj`.
Rebuild the hosting folder: `dotnet publish src/Storefront.csproj -c Release -r win-x64 --self-contained false -o publish`.
On Windows IIS use `deployment/Install-IIS.ps1 -HostName z-greens.duckdns.org`.

Ready to deploy — 17 December 2026. Multi-page version. Live address: https://z-greens.duckdns.org/

Ready to deploy — 2026-12-20 (verified business contacts: Instagram, WhatsApp, phone, email)
