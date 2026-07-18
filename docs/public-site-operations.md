# Public Site Operations

The public site only reads approved public catalogues and never has engine credentials.

## Creator profiles

Publish `creator-catalog.json` at `CREATOR_CATALOG_URL` using this shape:

```json
{
  "creators": [{
    "slug": "name",
    "name": "Approved public name",
    "role": "Director",
    "biography": "Approved biography.",
    "imageUrl": "https://media.griotreels.com/creators/name.jpg",
    "location": "Freetown, Sierra Leone",
    "websiteUrl": "https://example.com"
  }]
}
```

Only use approved biographies and images. Creator images must be hosted at `media.griotreels.com`.

## Premiere

Set all three public values to enable the countdown: `NEXT_PUBLIC_PREMIERE_TITLE`, `NEXT_PUBLIC_PREMIERE_DATE` (an ISO 8601 timestamp with timezone), and `NEXT_PUBLIC_PREMIERE_TRAILER_URL`. It stays invisible until all values exist.

## Waitlist

Set `WAITLIST_WEBHOOK_URL` to the server-side webhook supplied by your email provider. The site submits only the email, `griotreels.com` as source, and a timestamp. Configure spam protection and double opt-in with the provider. Do not expose this value in client variables.

## Owner studio

Set `NEXT_PUBLIC_STUDIO_URL` only after the target is protected by Cloudflare Access with your owner identity and MFA. The public site merely links there; it does not grant access or bypass the protection.
