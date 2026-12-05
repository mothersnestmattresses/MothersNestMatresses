'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [{ label: 'Home', href: '/' }, { label: 'Mattresses', href: '/mattresses' }, { label: 'Sofas & Furniture', href: '/sofas-furniture' }, { label: 'Our Story', href: '/about' }, { label: 'Gallery', href: '/gallery' }, { label: 'Contact', href: '/contact' }]
export function Header() {
  const [open, setOpen] = useState(false)
  return <>
    <div className="announcement"><span>COMFORT THAT FEELS LIKE HOME</span><span className="announcement-right">VISIT OUR KARIMNAGAR SHOWROOM <span>✦</span></span></div>
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Mothers Nest Mattresses home" onClick={() => setOpen(false)}><Image src="/images/mothers-nest-logo.png" width={68} height={68} alt="Mothers Nest Mattresses" priority /><span className="brand-wordmark"><strong>MOTHERS <em>NEST</em></strong><small>M A T T R E S S E S</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
      <Link href="/book-now" className="header-cta">BOOK A VISIT <ArrowUpRight size={15}/></Link>
      <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </header>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={16}/></Link>)}<Link href="/book-now" onClick={() => setOpen(false)}>Book a visit <ArrowUpRight size={16}/></Link></nav>}
  </>
}
export function Footer() {
  return <footer className="footer"><div className="footer-top"><div><p className="eyebrow light-gold">THE ART OF COMFORT</p><h2>Come home to<br/><i>better comfort.</i></h2><p>Thoughtfully chosen for the spaces and moments that matter most.</p><a href="https://www.instagram.com/mothers_nest_mattresses/" target="_blank" rel="noreferrer" className="social-link"><img src="https://thesvg.org/icons/instagram/default.svg" alt="" width="18" height="18"/> FOLLOW OUR STORY <ArrowUpRight size={14}/></a></div><div className="footer-links"><div><h3>EXPLORE</h3><Link href="/mattresses">Mattresses</Link><Link href="/sofas-furniture">Sofas & Furniture</Link><Link href="/custom-manufacturing">Custom Manufacturing</Link><Link href="/gallery">Gallery</Link></div><div><h3>INFORMATION</h3><Link href="/about">Our Story</Link><Link href="/mattress-buying-guide">Buying Guide</Link><Link href="/delivery">Delivery</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact</Link></div><div><h3>VISIT US</h3><p># 8-6-298, Kithirampur,<br/>Karimnagar, Telangana 505001</p><a href="tel:+917799219666">+91 77992 19666</a><a href="tel:+917799218666">+91 77992 18666</a><a href="mailto:info@mothersnest.in">info@mothersnest.in</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MOTHERS NEST MATTRESSES</span><span>IMAGERY IS ILLUSTRATIVE</span><div><Link href="/privacy-policy">PRIVACY</Link><Link href="/terms-and-conditions">TERMS</Link></div></div></footer>
}
