"use client";
import React from "react";

type BannerProps = {
  image: string;
  breadcrumb: string;
  title: string;
  subtitleLine1: string;
  subtitleLine2?: string;
  className?: string;
};

const PAHeaderBanner: React.FC<BannerProps> = ({
  image,
  breadcrumb,
  title,
  subtitleLine1,
  subtitleLine2,
  className,
}) => {
  return (
    <div className={"w-full " + (className || "")}> 
      <div
        className="relative h-[420px] md:h-[520px] lg:h-[600px]"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-6xl px-0 md:px-2 ml-12 md:ml-24">
            <p
              style={{
                color: '#FFFFFFF2',
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '21px',
                fontWeight: 700,
              }}
            >
              {breadcrumb}
            </p>
            <h1
              style={{
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '48px',
                fontWeight: 700,
                lineHeight: '1.2',
                color: '#FFFFFF',
                marginTop: '18px',
                marginBottom: '18px'
              }}
            >
              {title}
            </h1>
            <p
              style={{
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.6',
                color: '#FFFFFF',
              }}
            >
              {subtitleLine1}
              {subtitleLine2 ? (<><br />{subtitleLine2}</>) : null}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PAHeaderBanner;


