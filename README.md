# Next.js SSR / ISR 测试

使用 Next.js 16 App Router 对比服务端渲染和增量静态再生。页面展示服务端生成的 UTC 时间和唯一 ID，方便观察缓存行为。

## 本地运行

需要 Node.js 20.9 或以上以及 npm：

```bash
npm install
npm run build
npm run start
```

访问 `http://localhost:3000`。请使用生产构建测试：`npm run dev` 的缓存行为与生产环境不同。

- `/ssr`：`dynamic = "force-dynamic"`，每次请求都在服务端生成新结果。
- `/isr`：`revalidate = 30`，构建时生成页面；30 秒后下一次请求可能先返回旧页面并触发后台重新生成，稍等后再次请求应看到新结果。重新验证不是定时任务，没有请求时不会自动更新。

使用浏览器完整刷新或 `curl` 请求，避免客户端路由缓存影响观察：

```bash
curl -s http://localhost:3000/ssr
curl -s http://localhost:3000/isr
curl -I http://localhost:3000/isr
```

检查页面中的时间、ID 和响应缓存头。多实例、不同边缘节点、CDN 缓存规则及响应头都可能影响观察结果；测试 SSR 时应确保 ESA 不缓存 HTML，测试 ISR 时也应先排除 ESA 的额外缓存，再单独测试边缘缓存的影响。不要只根据一次过期请求判定 ISR 失败。

## ESA 测试注意事项

阿里云 [ESA Pages 前端框架说明](https://help.aliyun.com/zh/edge-security-acceleration/esa/user-guide/framework-guide)目前注明 Next.js 只支持静态站点生成模式。静态导出不支持本示例的 SSR/ISR，本项目因此未使用 `output: "export"`，也没有配置仅发布 `out` 目录的 `esa.jsonc`。不能假定直接部署到 ESA Pages 就能运行本示例。

要测试 ESA 加速场景，可以先将本项目作为 Node.js 服务部署（执行 `npm run build` 和 `npm run start`），再将其配置为 ESA 的源站，通过 ESA 域名访问上述路径并对比直接访问源站的结果。具体源站、域名与缓存规则请按你的 ESA 环境配置；本项目不包含 ESA Edge Function 适配器。
