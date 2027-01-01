import Link from "next/link";
import { articles } from "../blog/articles";
import SlidingTitle from "@/components/slider/SlidingTitle";
import { weddingPageData } from "./components/pageData";
import Curated from "./components/Curated";
import Faq from "./components/Faq";
import VideoBanner from "@/components/Banner/VideoBanner";
import Intro from "./components/Intro";
import Venue from "./components/Venue";
import WinterWeddings from "./components/WinterWeddings";

function WeddingsPage() {
  return (
    <main>
      <VideoBanner {...weddingPageData.banner} />
      <Intro {...weddingPageData.introData} />
      <SlidingTitle items={weddingPageData.highlightData.items} />
      <Venue {...weddingPageData.venueData} />
      <Curated {...weddingPageData.curatedData} />
      <WinterWeddings />
      <Faq {...weddingPageData.faqData} />
      <section className="max_width py-8">
        <h2 className="font-primary text-3xl">Wedding planning guides</h2>
        <ul className="mt-4 grid gap-3">{articles.filter(article => article.category === "weddings").map(article => <li key={article.slug}><Link className="text-secondary underline" href={"/blog/" + article.slug}>{article.title}</Link></li>)}</ul>
        <p className="mt-6 text-dark">Planning a corporate event instead? See our <Link className="text-secondary underline" href="/corporate-offsites">corporate offsites and conferences</Link>.</p>
      </section>
    </main>
  );
}

export default WeddingsPage;
