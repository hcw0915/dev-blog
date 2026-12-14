---
name: playground-bilingual
description: playground 畫面上的說明文字要中英都有，依頁面語系切換；新範例照同一套寫法
metadata:
  type: project
---

他要求 playground 裡的文字不能只有英文或只有中文：中文頁顯示中文、`/en` 顯示英文（2026-12-14 全部補齊）。

做法：預覽產生時會在 `<html>` 標上 `data-locale="zh|en"`（不改 `lang`）。
- HTML：同一段寫 `<span data-zh>…</span><span data-en>…</span>`，CSS 加一條
  `html:not([data-locale="en"]) [data-en], html[data-locale="en"] [data-zh] { display: none; }`
- JS／React 產生的文字：`document.documentElement.dataset.locale === "en"` 決定用哪一份
- 有中文的範例 `<html lang>` 用 `zh-TW`，避免中文字形跑掉

**不翻的：** 範例本身就是設計作品的文字（Sweet Stuff 標題、文字描邊示範字、遊戲 UI 裡的 BONUS／PLAY／莊閒、卡片標題），只翻說明、標籤、按鈕、提示。

**How to apply:** 新增或修改 playground 時一併寫中英兩份，用無頭 Chrome 截中英兩張圖並排檢查（qlmanage 不跑 JS）。
