import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { ArchiveStory } from "./archive-stories";
import dimensions from "./archive-images.json";
import { fetchPromoGroups, type FetchPromo } from "./fetch-promos";
import { MobileHeadingText, ProjectCallToAction, ProjectHeader } from "./project-framing";
import styles from "./fetch-project.module.css";

type Photo = { src: string; caption: string; width: number; height: number };

function photo(src: string, caption: string, width = 4000, height = 3000): Photo {
  return { src, caption, width, height };
}

const photos = {
  sandwiches: photo("/caprese.jpg", "Caprese sandwiches, with Cowboy Club sandwiches behind them."),
  outside: photo("/fetch%20outside.jpg", "Fetch Market & Deli’s downtown Brooklyn storefront, with a balloon-framed entrance."),
  pastries: photo("/ham%20and%20cheddar%20spankies.jpg", "Ham-and-cheddar Spankies pastries, ready to share."),
  vegetables: photo("/veggies.jpg", "Fresh vegetables with roasted garlic and feta-buttermilk dips."),
  esquites: photo("/esquites.jpg", "Esquites corn dip, served with chips and crackers.", 3000, 4000),
  brownies: photo("/brownies.jpg", "Chocolate ganache brownies."),
  coconut: photo("/mouse.jpg", "Toasted coconut and lime mousse."),
  strawberry: photo("/strawberry%20mouse.jpg", "Strawberry cheesecake mousse."),
  crowdOutside: photo("/crowd%20outside%20fetch.jpg", "Guests gathering outside Fetch’s balloon-framed entrance."),
  apartmentFood: photo("/fetch%20food%20apartment%202.jpg", "Guests gathering around Fetch’s food spread in an apartment kitchen."),
  crowdInside: photo("/20260821_161121.jpg", "Guests mingling inside the building during the event."),
  crew: photo("/work/fetch/crew.webp", "The Fetch crew sharing a smile behind the counter.", 1080, 647),
  crowd: photo("/work/fetch/crowd.webp", "Guests filling the room for the Fetch gathering.", 1080, 810),
  samples: photo("/work/fetch/samples-and-crowd.webp", "Guests chatting and sampling food around the kitchen island.", 1080, 810),
  apartmentGathering: photo("/work/fetch/food-in-apartment.webp", "Food and conversation in the apartment kitchen.", 1600, 1200),
  cowboyClub: photo("/work/fetch/cowboy-club.webp", "Cowboy Club sandwiches stacked on a serving stand.", 1200, 1600),
  cheeseAndFruit: photo("/work/fetch/cheese-and-fruit.webp", "Cheese, berries, crackers, and folded meats ready to share.", 1200, 1600),
  cheesePlatter: photo("/work/fetch/cheese-platter.webp", "A colorful platter of cheeses, meats, crackers, fruit, and pickles.", 982, 1600),
  fruits: photo("/work/fetch/fruits.webp", "Fruit and grazing platters arranged alongside fresh flowers.", 1365, 768),
  meats: photo("/work/fetch/meats.webp", "Sliced meats and accompaniments on the grazing table.", 1372, 780),
  olives: photo("/work/fetch/olives.webp", "A close-up of mixed olives beside strawberries and sliced meats.", 1388, 781),
  platter: photo("/work/fetch/platter.webp", "Olives, berries, cheese, and crackers fill a generous grazing platter.", 1200, 1600),
};

function archivePhoto([id, caption]: [string, string]): Photo {
  return { src: `/work/archive/${id}.jpg`, caption, ...dimensions[id as keyof typeof dimensions] };
}

function FetchPhoto({ item, preload = false, className = "" }: { item: Photo; preload?: boolean; className?: string }) {
  return <figure className={`${styles.photo} ${className}`}>
    <div className={styles.photoFrame}>
      <Image src={item.src} alt={item.caption} width={item.width} height={item.height} preload={preload} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 660px" />
    </div>
    <figcaption>{item.caption}</figcaption>
  </figure>;
}

// Proportional widths keep the full images at the same height within each row.
function promoWidths(items: FetchPromo[], rowCounts: number[], gap: number) {
  let start = 0;
  return rowCounts.flatMap(count => {
    const row = items.slice(start, start + count);
    start += count;
    const totalRatio = row.reduce((total, item) => total + item.width / item.height, 0);
    return row.map(item => `calc((100% - ${(count - 1) * gap}px) * ${item.width / item.height / totalRatio})`);
  });
}

export default function FetchProject({ story, title }: { story: ArchiveStory; title: string }) {
  return <main data-project="fetch-market-launch" className={`case-page shell ${styles.page}`}>
    <Link className="back-link" href="/work">← All work</Link>
    <ProjectHeader title={title} description={story.summary} mobileTitleLines={["Fetch Market", "Launch"]} mobileTitleSize="min(64px, 10.5cqw)" />

    <section id="latest-from-fetch" className={styles.latest} aria-labelledby="fetch-latest-title">
      <header className={styles.sectionHeader}>
        <p className={styles.kicker}>Fresh from the neighborhood</p>
        <h2 id="fetch-latest-title">The latest from Fetch</h2>
        <p>Step inside Fetch Market &amp; Deli in downtown Brooklyn, where fresh lunches, stocked shelves, and small seasonal details all have a place in the story. This latest collection starts with the deli, takes a look through the market, and finishes with the treats and decorations that give the shop its holiday feel.</p>
        <p>Colorful salads and stacked sandwiches sit alongside pantry finds, cold drinks, and a coffee bar dressed for the season. Together, these photographs offer a closer look at what you can pick up, bring to the table, or enjoy during a visit, and at the welcoming details around it.</p>
      </header>
      {fetchPromoGroups.map(group => {
        const desktopWidths = promoWidths(group.photos, group.desktopRows, 24);
        const tabletWidths = promoWidths(group.photos, group.tabletRows, 20);
        return <section key={group.id} id={group.id} className={styles.promoCategory} aria-labelledby={`${group.id}-title`}>
        <header className={styles.promoHeader}>
          <h3 id={`${group.id}-title`}>{group.title}</h3>
          <p>{group.description}</p>
        </header>
        <div className={styles.promoGrid}>
          {group.photos.map((item, index) => <figure key={item.src} className={styles.promoPhoto} style={{
            "--photo-width": desktopWidths[index],
            "--tablet-photo-width": tabletWidths[index],
            "--photo-ratio": item.width / item.height,
          } as CSSProperties}>
            <Image src={item.src} alt={item.caption} width={item.width} height={item.height} sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1100px) 50vw, 33vw" />
            <figcaption>{item.caption}</figcaption>
          </figure>)}
        </div>
      </section>;
      })}
    </section>

    <section className={styles.storyBridge} aria-labelledby="fetch-story-bridge-title">
      <p className={styles.kicker}>Behind the latest</p>
      <h2 id="fetch-story-bridge-title">Back to where it began.</h2>
      <p>The shelves, dishes, and seasonal details above are the latest chapter. Our work with Fetch began before the doors opened, helping introduce a new downtown Brooklyn destination through consulting, launch messaging, and photography. Here is how that first chapter came together.</p>
    </section>

    <section className={styles.opening} aria-labelledby="fetch-project-title">
      <div className={styles.openingCopy}>
        <p className={styles.kicker}>The initial campaign</p>
        <h2 id="fetch-project-title">{Array.isArray(story.heading) ? story.heading.join(" ") : story.heading}</h2>
        {story.introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <ul className={styles.services}>{story.services.map(service => <li key={service}>{service}</li>)}</ul>
        <p><a className="button" href="https://www.facebook.com/profile.php?id=61582852973420" target="_blank" rel="noopener noreferrer" aria-label="Visit Fetch on Facebook (opens in a new tab)">Visit Fetch on Facebook ↗</a></p>
      </div>
      <FetchPhoto item={photos.sandwiches} />
    </section>

    <section className={styles.place} aria-labelledby="fetch-place-title">
      <FetchPhoto item={photos.outside} />
      <div>
        <p className={styles.kicker}>The place</p>
        <h2 id="fetch-place-title">A familiar corner.<br />A new reason to stop.</h2>
        <p>The brick building, Fetch sign, and balloon-framed entrance connect the food to a recognizable downtown Brooklyn location. A photograph of the storefront helps people picture where their next visit could begin.</p>
        <p>Paired with the food photography, it gives the story both a destination and a reason to go: a place to find sandwiches, savory bites, and something sweet.</p>
      </div>
    </section>

    <section className={styles.event} aria-labelledby="fetch-event-title">
      <header className={styles.sectionHeader}>
        <p className={styles.kicker}>The gathering</p>
        <h2 id="fetch-event-title">From the sidewalk to the table.</h2>
        <p>The gathering stretched from the balloon-framed entrance to conversations inside, with Fetch’s food laid out in an apartment kitchen.</p>
      </header>
      <div className={styles.eventGrid}>
        <FetchPhoto item={photos.crew} />
        <FetchPhoto item={photos.crowd} />
        <FetchPhoto item={photos.samples} />
        <FetchPhoto item={photos.crowdOutside} />
        <FetchPhoto item={photos.apartmentFood} />
        <FetchPhoto item={photos.crowdInside} />
      </div>
      <div className={styles.gatheringFeature}>
        <FetchPhoto item={photos.apartmentGathering} />
      </div>
    </section>

    <section className={styles.savory} aria-labelledby="fetch-savory-title">
      <header className={styles.sectionHeader}>
        <p className={styles.kicker}>From the kitchen</p>
        <h2 id="fetch-savory-title">Sandwiches are just the beginning.</h2>
        <p>The Caprese and Cowboy Club sandwiches introduce the spread. Ham-and-cheddar Spankies pastries, colorful vegetables with dips, and esquites corn dip show the variety alongside them. These photographs give each dish room to be noticed.</p>
      </header>
      <div className={styles.savoryGrid}>
        <FetchPhoto item={photos.pastries} />
        <FetchPhoto item={photos.vegetables} />
        <FetchPhoto item={photos.esquites} className={styles.portrait} />
      </div>
    </section>

    <section className={styles.spread} aria-labelledby="fetch-spread-title">
      <header className={styles.sectionHeader}>
        <p className={styles.kicker}>Made to share</p>
        <h2 id="fetch-spread-title">A closer look at the spread.</h2>
        <p>Stacked Cowboy Club sandwiches, generous grazing platters, and fresh fruit bring the table into focus. From a bowl of olives to the full arrangement, the details give guests plenty to explore.</p>
      </header>
      <div className={styles.platterGrid}>
        {[photos.cowboyClub, photos.cheeseAndFruit, photos.cheesePlatter, photos.platter].map(item => <FetchPhoto key={item.src} item={item} />)}
      </div>
      <div className={styles.detailGrid}>
        {[photos.fruits, photos.meats, photos.olives].map(item => <FetchPhoto key={item.src} item={item} />)}
      </div>
    </section>

    <section className={styles.sweets} aria-labelledby="fetch-sweets-title">
      <header className={styles.sectionHeader}>
        <p className={styles.kicker}>Something sweet</p>
        <h2 id="fetch-sweets-title"><MobileHeadingText lines={["Finish with something", "worth remembering."]} /></h2>
        <p>Chocolate ganache brownies, toasted coconut and lime mousse, and strawberry cheesecake mousse complete the picture. Close-up photographs make the textures, colors, and presentation part of the invitation.</p>
      </header>
      <div className={styles.sweetsGrid}>
        <FetchPhoto item={photos.coconut} />
        <FetchPhoto item={photos.brownies} />
        <FetchPhoto item={photos.strawberry} />
      </div>
    </section>

    <section className={styles.launch} aria-labelledby="fetch-launch-title">
      <header className={styles.sectionHeader}>
        <p className={styles.kicker}>The launch story</p>
        <h2 id="fetch-launch-title">Build familiarity before the first visit.</h2>
        <p>The earlier campaign introduced Chef Gretchen, known locally for her work at Atlas, and the plans for fresh foods, local goods, and specialty market finds. These photographs and announcements trace that work before the doors opened.</p>
      </header>
      {story.sections.map((section, index) => <section className={styles.archiveChapter} key={section.kicker}>
        <header className={styles.archiveHeader}>
          <h3>{index === 0 ? <MobileHeadingText lines={["A historic spot,", "with something new on the way."]} size="min(28px, 5.2cqw)" /> : section.title}</h3>
          <div>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </header>
        <div className={`${styles.archiveGrid} ${index === 1 ? styles.partners : ""}`}>
          {(index === 0 ? [story.hero, ...section.images] : section.images).map(item => <FetchPhoto key={item[0]} item={archivePhoto(item)} />)}
        </div>
      </section>)}
    </section>

    <section className={styles.takeaway} aria-labelledby="fetch-takeaway-title">
      <h2 id="fetch-takeaway-title">Make the business easier to discover.</h2>
      <p>For Fetch, a connected set of food, storefront, event, and partnership photographs gives the launch story useful material to share. For future visitors, it answers simple questions: what looks good, where to find it, and who is behind it. The result is a more concrete invitation to get to know a local business.</p>
    </section>

    <ProjectCallToAction />
  </main>;
}
