import { profile } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {year} {profile.name}. Data Analyst Portfolio.
        </p>
        <p className="footer__tagline">Built with React &amp; Framer Motion</p>
      </div>
    </footer>
  );
}
