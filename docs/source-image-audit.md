# Source Image Audit

Date: 2026-05-15
Source site: `https://www.radiotulum.com/`

## Imported assets

- Downloaded source-site images to `public/assets/source-site/`
- Imported file count: `129`
- Total downloaded size: about `13.5 MB`
- Folder structure preserves the original `/uploads/...` paths from the source site
- URLs with query variants were saved with a `__q<hash>` suffix to avoid filename collisions

## Practical use guidance

- Safe to reuse first: brand assets, logos, site-specific backgrounds, hotel/property photos, and any photography the client owns
- Review before reuse: artist portraits, editorial photos, client/event images, and any image that appears to credit a third party
- Keep the imported set separate from curated production assets until each image is selected intentionally

## Notes

- This import is a technical mirror of the public image references found on the source site pages
- Presence on the live site does not by itself confirm reuse rights for a new build
- If we want, the next step is to curate a smaller approved set into `public/assets/` and wire those files into the Astro pages
