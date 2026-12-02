import fs from 'node:fs'
import path from 'node:path'

const cssPath = path.resolve('src/index.css')
const css = fs.readFileSync(cssPath, 'utf8')

function extractToken(name) {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`))
  if (!match) {
    throw new Error(`Missing --color-${name} token in src/index.css`)
  }
  return match[1]
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ]
}

function srgbToLinear(channel) {
  const c = channel / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(srgbToLinear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex)
  const l2 = relativeLuminance(bgHex)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

const pairs = [
  { fg: 'ink', bg: 'paper', min: 4.5 },
  { fg: 'muted', bg: 'paper', min: 4.5 },
  { fg: 'green', bg: 'paper', min: 4.5 },
  { fg: 'paper', bg: 'green', min: 4.5 },
  { fg: 'amber-deep', bg: 'paper', min: 4.5 },
  { fg: 'green', bg: 'green-tint', min: 4.5 },
  { fg: 'ink', bg: 'amber-tint', min: 4.5 },
]

let failed = false

for (const pair of pairs) {
  const fgHex = extractToken(pair.fg)
  const bgHex = extractToken(pair.bg)
  const ratio = contrastRatio(fgHex, bgHex)
  const pass = ratio >= pair.min
  if (!pass) failed = true

  const label = `${pair.fg} on ${pair.bg}`.padEnd(20)
  const hexes = `(${fgHex} on ${bgHex})`.padEnd(22)
  console.log(`${label} ${hexes} ${ratio.toFixed(2)}:1  >= ${pair.min.toFixed(1)}:1  ${pass ? 'PASS' : 'FAIL'}`)
}

if (failed) {
  process.exit(1)
}
