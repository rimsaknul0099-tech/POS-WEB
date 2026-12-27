const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");

ipcMain.on("dialog", (e, type, message) => {
  const buttons = type === "confirm" ? ["យល់ព្រម", "បោះបង់"] : ["យល់ព្រម"];
  const win = BrowserWindow.fromWebContents(e.sender);
  e.returnValue =
    dialog.showMessageBoxSync(win, {
      message: String(message),
      buttons,
      cancelId: buttons.length - 1,
    }) === 0;
});

if (!app.requestSingleInstanceLock()) app.quit();
else
  app.whenReady().then(() => {
    const win = new BrowserWindow({
      width: 1280,
      height: 800,
      autoHideMenuBar: true,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        contextIsolation: false,
        sandbox: false,
      },
    });
    win.maximize();
    win.loadFile("index.html");
  });

app.on("window-all-closed", () => app.quit());
