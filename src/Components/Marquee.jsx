import React from 'react';

const Marquee = () => {
  const newsItems = [
    'न्यायाधीशों बैंक, कहा - मैं अमर हूँ, मंझी सवाली के दंगे जवाब   SIT के सामने पेश हुआ न्यायाधीशों बैंक, कहा - मैं मर नहीं, मंझी सवाली के दंगे जवाब  •  KKR vs LSG, IPL 2025 : हेड टू हेड, पिच रिपोर्ट और मौसम',
  ];
  

  const handleClick = (id) => {
    // Simulate the original onclick function (brkNwsclk). Replace with actual logic if needed.
    console.log(`Clicked news item: ${id}`);
    // Add your tracking or navigation logic here.
  };

  return (
    <div className="w-full font-[Noto+Sans+Devanagari]">
      {/* Breaking News Container with Marquee */}
      <div className="flex items-center bg-black text-white h-6 overflow-hidden">
        <span className="bg-red-600 text-white px-2 py-1 text-sm font-bold rounded-r">* BREAKING</span>
        <div className="flex-1 overflow-hidden">
          <div className="marquee-wrapper animate-marquee whitespace-nowrap text-gray-100">
            {[...newsItems, ...newsItems].map((item, index) => (
              <span
                key={index}
                className="inline-block"
                onClick={() => handleClick(`news-${index}`)} // Placeholder click handler
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-wrapper {
          display: inline-block;
          animation: marqueeAnimation 20s linear infinite;
        }
        @keyframes marqueeAnimation {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (max-width: 640px) { /* Mobile (sm breakpoint) */
          .marquee-wrapper {
            animation: marqueeAnimation 30s linear infinite; /* Slower on mobile */
            font-size: 12px; /* Smaller text on mobile */
          }
        }
        @media (min-width: 1024px) { /* Desktop (lg breakpoint) */
          .marquee-wrapper {
            animation: marqueeAnimation 15s linear infinite; /* Faster on desktop */
            font-size: 14px; /* Adjusted text size for black bar */
          }
        }
      `}</style>
    </div>
  );
};

export default Marquee;