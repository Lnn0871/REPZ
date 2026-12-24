# REPZ — PinkPulse Fitness

專為現代女性打造的美式健身訓練、身體數據追蹤與飲食熱量管理單頁應用程式（SPA）。

## 技術棧

- **前端框架**：React 19 + TypeScript 7
- **建置工具**：Vite 8（`@vitejs/plugin-react`）
- **樣式系統**：Tailwind CSS 4（`@tailwindcss/vite`）
- **圖示庫**：Lucide React
- **自動部署**：GitHub Actions → GitHub Pages

## 目錄結構

```text
REPZ/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions 檢查、建置與部署工作流程
├── design/                   # 設計稿參考檔
├── src/
│   ├── assets/images/        # 靜態圖片資源（透過 ES import 由 Vite 打包）
│   ├── components/           # 共用元件（版面配置、安全圖片元件）
│   ├── context/              # React Context 狀態管理
│   ├── data/                 # 訓練課程預設資料
│   ├── screens/              # 各功能頁面
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── .env.example              # 環境變數範例檔
├── .gitignore                # Git 忽略規則
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## 環境需求

- **Node.js**：`>= 20.19.0`（本機驗證環境：`v26.15.1`）
- **npm**：隨 Node.js 安裝（本機驗證環境：`11.21.3`）

> **Windows PowerShell 提示**：若執行 `npm` 時出現「因為這個系統上已停用指令碼執行，所以無法載入 npm.ps1」錯誤，可直接改用 `npm.cmd`（例如 `npm.cmd install`、`npm.cmd run dev`），或在 PowerShell 中執行一次：
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
> ```

## 本機開發指令

```bash
# 1. 安裝相依套件
npm install

# 2. 啟動開發伺服器（預設 http://localhost:3000/）
npm run dev

# 3. 執行 TypeScript 型別檢查
npm run typecheck

# 4. 打包正式版至 dist/
npm run build

# 5. 預覽正式版打包結果（預設 http://localhost:4173/）
npm run preview

# 6. 清除 dist/ 建置產物（跨平台）
npm run clean
```

## 任務設定說明

### 1. `package.json` 與靜態資源調整

- 將套件名稱由範本預設的 `react-example` 調整為 `repz`，版本設為 `1.0.0`，並補上專案描述與 `engines.node` 限制。
- 將建置工具（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`）歸類回 `devDependencies`，移除專案程式碼未使用的範本套件（`@google/genai`、`express`、`dotenv`、`motion`、`autoprefixer`、`esbuild`、`tsx`、`@types/express`），縮小安裝體積與潛在風險。
- 將 `clean` 腳本改為 Node.js 原生 `fs.rmSync`，確保 Windows / macOS / Linux 皆可執行。
- 新增 `typecheck` 腳本（與 `lint` 皆執行 `tsc --noEmit`）。
- 將 `src/data/workoutsData.ts` 內的圖片路徑由根相對字串（`/src/assets/images/...`）改為靜態 ES module `import`，並移除 `vite.config.ts` 中重複複製 `src/assets` 的自訂 plugin，使 Vite 正確將圖片加上雜湊檔名並套用 `base` 路徑（避免 GitHub Pages 子路徑 `/REPZ/` 破圖與重複打包 2.4 MB 圖片）。
- 於 `vite.config.ts` 支援 `VITE_BASE_PATH` 環境變數（預設為 `/`）。

### 2. GitHub Actions 自動部署

已建立 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)：

- **觸發條件**：
  - `push` 至 `main` 分支：執行型別檢查、正式版建置，並自動部署至 GitHub Pages。
  - `pull_request` 目標為 `main` 分支：僅執行型別檢查與建置驗證，不會觸發部署。
  - `workflow_dispatch`：支援於 GitHub Actions 頁面手動觸發部署。
- **建置設定**：
  - 使用 Node.js `22` 與 npm cache，以 `npm ci` 確保與 `package-lock.json` 一致。
  - 建置時自動注入 `VITE_BASE_PATH=/${{ github.event.repository.name }}/`，讓靜態資源正確對應 GitHub Pages 專案子路徑。
- **首次上線設定步驟**：
  1. 將本次變更 commit 並 push 至 GitHub `main` 分支。
  2. 前往 GitHub 儲存庫的 **Settings → Pages**。
  3. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
  4. 等待 Actions 工作流程執行完成，即可透過以下網址存取：
     `https://lnn0871.github.io/REPZ/`

> **自訂網域提示**：若未來綁定自訂網域（根路徑 `/`），請將 `.github/workflows/deploy.yml` 中的 `VITE_BASE_PATH` 調整為 `/`。

### 3. `.gitignore` 規則設計

強化後的 [.gitignore](.gitignore) 涵蓋以下分類，避免將不必要的資料夾、暫存檔與機密檔案推上儲存庫：

- **依賴套件**：`node_modules/`、`.pnp*`、Yarn 快取
- **建置輸出與快取**：`dist/`、`dist-ssr/`、`build/`、`out/`、`.vite/`、`.cache/`、`.turbo/`、`.eslintcache`、`*.tsbuildinfo`
- **測試與覆蓋率**：`coverage/`、`.nyc_output/`
- **環境變數與隱私機密檔**：`.env`、`.env.*`（保留 `!.env.example`）、`*.local`、`*.pem`、`*.key`、`*.crt`、`*.cert`、`*.p12`、`*.pfx`、`*.keystore`、`secrets/`、`*.secret`
- **日誌與暫存檔**：`logs/`、`*.log`、套件管理工具 debug 日誌、`*.pid`、`*.tmp`、`*.temp`、`*.swp`、`*.swo`、`*~`
- **作業系統產生檔**：`.DS_Store`、`._*`、`Thumbs.db`、`ehthumbs.db`、`Desktop.ini`、`$RECYCLE.BIN/`
- **編輯器與 IDE 設定**：`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`、`*.suo`、`*.sln` 等

## 操作紀錄

### 2026-12-24

1. **檢視專案結構與環境**
   - 確認為純前端 React 19 + Vite 8 + Tailwind CSS 4 + TypeScript 專案，遠端儲存庫為 `https://github.com/Lnn0871/REPZ.git`（分支 `main`）。
   - 確認本機 Node.js `v26.15.1`、npm `11.21.3`（PowerShell 需以 `npm.cmd` 執行以避開 `npm.ps1` 執行原則限制）。
2. **整理 `package.json` 與修正資源匯入**
   - 更新 `package.json` 資訊、腳本與依賴分類，並移除未使用之範本套件。
   - 修正 `src/data/workoutsData.ts` 改用 ES module `import` 載入圖片，並在 `vite.config.ts` 加入 `VITE_BASE_PATH` 支援。
3. **安裝套件與驗證運行**
   - 執行 `npm.cmd install`：新增 44 個套件（共稽核 51 個套件，0 個已知漏洞），產生 `package-lock.json`。
   - 執行 `npm.cmd run typecheck`：通過（exit code `0`，無型別錯誤）。
   - 執行 `npm.cmd run build`（預設 `/`）：建置成功（約 `1.73s`），3 張圖片正確打包至 `dist/assets/`。
   - 執行子路徑建置（`VITE_BASE_PATH=/REPZ/`）：建置成功（約 `1.48s`），確認 `dist/index.html` 與 JS bundle 資源路徑皆正確指向 `/REPZ/assets/`。
   - 啟動 `npm.cmd run dev` 並探測 `http://localhost:3000/`：Vite `v8.4.6` 於 `902 ms` 就緒，回應 `HTTP 200 OK` 且頁面標題為 `PinkPulse Fitness`。
4. **建立 GitHub Actions 與強化 `.gitignore`**
   - 新增 `.github/workflows/deploy.yml`，設定 PR 檢查與 `main` 自動部署至 GitHub Pages。
   - 擴充 `.gitignore`，完整排除依賴、建置快取、日誌暫存、環境機密與 IDE/OS 檔案，同時保留 `.env.example` 與 `.vscode/extensions.json`。
5. **撰寫 `README.md`**
   - 完整記錄專案結構、開發指令、部署設定步驟與本次操作驗證結果。
