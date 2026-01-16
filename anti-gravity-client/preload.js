// preload.js
// T1.1: Preload script environment setup

import { contextBridge, ipcRenderer } from 'electron';

console.log('Preload loaded');

contextBridge.exposeInMainWorld('electronAPI', {
    // T1.2 & T1.3: Core API
    getAppVersion: () => process.env.npm_package_version, // T1.2 placeholder
    store: {
        get: (key) => ipcRenderer.invoke('storage:get', key),
        set: (key, value) => ipcRenderer.invoke('storage:set', key, value),
        delete: (key) => ipcRenderer.invoke('storage:delete', key),
    },
    // T2.4: Window Controls
    windowMin: () => ipcRenderer.send('window-min'),
    windowClose: () => ipcRenderer.send('window-close'),
});

/**
 * BACKEND INTEGRATION ARCHITECTURE
 * 
 * Future IPC Bridges will be exposed here via contextBridge.
 * 
 * // TODO: [BACKEND_INTEGRATION] - Auth API
 * // - Login
 * // - Register
 * // - Get Profile
 * 
 * // TODO: [BACKEND_INTEGRATION] - Matchmaking API
 * // - Queue Up
 * // - Accept Match
 * // - Game Status
 * 
 * // TODO: [BACKEND_INTEGRATION] - Social API
 * // - Friend List
 * // - Status Updates
 * // - Chat
 */
