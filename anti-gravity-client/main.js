import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Store from 'electron-store';

const store = new Store();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const createWindow = () => {
    const win = new BrowserWindow({
        width: 1280,
        height: 720,
        frame: false, // Style Guide 4.2: Frameless Window
        backgroundColor: '#1A202C', // Style Guide: Villain Dark
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true, // T1.1 Requirement: Security
            nodeIntegration: false, // T1.1 Requirement: Security
        },
    });

    if (process.env.NODE_ENV === 'development') {
        win.loadURL('http://localhost:5173');
        win.webContents.openDevTools(); // T1.1 Definition of Done
    } else {
        win.loadFile('dist/index.html');
    }
};

app.whenReady().then(() => {
    // T1.3: Storage IPC
    ipcMain.handle('storage:get', (_event, key) => store.get(key));
    ipcMain.handle('storage:set', (_event, key, value) => store.set(key, value));
    ipcMain.handle('storage:delete', (_event, key) => store.delete(key));

    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
