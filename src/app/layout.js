import "./styles/portfolio.scss";
import Link from "next/link";

const description = "Christian Historillo — full-stack software engineer building toward AI systems engineering, intelligent integrations and automation.";
export const metadata = {
  metadataBase: new URL("https://ianhistorillo.com"),
  title: { default: "Christian Historillo | AI Systems & Software Engineering", template: "%s | Christian Historillo" },
  description,
  openGraph: { title: "Christian Historillo | AI Systems & Software Engineering", description, images: ["/assets/metaimage-ian.jpg"] },
  twitter: { card: "summary_large_image", title: "Christian Historillo", description, images: ["/assets/metaimage-ian.jpg"] }
};
export default function RootLayout({ children }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><div className="shell nav">
      <Link className="brand" href="/" aria-label="Christian Historillo — Home"><svg width="36" height="32" viewBox="0 0 36 32" fill="none" aria-hidden="true"><path d="M15 7H10a9 9 0 0 0 0 18h5M21 7v18M33 7v18M21 16h12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square"/><path d="M15 30h18" stroke="var(--logo-accent)" strokeWidth="2"/></svg></Link>
      <nav aria-label="Main navigation"><Link href="/about">About</Link><Link href="/experience">Experience</Link><Link href="/projects">Projects</Link><Link href="/#skills">Expertise</Link></nav>
      <a className="nav-contact" href="mailto:ian.webworks@gmail.com">Contact ↗</a>
    </div></header>
    <main id="main" className="shell">{children}</main>
    <footer className="shell footer"><span>Christian Historillo · Philippines</span><a href="https://github.com/ianhistorillo">GitHub ↗</a><a href="mailto:ian.webworks@gmail.com">Email ↗</a></footer>
  </body></html>;
}
