# Travel Map Tracker / 我的旅行地图

一个响应式 Web App，用于记录和可视化你去过的国家或地区。第一版使用浏览器 `localStorage` 保存数据，不需要登录和后端服务。

## 功能

- 搜索中文名、英文名或 ISO code
- 按洲展开/折叠并勾选国家或地区
- 平面世界地图点击选择、取消选择并高亮
- 3D 地球视图拖拽旋转、滚轮缩放，并用多边形高亮已去过区域
- 已去过列表、统计完成度、去过的洲
- 导出、导入 JSON，一键清空
- 桌面和移动端响应式布局

> 说明：当前 3D 地球采用 `d3-geo` 正交投影和 SVG 绘制，避免引入 `three` 级别的重依赖。它支持拖拽旋转、滚轮缩放和国家/地区多边形高亮。

## 安装和运行

```bash
npm install
npm run dev
```

打开本地开发地址：

```text
http://localhost:3000
```

生产构建：

```bash
npm run build
npm run start
```

## 地图数据说明

国家/地区基础数据来自 `world-countries` 包，用于生成 ISO 3166 alpha-2 code、英文名、中文名、洲分类和 ISO 数字码。
非普遍承认但常见旅行语境中会单独出现的地区会使用内部 code，例如 Somaliland 使用 `XSOM`。

平面地图和三维地球使用 `world-atlas` 的 TopoJSON 数据：

```text
https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json
```

如果希望完全离线运行，可以把该文件下载到 `src/data/world-geo.json` 或 `public/world-geo.json`，然后把 `src/data/mapData.ts` 中的 URL 改为本地路径。

Somaliland 是否能按多边形独立选择，取决于地图数据源是否把它作为独立 feature 提供。如果数据源只把 Somaliland 合并进 Somalia polygon，则无法通过 polygon 独立点击选择。

## 导入 JSON 格式

```json
{
  "visitedCountryCodes": ["CN", "JP", "US", "FR"],
  "updatedAt": "2026-06-15T00:00:00.000Z"
}
```

导入时会校验 JSON 格式、`visitedCountryCodes` 是否存在、code 是否在国家/地区数据中，并自动去重。

## 部署到 Vercel

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 中点击 `Add New Project` 并导入仓库。
3. Framework Preset 选择 `Next.js`。
4. Build Command 使用默认值 `npm run build`。
5. Output Directory 保持默认。
6. 点击 Deploy。

本项目没有后端环境变量，默认即可部署。
