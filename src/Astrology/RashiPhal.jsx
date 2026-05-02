import React from "react";
import StoryWrapper from "./StoryWrapper";
import ReelStory from "./ReelStory";
import SubCategoryData from "./SubCategory";
import Footer from "../Components/Footer";
const Rashiphal = () => {
  const zodiacs = [
    {
      name: "मेष",
      englishName: "Aries",
      image: "https://cdn.abplive.com/images/astro-2022/Aries.png",
      url: "https://www.abplive.com/astro/horoscope/aries-daily-rashifal",
    },
    {
      name: "वॄष",
      englishName: "Taurus",
      image: "https://cdn.abplive.com/images/astro-2022/Taurus.png",
      url: "https://www.abplive.com/astro/horoscope/taurus-daily-rashifal",
    },
    {
      name: "मिथुन",
      englishName: "Gemini",
      image: "https://cdn.abplive.com/images/astro-2022/Gemini.png",
      url: "https://www.abplive.com/astro/horoscope/gemini-daily-rashifal",
    },
    {
      name: "कर्क",
      englishName: "Cancer",
      image: "https://cdn.abplive.com/images/astro-2022/Cancer.png",
      url: "https://www.abplive.com/astro/horoscope/cancer-daily-rashifal",
    },
    {
      name: "सिंह",
      englishName: "Leo",
      image: "https://cdn.abplive.com/images/astro-2022/Leo.png",
      url: "https://www.abplive.com/astro/horoscope/leo-daily-rashifal",
    },
    {
      name: "कन्या",
      englishName: "Virgo",
      image: "https://cdn.abplive.com/images/astro-2022/Virgo.png",
      url: "https://www.abplive.com/astro/horoscope/virgo-daily-rashifal",
    },
    {
      name: "तुला",
      englishName: "Libra",
      image: "https://cdn.abplive.com/images/astro-2022/Libra.png",
      url: "https://www.abplive.com/astro/horoscope/libra-daily-rashifal",
    },
    {
      name: "वृश्चिक",
      englishName: "Scorpio",
      image: "https://cdn.abplive.com/images/astro-2022/Scorpio.png",
      url: "https://www.abplive.com/astro/horoscope/scorpio-daily-rashifal",
    },
    {
      name: "धनु",
      englishName: "Sagittarius",
      image: "https://cdn.abplive.com/images/astro-2022/Sagittarius.png",
      url: "https://www.abplive.com/astro/horoscope/sagittarius-daily-rashifal",
    },
    {
      name: "मकर",
      englishName: "Capricorn",
      image: "https://cdn.abplive.com/images/astro-2022/Capricorn.png",
      url: "https://www.abplive.com/astro/horoscope/capricorn-daily-rashifal",
    },
    {
      name: "कुंभ",
      englishName: "Aquarius",
      image: "https://cdn.abplive.com/images/astro-2022/Aquarius.png",
      url: "https://www.abplive.com/astro/horoscope/aquarius-daily-rashifal",
    },
    {
      name: "मीन",
      englishName: "Pisces",
      image: "https://cdn.abplive.com/images/astro-2022/Pisces.png",
      url: "https://www.abplive.com/astro/horoscope/pisces-daily-rashifal",
    },
  ];

  return (
    <>
    <section className="py-6 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-stone-900 text-white mt-10">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="mr-2 sm:mr-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="text-red-600 sm:w-32 sm:h-32">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#rashiphal-ico" />
            </svg>
          </div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold" style={{fontSize:'2rem'}}>राशिफल</h1>
        </div>
        <div>
          <a
            href="https://www.abplive.com/astro/horoscope"
            title="More Stories"
            aria-label="More Stories"
            className="text-gray-600 hover:text-red-600 "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="12"
              viewBox="0 0 33 16"
              fill="none"
              className="sm:w-33 sm:h-16"
            >
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#more-story" />
            </svg>
          </a>
        </div>
      </div>

      {/* Zodiac Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-4">
        {zodiacs.map((zodiac) => (
          <a
            key={zodiac.englishName}
            href={zodiac.url}
            title={`${zodiac.englishName} Daily Horoscope`}
            className="flex flex-col items-center group "
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mb-2 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
              <img
                src={zodiac.image}
                alt={zodiac.name}
                title={zodiac.name}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://cdn.abplive.com/images/astro-2022/default.png";
                }}
              />
            </div>
            <span className="text-xs sm:text-sm font-medium text-white group-hover:text-red-600">
              {zodiac.name}
            </span>
          </a>
        ))}
      </div>
    </section>
    <StoryWrapper/>
    {/* <Panchang/> */}
    <ReelStory/>
    <SubCategoryData/>
    <Footer/>
    </>
  );
};

export default Rashiphal;