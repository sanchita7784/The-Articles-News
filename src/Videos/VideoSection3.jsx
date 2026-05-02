import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SubCategoryData = () => {
  const stories = [
    {
      title: "आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 9 अप्रैल का लकी राशिफल",
      url: "https://www.abplive.com/photo-gallery/astro/rashifal-9-april-2025-today-free-horoscope-by-top-astrologer-2921235",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/08/733c18935cf4442241653b152cba45021744132162785466_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ऐस्ट्रो",
    },
    {
      title: "आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 8 अप्रैल का लकी राशिफल",
      url: "https://www.abplive.com/photo-gallery/astro/rashifal-8-april-2025-today-free-horoscope-by-top-astrologer-2920528",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/08/ccf916542b7f68f08d71cd4e646adec31744054132382466_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ऐस्ट्रो",
    },
    {
      title: "आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 7 अप्रैल का लकी राशिफल",
      url: "https://www.abplive.com/photo-gallery/astro/rashifal-7-april-2025-today-free-horoscope-by-top-astrologer-2919350",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/06/f101e4959307f045b3d2b6fcc1c99f6d1743881721232660_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ऐस्ट्रो",
    },
    {
      title: "आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 6 अप्रैल का लकी राशिफल",
      url: "https://www.abplive.com/photo-gallery/astro/rashifal-6-april-2025-navratri-ram-navami-today-free-horoscope-by-top-astrologer-2918869",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/05/ee173ef650a3adc65492f2820c47a5f11743802533776660_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ऐस्ट्रो",
    },
    {
      title: "आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 5 अप्रैल का लकी राशिफल",
      url: "https://www.abplive.com/photo-gallery/astro/rashifal-5-april-2025-today-free-horoscope-by-top-astrologer-2918195",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/04/1eb36ba936155d7491198fafbbb43b921743710849789660_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ऐस्ट्रो",
    },
    {
      title: "आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 4 अप्रैल का लकी राशिफल",
      url: "https://www.abplive.com/photo-gallery/astro/rashifal-4-april-2025-today-free-horoscope-by-top-astrologer-2917529",
      image:
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/03/484ac2a263ffaaa0f61214ba867d56951743645880858660_original.jpg?impolicy=abp_cdn&imwidth=300",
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
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#rashiphal-ico" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
            राशिफल
          </h2>
        </div>
        <div>
          <a
            href="https://www.abplive.com/topic/horoscope-today"
            title="आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 4 अप्रैल का लकी राशिफल"
            aria-label="आज का दिन किन राशियों के लिए रहेगा लकी, पढ़ें 4 अप्रैल का लकी राशिफल"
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
          slidesPerView={1.5}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            768: { slidesPerView: 3.5 },
            1024: { slidesPerView: 4.5 },
          }}
          className="pb-10"
        >
          {stories.map((story, index) => (
            <SwiperSlide key={index} className="w-52 sm:w-60 md:w-64">
              <a
                href={story.url}
                title={story.title}
                className="block group"
                aria-label={`Horoscope Story ${index + 1} of ${stories.length}`}
              >
                <div className="relative">
                  <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 text-xs sm:text-sm font-medium rounded">
                    {story.category}
                  </div>
                  <div className="relative overflow-hidden rounded-lg aspect-w-16 aspect-h-9 mb-2 sm:mb-3">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://cdn.abplive.com/imagebank/default_16x9.png";
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-gray-600 sm:w-4 sm:h-4"
                  >
                    <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#photo-story" />
                  </svg>
                  <h3 className="text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 line-clamp-2">
                    {story.title}
                  </h3>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SubCategoryData;