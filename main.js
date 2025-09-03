
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const Store = require('electron-store');

const store = new Store({
  name: 'rebel-roasters-store',
  defaults: {
    settings: {
      theme: 'dark',
      pingIntervalSec: 60,
      soundChime: true,
      allowSelfFreeze: false
    },
    roles: {
      // Hardcoded demo accounts; for Firebase, disable local auth in renderer.
      Admin: { name: 'Admin', room: '000', email: 'admin@local', role: 'admin', password: 'admin123', frozen: false, points: 0 },
      Worker: { name: 'Worker', room: '000', email: 'worker@local', role: 'worker', password: 'horlick123', frozen: false, points: 0 }
    },
    users: {},
    menu: {
      items: [],
      lastUpdated: null
    },
    orders: [],
    tickets: [],
    analytics: {
      countsByItem: {}
    },
    specials: {
      monthly: { title: 'September Special', info: 'Pumpkin Spice Latte', image: '' },
      extra: { title: 'Try Our Cold Brew', info: 'Smooth & bold', image: '' }
    }
  }
});

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1000,
    minHeight: 700,
    backgroundColor: '#1b1b1b',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    title: 'Rebel Roasters'
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWindow.on('closed', () => mainWindow = null);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });

// IPC: basic data bridge (local mode). In Firebase mode, renderer uses Firestore instead.
ipcMain.handle('store:get', (e, key) => store.get(key));
ipcMain.handle('store:set', (e, key, value) => { store.set(key, value); return true; });

ipcMain.handle('store:pushOrder', (e, order) => {
  const orders = store.get('orders');
  orders.push(order);
  store.set('orders', orders);
  // Update analytics
  const analytics = store.get('analytics');
  analytics.countsByItem = analytics.countsByItem || {};
  order.items.forEach(it => {
    const k = it.name;
    analytics.countsByItem[k] = (analytics.countsByItem[k] || 0) + 1;
  });
  store.set('analytics', analytics);
  return true;
});

ipcMain.handle('openExternal', (e, url) => shell.openExternal(url));
