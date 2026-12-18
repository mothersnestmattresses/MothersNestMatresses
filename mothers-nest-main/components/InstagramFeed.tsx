"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

type InstagramPost = {
  url: string;
  title: string;
};

export default function InstagramFeed({ posts }: { posts: InstagramPost[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = posts.length;

  // Scroll to a specific card.
  const goTo = useCallback(
    (index: number, smooth = true) => {
      const track = trackRef.current;
      if (!track || total === 0) return;

      const nextIndex = (index + total) % total;
      const cards = track.querySelectorAll<HTMLElement>(
        "[data-instagram-card]",
      );
      const card = cards[nextIndex];

      if (!card) return;

      indexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      const left =
        card.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;

      track.scrollTo({
        left,
        behavior: smooth ? "smooth" : "instant",
      });
    },
    [total],
  );

  const next = useCallback(() => {
    goTo(indexRef.current + 1);
  }, [goTo]);

  const previous = useCallback(() => {
    goTo(indexRef.current - 1);
  }, [goTo]);

  // Automatic movement. Uses a ref so it never relies on stale state.
  useEffect(() => {
    if (paused || total <= 1) return;

    timerRef.current = setInterval(() => {
      goTo(indexRef.current + 1);
    }, 4000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [paused, total, goTo]);

  // Keep dots and controls in sync with manual scrolling.
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    scrollTimeout.current = setTimeout(() => {
      const cards = track.querySelectorAll<HTMLElement>(
        "[data-instagram-card]",
      );

      if (!cards.length) return;

      const trackLeft = track.getBoundingClientRect().left;
      let nearestIndex = 0;
      let nearestDistance = Infinity;

      cards.forEach((card, index) => {
        const distance = Math.abs(
          card.getBoundingClientRect().left - trackLeft,
        );

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      indexRef.current = nearestIndex;
      setActiveIndex(nearestIndex);
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  if (!total) return null;

  return (
    <section className="overflow-hidden bg-[#faf9f6] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Heading and controllers */}
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-[#a48655]">
              FOLLOW OUR JOURNEY
            </p>

            <h2 className="font-serif text-3xl text-[#23352d] md:text-5xl">
              Life at Mothers Nest
            </h2>

            <a
              href="https://www.instagram.com/mothers_nest_mattresses/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-xs tracking-wider text-[#a48655] hover:text-[#23352d]"
            >
              @mothers_nest_mattresses
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous card"
              className="flex h-11 w-11 items-center justify-center border border-[#23352d]/20 text-[#23352d] transition hover:bg-[#23352d] hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next card"
              className="flex h-11 w-11 items-center justify-center border border-[#23352d]/20 text-[#23352d] transition hover:bg-[#23352d] hover:text-white"
            >
              <ArrowRight size={18} />
            </button>
          </div> */}
        </div>

        {/* Carousel track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="relative flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {posts.map((post, index) => (
            <article
              key={post.url}
              data-instagram-card
              className="w-[min(350px,80vw)] flex-none snap-start"
            >
              <div className="overflow-hidden bg-white">
                <iframe
                  src={`${post.url.replace(/\/+$/, "")}/embed/`}
                  title={post.title}
                  className="block w-full"
                  height="480"
                  loading={index < 2 ? "eager" : "lazy"}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <p className="mt-3 text-xs tracking-wider text-[#23352d]">
                {post.title}
              </p>
            </article>
          ))}
        </div>

        {/* Navigation dots */}
      </div>
    </section>
  );
}
