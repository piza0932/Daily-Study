import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden />
          <span className="brand-text">
            <strong>湘学日课</strong>
            <em>数学模型 · 家长辅导</em>
          </span>
        </Link>
        <nav className="nav-links" aria-label="主导航">
          <Link href="/">模型总览</Link>
          <Link href="/knowledge">知识点</Link>
          <Link href="/grade/4/math">四年级</Link>
          <Link href="/grade/5/math">五年级</Link>
          <Link href="/grade/6/math">六年级</Link>
          <Link href="/progress">掌握度</Link>
        </nav>
      </div>
    </header>
  );
}
