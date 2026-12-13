import Link from "next/link";
import Logo from "@/components/Logo";
import { mailtoLink, site, whatsappLink } from "@/content/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo />

            {/* <div className="logo">
              Expedite <b>International India</b>
            </div> */}
            <p>
              Websites, mobile apps and software for your business, plus
              training for newcomers.
            </p>
          </div>
          <div>
            <h2 className="fh">Services</h2>
            <Link href="/#services">Website Development</Link>
            <Link href="/#services">Mobile Apps</Link>
            <Link href="/#services">Custom Software</Link>
            <Link href="/#marketing">Digital Marketing</Link>
            <Link href="/#services">Support</Link>
          </div>
          <div>
            <h2 className="fh">Company</h2>
            <Link href="/#process">How we work</Link>
            <Link href="/#training">Training</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/#contact">Contact</Link>
            <Link href="/privacy/" prefetch={false}>
              Privacy Policy
            </Link>
            <Link href="/terms/" prefetch={false}>
              Terms of Use
            </Link>
          </div>
          <div>
            <h2 className="fh">Contact</h2>
            <p style={{ margin: "0 0 8px 0" }}>
              New Town, Kolkata, West Bengal
            </p>
            <a href={mailtoLink()}>{site.email}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <Link href="/#home">www.{site.domain}</Link>
          </div>
        </div>
        <div className="copy">
          &copy; Expedite International India. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
