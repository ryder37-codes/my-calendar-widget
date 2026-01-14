const { ipcRenderer } = require("electron")

let dragging = false
let lastX = 0
let lastY = 0

document.addEventListener("mousedown", (e) => {
  dragging = true
  lastX = e.screenX
  lastY = e.screenY
})

document.addEventListener("mouseup", () => {
  dragging = false
})

document.addEventListener("mousemove", (e) => {
  if (!dragging) return

  ipcRenderer.send("drag", {
    x: e.screenX - lastX,
    y: e.screenY - lastY
  })

  lastX = e.screenX
  lastY = e.screenY
})

// Calendar
const now = new Date()
document.querySelector(".date").textContent = now.getDate()
document.querySelector(".month").textContent =
  now.toLocaleString("default", { month: "long" })
