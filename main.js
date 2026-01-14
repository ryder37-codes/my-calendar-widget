const { app, BrowserWindow, ipcMain } = require("electron")

function createWindow() {
  const win = new BrowserWindow({
    width: 260,
    height: 300,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  ipcMain.on("drag", (e, pos) => {
    const [x, y] = win.getPosition()
    win.setPosition(x + pos.x, y + pos.y)
  })

  win.loadFile("index.html")
}

app.whenReady().then(createWindow)
