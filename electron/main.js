const { app, BrowserWindow, Menu, protocol, net } = require('electron');
const path = require('path');
const isDev = !app.isPackaged;

// Constants
const PROTOCOL = 'app';

// Register the custom protocol
if (!isDev) {
    protocol.registerSchemesAsPrivileged([
        { scheme: PROTOCOL, privileges: { standard: true, secure: true, supportFetchAPI: true } }
    ]);
}

function createWindow() {
    // Remove the default menu bar
    Menu.setApplicationMenu(null);

    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        title: "FIXLAB",
        autoHideMenuBar: true,
        icon: path.join(__dirname, 'assets/icon.png'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
        },
        backgroundColor: '#000b02ff',
    });

    if (isDev) {
        win.loadURL('http://localhost:3001/explorer');
        win.webContents.openDevTools();
    } else {
        // Use the custom app:// protocol to load the entry point
        win.loadURL(`${PROTOCOL}://-/explorer/index.html`);
    }
}

app.whenReady().then(() => {
    // Set up the protocol handler for production
    if (!isDev) {
        protocol.handle(PROTOCOL, (request) => {
            const url = request.url.replace(`${PROTOCOL}://-/`, '');
            const decodedUrl = decodeURI(url);
            const filePath = path.join(__dirname, '../frontend/out', decodedUrl);

            // Basic security: ensure the path is within the out directory
            const relative = path.relative(path.join(__dirname, '../frontend/out'), filePath);
            if (relative.startsWith('..')) {
                return new Response('Access Denied', { status: 403 });
            }

            return net.fetch(`file://${filePath}`);
        });
    }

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
