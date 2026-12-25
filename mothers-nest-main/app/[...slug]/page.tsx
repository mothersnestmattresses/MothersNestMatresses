import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound as nextNotFound } from "next/navigation";
import {
  ArrowUpRight,
  Phone,
  MapPin,
  Mail,
  Navigation,
  Heart,
  Moon,
  House,
} from "lucide-react";
import { mattresses, pages, sofas } from "@/lib/content";
import InstagramFeed from "@/components/InstagramFeed";

type Props = {
  params: Promise<{ slug: string[] }>;
};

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

export function generateStaticParams() {
  return Object.keys(pages).map((path) => ({
    slug: path.split("/"),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug.join("/")];

  return page
    ? {
        title: `${page.title.replace(/[.!?]+$/, '')} | Mothers Nest Karimnagar`,
        description: `${page.intro} ${page.body}`.slice(0, 155),
        alternates: { canonical: `/${slug.join("/")}` },
        robots: { index: true, follow: true },
        openGraph: {
          title: `${page.title.replace(/[.!?]+$/, '')} | Mothers Nest Mattresses`,
          description: `${page.intro} ${page.body}`.slice(0, 200),
          url: `https://mothersnestmattresses.com/${slug.join("/")}`,
          siteName: "Mothers Nest Mattresses",
          locale: "en_IN",
          images: [page.image],
        },
      }
    : {};
}

export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = pages[path];

  if (!page) notFound();

  const isMattress = path === "mattresses";
  const isSofa = path === "sofas-furniture";
  const isProduct = slug.length > 1;
  const isContact = ["contact", "book-now"].includes(path);
  const isSocial = ["videos", "social-media"].includes(path);
  const showCollection = isMattress || isSofa;

  const wa = `https://wa.me/917799219666?text=${encodeURIComponent(
    `Hello Mothers Nest, I would like to enquire about ${page.title.replace(
      ".",
      "",
    )}.`,
  )}`;

  const collectionItems = isMattress ? mattresses : sofas;

  const reasons = [
    {
      icon: <Moon size={25} strokeWidth={1.4} />,
      number: "01",
      title: "Rest that feels right",
      description:
        "Your comfort is personal. Explore options that suit your preferred feel and everyday routine.",
    },
    {
      icon: <Heart size={25} strokeWidth={1.4} />,
      number: "02",
      title: "Thoughtful choices",
      description:
        "Take time to understand different materials, designs and details before choosing.",
    },
    {
      icon: <House size={25} strokeWidth={1.4} />,
      number: "03",
      title: "Made for your home",
      description:
        "From restful bedrooms to welcoming living spaces, find pieces that belong in your home.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#faf9f6] text-[#292922]">
      {/* INSTAGRAM EMBED SCRIPT */}
      {isSocial && (
        <Script
          src="https://www.instagram.com/embed.js"
          strategy="lazyOnload"
        />
      )}

      {/* 01 — HERO */}
      <section className="relative flex min-h-[620px] items-center bg-[#e9e5dc] md:min-h-[720px]">
        <Image
          src={page.image}
          alt="Mothers Nest comfort and lifestyle"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#171b17]/75 via-[#171b17]/35 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-12">
          <div className="max-w-3xl text-white">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.32em] text-[#e5c99a]">
              {page.eyebrow}
            </p>

            <h1 className="max-w-3xl text-5xl font-light leading-[1.12] tracking-tight md:text-7xl lg:text-8xl">
              {page.title}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg">
              {page.intro}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-[#d6bd91] px-7 py-4 text-xs font-semibold tracking-[0.12em] text-[#24291f] transition hover:bg-white"
              >
                DISCOVER YOUR COMFORT
                <ArrowUpRight size={17} />
              </a>

              <Link
                href="/book-now"
                className="inline-flex items-center gap-3 border border-white/70 px-7 py-4 text-xs font-semibold tracking-[0.12em] text-white transition hover:bg-white hover:text-[#25291f]"
              >
                VISIT OUR SHOWROOM
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-xs tracking-[0.25em] text-white/80 md:block">
          MOTHERS NEST · KARIMNAGAR
        </div>
      </section>

      {/* 02 — COMFORT, CONSIDERED FOR YOU */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:gap-20 md:px-12 md:py-32">
        <div>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#a48655]">
            A WARM WELCOME
          </p>

          <h2 className="text-4xl font-light leading-[1.2] tracking-tight md:text-6xl">
            Comfort,
            <br />
            considered
            <br />
            <span className="font-serif italic text-[#a48655]">for you.</span>
          </h2>

          <div className="mt-9 h-px w-20 bg-[#b69a6b]" />
        </div>

        <div className="max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#a48655]">
            MOTHERS NEST MATTRESSES
          </p>

          <p className="text-xl font-light leading-9 text-[#393a32] md:text-2xl">
            A home is made of little moments. And comfort makes each of them
            feel a little more special.
          </p>

          <p className="mt-6 text-sm leading-8 text-[#77766d] md:text-base">
            At Mothers Nest, we believe comfort is personal. It is found in the
            way you unwind, the spaces you share and the moments you make your
            own. From mattresses to sofas and furniture, we bring together
            thoughtful choices for the everyday spaces you love.
          </p>

          <Link
            href="/about"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#a48655] pb-2 text-xs font-semibold tracking-[0.15em] text-[#514b3d] hover:text-[#a48655]"
          >
            GET TO KNOW US
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* 03 — WHY COMFORT MATTERS */}
      <section className="bg-[#eeece5] px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a48655]">
                THE LITTLE THINGS MATTER
              </p>

              <h2 className="max-w-xl text-4xl font-light leading-tight md:text-6xl">
                Why comfort
                <br />
                <span className="font-serif italic text-[#a48655]">
                  matters.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-sm leading-8 text-[#77766d] md:text-base">
              The spaces around us shape the way we experience everyday life.
              Choosing what feels right can make those moments more enjoyable.
            </p>
          </div>

          <div className="grid gap-px bg-[#d9d5cb] md:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="bg-[#eeece5] px-7 py-10 md:px-10 md:py-14"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#a48655]">
                    {reason.number}
                  </span>
                  <span className="text-[#a48655]">{reason.icon}</span>
                </div>

                <h3 className="mt-12 text-2xl font-light">{reason.title}</h3>

                <p className="mt-5 text-sm leading-7 text-[#77766d]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — EXPLORE COLLECTION */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <h2 className="mb-5 text-3xl font-light leading-tight md:text-4xl">
          {page.eyebrow === "THE MATTRESS COLLECTION"
            ? "Explore mattress options at our Karimnagar showroom"
            : page.eyebrow === "THE SOFA COLLECTION"
              ? "Find a sofa for your home in Karimnagar"
              : page.eyebrow === "FURNITURE"
                ? "Furniture for everyday living"
                : page.eyebrow === "CUSTOM MANUFACTURING"
                  ? "Plan a sofa around your room"
                  : page.eyebrow === "THE BUYING GUIDE"
                    ? "What to consider before choosing a mattress"
                    : "Discover comfort at Mothers Nest Karimnagar"}
        </h2>
        <p className="max-w-4xl text-sm leading-8 text-[#77766d] md:text-base">{page.body}</p>
        {path === "blog" && <Link href="/mattress-buying-guide" className="mt-6 inline-flex border-b border-[#a48655] pb-1 text-sm">Read the mattress buying guide <ArrowUpRight size={16} className="ml-2" /></Link>}
        <div className="mt-7 flex flex-wrap gap-5 text-sm">
          <a href="tel:+917799219666" data-conversion="phone" className="border-b border-[#a48655] pb-1">Call +91 77992 19666</a>
          <a href="https://wa.me/917799219666" data-conversion="whatsapp" target="_blank" rel="noreferrer" className="border-b border-[#a48655] pb-1">Ask about availability on WhatsApp</a>
        </div>
      </section>

      {showCollection && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a48655]">
                DISCOVER WHAT FEELS RIGHT
              </p>

              <h2 className="text-4xl font-light leading-tight md:text-6xl">
                Explore our
                <br />
                <span className="font-serif italic text-[#a48655]">
                  collection.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#77766d]">
              Explore different styles, materials and designs. Our team is here
              to help you understand the options available.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {collectionItems.map((item, index) => (
              <Link
                href={`/${isMattress ? "mattresses" : "sofas-furniture"}/${item.slug}`}
                key={item.slug}
                className="group"
              >
                <div className="relative aspect-[4/4.5] overflow-hidden bg-[#e8e4db]">
                  <Image
                    src={
                      isMattress
                        ? index % 2
                          ? "/images/lifestyle.png"
                          : "/images/mattress-detail.png"
                        : index === 1
                          ? "/images/furniture.png"
                          : "/images/sofa-room.png"
                    }
                    alt={`${item.title} at Mothers Nest Karimnagar`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-70" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                    <span className="text-xs tracking-[0.18em]">
                      EXPLORE 0{index + 1}
                    </span>
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <h3 className="text-xl font-medium">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#77766d]">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="mt-1 shrink-0 text-[#a48655] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 05 — INSTAGRAM */}
      {isSocial && (
        <section className="bg-[#eeece5] px-6 py-24 md:px-12 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a48655]">
                  FOLLOW OUR JOURNEY
                </p>

                <h2 className="text-4xl font-light leading-tight md:text-6xl">
                  Everyday moments,
                  <br />
                  <span className="font-serif italic text-[#a48655]">
                    a little inspiration.
                  </span>
                </h2>
              </div>

              <div className="max-w-sm">
                <p className="text-sm leading-7 text-[#77766d]">
                  Discover our products, get inspired by beautiful spaces and
                  see more of the Mothers Nest story.
                </p>

                <a
                  href="https://www.instagram.com/mothers_nest_mattresses/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 border-b border-[#a48655] pb-2 text-xs font-semibold tracking-[0.12em]"
                >
                  FOLLOW US ON INSTAGRAM
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {instagramPosts.map((post, index) => (
                <article key={post.url} className="min-w-0 bg-white p-3">
                  <div className="mb-3 flex items-center justify-between px-2 py-2">
                    <div>
                      <p className="text-xs font-semibold">
                        @mothers_nest_mattresses
                      </p>
                      <p className="mt-1 text-xs text-[#99958b]">
                        {post.title}
                      </p>
                    </div>
                    <span className="text-xs text-[#a48655]">0{index + 1}</span>
                  </div>

                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={post.url}
                    data-instgrm-version="14"
                    style={{
                      background: "#ffffff",
                      border: 0,
                      borderRadius: 0,
                      margin: 0,
                      maxWidth: "100%",
                      minWidth: "100%",
                      padding: 0,
                      width: "100%",
                    }}
                  >
                    <a href={post.url} target="_blank" rel="noreferrer">
                      View on Instagram
                    </a>
                  </blockquote>

                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-between border-t border-[#e9e5dc] px-2 pt-4 text-xs font-semibold tracking-[0.1em]"
                  >
                    VIEW POST
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* GALLERY */}
      {path === "gallery" && (
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-20 sm:grid-cols-2 md:px-12">
          {[
            "/images/bedroom-hero.png",
            "/images/sofa-room.png",
            "/images/craftsmanship.png",
            "/images/furniture.png",
          ].map((src, index) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={src}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                alt={`Mothers Nest interiors ${index + 1}`}
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          ))}
        </section>
      )}

      {/* FAQ */}
      {path === "faq" && (
        <section className="mx-auto max-w-4xl px-6 py-24">
          {[
            [
              "Which mattress is right for me?",
              "The right mattress depends on your preferred feel, sleeping position and size. Visit us to explore the options in person.",
            ],
            [
              "Do you make customized sofas?",
              "Yes. Contact us to discuss your space, dimensions and preferred style.",
            ],
            [
              "Do you offer delivery?",
              "Local delivery may be available within approximately 30 km of Karimnagar, subject to confirmation.",
            ],
            [
              "What payment options are available?",
              "Ask our team about bank transfer and EMI availability and applicable terms.",
            ],
          ].map(([question, answer]) => (
            <details key={question} className="border-b border-[#dedbd2] py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg">
                {question}
                <span className="text-xl text-[#a48655]">+</span>
              </summary>
              <p className="mt-5 text-sm leading-8 text-[#77766d]">{answer}</p>
            </details>
          ))}
        </section>
      )}

      {/* PRODUCT DETAIL FEATURES */}
      {isProduct && page.features && (
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
          <p className="mb-8 text-xs font-semibold tracking-[0.2em] text-[#a48655]">
            A FEW THINGS TO CONSIDER
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {page.features.map((feature, index) => (
              <div key={feature} className="border-t border-[#d9d5cb] py-7">
                <span className="text-xs text-[#a48655]">0{index + 1}</span>
                <p className="mt-5 text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SHOWROOM INVITATION */}
      <section className="relative overflow-hidden bg-[#23352d] px-6 py-24 text-center text-white md:py-32">
        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="mb-6 text-xs font-semibold tracking-[0.3em] text-[#d6bd91]">
              A PERSONAL INVITATION
            </p>

            <h2 className="text-4xl font-light leading-tight md:text-6xl">
              Some things are
              <br />
              better experienced
              <br />
              <span className="font-serif italic text-[#d6bd91]">
                in person.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-center margin-top: 2  text-sm leading-8 text-white/70">
              Visit our Karimnagar showroom, explore our collections and take
              your time discovering what feels right for you. We would love to
              welcome you.
            </p>

            <Link
              href="/book-now"
              className="mt-10 inline-flex w-fit items-center gap-3 bg-[#23352d] px-8 py-4 text-xs font-semibold tracking-[0.13em] !text-white transition-colors duration-300 hover:bg-[#a48655] hover:!text-black"
            >
              PLAN YOUR SHOWROOM VISIT
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SHOWROOM AND CONTACT */}
      <section className="grid bg-[#f7f5f0] md:grid-cols-2">
        <div className="px-6 py-16 md:px-12 md:py-24">
          <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[#a48655]">
            FIND YOUR WAY TO COMFORT
          </p>

          <h2 className="text-4xl font-light md:text-5xl">
            Visit our
            <br />
            <span className="font-serif italic text-[#a48655]">showroom.</span>
          </h2>

          <p className="mt-5 flex items-center gap-2 text-sm text-[#77766d]">
            <MapPin size={17} />
            Kithirampur, Karimnagar
          </p>

          <div className="relative mt-9 h-[330px] overflow-hidden bg-[#e8e4db]">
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
            className="mt-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.15em] text-[#514b3d]"
          >
            <Navigation size={16} />
            GET DIRECTIONS
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="flex flex-col justify-center bg-[#eeece5] px-6 py-16 md:px-16 md:py-24">
          <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-[#a48655]">
            COME SAY HELLO
          </p>

          <h2 className="text-4xl font-light leading-tight md:text-5xl">
            Better days
            <br />
            begin with
            <br />
            <span className="font-serif italic text-[#a48655]">
              feeling at home.
            </span>
          </h2>

          <p className="mt-7 max-w-md text-sm leading-8 text-[#77766d]">
            Whether you are exploring mattresses, looking for a new sofa or
            planning a home refresh, our team is happy to help you discover the
            possibilities.
          </p>

          <div className="mt-10 space-y-7 border-t border-[#d8d3c8] pt-8">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 shrink-0 text-[#a48655]" size={20} />
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.15em]">
                  VISIT OUR SHOWROOM
                </p>
                <a
                  href="https://maps.app.goo.gl/811VipDsaMKiSqP3A"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm leading-7 text-[#77766d] hover:text-[#a48655]"
                >
                  # 8-6-298, Kithirampur, Karimnagar, Telangana 505001
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 shrink-0 text-[#a48655]" size={20} />
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.15em]">
                  CALL OUR TEAM
                </p>
                <div className="space-y-2 text-sm text-[#77766d]">
                  <a
                    href="tel:+917799219666"
                    className="block hover:text-[#a48655]"
                  >
                    +91 77992 19666
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-1 shrink-0 text-[#a48655]" size={20} />
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.15em]">
                  EMAIL US
                </p>
                <a
                  href="mailto:info@mothersnest.com"
                  className="text-sm text-[#77766d] hover:text-[#a48655]"
                >
                  info@mothersnest.com
                </a>
              </div>
            </div>
          </div>

          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex w-fit items-center gap-3 bg-[#23352d] px-8 py-4 text-xs font-semibold tracking-[0.13em] !text-white transition-colors duration-300 hover:bg-[#a48655] hover:!text-black"
          >
            TALK TO OUR TEAM
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <InstagramFeed posts={instagramPosts} />
    </main>
  );
}

function notFound(): never {
  nextNotFound();
}
