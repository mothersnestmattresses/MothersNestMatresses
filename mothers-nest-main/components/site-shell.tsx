"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BedDouble,
  BookOpen,
  BookOpenCheck,
  CircleHelp,
  Images,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Settings,
  Sofa,
  Truck,
  X,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Mattresses", href: "/mattresses" },
  { label: "Sofas & Furniture", href: "/sofas-furniture" },
  { label: "Our Story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const track = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a[href]") as HTMLAnchorElement | null;
      if (!target) return;
      const href = target.href;
      const eventName = href.startsWith("tel:") ? "phone_call_click"
        : href.includes("wa.me") ? "whatsapp_click"
          : href.includes("maps.app.goo.gl") || href.includes("google.com/maps") || href.includes("share.google") ? "showroom_directions_click"
            : null;
      if (eventName && typeof window.gtag === "function") window.gtag("event", eventName, { link_url: href });
    };
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, []);
  return (
    <>
      <div className="announcement">
        <span>COMFORT THAT FEELS LIKE HOME</span>
        <span className="announcement-right">
          VISIT OUR KARIMNAGAR SHOWROOM <span>✦</span>
        </span>
      </div>
      <header className="site-header">
        <Link
          href="/"
          className="brand"
          aria-label="Mothers Nest Mattresses home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/mothers-nest-logo.png"
            width={68}
            height={68}
            alt="Mothers Nest Mattresses"
            priority
          />
          <span className="brand-wordmark">
            <strong>
              MOTHERS <em>NEST</em>
            </strong>
            <small>M A T T R E S S E S</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/book-now" className="header-cta">
          BOOK A VISIT <ArrowUpRight size={15} />
        </Link>
        <button
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <Link href="/book-now" onClick={() => setOpen(false)}>
            Book a visit <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow light-gold">THE ART OF COMFORT</p>
          <h2>
            Come home to
            <br />
            <i>better comfort.</i>
          </h2>
          <p>
            Thoughtfully chosen for the spaces and moments that matter most.
          </p>

          <a
            href="https://www.instagram.com/mothers_nest_mattresses/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <img
              src="https://thesvg.org/icons/instagram/default.svg"
              alt=""
              width="18"
              height="18"
            />
            <span>FOLLOW OUR STORY</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="footer-links">
          <div>
            <h3>EXPLORE</h3>
            <Link href="/mattresses">
              <BedDouble size={16} /> Mattresses
            </Link>
            <Link href="/sofas-furniture">
              <Sofa size={16} /> Sofas & Furniture
            </Link>
            <Link href="/custom-manufacturing">
              <Settings size={16} /> Custom Manufacturing
            </Link>
            <Link href="/gallery">
              <Images size={16} /> Gallery
            </Link>
          </div>

          <div>
            <h3>INFORMATION</h3>
            <Link href="/about">
              <BookOpen size={16} /> Our Story
            </Link>
            <Link href="/mattress-buying-guide">
              <BookOpenCheck size={16} /> Buying Guide
            </Link>
            <Link href="/delivery">
              <Truck size={16} /> Delivery
            </Link>
            <Link href="/faq">
              <CircleHelp size={16} /> FAQs
            </Link>
            <Link href="/contact">
              <MessageCircle size={16} /> Contact
            </Link>
          </div>

          <div>
            <h3>VISIT US</h3>
            <a
              href="https://maps.app.goo.gl/811VipDsaMKiSqP3A"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} />
              <p>
                8-6-298, Kithirampur,
                <br />
                Karimnagar, Telangana 505001
              </p>
            </a>

            <a href="tel:+917799219666">
              <Phone size={16} /> +91 77992 19666
            </a>
            <a href="mailto:info@mothersnest.com">
              <Mail size={16} /> info@mothersnest.com
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MOTHERS NEST MATTRESSES</span>
        <span>IMAGERY IS ILLUSTRATIVE</span>
        <div>
          <Link href="/privacy-policy">PRIVACY</Link>
          <Link href="/terms-and-conditions">TERMS</Link>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/917799219666?text=Hi%20Mothers%20Nest%2C%20I%27d%20like%20to%20know%20more."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mothers Nest on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16.04 3.2A12.7 12.7 0 0 0 5.1 22.35L3.3 28.9l6.72-1.76A12.7 12.7 0 1 0 16.04 3.2Zm0 23.1c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.99 1.04 1.06-3.88-.27-.4a10.39 10.39 0 1 1 9.34 5.05Zm5.7-7.78c-.31-.16-1.85-.91-2.14-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-.99 1.23-.18.21-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.51-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.25-.61-.51-.53-.71-.54l-.6-.01c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.62s1.13 3.04 1.29 3.25c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.51 1.8.65.76.24 1.45.2 1.99.12.61-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z" />
      </svg>
    </a>
  );
}
