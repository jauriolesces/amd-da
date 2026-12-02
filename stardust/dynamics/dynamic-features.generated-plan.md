<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-11-17T00:43:14.788Z · input stardust/current/_dynamics.json (2 pages, 105 findings) · target probe https://main--55a26b6d--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-cdn-userway-org | A | unknown third-party host cdn.userway.org | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-cookies-data-onetrust-io | A | unknown third-party host cookies-data.onetrust.io | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-api-userway-org | A | unknown third-party host api.userway.org | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-js-zi-scripts-com | A | unknown third-party host js.zi-scripts.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-s-yimg-com | A | unknown third-party host s.yimg.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | a-unknown-third-party-host-t-co | A | unknown third-party host t.co | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 8 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 9 | a-unknown-third-party-host-api-company-target-com | A | unknown third-party host api.company-target.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 10 | a-unknown-third-party-host-pixel-config-reddit-com | A | unknown third-party host pixel-config.reddit.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 11 | a-unknown-third-party-host-alb-reddit-com | A | unknown third-party host alb.reddit.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 12 | a-unknown-third-party-host-t-influ2-com | A | unknown third-party host t.influ2.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 13 | a-unknown-third-party-host-tag-logger-demandbase-com | A | unknown third-party host tag-logger.demandbase.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 14 | a-unknown-third-party-host-l-sharethis-com | A | unknown third-party host l.sharethis.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 15 | a-unknown-third-party-host-ws-zoominfo-com | A | unknown third-party host ws.zoominfo.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 16 | a-unknown-third-party-host-idx-liadm-com | A | unknown third-party host idx.liadm.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 17 | a-unknown-third-party-host-k6-e4e4123be8e54363900a90353991ca | A | unknown third-party host k6-e4e4123be8e54363900a90353991ca93.ecs.us-west-1.on.aws | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 18 | a-unknown-third-party-host-cdn77-api-userway-org | A | unknown third-party host cdn77.api.userway.org | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 19 | a-unknown-third-party-host-rp-liadm-com | A | unknown third-party host rp.liadm.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 20 | a-unknown-third-party-host-rp4-liadm-com | A | unknown third-party host rp4.liadm.com | 2/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 21 | a-first-party-api-post-cjfq0b-v6i-wzy-ylmllg-uhoymkia7avysju | A | first-party API POST /cJfQ0B/v6i/Wzy/YLMllg/uhOYmkia7aVYSJum/Cn50XQ/IR/9Ed2ZGDm4 | 2/2 | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 22 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 2/2 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 23 | a-cms-app-settings-object-adobedatalayer | A | CMS / app settings object adobeDataLayer | 2/2 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 24 | a-cms-app-settings-object-cq | A | CMS / app settings object CQ | 2/2 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 25 | a-unknown-third-party-host-app-qualified-com | A | unknown third-party host app.qualified.com | 1/2 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 26 | cr-client-rendered-slot-cmp-container | CR | client-rendered slot cmp-container  | 2/2 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 27 | cr-client-rendered-slot-cmp-container-background-color-rgba- | CR | client-rendered slot cmp-container background-color:rgba(17, 17, | 2/2 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 28 | cr-client-framework-vue | CR | client framework vue | 2/2 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 29 | cr-client-rendered-slot-glide-false-glide-ltr | CR | client-rendered slot glide false glide--ltr | 1/2 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 30 | cr-client-rendered-slot | CR | client-rendered slot  | 1/2 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 31 | d-first-party-data-file-get-libs-cq-i18n-dict-en-json | D | first-party data file GET /libs/cq/i18n/dict.en.json | 2/2 (reach 2/2) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 32 | d-first-party-data-file-get-onetrust-202610-1-0-consent-uuid | D | first-party data file GET /OneTrust/202610.1.0/consent/{uuid}/{uuid}.json | 2/2 (reach 2/2) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 33 | d-first-party-data-file-get-onetrust-202610-1-0-consent-uuid | D | first-party data file GET /OneTrust/202610.1.0/consent/{uuid}/{uuid}/en.json | 2/2 (reach 2/2) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 34 | d-first-party-data-file-get-onetrust-202610-1-0-scripttempla | D | first-party data file GET /OneTrust/202610.1.0/scripttemplates/202610.1.0/assets/v2/otPcCenter.json | 2/2 (reach 2/2) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 35 | d-first-party-data-file-get-onetrust-202610-1-0-scripttempla | D | first-party data file GET /OneTrust/202610.1.0/scripttemplates/202610.1.0/assets/otFlat.json | 2/2 (reach 2/2) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 36 | f-form-protection-captcha-antibot | F | form protection: captcha / antibot | 2/2 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 37 | i18n-locale-variants-zh-cn-zh-tw-fr-de-ja | I18N | locale variants zh-cn,zh-tw,fr,de,ja | 1/2 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 38 | m-modal-trigger-aria-haspopup-button-content | M | modal trigger aria-haspopup → button:content | 2/2 (reach 11/2) | rebuild-native | runtime | self | pending | modal-loader | none |  |
| 39 | s-search-hosted-search-service | S | search: hosted search service | 2/2 | index-backed | widget | self | pending | search-index-backed | replace the hosted search service? |  |
| 40 | t-unknown-third-party-host-ga-jspm-io | T | unknown third-party host ga.jspm.io | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 41 | t-rum-akamai-mpulse | T | RUM: Akamai mPulse | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 42 | t-consent-onetrust | T | consent: OneTrust | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 43 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 44 | t-marketing-marketo-munchkin | T | marketing: Marketo Munchkin | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 45 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 46 | t-unknown-third-party-host-q-quora-com | T | unknown third-party host q.quora.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 47 | t-unknown-third-party-host-t-teads-tv | T | unknown third-party host t.teads.tv | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 48 | t-unknown-third-party-host-pixel-mathtag-com | T | unknown third-party host pixel.mathtag.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 49 | t-unknown-third-party-host-tag-demandbase-com | T | unknown third-party host tag.demandbase.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 50 | t-unknown-third-party-host-platform-api-sharethis-com | T | unknown third-party host platform-api.sharethis.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 51 | t-analytics-session-replay | T | analytics: session replay | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 52 | t-unknown-third-party-host-static-ads-twitter-com | T | unknown third-party host static.ads-twitter.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 53 | t-unknown-third-party-host-www-redditstatic-com | T | unknown third-party host www.redditstatic.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 54 | t-unknown-third-party-host-stackcdn-digitaleast-mobi | T | unknown third-party host stackcdn.digitaleast.mobi | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 55 | t-unknown-third-party-host-a-quora-com | T | unknown third-party host a.quora.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 56 | t-unknown-third-party-host-www-influ2-com | T | unknown third-party host www.influ2.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 57 | t-unknown-third-party-host-s-company-target-com | T | unknown third-party host s.company-target.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 58 | t-unknown-third-party-host-id-rlcdn-com | T | unknown third-party host id.rlcdn.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 59 | t-unknown-third-party-host-dsum-sec-casalemedia-com | T | unknown third-party host dsum-sec.casalemedia.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 60 | t-unknown-third-party-host-image2-pubmatic-com | T | unknown third-party host image2.pubmatic.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 61 | t-unknown-third-party-host-partners-tremorhub-com | T | unknown third-party host partners.tremorhub.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 62 | t-unknown-third-party-host-segments-company-target-com | T | unknown third-party host segments.company-target.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 63 | t-unknown-third-party-host-analytics-twitter-com | T | unknown third-party host analytics.twitter.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 64 | t-unknown-third-party-host-c-bing-com | T | unknown third-party host c.bing.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 65 | t-unknown-third-party-host-engagement-bff-us1-production-env | T | unknown third-party host engagement-bff-us1.production.env.icims.tools | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 66 | t-unknown-third-party-host-buttons-config-sharethis-com | T | unknown third-party host buttons-config.sharethis.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 67 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 68 | t-unknown-third-party-host-services-digitaleast-mobi | T | unknown third-party host services.digitaleast.mobi | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 69 | t-unknown-third-party-host-sp-analytics-yahoo-com | T | unknown third-party host sp.analytics.yahoo.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 70 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 2/2 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 71 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 72 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 2/2 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 73 | t-unknown-third-party-host-d-code-liadm-com | T | unknown third-party host d-code.liadm.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 74 | t-unknown-third-party-host-t-sharethis-com | T | unknown third-party host t.sharethis.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 75 | t-unknown-third-party-host-a-usbrowserspeed-com | T | unknown third-party host a.usbrowserspeed.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 76 | t-unknown-third-party-host-cms-analytics-yahoo-com | T | unknown third-party host cms.analytics.yahoo.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 77 | t-unknown-third-party-host-ups-analytics-yahoo-com | T | unknown third-party host ups.analytics.yahoo.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 78 | t-unknown-third-party-host-ml314-com | T | unknown third-party host ml314.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 79 | t-unknown-third-party-host-bcp-crwdcntrl-net | T | unknown third-party host bcp.crwdcntrl.net | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 80 | t-unknown-third-party-host-loadus-exelator-com | T | unknown third-party host loadus.exelator.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 81 | t-unknown-third-party-host-ps-eyeota-net | T | unknown third-party host ps.eyeota.net | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 82 | t-unknown-third-party-host-i-liadm-com | T | unknown third-party host i.liadm.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 83 | t-unknown-third-party-host-sync-sharethis-com | T | unknown third-party host sync.sharethis.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 84 | t-unknown-third-party-host-sync-srv-stackadapt-com | T | unknown third-party host sync.srv.stackadapt.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 85 | t-unknown-third-party-host-idsync-rlcdn-com | T | unknown third-party host idsync.rlcdn.com | 2/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 86 | t-unknown-third-party-host-ib-mookie1-com | T | unknown third-party host ib.mookie1.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 87 | t-unknown-third-party-host-pippio-com | T | unknown third-party host pippio.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 88 | t-unknown-third-party-host-aorta-clickagy-com | T | unknown third-party host aorta.clickagy.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 89 | t-unknown-third-party-host-d-turn-com | T | unknown third-party host d.turn.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 90 | t-unknown-third-party-host-global-ib-ibi-com | T | unknown third-party host global.ib-ibi.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 91 | t-unknown-third-party-host-x-bidswitch-net | T | unknown third-party host x.bidswitch.net | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 92 | t-unknown-third-party-host-c1-adform-net | T | unknown third-party host c1.adform.net | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 93 | t-unknown-third-party-host-i6-liadm-com | T | unknown third-party host i6.liadm.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 94 | t-unknown-third-party-host-js-qualified-com | T | unknown third-party host js.qualified.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 95 | t-unknown-third-party-host-www-gstatic-com | T | unknown third-party host www.gstatic.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 96 | t-unknown-third-party-host-messenger-assets-qualified-com | T | unknown third-party host messenger-assets.qualified.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 97 | t-unknown-third-party-host-assets-qualified-com | T | unknown third-party host assets.qualified.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 98 | t-unknown-third-party-host-static-cloudflareinsights-com | T | unknown third-party host static.cloudflareinsights.com | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 99 | t-rum-error-monitoring | T | RUM: error monitoring | 1/2 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 100 | v-video-youtube | V | video: YouTube | 2/2 | embed-passthrough | content | self | delivered-by-capture | media-as-url | none (player ids are public) | output already carries "www.youtube.com" |
| 101 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 2/2 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 102 | x-sign-in-account-links | X | sign-in / account links | 2/2 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 103 | x-commerce-signals-cart-true-prices-0 | X | commerce signals (cart: true, prices: 0) | 2/2 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 104 | chrome-drawer | M | header drawer: Toggle navigation (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 105 | chrome-menu | M | header menu: Solutions, Resources & Support, Shop (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 17 row(s) — read-settings, settled-dom-snapshot, sheet-sync, modal-loader, search-index-backed, chrome-interaction.
- **One owner decision batch:** 83 row(s) — inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · production backend (vendor form id + field mapping) · scope of the locale trees · which tags run on the new host; property ids · CMP domain script reuse on the new host.
- **Already delivered by the capture pipeline:** 3 row(s) — no work.
- **Host-bound on the target:** 6 of 4 probed API paths — the off-origin data work.
- **Martech:** no CMP · 0/0 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 60
- **detect** — 24
- **capture** — 5
- **data** — 5
- **interactive** — 3
- **register** — 2
- **off-origin data** — 1
- **forms** — 1
- **locale wave** — 1
- **search** — 1
- **media** — 1
- **embeds** — 1
