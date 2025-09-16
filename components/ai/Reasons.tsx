"use client";
import React from "react";

type Reason = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const reasons: Reason[] = [
  {
    id: 1,
    title: "Best-in-breed Solutions",
    description:
      "Cutting-edge methodologies and strategic partnership with top analytics solution brands.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-white/90">
        <path d="M12 2l1.9 3.9L18 7l-3 3 .7 4.1L12 12.9 8.3 14l.7-4L6 7l4.1-1.1L12 2z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Actionable Intelligence",
    description: "Data-driven recommendations that fuel smarter business decisions",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-white/90">
        <path d="M12 20c4.418 0 8-3.582 8-8S16.418 4 12 4 4 7.582 4 12s3.582 8 8 8z" />
        <path d="M9 10h.01M15 10h.01M8 15c1.333-1 2.667-1 4 0s2.667 1 4 0" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Unbeatable Expertise",
    description: "Professionals with deep industry knowledge and advanced AI skills",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-white/90">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
        <path d="M20 21a8 8 0 10-16 0" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Trusted Partnerships",
    description: "Long-term collaborations delivering measurable outcomes",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-white/90">
        <path d="M20 7h-7l-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
        <path d="M8 12h8" />
      </svg>
    ),
  },
];

const Reasons: React.FC = () => {
  return (
    <section className="bg-[#0C1726]">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8 py-14 md:py-16 lg:py-20">
        <div className="flex items-start justify-between mb-10 md:mb-14">
          <h2
            className="text-white max-w-4xl"
            style={{
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: "48px",
              fontWeight: 800,
              lineHeight: "60px",
            }}
          >
            Here’ are the Reasons; why we're the best in
            <br />
            Predictive Analytics
          </h2>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-white/90 hover:text-white border border-white/20 hover:border-white rounded-xl px-5 py-3 transition-colors"
            style={{ fontFamily: '"Nunito Sans", Sans-serif', fontWeight: 600 }}
          >
            Contact Us
            <span className="text-xl">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {reasons.concat(reasons.slice(0, 2)).map((item) => (
            <div
              key={item.id + "-card"}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-[1px] p-7 md:p-9"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">{item.icon}</div>
                <div>
                  <h3
                    className="text-white mb-2"
                    style={{
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: "32px",
                      fontWeight: 800,
                      lineHeight: "40px",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-white/70"
                    style={{
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: "20px",
                      lineHeight: "34px",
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


