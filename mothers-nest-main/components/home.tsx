import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Navigation,
} from "lucide-react";
import { mattresses } from "@/lib/content";
import InstagramFeed from "./InstagramFeed";
const instagramPosts = [
  {
    url: "https://www.instagram.com/reel/DhDH2XLh5Pw/",
    title: "A little more comfort",
  },
  {
    url: "https://www.instagram.com/reel/DhCqRnDtKLL/",
    title: "Inside Mothers Nest",
  },
  {
    url: "https://www.instagram.com/reel/Dg2PKO-sMYL/",
    title: "Discover our world",
  },
  {
    url: "https://www.instagram.com/p/DgZpl0SE3LA/",
    title: "Everyday inspiration",
  },
  {
    url: "https://www.instagram.com/reel/Df_giLPzgKy/",
    title: "Made for your home",
  },
];
const ArrowLink = ({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) => (
  <Link href={href} className={`text-link ${light ? "light-link" : ""}`}>
    {children}
    <ArrowUpRight size={16} />
  </Link>
);
export function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          src="/images/bedroom-hero.png"
          alt="Serene bedroom with a beautifully made bed"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-kicker">
            <span /> A MORE BEAUTIFUL WAY TO REST
          </p>
          <h1>
            MATTRESSES IN
            <br />
            <i>Karimnagar.</i>
          </h1>
          <p className="hero-copy">
            Discover comfort thoughtfully designed
            <br className="desktop-break" /> for the way you live.
          </p>
          <div className="hero-actions">
            <Link href="/mattresses" className="button button-gold">
              EXPLORE MATTRESSES <ArrowUpRight size={16} />
            </Link>
            <Link href="/about" className="button button-outline">
              DISCOVER OUR WORLD <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>
            SCROLL TO EXPLORE <ArrowDown size={15} />
          </span>
          <span>COMFORT THAT FEELS LIKE HOME</span>
        </div>
      </section>

      <section className="intro section-wrap">
        <div className="intro-label">
          <p className="eyebrow">A NOTE FROM MOTHERS NEST</p>
          <span className="gold-line" />
        </div>

        <div className="intro-note">
          <div className="note-content">
            <div className="note-heading">
              <span className="note-caption">A little reminder for you</span>

              <h2>
                Comfort is more than sleep.
                <br />
                <i>It’s the feeling of home.</i>
              </h2>
            </div>

            <div className="note-footer">
              <p>
                It’s the softness you sink into at the end of the day. The
                familiar feeling of being exactly where you belong. We believe
                comfort should be a beautiful part of every day.
              </p>

              <ArrowLink href="/about">DISCOVER OUR STORY</ArrowLink>
            </div>
          </div>

          <div className="note-illustration">
            <img
              src="/images/peacefulsleep.png"
              alt="A peaceful moment of restful sleep"
            />
          </div>
        </div>
      </section>

      <section className="collection section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">REST, REIMAGINED</p>
            <h2>
              Mattresses for <i>better nights.</i>
            </h2>
          </div>
          <div>
            <p>Considered comfort for every kind of sleeper.</p>
            <ArrowLink href="/mattresses">EXPLORE ALL MATTRESSES</ArrowLink>
          </div>
        </div>
        <div className="collection-grid">
          <Link href="/mattresses/orthopedic" className="feature-image">
            <Image
              src="/images/mattress-detail.png"
              alt="Detail of a quilted mattress"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            <div className="feature-overlay">
              <span>THE MATTRESS COLLECTION</span>
              <h3>
                Made for the
                <br />
                <i>way you rest.</i>
              </h3>
              <span className="round-arrow">
                <ArrowUpRight size={20} />
              </span>
            </div>
          </Link>
          <div className="collection-list">
            {mattresses.map((m, i) => (
              <Link href={`/mattresses/${m.slug}`} key={m.slug}>
                <span className="collection-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong>{m.title}</strong>
                  <small>{m.description}</small>
                </span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sofa-feature">
        <Image
          src="/images/sofa-room.png"
          alt="Inviting contemporary living room with an ivory sofa"
          fill
          sizes="100vw"
        />
        <div className="sofa-overlay" />
        <div className="sofa-content">
          <p className="eyebrow light-gold">THE ART OF LIVING</p>
          <h2>
            Sofas and furniture for
            <br />
            <i>Karimnagar homes.</i>
          </h2>
          <p>
            Made for slow mornings, long conversations and all the moments in
            between.
          </p>
          <Link href="/sofas-furniture" className="button button-outline">
            EXPLORE SOFAS & FURNITURE <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="craft section-wrap">
        <div className="craft-image">
          <Image
            src="/images/craftsmanship.png"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            alt="Illustrative image of upholstery craftsmanship"
          />
        </div>
        <div className="craft-copy">
          <p className="eyebrow">MADE WITH YOU IN MIND</p>
          <h2>
            Made around your space.
            <br />
            <i>Crafted around your vision.</i>
          </h2>
          <p>
            Some things feel right because they were made just for you. Let us
            help bring your idea of a beautiful, comfortable home to life.
          </p>
          <ArrowLink href="/custom-manufacturing">
            EXPLORE CUSTOM SOFAS
          </ArrowLink>
        </div>
      </section>
      <section className="values">
        <div className="section-wrap values-inner">
          <div>
            <p className="eyebrow light-gold">THE MOTHERS NEST EXPERIENCE</p>
            <h2>
              Thoughtful comfort,
              <br />
              <i>from our home to yours.</i>
            </h2>
          </div>
          <div className="values-list">
            <p>
              <span>01</span> A collection for every kind of sleeper
            </p>
            <p>
              <span>02</span> Sofas shaped around your space
            </p>
            <p>
              <span>03</span> Personal guidance at our factory outlet
            </p>
            <p>
              <span>04</span> Local delivery, subject to confirmation
            </p>
          </div>
        </div>
      </section>
      <section className="instagram-section section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A LITTLE EVERYDAY INSPIRATION</p>
            <h2>
              Inspired by comfort.
              <br />
              <i>Shared with love.</i>
            </h2>
          </div>
          <a
            className="text-link"
            href="https://www.instagram.com/mothers_nest_mattresses/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="https://thesvg.org/icons/instagram/default.svg"
              alt=""
              width="17"
              height="17"
            />{" "}
            FOLLOW US ON INSTAGRAM <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="insta-grid">
          {[
            ["/images/lifestyle.png", "A restful bedroom"],
            ["/images/sofa-room.png", "A welcoming living room"],
            ["/images/furniture.png", "A contemporary armchair"],
            ["/images/mattress-detail.png", "Quilted mattress detail"],
          ].map(([src, alt]) => (
            <div key={src}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <p className="eyebrow light-gold">YOUR COMFORT STORY STARTS HERE</p>
        <h2>
          Let comfort find its place
          <br />
          <i>in your home.</i>
        </h2>
        <p>We would love to welcome you in.</p>
        <div>
          <Link href="/book-now" className="button button-gold">
            BOOK YOUR VISIT <ArrowRight size={16} />
          </Link>
          <Link href="/mattresses" className="button button-outline">
            EXPLORE COLLECTIONS <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mn-contact">
        {/* LEFT: LOCATION MAP */}
        <div className="mn-location">
          <p className="mn-eyebrow">FIND YOUR WAY TO COMFORT</p>
          <h2>Mattress showroom in Karimnagar</h2>

          <p className="mn-location-subtitle">
            <MapPin size={15} />
            Kithirampur, Karimnagar
          </p>

          <div className="mn-map">
            <iframe
              src="https://maps.google.com/maps?q=8-6-298%2C%20Kithirampur%2C%20Karimnagar%2C%20Telangana%20505001&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Mothers Nest Showroom Location"
            />
          </div>

          <a
            href="https://maps.app.goo.gl/811VipDsaMKiSqP3A"
            target="_blank"
            rel="noreferrer"
            className="mn-directions"
          >
            <Navigation size={16} />
            GET DIRECTIONS
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* RIGHT: CONTACT DETAILS */}
        <div className="mn-contact-info">
          <p className="mn-eyebrow">COME SAY HELLO</p>

          <h2>
            Better Sleep
            <span>Begins Here.</span>
          </h2>

          <p className="mn-contact-description">
            Experience comfort beyond the ordinary. Visit our showroom and
            discover mattresses thoughtfully crafted for the way you rest.
          </p>

          <div className="mn-address-block">
            <div className="mn-address-icon">
              <MapPin size={34} strokeWidth={1.5} />
            </div>

            <div className="mn-address-content">
              <span className="mn-detail-label">VISIT OUR SHOWROOM</span>

              <a
                href="https://share.google/FibENXT1b24EvC2qV"
                target="_blank"
                rel="noreferrer"
                className="mn-address-link"
              >
                8-6-298, Kithirampur, Karimnagar, Telangana 505001
                <span className="mn-view-link">
                  VIEW LOCATION <ArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </div>

          <div className="mn-contact-details">
            <a href="tel:+917799219666">
              <Phone size={19} />
              <span>+91 77992 19666</span>
            </a>

            <a href="mailto:info@mothersnest.com">
              <Mail size={19} />
              <span>info@mothersnest.com</span>
            </a>
          </div>
        </div>
      </section>
      <InstagramFeed posts={instagramPosts} />
    </main>
  );
}
