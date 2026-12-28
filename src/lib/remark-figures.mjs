/**
 * 示意圖：文章（Inkdrop 筆記）裡只放一行占位，圖本身由 tools/figures 產生、放在 src/data/figures，
 * 這樣筆記還是讀得懂、改得動，閱讀時間與搜尋索引也不會算進 SVG。
 *
 *   <figure class="diagram" data-figure="文章slug/1">圖說</figure>
 *
 * 找不到圖就讓建置失敗，不要默默少一張。
 */
import { existsSync, readFileSync } from "node:fs"

const PLACEHOLDER = /<figure class="diagram" data-figure="([\w-]+\/\d+)">[^<]*<\/figure>/g
const DIR = new URL("../data/figures/", import.meta.url)

/** @param {string} html */
export const fillFigures = html =>
  html.replace(PLACEHOLDER, (_, id) => {
    const file = new URL(`${id}.html`, DIR)
    if (!existsSync(file)) throw new Error(`找不到示意圖 src/data/figures/${id}.html，先跑 tools/figures 的腳本`)
    return readFileSync(file, "utf8").trim()
  })

function walk(node) {
  if (node.type === "html") node.value = fillFigures(node.value)
  node.children?.forEach(walk)
}

export default function remarkFigures() {
  return tree => walk(tree)
}
