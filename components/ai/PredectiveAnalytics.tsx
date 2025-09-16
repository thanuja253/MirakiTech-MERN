"use client";
import Header from '@/components/header/header';
import Footer from '@/components/footer/footer';
import WhyChoose from '@/components/ai/whychoose';
import Reasons from '@/components/ai/Reasons';
import SuccessStoriesAI from '@/components/ai/SuccessStoriesAI';
import Resources from './Insights';
import services from '@/data/services.json';
import PAHeaderBanner from '@/components/ai/PAHeaderBanner';
import PAIntro from '@/components/ai/PAIntro';

export default function PredectiveAnalytics() {
  const content: any = (services as any)["predictive-analytics"] || {};
  return (
    <div className="min-h-screen">
      <Header />
      {/* Predictive Analytics Banner with overlay text */}
      <PAHeaderBanner
        image={content?.banner?.image || 'https://cdn.mirakitech.com/ai-services/predictive-analytics/predictive-banner.png'}
        breadcrumb={content?.banner?.breadcrumb || 'Home / Services / AI & ML / Predictive Analytics'}
        title={content?.banner?.title || 'Predictive Analytics'}
        subtitleLine1={content?.banner?.subtitleLine1 || "Do away with 'what-ifs,' confidently predict market trends, and boost"}
        subtitleLine2={content?.banner?.subtitleLine2 || 'your market share rapidly'}
      />
      
      {/* Intro Section extracted as component */}
      <PAIntro />

      <Reasons />
      <WhyChoose />
      <SuccessStoriesAI />
      <Resources />
      <Footer />
    </div>
  );
}


