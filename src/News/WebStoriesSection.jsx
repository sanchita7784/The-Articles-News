
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const stories = [
  {
    id: 1,
    title: "कितने वजन की होती है राफेल की मिसाइल",
    category: "इंडिया",
    url: "https://www.abplive.com/web-stories/india/rafale-fighter-jet-missile-power-range-weight-details-2927516",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/21b77c92a1b6f9bc2086849fdb98a76f17449673570641115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "कितने वजन की होती है राफेल की मिसाइल",
  },
  {
    id: 2,
    title: "राफेल में कहां लगती है मिसाइल, जानें",
    category: "इंडिया",
    url: "https://www.abplive.com/web-stories/india/where-missiles-fitted-in-rafale-know-about-its-strike-capability-missile-range-2927472",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/42343daef99f11268b9c7439534e12ff17449640396631115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "राफेल में कहां लगती है मिसाइल, जानें",
  },
  {
    id: 3,
    title: "पूरी दुनिया में सबसे सस्ता है ये मुस्लिम देश! लिस्ट में पाकिस्तान का नाम भी शामिल",
    category: "विश्व",
    url: "https://www.abplive.com/web-stories/world/cheapest-muslim-country-2025-pakistan-in-list-nworld-2927269",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/1149a24da64f1d3ad523ac96bb88dfb617449534644981115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "पूरी दुनिया में सबसे सस्ता है ये मुस्लिम देश! लिस्ट में पाकिस्तान का नाम भी शामिल",
  },
  {
    id: 4,
    title: "सबसे बड़ा इस्लामिक देश जहां रोज मुसलमान करते हैं रामलीला",
    category: "विश्व",
    url: "https://www.abplive.com/web-stories/world/world-largest-muslim-country-indonesia-muslims-perform-ramlila-everyday-nworld-2926849",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/76297959782cbe9b576da554364d35a017448806885941115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "सबसे बड़ा इस्लामिक देश जहां रोज मुसलमान करते हैं रामलीला",
  },
  {
    id: 5,
    title: "भारत, चीन या इंडोनेशिया नहीं एशिया के छोटे से देश में बरसती है दौलत",
    category: "विश्व",
    url: "https://www.abplive.com/web-stories/world/richest-asian-countries-2025-by-gdp-per-capita-including-singapore-qatar-nworld-2926872",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/a61599bf833a6cd9cc8038ba99d1d8dc17448824536091115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "भारत, चीन या इंडोनेशिया नहीं एशिया के छोटे से देश में बरसती है दौलत",
  },
  {
    id: 6,
    title: "थाईलैंड से एक लाख लाओगे तो बन जाएगा ढाई लाख!",
    category: "विश्व",
    url: "https://www.abplive.com/web-stories/world/what-is-the-value-of-1-lakh-thai-tbh-in-to-indian-currency-result-will-shock-you-nworld-2926719",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/0d9b1e656f52e8ba91485f9753ee9b6417448728284421115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "थाईलैंड से एक लाख लाओगे तो बन जाएगा ढाई लाख!",
  },
  {
    id: 7,
    title: "चीन में मिला 75 हजार करोड़ के सोने का खजाना! साइंटिस्ट के भी उड़े होश",
    category: "विश्व",
    url: "https://www.abplive.com/web-stories/world/china-scientist-found-gold-deposits-in-hunan-province-worth-of-75-thousand-crore-nworld-2926675",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/ee505403b1bd8dbd9bf54385f5aafe8e17448691601731115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "चीन में मिला 75 हजार करोड़ के सोने का खजाना! साइंटिस्ट के भी उड़े होश",
  },
  {
    id: 8,
    title: "दुनिया के किस देश में सबसे ज्यादा है एक लीटर पानी की कीमत",
    category: "विश्व",
    url: "https://www.abplive.com/web-stories/world/world-most-expensive-1-liter-water-in-which-country-nworld-2922572",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/10/96cd0a935194ad40b08179c46a7095dd17442980600901115_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "दुनिया के किस देश में सबसे ज्यादा है एक लीटर पानी की कीमत",
  },
  {
    id: 9,
    title: "दुनिया का पहला वक्फ कहां है?",
    category: "इंडिया",
    url: "https://www.abplive.com/web-stories/india/world-first-waqf-kaaba-sharif-who-built-news-2919166",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/05/e3d313fc656702000b69cee5d5dd8d4417438500309281209_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "दुनिया का पहला वक्फ कहां है?",
  },
  {
    id: 10,
    title: "काबा के अंदर क्या है?",
    category: "इंडिया",
    url: "https://www.abplive.com/web-stories/india/what-is-inside-kaaba-myths-facts-imam-umer-ahmed-illiyasi-explained-news-2918497",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/04/d9d690aa6d56cce9a4ca52088d4d462217437567703251209_original.jpg?impolicy=abp_cdn&imwidth=200",
    alt: "काबा के अंदर क्या है?",
  },
];

const getCategoryColor = (category) => {
  switch (category) {
    case "विश्व":
      return "bg-blue-100 text-blue-800";
    case "इंडिया":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const WebStoriesSection = () => (
  <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
    {/* Section Heading */}
    <div className="flex justify-between items-center mb-4 sm:mb-6">
      <div className="flex items-center">
        <svg
          className="w-6 h-6 sm:w-8 sm:h-8 mr-2 text-gray-600"
          viewBox="0 0 32 32"
          fill="none"
          aria-label="Web Stories Icon"
        >
          <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 12H20V20H12V12Z" fill="currentColor"/>
        </svg>
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">वेब स्टोरीज</h2>
      </div>
      <a
        href="https://www.abplive.com/web-stories/news"
        className="flex items-center text-sm sm:text-base text-blue-600 hover:text-blue-800"
        aria-label="More Web Stories"
      >
        <span className="mr-1">More Web Stories</span>
        <svg className="w-6 h-4 sm:w-8" viewBox="0 0 33 16" fill="none" aria-label="More Web Stories Icon">
          <path d="M1 8H31M31 8L25 1M31 8L25 15" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </a>
    </div>

    {/* Web Stories Swiper */}
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={12}
      slidesPerView={1}
      breakpoints={{
        480: { slidesPerView: 2, spaceBetween: 12 },
        640: { slidesPerView: 3, spaceBetween: 16 },
        1024: { slidesPerView: 4, spaceBetween: 20 },
        1280: { slidesPerView: 5, spaceBetween: 24 },
      }}
      navigation={{
        nextEl: '.swiper-next-button',
        prevEl: '.swiper-prev-button',
      }}
      pagination={{ el: '.swiper-pagination', clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: true }}
      className="relative"
    >
      {stories.map((story) => (
        <SwiperSlide key={story.id} role="group" aria-label={`${story.id} / ${stories.length}`}>
          <a href={story.url} className="block hover:opacity-90 transition-opacity">
            <div className="mb-2">
              <div
                className={`inline-block px-2 py-1 rounded text-xs sm:text-sm font-medium ${getCategoryColor(story.category)}`}
              >
                {story.category}
              </div>
            </div>
            <div className="mb-2 sm:mb-3 aspect-[9/16] rounded-lg overflow-hidden">
              <img
                src={story.image}
                alt={story.alt}
                className="w-full h-full object-cover"
                onError={(e) => (e.target.src = 'https://cdn.abplive.com/imagebank/default_9x16.png')}
              />
            </div>
            <h3 className="text-sm sm:text-base lg:text-lg font-medium hover:text-blue-600 line-clamp-2">
              {story.title}
            </h3>
          </a>
        </SwiperSlide>
      ))}
      <div className="swiper-prev-button absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer bg-gray-800 bg-opacity-50 p-2 rounded-full hidden sm:block">
        <svg className="w-5 h-5 text-white" viewBox="0 0 23 63" fill="none" aria-label="Previous Slide">
          <path d="M22 1L1 31.5L22 62" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>
      <div className="swiper-next-button absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer bg-gray-800 bg-opacity-50 p-2 rounded-full hidden sm:block">
        <svg className="w-5 h-5 text-white" viewBox="0 0 23 63" fill="none" aria-label="Next Slide">
          <path d="M1 1L22 31.5L1 62" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>
      <div className="swiper-pagination mt-4 flex justify-center space-x-2"></div>
    </Swiper>
  </section>
);

export default WebStoriesSection;
