// 點一下翻牌；aria-pressed 讓輔助工具知道現在翻到哪一面
const card = document.querySelector(".card")
const hint = document.querySelector(".hint")
// 預覽會在 <html> 標上 data-locale；英文頁換成英文
const en = document.documentElement.dataset.locale === "en"
const text = en
  ? { flip: "Click the card to flip", back: "Click again to flip back", label: "Flip card" }
  : { flip: "點一下卡片翻牌", back: "再點一下翻回去", label: "翻牌" }
hint.textContent = text.flip
card.setAttribute("aria-label", text.label)

card.addEventListener("click", () => {
  const faceUp = card.getAttribute("aria-pressed") !== "true"
  card.setAttribute("aria-pressed", String(faceUp))
  card.classList.toggle("is-up", faceUp)
  card.classList.toggle("is-down", !faceUp)
  hint.textContent = faceUp ? text.back : text.flip
})
