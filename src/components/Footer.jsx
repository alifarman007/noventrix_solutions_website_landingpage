import { footerColumns } from '../data/content.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              NOVENTRIX<span>.</span>
            </div>

            <p>Architecting the Future of AI-Native Enterprise Systems.</p>
          </div>

          {footerColumns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h4>{column.title}</h4>

              {column.links.map((link) => (
                <a href="#top" key={link}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">© {new Date().getFullYear()} Noventrix Solutions. All Rights Reserved.</div>
      </div>
    </footer>
  )
}
