"use client"
import React, { useState, useEffect, useRef } from 'react';

const StatsSection = () => {
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    projects: 0,
    clients: 0,
    successRate: 0,
    countries: 0,
    experts: 0
  });
  const statsRef = useRef(null);

  // Stats data
  const statsData = {
    projects: 777,
    clients: 233,
    successRate: 97,
    countries: 27,
    experts: 232
  };

  // Intersection Observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
          animateStats();
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isStatsVisible]);

  // Animate stats counter
  const animateStats = () => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAnimatedStats({
        projects: Math.floor(statsData.projects * progress),
        clients: Math.floor(statsData.clients * progress),
        successRate: Math.floor(statsData.successRate * progress),
        countries: Math.floor(statsData.countries * progress),
        experts: Math.floor(statsData.experts * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setAnimatedStats(statsData);
      }
    }, stepDuration);
  };

  return (
    <div 
      ref={statsRef}
      className="pt-16 pb-20 mt-16"
      style={{ backgroundColor: '#F0F7FF', minHeight: '360px' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Stats Heading */}
        <h2 className="text-center mb-28 text-[#000000] font-nunito" style={{ fontFamily: '"Nunito Sans", Sans-serif', fontSize: '36px', fontWeight: 700, lineHeight: '48px' }}>
          Let The <span style={{ color: '#FF0000' }}>'STATS'</span> Speak
        </h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Successful Projects */}
          <div className="text-center border-r border-gray-200 last:border-r-0">
            <div className="font-nunito mb-2" style={{
              // custom variables as requested
              ['--counter-prefix-grow' as any]: 1,
              ['--counter-suffix-grow' as any]: 1,
              ['--counter-number-grow' as any]: 0,
              color: 'var(--e-global-color-a7933dd)',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: '37px'
            }}>
              {animatedStats.projects}
            </div>
            <div className="text-gray-600 font-nunito text-[16px] mt-5 text-left pl-6">
              Successful projects
            </div>
          </div>

          {/* Happy Clients */}
          <div className="text-center border-r border-gray-200 last:border-r-0">
            <div className="font-nunito mb-2" style={{
              ['--counter-prefix-grow' as any]: 1,
              ['--counter-suffix-grow' as any]: 1,
              ['--counter-number-grow' as any]: 0,
              color: 'var(--e-global-color-a7933dd)',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: '37px'
            }}>
              {animatedStats.clients}
            </div>
            <div className="text-gray-600 font-nunito text-[16px] mt-5 text-center">
              Happy Client's
            </div>
          </div>

          {/* Success Rate */}
          <div className="text-center border-r border-gray-200 last:border-r-0">
            <div className="font-nunito mb-2" style={{
              ['--counter-prefix-grow' as any]: 1,
              ['--counter-suffix-grow' as any]: 1,
              ['--counter-number-grow' as any]: 0,
              color: 'var(--e-global-color-a7933dd)',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: '37px'
            }}>
              {animatedStats.successRate}%
            </div>
            <div className="text-gray-600 font-nunito text-[16px] mt-5 text-center">
              Success Rate
            </div>
          </div>

          {/* Countries Served */}
          <div className="text-center border-r border-gray-200 last:border-r-0">
            <div className="font-nunito mb-2" style={{
              ['--counter-prefix-grow' as any]: 1,
              ['--counter-suffix-grow' as any]: 1,
              ['--counter-number-grow' as any]: 0,
              color: 'var(--e-global-color-a7933dd)',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: '37px'
            }}>
              {animatedStats.countries}
            </div>
            <div className="text-gray-600 font-nunito text-[16px] mt-5 text-left pl-6">
              Countries Served
            </div>
          </div>

          {/* Tech Experts */}
          <div className="text-center border-r border-gray-200 last:border-r-0">
            <div className="font-nunito mb-2" style={{
              ['--counter-prefix-grow' as any]: 1,
              ['--counter-suffix-grow' as any]: 1,
              ['--counter-number-grow' as any]: 0,
              color: 'var(--e-global-color-a7933dd)',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: '37px'
            }}>
              {animatedStats.experts}
            </div>
            <div className="text-gray-600 font-nunito text-[16px] mt-5 text-left pl-6">
              Tech experts onboard
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
