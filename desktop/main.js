const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const isDev = !app.isPackaged;

function resolveIndex() {
  // 打包后：extraResources 复制到 resources/app/index.html；开发时：仓库根目录 index.html
  const candidates = [
    path.join(process.resourcesPath || '', 'app', 'index.html'),
    path.join(__dirname, '..', 'index.html')
  ];
  return candidates.find((c) => fs.existsSync(c)) || candidates[1];
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#f4eddb',
    autoHideMenuBar: true,
    title: '档案室 · CoC 跑团记录',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  // 外链（如备团板）交给系统浏览器打开，不在壳内跳转
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  win.loadFile(resolveIndex());

  if (isDev) {
    // 开发时如需调试可取消下一行注释
    // win.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
