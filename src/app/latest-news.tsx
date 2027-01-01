"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./latest-news.module.css";

type NewsMedia = { src: string; alt: string; kind: "image" | "video"; poster?: string; fit?: "contain"; crop?: "award-feature" };
export type NewsArticle = { id: string; title: string; date: string; dateLabel: string; body: ReactNode; media: [NewsMedia, ...NewsMedia[]] };

// Keep articles newest first. Add media in its intended playback order.
const articles: NewsArticle[] = [{
  id: "fetch-holiday-wind-down",
  title: "Winding Down for the Holidays with Fetch",
  date: "2027-01-01",
  dateLabel: "January 1, 2027",
  body: <>
    <p>As Fetch winds down for the holidays, we&apos;re sharing a little more of what makes this neighborhood spot special: market finds to pick up, fresh favorites from the deli, and plenty of holiday cheer.</p>
    <p>Our latest Fetch promos bring it all together, from pantry treats and ready-to-enjoy meals to a cozy coffee bar, cookie decorating, and festive lights. Take a look around and enjoy a few warm moments from the season.</p>
    <p><Link href="/work/fetch-market-launch#latest-from-fetch">See the latest from Fetch</Link></p>
  </>,
  media: [
    { kind: "image", src: "/work/fetch/promos/autumn-comfort-food.jpg", alt: "An overnight oats bowl topped with shredded carrot beside an autumn pumpkin at Fetch", fit: "contain" },
    { kind: "image", src: "/work/fetch/promos/holiday-cookie-decorating.jpg", alt: "Gingerbread cookies with colorful candies and red, white, and green sprinkles at Fetch", fit: "contain" },
    { kind: "image", src: "/work/fetch/promos/holiday-breakfast-sandwich.jpg", alt: "An egg breakfast sandwich with Fetch's holiday wreath and coffee bar behind it", fit: "contain" },
  ],
}, {
  id: "impact-awards-2026",
  title: "Kay Pickett named Young Professional of the Year",
  date: "2026-12-03",
  dateLabel: "December 3, 2026",
  body: <>
    <p>We&apos;re proud to share that Jackson Magazine named Whimsy&apos;s Kay Pickett Young Professional of the Year at the 2026 Impact Awards. Michigan Works! Southeast championed the award, and Kay also received a State of Michigan Special Tribute at the ceremony.</p>
    <p>Through Whimsy and her work at Jackson Crossing Mall, Kay has helped local businesses get in front of new customers and brought families together for events like the Jackson County Student Art Show. Congratulations, Kay, and congratulations to all of this year&apos;s honorees!</p>
    <p><a href="https://www.flipsnack.com/EEDAA966AED/december-2026" target="_blank" rel="noopener noreferrer">Read the December issue of Jackson Magazine</a> · <a href="https://www.jacksonmagazine.com/awards/impact-awards/" target="_blank" rel="noopener noreferrer">About the Impact Awards</a></p>
  </>,
  media: [
    { kind: "image", src: "/impact-awards-2026/kay-jackson-magazine-backdrop.webp", alt: "Kay Pickett holding her Impact Award and State of Michigan tribute in front of the Jackson Magazine backdrop", fit: "contain" },
    { kind: "video", src: "/impact-awards-2026/k-acceptance-speech.mp4", alt: "Kay Pickett's acceptance speech at the 2026 Impact Awards", poster: "/impact-awards-2026/ceremony-poster.webp", fit: "contain" },
    { kind: "image", src: "/impact-awards-2026/kay-impact-awards-group.webp", alt: "Kay Pickett with a group at the Impact Awards in front of the Jackson Magazine backdrop", fit: "contain" },
    { kind: "image", src: "/impact-awards-2026/kay-impact-awards-podium.webp", alt: "Kay Pickett speaking at the podium during the Impact Awards ceremony", fit: "contain" },
    { kind: "image", src: "/impact-awards-2026/kay-and-guests.webp", alt: "Kay Pickett with guests holding her award and State of Michigan tribute", fit: "contain" },
    { kind: "image", src: "/impact-awards-2026/award-recipients.webp", alt: "2026 Impact Awards recipients in front of the Jackson Magazine backdrop", fit: "contain" },
    { kind: "image", src: "/impact-awards-2026/jackson-magazine-feature.webp", alt: "Kay Pickett with her dog in Jackson Magazine’s Young Professional of the Year feature", crop: "award-feature" },
  ],
}, {
  id: "off-the-clock-lomar-2026-10-28",
  title: "Inside Lomar Machine & Tool",
  date: "2026-10-28",
  dateLabel: "October 28, 2026",
  body: <>
    <p>Whimsy had a wonderful evening attending Off the Clock with the Jackson County Chamber of Commerce at Lomar Machine &amp; Tool! It was a great opportunity to connect with our community and learn more about an incredible local business.</p>
    <p>The Lomar team was so welcoming, the facility tour was both informative and impressive, and we even had the pleasure of meeting their founder, Jim! Thank you for being such a wonderful host. We loved getting to see the amazing work happening right here in Jackson County!</p>
  </>,
  media: [
    { kind: "image", src: "/Lomar%20jackson.jpg", alt: "Community members connecting at Off the Clock inside Lomar Machine & Tool" },
    { kind: "image", src: "/lomar%20jackson%202.jpg", alt: "Guests gathered around tables at the Lomar Machine & Tool Off the Clock event" },
  ],
}, {
  id: "experience-jackson-2026-10-19",
  title: "Jackson Crossing Gets the Spotlight",
  date: "2026-10-19",
  dateLabel: "October 19, 2026",
  body: <>
    <p><a href="https://www.linkedin.com/company/experience-jacksonmi/" target="_blank" rel="noopener noreferrer"><strong>Experience Jackson</strong></a> just dropped a feature on what we&apos;ve accomplished over the years at The Jackson Crossing Mall! It covers details on our events, the rebranding of the mall, and my work with its manager Jane Flores.</p>
    <blockquote className={styles.quote}>
      <p>“We hope all the work says, ‘We&apos;re here for you’ and that Jackson Crossing is here for the betterment of the community.</p>
      <p>We love what we do.”</p>
    </blockquote>
    <p>—Kay Pickett, Media, Marketing and Events, Jackson Crossing</p>
    <p>See the full article here: <a href="https://www.experiencejackson.com/jackson-crossing/" target="_blank" rel="noopener noreferrer">https://www.experiencejackson.com/jackson-crossing/</a></p>
  </>,
  media: [{ kind: "image", src: "/experience%20jackson%20photo.jpg", alt: "Kay Pickett and Jane Flores at the Jackson Crossing carousel" }],
}, {
  id: "wake-up-jackson-2026-10-08",
  title: "Whimsy Takes the Mic at Wake Up Jackson",
  date: "2026-10-08",
  dateLabel: "October 8, 2026",
  body: <>
    <p>Had a great morning speaking with the <a href="https://www.linkedin.com/company/jackson-county-chamber-of-commerce-mi-/" target="_blank" rel="noopener noreferrer"><strong>Jackson County Chamber of Commerce</strong></a> at &quot;Wake Up Jackson&quot; on behalf of The Jackson Crossing Mall and our non-profit highlight <a href="https://www.linkedin.com/company/cascadeshumanesociety/" target="_blank" rel="noopener noreferrer"><strong>Cascades Humane Society</strong></a>! We got to discuss our work creating an event space at Jackson Crossing Mall, hosting the Jackson County Student Art show, and more!</p>
    <p>We&apos;re so proud to share the amazing things we’ve accomplished in these halls over the years. Thank you to our community and our wonderful hosts this morning!</p>
  </>,
  media: [
    { kind: "video", src: "/work/Wake%20Up%20Jackson%20video.mp4", alt: "Speaking at Wake Up Jackson", poster: "/work/Wake%20Up%20Jackson%201.jpg" },
    ...[1, 2, 3].map(number => ({ kind: "image" as const, src: `/work/Wake%20Up%20Jackson%20${number}.jpg`, alt: `Wake Up Jackson community gathering, photo ${number}` })),
  ],
}];

function ArticleMedia({ media, paused, onManualChange }: { media: NewsArticle["media"]; paused: boolean; onManualChange: () => void }) {
  const [index, setIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [ready, setReady] = useState<Set<number>>(() => new Set([0]));
  const [hasAdvanced, setHasAdvanced] = useState(false);
  const current = media[index];
  const currentReady = ready.has(index);

  function changeMedia(next: number) {
    setPreviousIndex(index);
    setIndex(next);
  }

  useEffect(() => {
    if (paused || media.length < 2 || current.kind === "video" || !currentReady) return;
    const timer = window.setTimeout(() => {
      setHasAdvanced(true);
      setPreviousIndex(index);
      setIndex((index + 1) % media.length);
    }, hasAdvanced ? 8000 : 5000);
    return () => window.clearTimeout(timer);
  }, [current.kind, index, hasAdvanced, media.length, paused, currentReady]);

  function advanceVideo() {
    if (paused || media.length < 2) return;
    setHasAdvanced(true);
    changeMedia((index + 1) % media.length);
  }

  function navigate(direction: number) {
    onManualChange();
    changeMedia((index + direction + media.length) % media.length);
  }

  return <div className={styles.media} role="group" aria-label="Article photos and video">
    <div className={styles.frame}>
      {media.map((item, slideIndex) => {
        const active = slideIndex === index;
        const outgoing = slideIndex === previousIndex;
        const entering = active && previousIndex !== null;
        return <div key={item.src} hidden={!active && !outgoing} aria-hidden={!active} inert={!active}
          className={`${styles.slide} ${outgoing ? styles.outgoing : ""} ${entering ? ready.has(index) ? styles.entering : styles.waiting : ""}`}
          onAnimationEnd={() => { if (active) setPreviousIndex(null); }}>
          {item.kind === "video"
            ? (active || outgoing) && <video src={item.src} poster={item.poster} style={{ objectFit: item.fit }} aria-label={item.alt} autoPlay={active} muted playsInline controls={active} preload="auto"
                ref={element => { if (element && !active) element.pause(); }}
                onLoadedData={() => setReady(values => new Set(values).add(slideIndex))} onEnded={active ? advanceVideo : undefined} />
            : <div className={item.crop ? styles.awardFeatureCrop : undefined}>
                <div className={item.crop ? styles.awardFeatureImage : styles.imageFrame}>
                  <Image src={item.src} alt={item.alt} fill style={{ objectFit: item.fit }} loading="eager" sizes="(max-width: 760px) calc(100vw - 56px), 50vw"
                    onLoad={() => setReady(values => new Set(values).add(slideIndex))} />
                </div>
              </div>}
        </div>;
      })}
      {media.length > 1 && <>
        <button type="button" disabled={previousIndex !== null} className={`${styles.mediaArrow} ${styles.previous}`} aria-label="Previous image or video" onClick={() => navigate(-1)}><ChevronLeft aria-hidden="true" /></button>
        <button type="button" disabled={previousIndex !== null} className={`${styles.mediaArrow} ${styles.next}`} aria-label="Next image or video" onClick={() => navigate(1)}><ChevronRight aria-hidden="true" /></button>
      </>}
    </div>
    {media.length > 1 && <p className={styles.mediaCount}>{index + 1} / {media.length}</p>}
  </div>;
}

export function LatestNews({ items = articles }: { items?: NewsArticle[] }) {
  const [articleIndex, setArticleIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const article = items[articleIndex];
  if (!article) return null;

  return <section className={`${styles.section} shell`} aria-labelledby="latest-news-heading">
    <header className={styles.header}>
      <h2 id="latest-news-heading">The Latest from Whimsy</h2>
      <span className={styles.titleSeparator} aria-hidden="true">–</span>
      <h3 className={styles.articleTitle}>{article.title}</h3>
      <time dateTime={article.date} aria-label={article.dateLabel}>
        <span className={styles.fullDate}>{article.dateLabel}</span>
        <span className={styles.shortDate}>{new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).formatToParts(new Date(`${article.date}T00:00:00Z`)).map(part => part.type === "month" ? `${part.value}.` : part.value).join("")}</span>
      </time>
    </header>
    <div className={styles.content}>
      <ArticleMedia key={article.id} media={article.media} paused={rotationPaused} onManualChange={() => setRotationPaused(true)} />
      <div className={styles.copy}>{article.body}</div>
    </div>
    {items.length > 1 && <nav className={styles.articleNav} aria-label="Latest articles">
      <button type="button" disabled={articleIndex === 0} onClick={() => setArticleIndex(index => index - 1)}><ChevronLeft aria-hidden="true" /> More recent article</button>
      <button type="button" disabled={articleIndex === items.length - 1} onClick={() => setArticleIndex(index => index + 1)}>Previous article <ChevronRight aria-hidden="true" /></button>
    </nav>}
  </section>;
}
