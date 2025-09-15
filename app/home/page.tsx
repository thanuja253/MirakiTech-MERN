import Header from '@/components/header/header';
import Footer from '@/components/footer/footer';
import HeroBanner from '@/components/home/HeroBanner';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import SuccessStories from '@/components/home/SuccessStories';
import Awards from '@/components/home/Awards';
import Resources from '@/components/home/Resources';
import OurClient from '@/components/home/OurClient';
import RecentHappenings from '@/components/home/RecentHappenings';
import Recognitions from '@/components/home/Recognitions';
import Testimonial from '@/components/home/testimonials';
import TalkToUs from '@/components/talktous/talk';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroBanner />
      
      <WhyChooseUs />
      <Recognitions/>
      <SuccessStories />
      <OurClient />
      <Testimonial/>
     
     
      
     
      <Awards />
     
    
      <RecentHappenings />
      <Resources />
      <TalkToUs/>
      
      <Footer />
    </div>
  );
}


