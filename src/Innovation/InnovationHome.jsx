import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import VideoStories from "./VideoSectionInnovation";
import PhotoStories from "./Photostories";
import WebStories from "./WebstoriesInnovation";
import Footer from "../Components/Footer";
const TechnologyNews = () => {
  const topStories = [
    {
      id: 1,
      title: "PSL 2025: लाहौर कलंदर्स ने शाहीन अफरीदी को दिया 24 कैरेट गोल्ड प्लेटेड iPhone 16 Pro, हारिस रऊफ बोलें, 'ये तो नाइंसाफी...'",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/22/ca0aaaff7e38e4a514552a16debacdaf1745293828677268_original.jpg?impolicy=abp_cdn&imwidth=470",
      url: "https://www.abplive.com/technology/psl-2025-lahore-qalandars-gave-shaheen-afridi-a-24-carat-gold-plated-iphone-16-pro-haris-rauf-said-this-is-injustice-2929666"
    }
  ];

  const subStories = [
    {
      id: 1,
      title: "सिर्फ एक फोटो से उड़ गए लाखों! WhatsApp पर आया ये स्कैम चुराता है OTP, खाली हो सकते हैं आपके बैंक अकाउंट",
      url: "https://www.abplive.com/technology/whatsapp-image-scam-millions-were-lost-with-just-one-photo-know-details-here-2929656"
    },
    {
      id: 2,
      title: "IPL 2025 का रोबोट डॉग 'चंपक' बना सोशल मीडिया का हीरो, 'तारक मेहता' के फैंस बोल- 'ये तो हमारे चंपक चाचा हैं!'",
      url: "https://www.abplive.com/technology/ipl-2025-robot-dog-champak-becomes-the-hero-of-social-media-tarak-mehta-fans-say-this-is-our-champak-uncle-2929641"
    },
    {
      id: 3,
      title: "Google की 3 अरब यूजर्स को चेतावनी, तुरंत करें ये जरूरी काम वरना बाद में पड़ेगा पछताना!",
      url: "https://www.abplive.com/technology/google-warns-3-billion-users-do-this-important-work-immediately-or-else-you-will-regret-it-later-2928802"
    },
    {
      id: 4,
      title: "वैज्ञानिकों की चौंकाने वाली खोज! मिला ऐसा 'नया रंग' जिसे इंसानी आंखों ने कभी नहीं देखा",
      url: "https://www.abplive.com/technology/scientists-new-discovery-a-new-color-olo-was-found-that-human-eyes-have-never-seen-2928813"
    }
  ];

  const sliderStories1 = [
    {
      id: 1,
      title: "बिल भरना भूल गए? अब नहीं होगी परेशानी, PhonePe ऐप में आया शानदार फीचर, इन तरीकों से करें पेमेंट रिमाइंडर और ऑटो पे की सेटिंग",
      url: "https://www.abplive.com/technology/phonepe-app-new-update-phonepe-autopay-and-reminder-how-to-setup-on-upi-app-2927559",
      isPhoto: false
    },
    {
      id: 2,
      title: "चावल के दाने से भी छोटी, स्पीड में बिजली से तेज, चीन ने बनाई दुनिया की सबसे फास्ट हार्ड ड्राइव!,जानें इसके बारे में सबकुछ",
      url: "https://www.abplive.com/technology/smaller-than-a-grain-of-rice-chinese-researchers-innovated-poxiao-worlds-fastest-hard-drive-2927528",
      isPhoto: false
    },
    {
      id: 3,
      title: "पांच डेटिंग ऐप जो सिर्फ मुसलमानों के लिए है, क्या आप जानते हैं इनका नाम",
      url: "https://www.abplive.com/photo-gallery/technology/top-5-five-dating-apps-which-are-only-for-muslims-2927471",
      isPhoto: true
    },
    {
      id: 4,
      title: "‘स्मार्टफोन यूज करने वालों को जान का खतरा', बाबा वेंगा की भविष्यवाणी रूब कपां देगी",
      url: "https://www.abplive.com/technology/baba-venga-prediction-2025-using-smartphones-will-pose-a-great-danger-to-humans-2924033",
      isPhoto: false
    },
    {
      id: 5,
      title: "Instagram पर रील बनाने और देखने वालों की बल्ले-बल्ले, आ गया ऐसा धांसू फीचर कि यकीन नहीं होगा",
      url: "https://www.abplive.com/technology/instagram-blend-feature-launched-reel-makers-are-happy-know-how-to-use-it-2927373",
      isPhoto: false
    },
    {
      id: 6,
      title: "IPL 2025: हार्दिक पांडेया-धोनी संग ग्राउंड पर मस्ती करता दिखा रोबोटिक डॉग, क्या है ये नई टेक्नोलॉजी, जानिए",
      url: "https://www.abplive.com/photo-gallery/technology/ipl-2025-robotic-dog-seen-with-hardik-pandya-and-dhoni-what-is-this-new-technology-2927372",
      isPhoto: true
    },
    {
      id: 7,
      title: "'दौड़ता है, कूदता है और हार्ट भी बनाता है', IPL 2025 में एंटरटेनमेंट का तड़का लगा रहा है ये कैमरा डॉग, जानें इस रोबोट के बारे में रोचक बातें",
      url: "https://www.abplive.com/technology/runs-jumps-and-also-makes-hearts-this-camera-dog-is-adding-a-tadka-of-entertainment-to-ipl-2025-know-interesting-things-about-this-new-technology-2927225",
      isPhoto: false
    },
    {
      id: 8,
      title: "Monopoly से लेकर Wheel of Fortune तक, इन ऑनलाइन गेम्स को घर बैठे खेलकर आप कमा सकते हैं लाखों रुपये",
      url: "https://www.abplive.com/technology/from-monopoly-to-wheel-of-fortune-you-can-earn-lakhs-of-rupees-by-playing-these-online-games-sitting-at-home-2927271",
      isPhoto: false
    },
    {
      id: 9,
      title: "Airtel का बड़ा तोहफा! सिर्फ ₹451 में फ्री JioHotstar सब्सक्रिप्शन और 50GB डेटा, IPL 2025 का मजा अब बिना रुके",
      url: "https://www.abplive.com/technology/ipl-2025-airtel-launches-451-rupees-prepaid-plan-free-jiohotstar-subscription-and-50gb-data-just-451-rupees-enjoy-ipl-2025-non-stop-now-2927307",
      isPhoto: false
    }
  ];

  const sliderStories2 = [
    {
      id: 1,
      title: "चल गया पता, आखिर विराट कोहली कौन सा फोन करते हैं इस्तेमाल, कीमत कितनी? जानिए",
      url: "https://www.abplive.com/technology/virat-kohli-uses-iphone-or-vivo-which-smartphone-know-everything-2924155",
      isPhoto: false
    },
    {
      id: 2,
      title: "ChatGPT से 'Please' और 'Thank You' कहना बना मुसीबत! Sam Altman ने किया खुलासा – हर साल उड़ जाते हैं करोड़ों",
      url: "https://www.abplive.com/technology/saying-please-and-thank-you-using-chatgpt-has-become-a-problem-sam-altman-reveals-2929002",
      isPhoto: false
    },
    {
      id: 3,
      title: "Google को तगड़ा झटका, एंटीट्रस्ट केस में मिली हार, बेचना पड़ेगा Ad मैनेजर!",
      url: "https://www.abplive.com/photo-gallery/technology/google-gets-a-big-blow-loses-the-antitrust-case-will-have-to-sell-ad-manager-2928950",
      isPhoto: true
    },
    {
      id: 4,
      title: "इसे देख रह जाएंगे दंग! इंसानी मसल्स वाला ये रोबोट हिलता-डुलता, कांपता और गुस्से में भींचता है मुट्ठियां, देखिए वायरल वीडियो",
      url: "https://www.abplive.com/technology/human-like-robot-protoclone-by-clone-robotics-youtube-video-went-viral-know-how-it-works-2928641",
      isPhoto: false
    },
    {
      id: 5,
      title: "सिर्फ Instagram-Facebook नहीं! अब Snapchat से भी कमा सकते हैं पैसे, जानें क्या है तरीका",
      url: "https://www.abplive.com/technology/how-to-earn-money-from-snapchat-know-the-method-tech-tips-hindi-2926385",
      isPhoto: false
    },
    {
      id: 6,
      title: "सिर्फ 1000 लैपटॉप की बैटरियों से 8 साल तक चलाई घर की बिजली! इस शख्स की जुगाड़ू सोच हिला देगी दिमाग",
      url: "https://www.abplive.com/technology/the-house-was-powered-for-8-years-with-just-1000-laptop-batteries-know-how-this-happens-2928514",
      isPhoto: false
    },
    {
      id: 7,
      title: "इस साल के अंत तक महंगे हो सकते हैं मोबाइल रिचार्ज, क्या फिर से जेब पर बढ़ेगा बोझ? जानें पूरी जानकारी",
      url: "https://www.abplive.com/technology/mobile-recharges-may-become-expensive-by-the-end-of-this-year-airtel-reliance-jio-vodafone-idea-2928132",
      isPhoto: false
    },
    {
      id: 8,
      title: "आपका स्मार्टफोन सुनता है आपकी सारी बातें, फोन का ये फीचर करता है जासूसी, जानें कैसे करें सेटिंग में बदलाव",
      url: "https://www.abplive.com/photo-gallery/technology/mobile-spying-your-smartphone-listens-to-all-your-conversations-know-how-to-change-the-settings-2921333",
      isPhoto: true
    },
    {
      id: 9,
      title: "Inverter और Non-Inverter AC में क्या होता है फर्क? जानें आपके लिए कौन सा होता है बेहतर",
      url: "https://www.abplive.com/technology/gadgets/what-is-the-difference-between-inverter-and-non-inverter-ac-know-which-one-is-better-for-you-2920631",
      isPhoto: false
    }
  ];

  return (
    <>
    <section className="py-4 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full mt-10">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="mr-2 sm:mr-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="text-red-600 sm:w-32 sm:h-32">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#top-story-label" />
            </svg>
          </div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold">टेक्नोलॉजी न्यूज़</h1>
        </div>
        <div>
          <a href="https://www.abplive.com/technology/page-2" title="More Stories" aria-label="More Stories" className="text-gray-600 hover:text-red-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="12" viewBox="0 0 33 16" fill="none" className="sm:w-33 sm:h-16">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#more-story" />
            </svg>
          </a>
        </div>
      </div>

      {/* Top Stories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {/* Main Story */}
        <div className="md:col-span-2">
          {topStories.map(story => (
            <a key={story.id} href={story.url} title={story.title} className="block group">
              <div className="relative">
                <div className="absolute top-1 sm:top-2 left-1 sm:left-2 bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">टेक्नोलॉजी</div>
                <div className="overflow-hidden rounded-lg aspect-w-16 aspect-h-9">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                    }}
                  />
                </div>
              </div>
              <h2 className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl font-bold group-hover:text-red-600 line-clamp-2">{story.title}</h2>
            </a>
          ))}
        </div>

        {/* Sub Stories */}
        <div className="space-y-3 sm:space-y-4">
          {subStories.map(story => (
            <a key={story.id} href={story.url} title={story.title} className="block group">
              <div className="flex items-start">
                <div className="mr-1 sm:mr-2 mt-0.5 sm:mt-1 flex-shrink-0">
                  <div className="bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">टेक्नोलॉजी</div>
                </div>
                <h3 className="text-sm sm:text-base md:text-lg font-medium group-hover:text-red-600 line-clamp-3">{story.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Stories Slider */}
      <div className="mb-6 sm:mb-8">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={16}
          slidesPerView={1}
          autoplay={{
            delay: 10000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 12,
            },
            640: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
          }}
          className="swiper-container"
        >
          <SwiperSlide>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {sliderStories1.slice(0, 9).map(story => (
                <a key={story.id} href={story.url} title={story.title} className="block group p-2 sm:p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-start">
                    <div className="mr-1 sm:mr-2 mt-0.5 sm:mt-1 flex-shrink-0">
                      <div className="bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">टेक्नोलॉजी</div>
                    </div>
                    <h3 className="text-sm sm:text-base font-medium group-hover:text-red-600 line-clamp-3">
                      {story.isPhoto && (
                        <span className="inline-block mr-1">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-gray-500 sm:w-16 sm:h-16">
                            <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#photo-story" />
                          </svg>
                        </span>
                      )}
                      {story.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {sliderStories2.slice(0, 9).map(story => (
                <a key={story.id} href={story.url} title={story.title} className="block group p-2 sm:p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-start">
                    <div className="mr-1 sm:mr-2 mt-0.5 sm:mt-1 flex-shrink-0">
                      <div className="bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">टेक्नोलॉजी</div>
                    </div>
                    <h3 className="text-sm sm:text-base font-medium group-hover:text-red-600 line-clamp-3">
                      {story.isPhoto && (
                        <span className="inline-block mr-1">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-gray-500 sm:w-16 sm:h-16">
                            <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#photo-story" />
                          </svg>
                        </span>
                      )}
                      {story.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Pagination */}
      <div className="flex justify-center">
        <ul className="flex flex-wrap space-x-1 sm:space-x-2">
          <li>
            <a href="https://www.abplive.com/technology" className="block px-2 sm:px-3 py-1 bg-red-600 text-white rounded text-sm sm:text-base">1</a>
          </li>
          <li>
            <a href="https://www.abplive.com/technology/page-2" className="block px-2 sm:px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm sm:text-base">2</a>
          </li>
          <li>
            <a href="https://www.abplive.com/technology/page-3" className="block px-2 sm:px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm sm:text-base">3</a>
          </li>
          <li>
            <a href="https://www.abplive.com/technology/page-4" className="block px-2 sm:px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm sm:text-base">4</a>
          </li>
          <li>
            <a href="https://www.abplive.com/technology/page-5" className="block px-2 sm:px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm sm:text-base">5</a>
          </li>
          <li>
            {/* <a href="https://www.abplive.com/technology/page-2" title="Next Page" className="block px-2 sm:px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" width="6" height="10" viewBox="0 0 8 12" fill="none" className="text-gray-600 sm:w-8 sm:h-12">
                <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#next-page" />
              </svg>
            </a> */}
          </li>
        </ul>
      </div>
    </section>
    <VideoStories/>
    <PhotoStories/>
    <WebStories/>
    <Footer/>
    </>
  );
};

export default TechnologyNews;