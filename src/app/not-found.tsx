import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell page-block">
      <div className="page-hero">
        <p className="eyebrow">404</p>
        <h1 className="page-title">没有找到这个页面</h1>
        <p>可能是年级、学科或课时链接写错了。</p>
        <div className="hero-cta">
          <Link href="/" className="btn-primary">
            回到首页
          </Link>
        </div>
      </div>
    </div>
  );
}
