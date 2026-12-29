<p align="center"><a href="https://skydreamer0.github.io/songlatch/"><img src="docs/img/social.png" alt="Songlatch" width="820"></a></p>

# Songlatch

[English](README.md) · **繁體中文**

Songlatch 把 Windows 電腦的聲音送到你原本就有的網路音響，也可以在早上、回家和睡前自動開始播放。

> **目前狀態：** 還在製作，尚未提供下載。這裡放的是產品網站，程式碼還沒放進來。先前以 EncoreCast 為名的版本在 [skydreamer0/encorecast](https://github.com/skydreamer0/encorecast)。

## 功能

- **場景：** 早上、回家、睡前和出門，各自設定音量、長度和時間
- **手機頁：** 用手機當遙控器，不用安裝 App（iPhone 仍在測試）
- **沒聲音的原因：** 從 Windows 到音響逐步檢查，並建議怎麼修
- **AI 控制：** 電腦上支援 MCP 的 AI 助理可以操作

## 需要準備

- Windows 10 或 11
- 同一個網路裡支援 DLNA 的音響。目前只用舊版在 Harman Kardon Onyx（2013）上試過。

## 這裡有什麼

```
docs/              網站，由 GitHub Pages 發布
  index.html       網頁內容
  css/site.css     顏色、字體和版面
  js/site.js       音響和音量圖
  img/             標誌、圖示和畫面截圖
index.html         如果 Pages 改用根目錄發布，會轉到 docs/
README.md          英文說明
README.zh-TW.md    中文說明
```

不需要建置。預覽網站：

```
python -m http.server 8000 --directory docs
```

再打開 http://localhost:8000。

## 致謝

Songlatch 使用 [swyh-rs](https://github.com/dheijl/swyh-rs) 擷取和傳送聲音。這是獨立專案，與 Harman Kardon、Spotify、Apple、Microsoft 無關。
