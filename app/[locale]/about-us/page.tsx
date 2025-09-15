import AboutUsIntro from '@/components/AboutUs/AboutUsIntro';
import MissionVisionSection from '@/components/AboutUs/MissionVisionSection';
import StatsSection from '@/components/AboutUs/StatsSection';
import ValuesSection from '@/components/AboutUs/ValuesSection';
import Footer from '@/components/footer/footer';
import Header from '@/components/header/header';
import TalkToUs from '@/components/talktous/talk';
import AwardsShowcase from '@/components/AboutUs/AwardsShowcase';
import HistoryTimeline from '@/components/AboutUs/HistoryTimeline';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen">
      <Header/>
      {/* Banner Section with Background */}
      <div 
        className="relative h-[800px] flex flex-col justify-center"
        style={{
          backgroundImage: 'url(		https://cdn.mirakitech.com/about/about/about-banner.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full" style={{ marginTop: '-160px' }}>
          {/* Breadcrumb */}
          <div className="mb-6">
            <p 
              className="text-white"
              style={{
                color: '#FFFFFFF2',
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '21px',
                fontWeight: 700
              
              }}
            >
              Home / About Us
            </p>
          </div>
          
          {/* Main Heading */}
          <div>
            <h1 
              className="text-white leading-tight"
              style={{
                color: '#FFFFFF',
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '40px',
             
                lineHeight: '55px'
              }}
            >
              We're a passionate community of problem-solvers,<br/>
              solving your most complex tech challenges with<br/>
              unparalleled creativity and dedication!
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div 
        className="relative"
        style={{
          marginTop: '0px',
          paddingTop: '40px',
          zIndex: 9
        }}
      >
        
        <AboutUsIntro />
      <MissionVisionSection />
       <ValuesSection />
       <HistoryTimeline />
      <StatsSection /> 
      <AwardsShowcase />
    
      <TalkToUs />
        <Footer />
      </div>
    </div>
  );
}






     
     
   
