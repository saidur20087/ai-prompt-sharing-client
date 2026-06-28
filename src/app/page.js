import Banner from "@/components/Banner";
import WhyChooseUs from "@/components/WhyChooseUs";
import HomePage from "./home/page";
import FeaturedPrompts from "@/components/FeaturedPrompts";




export default function Home() {
  return (
    <div>
      <Banner />
      <HomePage />
      <FeaturedPrompts />
       <WhyChooseUs />
          
    </div>
  );
}
