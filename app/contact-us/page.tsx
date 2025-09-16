import Header from '@/components/header/header';
import Footer from '@/components/footer/footer';
import ContactForm from '@/components/ContactForm';

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="py-12 md:py-16 lg:py-20">
        <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
          <h1
            className="mb-8 text-black"
            style={{
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '36px',
              fontWeight: 800,
              lineHeight: '1.2',
            }}
          >
            Contact Us
          </h1>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}


