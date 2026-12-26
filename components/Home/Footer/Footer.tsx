import Link from "next/link";
import { WSMark } from "@/components/Portfolio/WSMark";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <Link
          href="/"
          className="footer-signature"
          aria-label="Wildan Silki, home"
        >
          <WSMark />
        </Link>
        <p>© {new Date().getFullYear()} Wildan Silki</p>
        <a className="back-top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
