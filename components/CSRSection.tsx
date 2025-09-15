import Image from 'next/image';

export default function CSRSection() {
  return (
    <div className="flex items-center justify-center h-[490px] bg-white px-2 py-8">
      <div className="flex items-center gap-16 max-w-7xl">
        {/* Left Column - Image */}
        <div className="flex-shrink-0">
          <img
            src="https://cdn.mirakitech.com/about/csr/csr-hope.png"
            alt="Diverse hands reaching up together"
            style={{
              height: '390px',
              maxWidth: '100%',
              border: 'none',
              borderRadius: 0,
              boxShadow: 'none',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Right Column - Text Content */}
        <div className="flex-1 max-w-2xl flex flex-col justify-text">
          <h1 
            style={{
              color: '#000000',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '37px',
              fontWeight: 700,
              textTransform: 'capitalize',
              lineHeight: '47px'
            }}
          >
            Giving Back, Moving Forward,<br />
            Bringing A Difference & Creating Hope!
          </h1>
          
          <div style={{ marginBottom: '20px' }}></div>
          
          <p 
            style={{
              color: '#49454F',
              fontFamily: '"Nunito Sans",',
              fontSize: '18px',
              fontWeight: 400
            }}
          >
            Our Corporate Social Responsibility (CSR) initiatives strive to bring lasting, positive changes to the society in which we live. From promoting sustainability in several sectors to encouraging quality education and supporting the underprivileged – we are committed to giving back to the communities that protect, support, and inspire us. With our strategic partnerships with different organizations, we aim to empower individuals, drive innovation, and build a better future for all.
          </p>
        </div>
      </div>
    </div>
  );
}
