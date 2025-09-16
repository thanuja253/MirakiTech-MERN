import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import LegalDocument from "@/components/privacy/privacy";
import TalkToUs from "@/components/talktous/talk";


const Policy = () => {
  return (
    <>
      <div
       
        className="relative bg-cover bg-center text-center mt-[-140px] mb-0 transition-all duration-300 px-4"
        style={{
          backgroundImage: 'url("/images/privacypolicy/privacybanner.jpg")',
          transitionProperty: "background, border, border-radius, box-shadow",
          minHeight: "clamp(260px, 70vw, 400px)",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: "clamp(140px, 40vw, 265px)",
        }}
      >
          <Header/>
        {/* overlay for readability on mobile */}
        <div className="absolute inset-0 bg-black/20"></div>

        <h2
          className="text-white relative z-10 mt-12 md:mt-0"
          style={{
            fontFamily: '"Nunito Sans", Sans-serif',
            fontSize: "clamp(24px, 5.2vw, 54px)",
            fontWeight: 700,
            lineHeight: "1.2",
          }}
        >
          MirakiTech – Privacy Policy
        </h2>
      </div>

      <LegalDocument />
      <TalkToUs/>
      <Footer/>
    </>
  );
};

export default Policy;
