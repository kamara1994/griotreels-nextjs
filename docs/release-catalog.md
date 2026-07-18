# Public Release Catalogue

The public site reads `https://media.griotreels.com/release-catalog.json`. It contains only approved titles, descriptions, thumbnails, video URLs, and release dates.

1. Create the `griot-reels-public-media` R2 bucket and attach `media.griotreels.com`.
2. Deploy `workers/release-catalog.ts` with this repository's Wrangler configuration.
3. Store the same long random value as `CATALOG_SYNC_SECRET` in the Worker and `GRIOT_PUBLIC_CATALOG_SYNC_SECRET` in the private engine.
4. Set `GRIOT_PUBLIC_CATALOG_SYNC_URL` in the engine to the Worker URL.
5. Set `RELEASE_CATALOG_URL=https://media.griotreels.com/release-catalog.json` for the public site.

The Worker accepts only signed engine requests and cannot access the private engine.
