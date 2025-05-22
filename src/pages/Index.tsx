
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import AiFeatureSection from "@/components/home/AiFeatureSection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <FeaturedProducts />
      <AiFeatureSection />
    </Layout>
  );
};

export default Index;
