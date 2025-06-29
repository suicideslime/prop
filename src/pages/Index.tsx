import HeroBanner from "@/components/HeroBanner";
import HowItWorks from "@/components/HowItWorks";
import FeaturedProperties from "@/components/FeaturedProperties";
import FaqSection from "@/components/FaqSection";
import { featuredProperties } from "@/data/mockData";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroBanner />
      <HowItWorks />
      <FeaturedProperties properties={featuredProperties} />
      <FaqSection />
    </div>
  );
};

export default Index;
