
      
import CSRSection from '@/components/CSRSection';
import Footer from '@/components/footer/footer';
import Header from '@/components/header/header';
import MomentsOfImpact from '@/components/MomentsOfImpact';
import TalkToUs from '@/components/talktous/talk';

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header/>
      {/* Banner Section with Background */}
      <div 
        className="relative h-[910px] flex flex-col justify-center"
        style={{
          backgroundImage: 'url(	https://cdn.mirakitech.com/about/csr/csr-banner.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-2 w-full" style={{ marginTop: '-160px' }}>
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
              Home / CSR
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
             
                lineHeight: '67px'
              }}
            >
              Giving Back, Moving Forward, Bringing<br/>
              A Difference & Creating Hope!
             
            </h1>
          </div>
        </div>
      </div>

      {/* Contact Form Section - Overlapping the banner */}
      <div 
        className="relative"
        style={{
          marginTop: '-180px',
          zIndex: 9
        }}
      >
        
        <CSRSection />
        <MomentsOfImpact />
        <TalkToUs />
        <Footer />
      </div>
    </div>
  );
}


