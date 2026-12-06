import Link from "next/link";
import SlidingTitle from "@/components/slider/SlidingTitle";
import { homePageData } from "./components/pageData";
import Intro from "./components/Intro";
import Nearby from "./components/Nearby";
import TestimonialSection from "./components/TestimonialSection";
import Wedding from "./components/Wedding";
import BannerWithVideo from "@/components/Banner/BannerWithVideo";
import Experiences from "./components/Experiences";

function HomePage() {
  return (
    <main>
      <BannerWithVideo {...homePageData.bannerData} />
      <aside className="bg-secondary px-5 py-4 text-center text-white">
        <Link className="font-semibold underline underline-offset-4" href="/new-year-2027">New Year in Jim Corbett · Explore the 30 December–1 January celebration</Link>
      </aside>
      <Intro {...homePageData.introData} />
      <SlidingTitle items={homePageData.highlightData.items} />
      <Experiences {...homePageData.experiencesData} />
      <Wedding {...homePageData.wedding} />
      <Nearby {...homePageData.nearbyData} />
      <TestimonialSection {...homePageData.testimonialData} />
    </main>
  );
}

export default HomePage;
