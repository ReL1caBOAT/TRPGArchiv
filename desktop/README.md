# 档案室 · 桌面版打包工程（Electron）

本目录是把仓库根目录的 `index.html`（网页版）封成 Windows 桌面安装包的 Electron 工程。
壳本身不写业务逻辑，窗口内加载的就是仓库里那份最新网页；网页更新后重新打包即可同步到桌面版。

## 目录结构

```
desktop/
├── package.json      # 工程元信息 + electron-builder 打包配置
├── main.js            # Electron 主进程：建窗口、加载本地网页、外链交系统浏览器
├── .gitignore
└── README.md
```

打包时 `index.html`、`icon-192.png`、`icon-512.png` 从仓库根目录作为 extraResources 复制进安装包。

## 在 Windows 上编译（需要 Windows 10 / 11）

1. 安装 Node.js 18 或更高版本（https://nodejs.org）。
2. 打开终端，进入本目录：

   ```bash
   cd desktop
   ```

3. 安装依赖（首次）：

   ```bash
   npm install
   ```

4. 先本地预览窗口：

   ```bash
   npm start
   ```

5. 生成 NSIS 安装包：

   ```bash
   npm run build:win
   ```

   产物在 `desktop/dist/` 目录下，文件名形如 `ArchiveRoom Setup 1.0.0.exe`。
   安装时可自选安装目录，会创建桌面和开始菜单快捷方式。

## 图标（可选）

`win.icon` 指向 `desktop/icon.ico`。仓库根目录已有 `icon-512.png`，可把它转成多尺寸 `.ico`（如用 electron-icon-builder 或在线 PNG→ICO 转换）后放到本目录。
暂不提供 `.ico` 时，打包会使用 Electron 默认图标并给出提示，不影响出包。

## 把新安装包放回仓库

打包完成后：

1. 把 `dist/` 里的安装包复制到仓库 `download/ArchiveRoom-Setup.exe`（覆盖旧的 1.0.2）。
2. 按需更新根目录 `README.md` 与 `download.html` 里的版本号、体积说明。
3. 提交并推送到 `main`，GitHub Pages 会自动更新下载链接指向的文件。

## 数据说明

- 桌面版数据保存在本机 Electron 用户目录（localStorage / IndexedDB），卸载程序不会删除记录。
- 桌面版与网页版数据各自独立、不自动同步；跨版本迁移时先在原版「导出档案 JSON」，再在新版「导入档案」。

## 版本对应

- 壳版本：`package.json` 的 `version`（当前 1.0.0）。
- 内嵌网页：随仓库根目录 `index.html`，重新打包即带上当前网页版本。
