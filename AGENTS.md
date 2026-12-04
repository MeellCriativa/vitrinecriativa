<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep purchase and support URLs in `src/lib/sales-config.ts` and disable actions with unconfigured destinations; payment and support must remain independent and never use invented URLs.
- Serve uploaded sales media through asset pointers and preserve their order and native proportions; this avoids repository binaries and cropped content.

- Meta Pixel loads only with marketing consent; outside consent regions (EU/EEA, UK, CH, CA, unknown) consent defaults to granted with no banner, because the owner chose a regional banner.
