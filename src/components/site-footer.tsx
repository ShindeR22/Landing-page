import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            <Image
              src="/images/magic-vision-logo.jpg"
              alt=""
              width={44}
              height={44}
            />
          </span>
          <div>
            <p className="footer-title">Magic Vision Photography</p>
            <p>Small moments, held close.</p>
          </div>
        </div>
        <div className="footer-address">
          <span className="eyebrow">Magic Vision Studios</span>
          <p>
            Serving families across Pune, Pimpri-Chinchwad, Wakad, Baner,
            Hinjawadi, Aundh, Kothrud, and nearby communities.
          </p>
          <span className="footer-appointment">
            Private studio visits by appointment
          </span>
        </div>
        <div className="footer-connect">
          <span className="eyebrow">Stay in touch</span>
          <a href="tel:+917558250015">+91 75582 50015</a>
          <a href="https://wa.me/917558250015" target="_blank" rel="noreferrer">
            WhatsApp chat ↗
          </a>
          <a
            href="https://instagram.com/magicvision_photography"
            target="_blank"
            rel="noreferrer"
          >
            @magicvision_photography ↗
          </a>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>© 2026 Magic Vision Photography. All rights reserved.</span>
        <span className="footer-credit">
          Designed &amp; Developed with <span aria-label="love">❤️</span> by{" "}
          <a href="https://leoapex.com/" target="_blank" rel="noreferrer">
            LEOAPEX
          </a>
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
