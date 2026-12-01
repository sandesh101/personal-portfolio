import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrowserFrame } from "@/components/DeviceFrames";
import { MiniFooter } from "@/components/Footers";
import { outlineLink, SimpleHeader } from "@/components/SimpleHeader";
import { ThemeToggle } from "@/components/ThemeToggle";
import { formatDate } from "@/lib/outbox";
import {
  EMAIL,
  ext,
  NAJIK_DATE,
  NAJIK_LIVE,
  NAJIK_PATH,
  SERVICES_PATH,
  SITE_URL,
} from "@/lib/site";

const NAJIK_URL = "https://najikservices.com/";
const title = "Najik Services: home service marketplace case study";
const description =
  "How Sandesh Rimal helped build Najik Services, a marketplace that connects people in the Kathmandu Valley with nearby plumbers, carpenters and more.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Sandesh Rimal` },
  description,
  alternates: { canonical: NAJIK_PATH },
  // Stays out of search until the case study is published.
  robots: NAJIK_LIVE ? undefined : { index: false },
  openGraph: {
    type: "article",
    siteName: "Sandesh Rimal",
    url: NAJIK_PATH,
    title,
    description,
    publishedTime: NAJIK_DATE,
    authors: ["Sandesh Rimal"],
    images: ["/work/preview-najik.webp"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/work/preview-najik.webp"] },
};

const meta = [
  ["Role", "Full-stack developer (Flutter and NestJS)"],
  ["Team", "A small product team"],
  ["Project", "In-house company product"],
  ["Status", "Platform live; mobile app publishing soon"],
  ["Area", "Kathmandu, Lalitpur, Bhaktapur and Chandragiri"],
  ["Stack", "Flutter, Bloc, NestJS, PostgreSQL, RabbitMQ, Firebase push, SMS, OpenStreetMap, Better Auth"],
];

const steps = [
  ["Request", "Someone describes the job and where they are."],
  ["Broadcast", "The request goes out to providers nearby."],
  ["Accept", "A provider accepts, and the job is assigned to them."],
  ["Visit", "The provider comes to the home and does the work."],
  ["Payment", "The customer pays the provider directly."],
];

const faqs = [
  {
    q: "What is Najik Services?",
    a: "Najik Services is a marketplace for everyday home, office and vehicle jobs in the Kathmandu Valley. It connects people who need a plumber, electrician, carpenter or similar with providers nearby. Najik (नजिक) means near in Nepali.",
  },
  {
    q: "Which areas does Najik cover?",
    a: "Kathmandu, Lalitpur, Bhaktapur and Chandragiri.",
  },
  {
    q: "Who built Najik Services?",
    a: "It is an in-house company product. Sandesh Rimal worked on it as a full-stack developer, in a small product team.",
  },
];

const url = `${SITE_URL}${NAJIK_PATH}`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      datePublished: NAJIK_DATE,
      image: `${SITE_URL}/work/preview-najik.webp`,
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
      about: { "@type": "Organization", name: "Najik Services", alternateName: ["Najik", "नजिक"], url: NAJIK_URL },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Najik Services case study", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const appShots = [
  ["portal", "Choosing a role", "Najik app screen offering service seeker, service provider and affiliator"],
  ["home", "Home", "Najik app home screen with a search bar and popular service categories"],
  ["plumbing", "Describing a job", "Najik app plumbing request screen listing common issues and a description box"],
];

const section = "border-t border-line py-[clamp(48px,7vw,96px)]";
const h2 = "mt-3 text-[clamp(28px,3.2vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]";
const body = "mt-5 max-w-[680px] text-[18px] leading-[1.65]";

/** All shots are 2560 x 1600 (a 1280px window at 2x). */
function Shot({ src, alt, caption, priority }: { src: string; alt: string; caption: string; priority?: boolean }) {
  return (
    <figure>
      <BrowserFrame label="najikservices.com">
        <Image src={src} alt={alt} width={2560} height={1600} priority={priority} className="block h-auto w-full" />
      </BrowserFrame>
      <figcaption className="mono-label mt-4">{caption}</figcaption>
    </figure>
  );
}

export default function NajikCaseStudy() {
  return (
    <>
      <SimpleHeader>
        <ThemeToggle />
        <Link href="/#work" className={outlineLink}>
          ← All work
        </Link>
      </SimpleHeader>

      <main id="main">
        <article>
          <header className="pt-[clamp(32px,5vw,72px)] pb-[clamp(40px,5vw,72px)]">
            <div className="wrap">
              {!NAJIK_LIVE && (
                <p className="mono-label mb-6">Draft · not published</p>
              )}
              <p className="mono-label">
                Case study · By Sandesh Rimal · <time dateTime={NAJIK_DATE}>{formatDate(NAJIK_DATE)}</time>
              </p>
              <h1 className="mt-3 max-w-[18ch] text-[clamp(38px,5vw,72px)] leading-[1.02] font-semibold tracking-[-0.035em]">
                Najik Services: finding help that is nearby
              </h1>
              <p className={body}>
                A marketplace for everyday jobs in the Kathmandu Valley. When a tap leaks or a door
                needs a carpenter, Najik (नजिक, &ldquo;near&rdquo;) helps people find someone close
                by who can do it.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={NAJIK_URL} {...ext(NAJIK_URL)} className="btn btn-solid">
                  Visit Najik Services ↗
                </a>
              </div>
              <dl className="mt-10 grid border-t border-ink sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
                {meta.map(([k, v]) => (
                  <div key={k} className="border-b border-line py-4">
                    <dt className="mono-label">{k}</dt>
                    <dd className="mt-1 text-[15px]">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10">
                <Shot src="/work/najik-home.webp" priority caption="Describe the job and where you are" alt="Najik Services homepage with a form to describe a job, set a location and ask for a call back" />
              </div>
            </div>
          </header>

          <section aria-labelledby="problem" className={section}>
            <div className="wrap">
              <p className="mono-label">01 — The problem</p>
              <h2 id="problem" className={h2}>Everyday jobs, no easy way to find someone</h2>
              <p className={body}>
                Leaks, wiring faults, broken doors and dead appliances happen in every home and
                office. The hard part is rarely the repair. It is finding someone who does that work,
                can get there soon and can be trusted.
              </p>
              <p className={body}>
                Najik puts customers and providers in one place, with 28 service categories ranging
                from plumbing and electrical work to vehicle repair and scrap collection.
              </p>
            </div>
          </section>

          <section aria-labelledby="flow" className={`${section} bg-fill`}>
            <div className="wrap">
              <p className="mono-label">02 — How it works</p>
              <h2 id="flow" className={h2}>One job, from request to payment</h2>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {steps.map(([name, text], i) => (
                  <li key={name} className="rounded-md border border-line bg-bg p-5">
                    <p className="mono-label">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-[20px] font-medium">{name}</h3>
                    <p className="mt-2 text-[15px] text-muted">{text}</p>
                  </li>
                ))}
              </ol>
              <p className={body}>
                People stay in the loop. A customer can also ask for a call back on the website, and
                every provider gets a phone call from Najik before receiving any work.
              </p>
            </div>
          </section>

          <section aria-labelledby="role" className={section}>
            <div className="wrap">
              <p className="mono-label">03 — My role</p>
              <h2 id="role" className={h2}>Building the app and the backend</h2>
              <p className={body}>
                A senior colleague started the first version. I continued the work from there on the
                Flutter mobile app and the NestJS backend, as part of a small product team.
              </p>
            </div>
          </section>

          <section aria-labelledby="app" className={`${section} bg-fill`}>
            <div className="wrap">
              <p className="mono-label">04 — The mobile app</p>
              <h2 id="app" className={h2}>From sign-up to a service request</h2>
              <p className={body}>
                The app opens in English or Nepali. People choose to enter as a service seeker, a
                service provider or an affiliator who manages a team of providers, and verify their
                phone number with a code. A seeker then picks a service, chooses the issue or
                describes it, and sends the request.
              </p>
              <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-3">
                {appShots.map(([name, caption, alt]) => (
                  <figure key={name} className="mx-auto w-full max-w-[280px]">
                    <div className="overflow-hidden rounded-[2rem] border-[7px] border-[#0b0b0c] bg-[#0b0b0c]">
                      <Image
                        src={`/work/najik-app-${name}.webp`}
                        alt={alt}
                        width={960}
                        height={2142}
                        sizes="280px"
                        className="block h-auto w-full rounded-[1.6rem]"
                      />
                    </div>
                    <figcaption className="mono-label mt-4 text-center">{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="matching" className={section}>
            <div className="wrap">
              <p className="mono-label">05 — The hardest part</p>
              <h2 id="matching" className={h2}>Matching a request to a nearby provider</h2>
              <p className={body}>
                Ride-hailing apps face the same kind of problem: two sides that have to meet, and
                distance matters. A good match does that type of work, is close to the customer and
                is willing to take the job now. Missing any one of the three means no visit.
              </p>
              <p className={body}>
                Najik uses OpenStreetMap for location. A request is not pushed onto one chosen
                person. It is broadcast to nearby providers and assigned when one accepts, so the
                provider decides whether to take the job.
              </p>
            </div>
          </section>

          <section aria-labelledby="faq" className={section}>
            <div className="wrap">
              <p className="mono-label">06 — FAQ</p>
              <h2 id="faq" className={h2}>Questions about Najik</h2>
              <div className="mt-8 max-w-[760px] border-t border-ink">
                {faqs.map((f) => (
                  <div key={f.q} className="border-b border-line py-6">
                    <h3 className="text-[20px] font-medium">{f.q}</h3>
                    <p className="mt-2 text-[16px] text-muted">{f.a}</p>
                  </div>
                ))}
              </div>
              <p className={body}>
                Building a marketplace or booking app? Read about{" "}
                <Link href={SERVICES_PATH} className="underline underline-offset-4">
                  mobile app development in Nepal
                </Link>{" "}
                or{" "}
                <Link href="/#contact" className="underline underline-offset-4">
                  get in touch
                </Link>
                .
              </p>
            </div>
          </section>
        </article>
      </main>

      <MiniFooter links={[{ label: EMAIL, href: `mailto:${EMAIL}` }]} />
      {NAJIK_LIVE && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      )}
    </>
  );
}
