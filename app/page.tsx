import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <header className="header">
        <Link className="brand" href="/">
          <span className="brand-icon">N</span>
          <span>渲染实验室</span>
        </Link>
        <span className="header-label">NEXT.JS / ESA</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="live-dot" /> RENDERING PLAYGROUND</div>
        <h1>看见每一次<span>渲染。</span></h1>
        <p className="hero-description">
          一个简单、直观的 Next.js 渲染测试工具。通过时间戳和生成 ID，
          对比服务端渲染与增量静态再生在 ESA 上的表现。
        </p>
        <div className="hero-tags">
          <span>Next.js 16</span><span>App Router</span><span>ESA READY TO TEST</span>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><div className="section-kicker">CHOOSE A MODE</div><h2>选择渲染模式</h2></div>
          <p>打开页面，刷新并观察渲染结果</p>
        </div>
        <div className="cards">
          <a className="mode-card" href="/ssr">
            <div className="card-top"><span className="mode-icon ssr-icon">↻</span><span className="card-number">01 / SSR</span></div>
            <h3>服务端渲染 <span>SSR</span></h3>
            <p>每次请求都在服务端重新生成页面。刷新后，时间戳和生成 ID 应随之变化。</p>
            <div className="card-bottom"><span><i className="status-dot blue" /> 每次请求重新渲染</span><b>查看示例 <span>↗</span></b></div>
          </a>
          <a className="mode-card" href="/isr">
            <div className="card-top"><span className="mode-icon isr-icon">◷</span><span className="card-number">02 / ISR</span></div>
            <h3>增量静态再生 <span>ISR</span></h3>
            <p>页面缓存 30 秒后可在后台重新生成。间隔内刷新，通常会看到相同的结果。</p>
            <div className="card-bottom"><span><i className="status-dot purple" /> 30 秒重新验证</span><b>查看示例 <span>↗</span></b></div>
          </a>
        </div>
      </section>

      <section className="guide">
        <div className="guide-intro"><div className="guide-icon">⌁</div><div><div className="section-kicker">QUICK START</div><h2>如何验证？</h2><p>只需几次刷新，就能观察不同的渲染行为。</p></div></div>
        <div className="steps">
          <div><span>01</span><p>打开测试页面，记录时间戳和生成 ID。</p></div>
          <div><span>02</span><p>多次刷新，对比页面上的渲染结果。</p></div>
          <div><span>03</span><p>ISR 等待 30 秒后再次请求，再刷新观察更新。</p></div>
        </div>
      </section>
      <div className="notice"><strong>关于 ESA Pages</strong><span>阿里云文档目前说明 Next.js 仅支持静态生成。SSR / ISR 需要运行时；请通过 ESA 回源到 Next.js 服务进行测试，详情见项目 README。</span></div>
      <footer><span>RENDERING LAB <span className="footer-dot">●</span> BUILT FOR TESTING</span><span>Next.js × Alibaba Cloud ESA</span></footer>
    </main>
  );
}
