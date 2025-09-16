"use client";
import React from "react";

type Reason = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const defaultReasons: Reason[] = [
  {
    id: 1,
    title: "Best-in-breed Solutions",
    description:
      "Cutting-edge methodologies and strategic partnership with top analytics solution brands.",
    icon: (
      <img src="https://cdn.mirakitech.com/ai-services/predictive-analytics/buld-ico.svg" alt="Best-in-breed" width={60} height={60} />
    ),
  },
  {
    id: 2,
    title: "Actionable Intelligence",
    description: "Data-driven recommendations that fuel smarter business decisions",
    icon: (
      <img src="https://cdn.mirakitech.com/ai-services/predictive-analytics/huai-ico.svg" alt="Actionable Intelligence" width={60} height={60} />
    ),
  },
  {
    id: 3,
    title: "Unbeatable Expertise",
    description: "Professionals with deep industry knowledge and advanced AI skills",
    icon: (
      <img src="https://cdn.mirakitech.com/ai-services/predictive-analytics/handstar-ico.svg" alt="Unbeatable Expertise" width={60} height={60} />
    ),
  },
  {
    id: 4,
    title: "Trusted Partnerships",
    description: "Long-term collaborations delivering measurable outcomes",
    icon: (
      <img src="https://cdn.mirakitech.com/ai-services/predictive-analytics/handsk-ico.svg" alt="Trusted Partnerships" width={60} height={60} />
    ),
  },
];

type ReasonsProps = {
  data?: {
    heading?: string;
    cards?: Array<{ title: string; description: string; icon: string }>;
  };
};

const Reasons: React.FC<ReasonsProps> = ({ data }) => {
  const headingText = data?.heading || "Here’ are the Reasons; why we're the best in Predictive Analytics";
  const cards: Reason[] = (data?.cards || []).map((c, idx) => ({
    id: idx + 1,
    title: c.title,
    description: c.description,
    icon: <img src={c.icon} alt={c.title} width={60} height={60} />,
  })) as Reason[];
  const items = (cards.length ? cards : defaultReasons).slice(0, 4);
  return (
    <section className="bg-[#0A152B]">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8 py-14 md:py-16 lg:py-20">
        <div className="flex items-start justify-between mb-8 md:mb-12">
          <h2
            className="max-w-4xl"
            style={{
              color: '#FFFFFF',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '36px',
              fontWeight: 700,
              lineHeight: '50px',
            }}
          >
            {headingText}
          </h2>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-white hover:text-white border border-white rounded-xl px-5 py-3 transition-colors"
            style={{ fontFamily: '"Nunito Sans", Sans-serif', fontWeight: 600 }}
          >
            Contact Us
            <span className="text-xl">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {items.map((item) => (
            <div
              key={item.id + "-card"}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-[1px] p-7 md:p-9 w-full max-w-[610px] min-h-[243px]"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">{item.icon}</div>
                <div>
                  <h3
                    className="mb-2"
                    style={{
                      color: '#FFFFFF',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '30px',
                      fontWeight: 700,
                      lineHeight: '37px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className=""
                    style={{
                      color: '#FFFFFFD4',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '20px',
                      fontWeight: 400,
                      lineHeight: '32px',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reasons;


