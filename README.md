# 📸 SnapAPI Screenshot Action

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-Screenshot%20Action-blue?logo=github)](https://github.com/marketplace/actions/snapapi-screenshot)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Take screenshots of any web page in your GitHub Actions workflow. Powered by [SnapAPI](https://snapapi.pics).

**No Puppeteer. No headless Chrome. No Docker. Just one API call.**

## Quick Start

```yaml
- name: Take screenshot
  uses: Sleywill/screenshot-action@v1
  with:
    url: 'https://example.com'
    api-key: ${{ secrets.SNAPAPI_KEY }}
```

Get your free API key at [snapapi.pics](https://snapapi.pics/register.html) — 200 free screenshots included.

## Use Cases

- 📋 **Visual regression testing** — Screenshot your app after deploy, compare with baseline
- 📄 **Generate OG images** — Render an HTML template, screenshot it, use as social preview
- 🗂️ **Archive web pages** — Capture and store page snapshots on every release
- 📊 **Dashboard reports** — Screenshot dashboards and attach to Slack/email notifications
- 🧪 **PR previews** — Comment screenshots of preview deployments on pull requests

## Inputs

| Input | Required | Default | Description |
|-------|----------|---------|-------------|
| `url` | ✅ | — | URL to capture |
| `api-key` | ✅ | — | SnapAPI API key |
| `output` | | `screenshot.png` | Output file path |
| `format` | | `png` | `png`, `jpeg`, `webp`, `avif` |
| `width` | | `1280` | Viewport width |
| `height` | | `800` | Viewport height |
| `full-page` | | `false` | Capture full scrollable page |
| `quality` | | `80` | Image quality (1-100) |
| `delay` | | `0` | Delay before capture (ms) |
| `block-ads` | | `false` | Block advertisements |
| `block-cookie-banners` | | `false` | Hide cookie banners |
| `dark-mode` | | `false` | Emulate dark mode |

## Outputs

| Output | Description |
|--------|-------------|
| `file` | Path to saved screenshot |
| `size` | File size in bytes |

## Examples

### Full page screenshot in WebP

```yaml
- name: Full page screenshot
  uses: Sleywill/screenshot-action@v1
  with:
    url: 'https://myapp.com'
    api-key: ${{ secrets.SNAPAPI_KEY }}
    output: 'screenshots/full.webp'
    format: 'webp'
    full-page: 'true'
    block-ads: 'true'
    block-cookie-banners: 'true'
```

### Mobile viewport

```yaml
- name: Mobile screenshot
  uses: Sleywill/screenshot-action@v1
  with:
    url: 'https://myapp.com'
    api-key: ${{ secrets.SNAPAPI_KEY }}
    width: '390'
    height: '844'
    output: 'screenshots/mobile.png'
```

### Upload as artifact

```yaml
- name: Screenshot
  uses: Sleywill/screenshot-action@v1
  with:
    url: 'https://myapp.com'
    api-key: ${{ secrets.SNAPAPI_KEY }}
    output: 'screenshot.png'

- name: Upload
  uses: actions/upload-artifact@v4
  with:
    name: screenshot
    path: screenshot.png
```

### Visual diff on PR

```yaml
name: Visual Regression
on: [pull_request]

jobs:
  screenshot:
    runs-on: ubuntu-latest
    steps:
      - uses: Sleywill/screenshot-action@v1
        with:
          url: 'https://${{ github.head_ref }}.preview.myapp.com'
          api-key: ${{ secrets.SNAPAPI_KEY }}
          output: 'current.png'
          full-page: 'true'
      
      - name: Compare with baseline
        run: |
          # Use your preferred image diff tool
          echo "Screenshot captured — compare with baseline"
```

## Why SnapAPI?

| Feature | SnapAPI | Puppeteer in CI |
|---------|---------|----------------|
| Setup time | 0 min | 10-30 min |
| Docker needed | ❌ | ✅ |
| Chrome install | ❌ | ✅ |
| Ad blocking | Built-in | DIY |
| Cookie banners | Built-in | DIY |
| Dark mode | Built-in | DIY |
| Reliability | Managed infra | You maintain it |

## License

MIT

## Links

- [SnapAPI Documentation](https://snapapi.pics/docs.html)
- [Get Free API Key](https://snapapi.pics/register.html)
- [Status Page](https://snapapi.pics/status.html)
