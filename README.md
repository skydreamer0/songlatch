<p align="center"><a href="https://skydreamer0.github.io/songlatch/"><img src="docs/img/social.png" alt="Songlatch: give your old speaker an encore" width="820"></a></p>

# Songlatch

**English** · [繁體中文](README.zh-TW.md)

Songlatch plays your Windows PC's sound on the network speaker you already own. It can start by itself in the morning, when you get home and at bedtime.

> **Status:** still being built. There is nothing to download yet. This repository holds the product website; the app's code is not here yet. An earlier version, under the name EncoreCast, is at [skydreamer0/encorecast](https://github.com/skydreamer0/encorecast).

## What it does

- **Scenes** for morning, home, bedtime and leaving, each with its own volume, length and schedule
- **Phone page** as a remote, with no app to install (still being tested on iPhone)
- **"Why there is no sound"** checks each step from Windows to the speaker and suggests a fix
- **AI control** through MCP, for assistants on your PC that support it

## What you need

- Windows 10 or 11
- A DLNA network speaker on the same network. Only the Harman Kardon Onyx (2013) has been tried so far, with the earlier version.

## In this repository

```
docs/              the website, served by GitHub Pages
  index.html       page content
  css/site.css     colours, type and layout
  js/site.js       speaker and volume drawings
  img/             logo, icon and screenshots
index.html         sends visitors to docs/ if Pages serves the repository root
README.md          this page
README.zh-TW.md    this page in Traditional Chinese
```

There is no build step. To preview the website:

```
python -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Credits

Songlatch uses [swyh-rs](https://github.com/dheijl/swyh-rs) to capture and stream sound. It is an independent project and is not affiliated with Harman Kardon, Spotify, Apple or Microsoft.
