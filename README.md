# Z Greens
Independent catalogue demo for owner review. No affiliation or direct checkout. Product photography and USD prices from [Made by Nature](https://madebynaturelb.com/shop/?filter_brands=z-greens) on 17 December 2026. See research/prices.json for each listing. Prices and stock may change. Images belong to their respective owners. Confirm permission before commercial launch.

A search by brand name and Lebanon found no matching independent official shop. This cannot exclude an unlisted site.

Run with .NET 10 using `dotnet run --project src/Storefront.csproj --urls http://127.0.0.1:6053`. The HTML is static. Update index.html and the reference catalog together, then republish with `dotnet publish src/Storefront.csproj -c Release -r win-x64 --self-contained false -o publish`.

On Windows IIS install the ASP.NET Core 10 Hosting Bundle and use deployment/Install-IIS.ps1 with -HostName and a domain you control. Configure TLS separately. The example.com hostname is a placeholder. Favourites stay in the browser.
