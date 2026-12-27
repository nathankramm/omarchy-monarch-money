.pragma library
// Pupa's one green and one red: green under or on your usual pace, red over it. They are fixed, not
// the theme's, because a theme's own "green" or "red" can be muted, or another color altogether.
// Each surface takes the pair for its side, dark or light. The dark pair reads at 4.5:1 (WCAG 2) or
// better on every dark theme it was measured on; the light pair does the same on the light ones.
// Want your own colors? Change these four values.
var DARK = { good: "#4ad968", over: "#ff6d6d" }
var LIGHT = { good: "#00772c", over: "#d10000" }

function linear(v) { return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) }

// `dir` is "good" or "over"; `surface` is the QML color it is drawn on.
function pick(dir, surface) {
  var luminance = 0.2126 * linear(surface.r) + 0.7152 * linear(surface.g) + 0.0722 * linear(surface.b)
  return (luminance > 0.18 ? LIGHT : DARK)[dir]
}
