"use client";
import Header from '@/components/header/header';
import Footer from '@/components/footer/footer';
import WhyChoose from '@/components/ai/whychoose';
import Reasons from '@/components/ai/Reasons';
import SuccessStoriesAI from '@/components/ai/SuccessStoriesAI';

export default function PredectiveAnalytics() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* Predictive Analytics Banner with overlay text */}
      <div className="w-full">
        <div
          className="relative h-[420px] md:h-[520px] lg:h-[600px]"
          style={{
            backgroundImage: 'url(https://cdn.mirakitech.com/ai-services/predictive-analytics/predictive-banner.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-2 md:px-4">
              <p
                style={{
                  color: '#FFFFFFF2',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '21px',
                  fontWeight: 700,
                }}
              >
                Home / Services / AI & ML / Predictive Analytics
              </p>
              <h1
                style={{
                  color: '#FFFFFFF2',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '21px',
                  fontWeight: 700,
                  marginTop: '14px',
                }}
              >
                Predictive Analytics
              </h1>
              <p
                style={{
                  color: '#FFFFFFF2',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '21px',
                  fontWeight: 600,
                  lineHeight: '29px',
                  marginTop: '14px',
                }}
              >
                Do away with 'what-ifs,' confidently predict market trends, and boost your market share rapidly
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-2">
          {/* Full-width Heading spanning across content and image */}
          <h1
            style={{
              color: 'var(--e-global-color-e07f46b)',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '36px',
              fontWeight: 700,
              lineHeight: '54px',
              marginBottom: '28px'
            }}
          >
            See the future of your business today and confidently navigate to tomorrow with
            MirakiTech's Predictive Analytics!
          </h1>

          <div className="flex items-center gap-16">
            {/* Left Column - Text Content */}
            <div className="flex-1 max-w-2xl flex flex-col justify-center">
              
              {/* Description Paragraph */}
              <p 
                style={{
                  color: '#49454F',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  marginBottom: '30px',
                  lineHeight: '1.6'
                }}
              >
                Our Corporate Social Responsibility (CSR) initiatives strive to bring lasting, positive changes to the society in which we live. From promoting sustainability in several sectors to encouraging quality education and supporting the underprivileged – we are committed to giving back to the communities that protect, support, and inspire us. With our strategic partnerships with different organizations, we aim to empower individuals, drive innovation, and build a better future for all.
              </p>
              
              {/* Benefits List */}
              <div className="space-y-6 mt-3">
                {/* Benefit 1 */}
                <div className="flex items-center gap-5 flex-nowrap">
                  <img src="https://mirakitech.com/wp-content/uploads//2025/04/Group.svg" alt="Satisfied" width={38} height={38} />
                  <span 
                    style={{
                      marginBottom: 0,
                      color: '#000000',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '20px',
                      fontWeight: 500,
                      lineHeight: '37px'
                    }}
                  >
                    Satisfied Customers with hyper-personalized experiences
                  </span>
                </div>
                
                {/* Benefit 2 */}
                <div className="flex items-center gap-5 flex-nowrap">
                  <img src="https://mirakitech.com/wp-content/uploads//2025/04/icons71.svg" alt="Sales Boost" width={38} height={38} />
                  <span 
                    style={{
                      marginBottom: 0,
                      color: '#000000',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '20px',
                      fontWeight: 500,
                      lineHeight: '37px'
                    }}
                  >
                    Sales Boost with personalized offers
                  </span>
                </div>
                
                {/* Benefit 3 */}
                <div className="flex items-center gap-5 flex-nowrap">
                  <img src="https://mirakitech.com/wp-content/uploads//2025/04/Group-1.svg" alt="Cost Reduction" width={38} height={38} />
                  <span 
                    style={{
                      marginBottom: 0,
                      color: '#000000',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '20px',
                      fontWeight: 500,
                      lineHeight: '37px'
                    }}
                  >
                    Cost Reduction with Demand forecasting
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Digital Graphic */}
            <div className="flex-shrink-0">
              <div 
                style={{
                  width: '605px',
                  height: '412px',
                  borderRadius: '16px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)'
                }}
              >
                <img
                  src="https://cdn.mirakitech.com/ai-services/predictive-analytics/predictive-analytics.png"
                  alt="Predictive Analytics"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Reasons />
      <WhyChoose />
      <SuccessStoriesAI />
      <Footer />
    </div>
  );
}


