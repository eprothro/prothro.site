# AI plain-text copies

GitHub Pages publishes this repository as-is, including files at the site root. Keep maintainer scripts and notes under `.github/` so they are not served on prothro.site.

GitHub Pages serves `.md` files as `text/markdown`. Some AI readers can open `llms.txt` and still fail on those URLs. Each AI Markdown file under `ai/` therefore has a `.txt` copy at the same path, and [`/ai/start.txt`](https://prothro.site/ai/start.txt) is the one-fetch starter for the first onboarding conversation.

The `.md` files stay the editable sources. After you change `ai/llms.txt` or any `ai/**/*.md` file, regenerate the copies:

```
python3 .github/scripts/sync-ai-txt
```

That command:

- writes a `.txt` copy beside every AI `.md` file, with links to other `/ai` Markdown files pointed at their `.txt` copies
- rebuilds `ai/start.txt` from the introduction in `ai/llms.txt` and the full `ai/onboarding.md`
- copies `ai/llms.txt` to `/llms.txt` so the two stay byte-identical

Pull requests run `.github/workflows/ai-txt-sync.yml`. The check fails if a generated file is missing or stale. It does not change how GitHub Pages deploys the site.

To confirm the copies match the sources:

```
python3 .github/scripts/sync-ai-txt --check
```
