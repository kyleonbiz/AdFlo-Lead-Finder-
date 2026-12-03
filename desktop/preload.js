const { contextBridge } = require('electron');

// Expose safe APIs to the renderer process
contextBridge.exposeInMainWorld('electron', {
  platform: process.platform,
  version: process.version
});

contextBridge.exposeInMainWorld('app', {
  name: 'AdFlo Lead Finder',
  version: '1.0.0'
});
