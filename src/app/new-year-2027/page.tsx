import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "../blog/articles";
import { Fragment } from "react";
import { FiCalendar, FiDownload, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { contacts } from "@/utils/constant";
import { NEW_YEAR_WHATSAPP_TEXT } from "@/utils/season";
import NewYearForm from "@/components/newYear/NewYearForm";
import { programme } from "./programme";
import styles from "./new-year.module.css";

const heroImage = "/gallery/Property/IMG-20241212-WA0023.jpg";
const pdfPath = "/itineraries/new-year-2026-27.pdf";
const phone = contacts.phone[0];
const callHref = `tel:${phone.replace(/\s/g, "")}`;
const whatsappHref = `https://wa.me/${contacts.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(NEW_YEAR_WHATSAPP_TEXT)}`;

export const metadata: Metadata = {
  title: "New Year 2027 Package in Jim Corbett | Corbett The Grand",
  description: "Explore the three-day New Year programme in Ramnagar, from the Punjabi dhol welcome on 30 December to the gala on New Year’s Eve and breakfast on 1 January.",
  alternates: { canonical: "https://corbettthegrand.com/new-year-2027" },
  openGraph: {
    title: "New Year at the Grand",
    description: "30 December 2026 – 1 January 2027 · Corbett The Grand, Ramnagar",
    images: [{ url: `https://corbettthegrand.com${heroImage}`, alt: "Corbett The Grand at dusk" }],
  },
  ...(process.env.VERCEL_ENV === "preview" && { robots: { index: false, follow: false } }),
};

const extensions = [
  ["Reception", "9 or 111"],
  ["Housekeeping", "222"],
  ["Room service", "333"],
  ["Spa services", "129"],
];

export default function NewYearPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="new-year-title">
        <Image src={heroImage} alt="Garden paths and thatched cottages at Corbett The Grand at dusk" fill sizes="100vw" preload className={styles.heroImage} />
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.location}><FiMapPin aria-hidden="true" /> Ramnagar, Uttarakhand</p>
            <h1 id="new-year-title">New Year 2027<br />in Jim Corbett</h1>
            <p className={styles.heroDates}><FiCalendar aria-hidden="true" /><span><time dateTime="2026-12-30">30 December 2026</time> – <time dateTime="2027-01-01">1 January 2027</time></span></p>
            <p className={styles.intro}>A New Year’s Eve party with a live band, DJ, gala buffet dinner and midnight cake cutting, plus Kumaoni dance and a children’s carnival at Corbett The Grand, Ramnagar.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={whatsappHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Get rates on WhatsApp</a>
              <a className={styles.outline} href={callHref}><FiPhone aria-hidden="true" /> Call reservations</a>
            </div>
            <a className={styles.programmeLink} href="#itinerary">See the full programme</a>
          </div>
          <div id="enquire" className={styles.heroForm}>
            <NewYearForm />
          </div>
        </div>
      </section>

      <section className={styles.itinerary} aria-labelledby="itinerary-title" id="itinerary">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="itinerary-title">The celebration itinerary</h2>
            <a className={styles.pdfLink} href={pdfPath} download="Corbett-The-Grand-New-Year-Itinerary-2026-27.pdf">
              <FiDownload aria-hidden="true" /> Download itinerary <span>(PDF)</span>
            </a>
          </div>
          <fieldset className={styles.picker}>
            <legend className="sr-only">Choose an itinerary date</legend>
            {programme.map((day, index) => (
              <Fragment key={day.date}>
                <input
                  className={styles.dayControl}
                  type="radio"
                  name="itinerary-date"
                  value={day.date}
                  id={`select-${day.date}`}
                  aria-controls={`programme-${day.date}`}
                  defaultChecked={index === 0}
                />
                <label className={styles.dayTab} htmlFor={`select-${day.date}`}>
                  <time dateTime={day.date}>{day.dateLabel}</time>
                  <span>{day.weekday}</span>
                </label>
                <section
                  className={styles.dayPanel}
                  id={`programme-${day.date}`}
                  aria-labelledby={`title-${day.date}`}
                >
                  <div className={styles.dayCard}>
                    <Image src={day.image} alt={day.imageAlt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 34vw, 390px" className={styles.dayImage} />
                    <div className={styles.imageCaption}>
                      <p>{day.weekday} · <time dateTime={day.date}>{day.dateLabel} {day.date.slice(0, 4)}</time></p>
                      <h3 id={`title-${day.date}`}>{day.title}</h3>
                    </div>
                  </div>
                  <ol className={styles.events} aria-label={`Events on ${day.dateLabel}`}>
                    {day.events.map((event) => (
                      <li key={event.time} className={styles.event}>
                        <span className={styles.eventTime}>{event.time}</span>
                        <div>
                          <p className={styles.eventTitle}>{event.title}</p>
                          <p className={styles.eventDetail}>{event.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              </Fragment>
            ))}
          </fieldset>
          <p className={styles.note}>All times are local. Closing times and venues may change in line with government guidelines.</p>
        </div>
      </section>

      <section className={styles.container} aria-labelledby="guides-heading">
        <h2 id="guides-heading" className="font-primary text-3xl">New Year guides</h2>
        <ul className="my-6 mb-12 grid gap-4">
          {articles.filter(article => article.category === "new-year").map(article => <li key={article.slug}><Link className="font-semibold text-secondary underline underline-offset-4" href={"/blog/" + article.slug}>{article.title}</Link></li>)}
        </ul>
      </section>
      <section className={styles.guestInfo} aria-labelledby="guest-info-title">
        <div className={styles.container}>
          <h2 id="guest-info-title">During your stay</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoBlock}>
              <h3>In-house activities</h3>
              <dl className={styles.activities}>
                <dt>Swimming pool</dt>
                <dd>09:00–17:30. Proper swimwear is required.</dd>
                <dt>Playground</dt>
                <dd>Cricket, badminton and volleyball.</dd>
              </dl>
            </div>
            <div className={styles.infoBlock}>
              <h3>In-room extensions</h3>
              <dl className={styles.extensions}>
                {extensions.map(([name, number]) => <div key={name}><dt>{name}</dt><dd>{number}</dd></div>)}
              </dl>
            </div>
            <div className={styles.infoBlock}>
              <h3>Stay enquiries</h3>
              <a className={styles.contactPhone} href={callHref}>{phone}</a>
              <a className={styles.whatsapp} href={whatsappHref} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
              <a className={styles.directions} href={contacts.addresses[0].addressUrl} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true" /> Get directions to the resort</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
