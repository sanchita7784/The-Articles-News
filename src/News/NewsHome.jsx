import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import IndiaNewsSection from "./IndiaNewsSection";
import LatestVideosSection from "../Sports/LatestVideoSection";
import PhotoGallerySection from "../Sports/CricketPhotoGallery";
import WebStories from "../Business/WebStories";

import Footer from "../Components/Footer";

const TopNewsSection = () => {
  const topStories = [
    {
      id: 1,
      title: "'पीएम मोदी से बात करना सम्मान की बात', बोले एलन मस्क, भारत दौरे पर किया बड़ा खुलासा",
      category: "विश्व",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/a63b5757de41acb79390143519adc17f17450562134431118_original.jpg?impolicy=abp_cdn&imwidth=470",
      url: "https://www.abplive.com/news/world/elon-musk-said-honour-to-speak-with-pm-modi-will-visit-india-later-this-year-2928177"
    }
  ];

  const subStories = [
    {
      id: 1,
      title: "'दो महीने में मारे गए 23 हिंदू', बांग्लादेश में अल्पसंख्यक नेता की हत्या पर मल्लिकार्जुन खरगे का पीएम मोदी पर निशाना",
      category: "इंडिया",
      url: "https://www.abplive.com/news/india/congress-chief-mallikarjun-kharge-slams-pm-narendra-modi-over-attack-on-hindus-in-bangladesh-2928192"
    },
    {
      id: 2,
      title: "Hyderabad में पानी सप्लाई की पाइप टूटी, कई फीट ऊपर तक उठा फव्वारा | ABP News",
      category: "न्यूज़",
      isVideo: true,
      url: "https://www.abplive.com/videos/news/water-supply-pipe-broke-in-hyderabad-fountain-rose-several-feet-high-abp-news-2928196"
    },
    {
      id: 3,
      title: "यूनुस सरकार से नहीं संभल रहा बांग्लादेश! 2024 में हिंदुओं के खिलाफ 2200 हिंसक घटनाएं दे रही गवाही",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/hindu-leader-kidnapped-and-beaten-to-death-dinajpur-bangladesh-attacks-on-temples-and-killing-of-hindus-continue-under-mohammad-yunus-government-ann-2928174"
    },
    {
      id: 4,
      title: "Maharashtra Politics:उद्धव और राज ठाकरे एक होने पर क्या महाराष्ट्र में बनेगा नया समीकरण?",
      category: "न्यूज़",
      isVideo: true,
      url: "https://www.abplive.com/videos/news/maharashtra-politics-will-a-new-equation-be-formed-in-maharashtra-if-uddhav-and-raj-thackeray-unite-2928193"
    }
  ];

  const sliderStories = [
    [
      {
        id: 1,
        title: "CM Yogi On Samajwadi Party: अखिलेश के बयान पर सीएम योगी का पलटवार | ABP NEWS | Breaking | UP News",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/cm-yogi-on-samajwadi-party-cm-yogi-s-counterattack-on-akhilesh-s-statement-abp-news-breaking-up-news-2928191"
      },
      {
        id: 2,
        title: "Murshidabad Violence: राज्यपाल पहुंचे मुर्शिदाबाद, पीड़ितों ने रोते हुए सुनाई आपबीती | ABP News",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/murshidabad-violence-governor-reached-murshidabad-victims-narrated-their-ordeal-while-crying-abp-news-2928187"
      },
      {
        id: 3,
        title: "Mustafabad में हादसे के 9 घंटे बाद महिला को मलबे से निकला गया",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/the-woman-was-rescued-from-the-debris-9-hours-after-the-accident-in-mustafabad-2928180"
      },
      {
        id: 4,
        title: "Weather Today: देश में हर तरफ कुदरत का कहर, कहीं गर्मी से आग कहीं बारिश से गिरी दीवार",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/weather-today-nature-s-fury-is-everywhere-in-the-country-heat-causes-fire-somewhere-rain-causes-wall-to-collapse-2928166"
      },
      {
        id: 5,
        title: "मुर्शिदाबाद में हिंसा पीड़ितों से मिले राज्यपाल और NCW चेयरपर्सन, मिथुन चक्रवर्ती बोले- बंगाल में लगे राष्ट्रपति शासन",
        category: "इंडिया",
        url: "https://www.abplive.com/news/india/murshidabad-violence-governor-and-ncw-chairperson-met-the-victims-mithun-chakraborty-demands-president-rule-2928161"
      },
      {
        id: 6,
        title: "CM Yogi On Samajwadi Party: सीएम योगी का अखिलेश को करारा जवाब",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/cm-yogi-on-samajwadi-party-cm-yogi-s-befitting-reply-to-akhilesh-2928156"
      }
    ],
    [
      {
        id: 7,
        title: "जब अमेरिका ने भारत पर हमले के लिए बनाया था प्लान! जानें क्यों दुश्मन बन गया था US?",
        category: "इंडिया",
        url: "https://www.abplive.com/news/india/america-had-planned-an-attack-on-india-in-1991-know-how-war-like-situation-made-during-kashmir-crisis-2928092"
      },
      {
        id: 8,
        title: "'जिम्मेदारी सही तरह निभाएं', बांग्लादेश में हिंदू नेता की हत्या पर भारत की यूनुस को फटकार",
        category: "इंडिया",
        url: "https://www.abplive.com/news/india/india-condemns-bangladesh-muhammad-yunus-interim-govt-after-death-of-hindu-leader-bhabesh-chandra-roy-in-dinajpur-ann-2928123"
      },
      {
        id: 9,
        title: "'बंगाल में हिंदू बने शरणार्थी', मुर्शिदाबाद हिंसा पर भड़के मिथुन चक्रवर्ती, उठाई राष्ट्रपति शासन की मांग",
        category: "इंडिया",
        url: "https://www.abplive.com/news/india/hindus-become-refugees-in-bengal-mithun-chakraborty-furious-over-murshidabad-violence-raised-demand-for-president-rule-2928143"
      },
      {
        id: 10,
        title: "'अगर मैं मरूं तो ऐसी...', इजरायली हमले में मारी गई गाजा की फोटो पत्रकार ने मौत से पहले किया था पोस्ट",
        category: "विश्व",
        url: "https://www.abplive.com/news/world/gaza-photojournalist-fatima-hassouna-killed-during-israeli-strike-before-her-marriage-written-emotional-social-media-post-2928103"
      },
      {
        id: 11,
        title: "Mustafabad हादसे में मलबे से 9 घंटे बाद सुरक्षित निकाली गई महिला | Breaking News",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/woman-rescued-safely-from-debris-of-mustafabad-accident-after-9-hours-breaking-news-2928122"
      },
      {
        id: 12,
        title: "Akhilesh Yadav का आरोप - PDA को डराने की हो रही कोशिश | Breaking News",
        category: "न्यूज़",
        isVideo: true,
        url: "https://www.abplive.com/videos/news/akhilesh-yadav-s-allegation-attempts-are-being-made-to-intimidate-pda-breaking-news-2928114"
      }
    ]
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case "विश्व":
        return "bg-blue-100 text-blue-800";
      case "इंडिया":
        return "bg-green-100 text-green-800";
      case "न्यूज़":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mt-10">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="flex items-center">
          <div className="mr-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#top-story-label"></use>
            </svg>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{fontSize:'2rem'}}>टॉप न्यूज़</h1>
        </div>
        <a
          href="https://www.abplive.com/news/page-2"
          title="More Stories"
          aria-label="More Stories"
          className="flex items-center"
        >
          <span className="mr-1 text-sm sm:text-base">More</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="33"
            height="16"
            viewBox="0 0 33 16"
            fill="none"
            className="w-6 h-3 sm:w-8 sm:h-4"
          >
            <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#more-story"></use>
          </svg>
        </a>
      </div>

      {/* Top Stories */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* Main Story */}
        <div className="lg:w-2/3">
          {topStories.map((story) => (
            <a
              key={story.id}
              href={story.url}
              title={story.title}
              className="block hover:opacity-90 transition-opacity"
            >
              <div className="mb-3">
                <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCategoryColor(story.category)}`}>
                  {story.category}
                </div>
              </div>
              <div className="mb-4 overflow-hidden rounded-lg aspect-video bg-gray-100">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://cdn.abplive.com/imagebank/default_16x9.png";
                  }}
                />
              </div>
              <h2 className="text-lg sm:text-xl font-bold hover:text-blue-600 transition-colors">
                {story.title}
              </h2>
            </a>
          ))}
        </div>

        {/* Sub Stories */}
        <div className="lg:w-1/3 space-y-4">
          {subStories.map((story) => (
            <a
              key={story.id}
              href={story.url}
              title={story.title}
              className="block border-b border-gray-200 pb-4 last:border-b-0 last:pb-0 hover:bg-gray-50 p-2 rounded transition-colors"
            >
              <div className="mb-2">
                <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCategoryColor(story.category)}`}>
                  {story.category}
                </div>
              </div>
              <div className="flex items-start">
                {story.isVideo && (
                  <span className="mr-2 flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#video-story"></use>
                    </svg>
                  </span>
                )}
                <h3 className="text-sm sm:text-base font-medium hover:text-blue-600 transition-colors">
                  {story.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Stories Slider */}
      <section className="mb-8">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 10000, disableOnInteraction: false }}
          loop={true}
          className="category-stories-slider"
          breakpoints={{
            640: {
              slidesPerView: 1
            },
            768: {
              slidesPerView: 1
            },
            1024: {
              slidesPerView: 1
            }
          }}
        >
          {sliderStories.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {slide.map((story) => (
                  <a
                    key={story.id}
                    href={story.url}
                    title={story.title}
                    className="block border-b border-gray-200 pb-4 last:border-b-0 last:pb-0 hover:bg-gray-50 p-2 rounded transition-colors"
                  >
                    <div className="mb-2">
                      <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCategoryColor(story.category)}`}>
                        {story.category}
                      </div>
                    </div>
                    <div className="flex items-start">
                      {story.isVideo && (
                        <span className="mr-2 flex-shrink-0">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#video-story"></use>
                          </svg>
                        </span>
                      )}
                      <h3 className="text-sm sm:text-base font-medium hover:text-blue-600 transition-colors">
                        {story.title}
                      </h3>
                    </div>
                  </a>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Pagination */}
      <div className="flex justify-center">
        <ul className="flex flex-wrap justify-center gap-2">
          <li>
            <a
              href="#"
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm sm:text-base"
            >
              1
            </a>
          </li>
          {[2, 3, 4, 5].map((page) => (
            <li key={page}>
              <a
                href={`#-${page}`}
                className="px-3 py-1 hover:bg-gray-200 rounded text-sm sm:text-base transition-colors"
              >
                {page}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#"
              title="Next Page"
              className="px-2 py-1 hover:bg-gray-200 rounded flex items-center text-sm sm:text-base transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="8"
                height="12"
                viewBox="0 0 8 12"
                fill="none"
                className="w-2 h-3"
              >
                <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#next-page"></use>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
    <IndiaNewsSection/>
    <LatestVideosSection/>
    {/* <WorldNewsSection/> */}
    <PhotoGallerySection/>
    <WebStories/>
    <Footer/>
    </>
  );
};

export default TopNewsSection;