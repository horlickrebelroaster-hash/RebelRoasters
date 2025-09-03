
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rebel', {
  storeGet: (key) => ipcRenderer.invoke('store:get', key),
  storeSet: (key, value) => ipcRenderer.invoke('store:set', key, value),
  pushOrder: (order) => ipcRenderer.invoke('store:pushOrder', order),
  openExternal: (url) => ipcRenderer.invoke('openExternal', url)
});
