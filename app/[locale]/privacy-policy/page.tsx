import LegalDocument from "@/components/privacy/privacy";

const Policy = () => {
  return (
    <>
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
            fontSize: "54px",
            fontWeight: 700,
            lineHeight: "37px",
          }}
        >
          MirakiTech – Privacy Policy
        </h2>
      </div>

      <LegalDocument />
    </>
  );
};

export default Policy;
