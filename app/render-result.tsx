import Link from "next/link";

type RenderResultProps = {
  mode: "SSR" | "ISR";
  generatedAt: string;
  generationId: string;
};

export default function RenderResult({ mode, generatedAt, generationId }: RenderResultProps) {
  const isSsr = mode === "SSR";

  return (
    <main className="container result-container">
      <header className="header">
        <Link className="brand" href="/"><span className="brand-icon">N</span><span>渲染实验室</span></Link>
        <span className="header-label">NEXT.JS / ESA</span>
      </header>
      <Link className="back-link" href="/">← 返回首页</Link>
      <section className="result">
        <div className="eyebrow"><span className="live-dot" /> RENDERING RESULT</div>
        <h1>{isSsr ? "服务端渲染" : "增量静态再生"}<span> {mode}</span></h1>
        <p className="hero-description">{isSsr ? "每次请求都应该生成新的页面。" : "页面每 30 秒最多触发一次重新验证，过期请求可能先收到旧页面。"}</p>
        <div className="result-card">
          <div className="result-title"><span>渲染结果</span><span className="result-badge">{mode}</span></div>
          <div className="result-row"><span>服务端生成时间（UTC）</span><code>{generatedAt}</code></div>
          <div className="result-row"><span>生成 ID</span><code>{generationId}</code></div>
          <div className="result-row"><span>重新验证间隔</span><code>{isSsr ? "每次请求" : "30 秒"}</code></div>
        </div>
        <a className="refresh-button" href={isSsr ? "/ssr" : "/isr"}>↻ &nbsp;重新请求页面</a>
        <p className="result-hint">使用完整页面请求观察结果。CDN 缓存、多实例和后台重新生成都可能影响结果。</p>
      </section>
      <footer><span>RENDERING LAB <span className="footer-dot">●</span> BUILT FOR TESTING</span><span>Next.js × Alibaba Cloud ESA</span></footer>
    </main>
  );
}
