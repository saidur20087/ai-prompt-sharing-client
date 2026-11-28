import Banner from "@/components/Banner";
import FeaturedPrompts from "@/components/FeaturedPrompts";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import TopCreators from "@/components/home/TopCreators";
import Reviews from "@/components/home/Reviews";
import Categories from "@/components/home/Categories";
import FaqCta from "@/components/home/FaqCta";

export default function Home() {
  return (
    <>
      <Banner />
      <FeaturedPrompts />
      <WhyChooseUs />
      <HowItWorks />
      <TopCreators />
      <Reviews />
      <Categories />
      <FaqCta />
    </>
  );
}
