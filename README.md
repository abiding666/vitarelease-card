# VITA松绑卡

VITA松绑卡是一款手机优先的静态网页应用，为朋友聚会、团队活动和线下交流提供结构化对话问题卡。用户选择参与人数、参与者关系、对话深度和预计活动时长后，应用从本地问题库中推荐问题，帮助现场自然破冰并逐步深入了解彼此。

## 产品边界

第一版是纯静态前端应用：

- 不使用服务器
- 不使用数据库
- 不使用账号或登录
- 不调用 AI 或第三方 API
- 不收集个人信息
- 不保存参与者回答
- 不包含发帖、评论、私信、陌生人匹配、用户上传或支付

问题库保存在本地 JSON 文件中。收藏、设置和当前活动进度使用浏览器 localStorage 保存。

## 技术栈

- React
- TypeScript
- Vite
- Vitest
- PWA

## 页面

- 首页
- 活动设置页
- 问题卡页
- 收藏页
- 使用规则页

## 页面流程

```text
首页
  -> 活动设置页
       -> 问题卡页
            -> 查看追问
            -> 结束活动 -> 首页
  -> 收藏页
  -> 使用规则页
```

## 计划目录

```text
docs/
  PRD.md
  UI_SPEC.md
  DATA_SCHEMA.md
public/
  manifest.webmanifest
  icons/
src/
  app/
  components/
  data/
  pages/
  services/
  types/
  test/
```

## 本地开发

安装依赖后：

```bash
npm run dev
```

测试：

```bash
npm test
```

类型检查：

```bash
npm run typecheck
```

生产构建：

```bash
npm run build
```

## 部署

适合部署到 Vercel 或 Cloudflare Pages。

### Vercel

1. 将仓库推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 新建项目并导入该仓库。
3. Framework Preset 选择 `Vite`。
4. Build Command 填写：

```bash
npm run build
```

5. Output Directory 填写：

```text
dist
```

6. 部署完成后，访问生产 URL，确认首页、设置、问题卡、收藏、规则页和 PWA manifest 可访问。

### Cloudflare Pages

1. 新建 Pages 项目并连接仓库。
2. Framework preset 选择 `Vite`。
3. Build command 填写 `npm run build`。
4. Build output directory 填写 `dist`。

## 验收清单

- 首页、活动设置页、问题卡页、收藏页、使用规则页已实现。
- 问题库来自 `src/data/questions.json`。
- 收藏、设置和当前活动进度使用 localStorage。
- 同一局活动通过题目队列避免重复问题。
- 题目深度按活动进度逐步提高，且不超过用户选择的最大深度。
- 高深度问题显示可跳过的安全提示。
- 没有符合条件的问题时显示调整建议。
- 不存在登录、账号、上传、评论、聊天、匹配、支付、AI 或第三方 API。
- 不保存参与者回答。
- PWA manifest、图标和离线缓存已配置。
- `npm test` 通过。
- `npm run typecheck` 通过。
- `npm run build` 通过。
