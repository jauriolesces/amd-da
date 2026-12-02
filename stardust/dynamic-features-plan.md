# Dynamic features plan — www.amd.com replica

- Phase A (with recreation): header menus + drawer (header contract), carousels, modal trigger, video — built static-first in the archetype prototypes and EDS blocks; verified by interaction parity and chrome-compare.
- Phase B (with deploy): `scripts/martech.js` ships disabled (martech-scaffold); dynamics-check verifies nothing loads off production and no CMP/route host is requested by default.
- Interim tiers (owner decisions named in dynamic-features.md § Decision batch): search, assistant, sign-in/cart, locales link to the source hosts.
