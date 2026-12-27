const { ipcRenderer } = require('electron');
window.alert = m => { ipcRenderer.sendSync('dialog', 'alert', m); };
window.confirm = m => ipcRenderer.sendSync('dialog', 'confirm', m);
