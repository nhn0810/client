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
        titleBarStyle: 'hidden', // T2.1: Enhance frameless behavior on macOS/Linux
        backgroundColor: '#1A202C', // Style Guide: Villain Dark
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true, // T1.1 Requirement: Security
            nodeIntegration: false, // T1.1 Requirement: Security
        },
    });

    if (!app.isPackaged) {
        win.loadURL('http://localhost:5173');
        // win.webContents.openDevTools(); // T1.1 Definition of Done (Commented out to suppress benign Autofill warnings)
    } else {
        win.loadFile('dist/index.html');
    }
};

app.whenReady().then(() => {
    // T1.3: Storage IPC
    ipcMain.handle('storage:get', (_event, key) => store.get(key));
    ipcMain.handle('storage:set', (_event, key, value) => store.set(key, value));
    ipcMain.handle('storage:delete', (_event, key) => store.delete(key));

    // T2.4: Window Controls IPC
    ipcMain.on('window-min', (event) => {
        const webContents = event.sender;
        const win = BrowserWindow.fromWebContents(webContents);
        if (win) win.minimize();
    });

    ipcMain.on('window-close', (event) => {
        const webContents = event.sender;
        const win = BrowserWindow.fromWebContents(webContents);
        if (win) win.close();
    });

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
