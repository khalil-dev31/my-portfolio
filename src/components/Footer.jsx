
import { Code2, ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a href="#home" className="footer-logo">
          KK<span>.</span>
        </a>

        <p>Building digital experiences, one line of code at a time.</p>

        <div className="footer-socials">
          <a
            href="https://github.com/khalil-dev31"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/khalil-khdev/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Code2 size={19} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Khalil. All rights reserved.</p>

        <a href="#home" className="back-to-top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
