import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const ReelStory = () => {
  const stories = [
    {
      title: "तुला राशि 22 अप्रैल 2025 राशिफल",
      url: "https://www.abplive.com/web-stories/astro/libra-horoscope-22-april-2025-tula-rashi-dainik-rashifal-astro-2928990",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/6434a6de30be30479a4d083820295bba1745209398989660_original.png?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "सिंह राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/leo-horoscope-22-april-2025-singh-rashi-dainik-rashifal-astro-2928993",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/f4406e4b9eee41e6ab180ba94b29487f1745209627715660_original.png?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "शास्त्र अनुसार जीवन जीने के सूत्र: देव भक्ति",
      url: "https://www.abplive.com/web-stories/astro/principles-of-living-life-according-to-hindu-shastra-dev-bhakti-astro-2927793",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/22/9d331ed73173d473dcb382705cf43cc21745290363620466_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "मीन राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/pisces-horoscope-22-april-2025-meen-rashi-dainik-rashifal-astro-2929402",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/a38cfaad308bcc46bf2a9dcb0a8f3c2817452344775961218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "कुंभ राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/aquarius-horoscope-22-april-2025-kumbh-rashi-dainik-rashifal-astro-2929385",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/6c9f5339eed3bfe0bd8099d712ce3be917452333741211218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "मकर राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/capricorn-horoscope-22-april-2025-makar-rashi-dainik-rashifal-astro-2929366",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/11192645d17c2c301a929fb394a2387117452325595851218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "धनु राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/sagittarius-horoscope-22-april-2025-dhanu-rashi-dainik-rashifal-astro-2929349",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/502d7a8ad9665168d676a8a1cb35335217452310666281218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "वृश्चिक राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/scorpio-horoscope-22-april-2025-vrishchik-rashi-dainik-rashifal-astro-2929332",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/bc12eb6b195e449219960c338e34dae517452296454911218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "कन्या राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/virgo-horoscope-22-april-2025-kanya-rashi-dainik-rashifal-astro-2929317",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/85ef95d29c012f493844ecbcbbceccd817452288865091218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
    {
      title: "कर्क राशि 22 अप्रैल 2025 का राशिफल",
      url: "https://www.abplive.com/web-stories/astro/cancer-horoscope-22-april-2025-kark-rashi-dainik-rashifal-astro-2929302",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/7507c38907382b041c7840b84afc297217452281152851218_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "ऐस्ट्रो",
    },
  ];

  return (
    <section className="py-6 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="mr-2 sm:mr-3">
            <svg
              width="24"
              height="24"
              viewBox="0 0 32 32"
              fill="none"
              className="text-red-600 sm:w-6 sm:h-6"
            >
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#web-story-label" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
            वेब स्टोरीज
          </h2>
        </div>
        <div>
          <a
            href="https://www.abplive.com/web-stories/astro"
            title="More Web Stories"
            aria-label="More Web Stories"
            className="text-gray-600 hover:text-red-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="12"
              viewBox="0 0 33 16"
              fill="none"
              className="sm:w-8 sm:h-4"
            >
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#more-story" />
            </svg>
          </a>
        </div>
      </div>

      {/* Swiper Carousel */}
      <div className="overflow-hidden">
        <Swiper
          modules={[Pagination]}
          spaceBetween={16}
          slidesPerView={2.2}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 3.2 },
            768: { slidesPerView: 4.2 },
            1024: { slidesPerView: 6.2 },
          }}
          className="pb-10"
        >
          {stories.map((story, index) => (
            <SwiperSlide key={index} className="w-36 sm:w-40 md:w-44">
              <a
                href={story.url}
                title={story.title}
                className="block group"
                aria-label={`Web Story ${index + 1} of ${stories.length}`}
              >
                <div className="relative">
                  <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 text-xs sm:text-sm font-medium rounded">
                    {story.category}
                  </div>
                  <div className="relative overflow-hidden rounded-lg aspect-w-9 aspect-h-16 mb-3">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://cdn.abplive.com/imagebank/default_9x16.png";
                      }}
                    />
                  </div>
                </div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 line-clamp-2">
                  {story.title}
                </h3>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ReelStory;