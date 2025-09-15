"use client"
import React, { useEffect, useMemo, useState } from 'react';
import { Nunito_Sans, DM_Sans } from 'next/font/google';

const nunito = Nunito_Sans({ subsets: ['latin'], weight: ['400', '700'] });
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400'] });

const cards = [
  {
    img: 'https://mirakitech.com/wp-content/uploads/2024/11/Frame-1321314757.png',
    text:
      "MirakiTech stands out with 5-star rating among top global web development companies!",
  },
  {
    img: 'https://mirakitech.com/wp-content/uploads/2024/11/Frame-1321314758.png',
    text:
      "Crowned as the ‘Best Development Company of the Year’ by Silicon India",
  },
  {
    img: 'https://mirakitech.com/wp-content/uploads/2024/11/Frame-1321314759.png',
    text:
      "MirakiTech shines with a 5-star TrustRadius rating for delivering top-tier software solutions!",
  },
  {
    img: 'https://mirakitech.com/wp-content/uploads/2024/11/Awards-2.png',
    text:
      "Recognized for excellence and innovation in software development.",
  },
  {
    img: 'https://mirakitech.com/wp-content/uploads/2024/11/Awards-3.png',
    text:
      "Celebrated for outstanding client satisfaction and delivery quality.",
  },
  {
    img: 'https://mirakitech.com/wp-content/uploads/2024/11/Awards-4.png',
    text:
      "Awarded for leadership and performance across global markets.",
  },
];

const CARD_SIZE = 216; // px
const TRACK_GAP = 24; // px gap between cards

export default function AwardsShowcase() {
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % cards.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const duplicated = useMemo(() => [...cards, ...cards], []);
  const stepWidth = CARD_SIZE + TRACK_GAP; // per-card translate step

  return (
    <>
      <div className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left column: 358x178 content box */}
            <div className="lg:w-2/5" style={{ width: 358 }}>
              <h2
                className={nunito.className}
                style={{
                  color: '#000000',
                  fontSize: 36,
                  fontWeight: 700,
                  lineHeight: '100%',
                  letterSpacing: '-2%',
                }}
              >
                Awards & Recognition
              </h2>
              <div style={{ height: 12 }} />
              <p
                className={dmSans.className}
                style={{
                  width: 358,
                  height: 178,
                  color: '#333333',
                  fontSize: 18,
                  fontWeight: 400,
                  lineHeight: '28px',
                  letterSpacing: '0%',
                }}
              >
                Awards Demand Dedication, and We’re Always Ready to Rise to the Occasion
              </p>
            </div>

            {/* Right column: outer box 760x274 with 216x216 cards, step sliding */}
            <div className="lg:w-3/5">
              <div
                className="rounded-2xl bg-[#F3F6FC]"
                style={{ width: 760, height: 274, padding: 24, overflow: 'hidden' }}
              >
                <div className="relative h-full overflow-hidden">
                  <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{
                      width: `calc(2 * (6 * ${CARD_SIZE}px + 6 * ${TRACK_GAP}px))`,
                      gap: TRACK_GAP,
                      transform: `translateX(-${startIndex * stepWidth}px)`,
                    } as unknown as React.CSSProperties}
                  >
                    {duplicated.map((card, index) => (
                      <div
                        key={index}
                        style={{ width: CARD_SIZE, height: CARD_SIZE }}
                        className="bg-white rounded-xl shadow-sm relative"
                      >
                        {/* Icon box */}
                        <div
                          style={{ width: 200, height: 180, position: 'absolute', top: -6, left: 10 }}
                          className="flex items-center justify-center"
                        >
                          <img src={card.img} alt="award" className="max-w-full max-h-full object-contain" />
                        </div>
                        {/* Caption */}
                        <div className="absolute" style={{ left: 12, right: 12, bottom: 16 }}>
                          <p
                            className={nunito.className}
                            style={{
                              color: '#333333',
                              fontSize: 12,
                              fontWeight: 400,
                              lineHeight: '18px',
                              letterSpacing: '0%',
                              textAlign: 'center',
                            }}
                          >
                            {card.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* No keyframes needed; we step with translateX and a transition */
      `}</style>
    </>
  );
}


