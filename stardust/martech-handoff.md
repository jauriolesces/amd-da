# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.amd.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** none detected
- **Model `owner-decision`:** no evidence of consent gating inside the tag manager. Keep the source behaviour (route `category` null), or set a route `category` to a consent group id to load that tag manager only once the group is granted.
- **Categories:** no CMP configuration read — run `spec-martech.mjs` first, or decide categories with the owner.

## Routes

No tag-manager loader seen on the probed pages.

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): RUM: Akamai mPulse.

## Rewrite before go-live

Nothing found (or no tag-manager library read).

## Data layer

The source pages expose `adobeDataLayer`, `dataLayer`; keep the same global names.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

## Evidence added from the rendered pages (replica run)

The server HTML probe did not see the CMP or the tag managers: the source loads them from its own
scripts. Read from the rendered DOM (`stardust/current/pages/en-html.html`) and written into the
contract, **all disabled**:

- **CMP:** OneTrust, self-hosted stub `https://download.amd.com/OneTrust/202610.1.0/scripttemplates/otSDKStub.js`,
  `data-domain-script="17a54836-920d-4fc2-a8f6-3f4c299371d1"`, groups `OnetrustActiveGroups`, event `OneTrustGroupsUpdated`.
  The owner confirms the stub URL may be loaded from the new host (or switches to `cdn.cookielaw.org`) and sets `enabled: true`.
- **Routes:** Google Tag Manager `GTM-58DFX4Z` and `GTM-WQZXB59` (`boot: gtm`, category null — consent model owner-decision).
- **Tags seen behind them:** Google Ads, Floodlight, GA4 (`G-5KTY6V8M8J`), Bing UET, Microsoft Clarity, LinkedIn Insight,
  X/Twitter, Quora, Demandbase, Marketo Munchkin, UserWay, ShareThis, iCIMS — confirm each still fires once enabled.
