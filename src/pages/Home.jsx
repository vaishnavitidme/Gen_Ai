import Hero from '@/components/home/Hero';
import CategoryGrid from '@/components/home/CategoryGrid';
import FeaturedBooks from '@/components/home/FeaturedBooks';
import AiPromo from '@/components/home/AiPromo';
import WhyBookNest from '@/components/home/WhyBookNest';
import SellPromo from '@/components/home/SellPromo';

export default function Home() {
  return (
    <div className="bg-background">
      <Hero />
      <CategoryGrid />
      <FeaturedBooks />
      <AiPromo />
      <WhyBookNest />
      <SellPromo />
    </div>
  );
}