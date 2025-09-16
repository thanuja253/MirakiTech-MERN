import Footer from "@/components/footer/footer";
import TalkToUs from "@/components/talktous/talk";
import LegalDocument from "@/components/Terms/terms";
import Header from "@/components/header/header";


const Policy = () => {
  return (
    <>
      <Header />
      <div
        className="relative bg-cover text-center mt-[-140px] mb-0 transition-all duration-300 px-4"
        style={{
          backgroundImage: 'url("/images/privacypolicy/privacybanner.jpg")',
          transitionProperty: "background, border, border-radius, box-shadow",
          minHeight: "400px", // Tall banner
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: "265px", // Push heading further down
        }}
      >
        <h2
          className="text-white relative z-10"
          style={{
            fontFamily: '"Nunito Sans", Sans-serif',
            fontSize: "40px",
            fontWeight: 700,
            lineHeight: "37px",
          }}
        >
          Miraki Tech – Terms of Service
        </h2>
      </div>

      <LegalDocument />
      <TalkToUs />
      <Footer />
    </>
  );
};

export default Policy;
