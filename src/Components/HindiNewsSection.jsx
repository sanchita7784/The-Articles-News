import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const HindiNewsSection = () => {
  const sliderNews = [
    {
      id: 1,
      title: "पैदल चलते हुए हो रही ये परेशानी तो समझ जाएं आने वाला है हार्ट अटैक, तुरंत कराएं टेस्ट",
      category: "हेल्थ",
      url: "https://www.abplive.com/lifestyle/health/these-symptoms-seen-while-walking-indicate-a-heart-attack-2927921",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/8eedf19b9f8a256ecb73c21d732bd3df17450389365891222_original.jpg?impolicy=abp_cdn&imwidth=300"
    },
    {
      id: 2,
      title: "ब्राह्मण समुदाय पर कमेंट पर बुरे फंसे अनुराग कश्यप, मुंबई पुलिस में हुई शिकायत दर्ज",
      category: "बॉलीवुड",
      url: "https://www.abplive.com/entertainment/bollywood/anurag-kashyap-controversial-remark-on-brahmin-community-now-complaint-filed-against-him-in-mumbai-police-ann-2928069",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/c0a4204abce1df8eac94fc8a9cee1b8a1745048899505209_original.jpg?impolicy=abp_cdn&imwidth=300"
    },
    {
      id: 3,
      title: "राजस्थान और लखनऊ के बीच आज का दूसरा मैच, जानें प्लेइंग-11, पिच रिपोर्ट और मैच प्रिडिक्शन",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/rajasthan-royals-vs-lucknow-super-giants-playing-11-sawai-mansingh-stadium-jaipur-pitch-report-rr-vs-lsg-match-prediction-ipl-2025-2928048",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/727e5b93731eeca8f359a442aa7ade061745046718137143_original.jpeg?impolicy=abp_cdn&imwidth=300"
    },
    {
      id: 4,
      title: "अफगानिस्तान में हिली धरती, झटकों के बाद घरों से दौड़े लोग, 5.9 थी रिक्टर स्केल पर तीव्रता",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/earthquake-jolts-5-9-magnitude-hits-afghanistan-ajikistan-border-region-tremors-felt-in-kashmir-2928038",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/04/0345f5241f540531cdbca5d8c93fec6b1743777526991708_original.jpg?impolicy=abp_cdn&imwidth=300"
    },
    {
      id: 5,
      title: "उत्तराखंड बोर्ड ने जारी किया रिजल्ट, कम नंबर आए? चिंता छोड़िए, ये हैं आपके पास मौजूद ऑप्शन",
      category: "शिक्षा",
      url: "https://www.abplive.com/photo-gallery/education/uk-board-results-2025-10th-12th-result-out-options-if-you-got-less-marks-in-exam-2927637",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/737b4313da6453457038a31b7199825b1744976396308349_original.jpeg?impolicy=abp_cdn&imwidth=300",
      isPhotoStory: true
    }
  ];

  const newsStories = [
    {
      id: 1,
      title: "अगर पासपोर्ट में आया इस जगह का नाम तो नहीं मिलेगा अमेरिका का वीजा! ट्रंप सरकार ने बदला बड़ा नियम",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/us-marco-rubio-announced-that-foreign-visa-applicants-who-visit-gaza-strip-will-be-subjected-to-intense-scrutiny-of-social-media-2927861"
    },
    {
      id: 2,
      title: "सवाई मानसिंह स्टेडियम की पिच रिपोर्ट, RR vs LSG हेड टू हेड और जानिए इस ग्राउंड का IPL रिकार्ड्स",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/rr-vs-lsg-pitch-report-sawai-mansingh-stadium-jaipur-ipl-records-and-rajasthan-royals-vs-lucknow-super-giants-head-to-head-2927987"
    },
    {
      id: 3,
      title: "बिहार विधानसभा चुनाव को लेकर राजनीतिक गलियारों में हलचल तेज; एनडीए और महागठबंधन में क्या हो रहा है",
      category: "बिहार",
      url: "https://www.abplive.com/states/bihar/bihar-election-2025-political-updates-abpp-2925956",
      isPremium: true
    },
    {
      id: 4,
      title: "कनाडा में इंडियन स्टूडेंट की गोली मारकर हत्या, बस स्टैंड पर इंतजार कर रही थी हरसिमरत रंधावा",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/canada-21-year-old-indian-student-harsimrat-randhawa-shot-dead-after-get-hit-by-stray-bullet-in-ontario-2927958"
    },
    {
      id: 5,
      title: "दिल्ली में भरभराकर गिरी 4 मंजिला बिल्डिंग, 4 की मौत, 10 लोगों के फंसे होने की आशंका",
      category: "दिल्ली NCR",
      url: "https://www.abplive.com/states/delhi-ncr/delhi-building-collapsed-mustafabad-4-storey-building-collapsed-four-died-many-trapped-under-rubble-ann-2927853"
    },
    {
      id: 6,
      title: "क्या कर्नाटक तोड़ेगा 50% आरक्षण की सीमा? जाति सर्वे की सच्चाई",
      category: "न्यूज़",
      url: "https://www.abplive.com/news/karnataka-caste-survey-report-2025-key-findings-and-controversies-abpp-2925883",
      isPremium: true
    },
    {
      id: 7,
      title: "आ गई EPFO 3.0 को लेकर बड़ी न्यूज़! अब एटीएम से ही निकलेगा पैसा, जानें कब से मिलेगी ये सुविधा",
      category: "बिजनेस",
      url: "https://www.abplive.com/business/epfo-new-updates-on-may-or-june-to-withdraw-cash-from-any-atm-2928036"
    }
  ];

  return (
    <section className="max-w-screen-xl mx-auto px-2 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6">
      {/* Section Heading */}
      <div className="flex items-center mb-2 sm:mb-4 md:mb-6">
        <div className="mr-2 sm:mr-3">
          <svg width="24" height="24" sm:width="32" sm:height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 0L20.944 11.056L32 16L20.944 20.944L16 32L11.056 20.944L0 16L11.056 11.056L16 0Z" fill="#FF0000"/>
          </svg>
        </div>
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Hindi News</h1>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-2 sm:gap-4 md:gap-6">
        {/* Left Column - Main Story and List */}
        <div className="lg:w-2/3 w-full">
          {/* Hero Story */}
          <a 
            href="https://www.abplive.com/news/india/rahul-gandhi-statement-on-congress-and-his-family-ideology-jawaharlal-nehru-indira-gandhi-and-more-2928075" 
            className="block mb-2 sm:mb-4"
          >
            <div className="bg-blue-600 text-white text-xs sm:text-sm font-medium px-2 py-1 inline-block rounded mb-1 sm:mb-2">
              इंडिया
            </div>
            <div className="aspect-w-16 aspect-h-9 mb-1 sm:mb-2">
              <img 
                src="https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/164a2ad97746f09a1bdb3effdc7974d91745048535217208_original.jpg?impolicy=abp_cdn&imwidth=470" 
                alt="'उन्होंने हमें राजनीति नहीं सिखाई', राहुल गांधी ने बताया पंडित नेहरू से परिवार ने क्या-क्या सीखा?" 
                className="w-full h-auto rounded-lg"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png';
                }}
              />
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 hover:text-blue-700">
              'उन्होंने हमें राजनीति नहीं सिखाई', राहुल गांधी ने बताया पंडित नेहरू से परिवार ने क्या-क्या सीखा?
            </h2>
          </a>

          {/* News List */}
          <div className="space-y-2 sm:space-y-3">
            {newsStories.slice(0, 4).map((story) => (
              <a 
                key={story.id}
                href={story.url} 
                className="block group"
              >
                <div className="flex items-center">
                  <div className="flex items-center mr-1 sm:mr-2">
                    <div className={`text-xs sm:text-sm font-medium px-1 sm:px-2 py-0.5 sm:py-1 rounded ${
                      story.category === 'विश्व' ? 'bg-green-600 text-white' :
                      story.category === 'आईपीएल' ? 'bg-orange-600 text-white' :
                      story.category === 'बिहार' ? 'bg-purple-600 text-white' :
                      'bg-blue-600 text-white'
                    }`}>
                      {story.category}
                    </div>
                    {story.isPremium && (
                      <svg className="ml-1 sm:ml-2" width="12" height="12" sm:width="16" sm:height="16" viewBox="0 0 16 16" fill="#FFD700">
                        <path d="M8 0L10.472 5.528L16 8L10.472 10.472L8 16L5.528 10.472L0 8L5.528 5.528L8 0Z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base md:text-lg font-medium text-gray-800 group-hover:text-blue-700">
                    {story.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column - Slider and Additional Stories */}
        <div className="lg:w-1/3 w-full">
          {/* News Slider */}
          <div className="mb-2 sm:mb-4">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={8}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop={true}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 12,
                },
                1024: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                }
              }}
            >
              {sliderNews.map((news) => (
                <SwiperSlide key={news.id}>
                  <a href={news.url} className="block">
                    <div className={`text-xs sm:text-sm font-medium px-1 sm:px-2 py-0.5 sm:py-1 rounded inline-block ${
                      news.category === 'हेल्थ' ? 'bg-pink-600 text-white' :
                      news.category === 'बॉलीवुड' ? 'bg-red-600 text-white' :
                      news.category === 'आईपीएल' ? 'bg-orange-600 text-white' :
                      news.category === 'विश्व' ? 'bg-green-600 text-white' :
                      'bg-blue-600 text-white'
                    }`}>
                      {news.category}
                    </div>
                    <div className="aspect-w-16 aspect-h-9 my-1 sm:my-2">
                      <img 
                        src={news.image} 
                        alt={news.title} 
                        className="w-full h-auto rounded-lg"
                        onError={(e) => {
                          e.target.onerror = null; 
                          e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png';
                        }}
                      />
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-medium text-gray-800 hover:text-blue-700">
                      {news.isPhotoStory && (
                        <svg className="inline mr-1" width="12" height="12" sm:width="16" sm:height="16" viewBox="0 0 16 16" fill="#FF0000">
                          <path d="M14 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H14C15.1 16 16 15.1 16 14V2C16 0.9 15.1 0 14 0ZM14 14H2V2H14V14ZM4 12L6 9L8 12L12 7L14 10V4H4V12Z" />
                        </svg>
                      )}
                      {news.title}
                    </h3>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {/* Additional Stories */}
          <div className="space-y-2 sm:space-y-3">
            {newsStories.slice(4).map((story) => (
              <a 
                key={story.id}
                href={story.url} 
                className="block group"
              >
                <div className="flex items-center">
                  <div className="flex items-center mr-1 sm:mr-2">
                    <div className={`text-xs sm:text-sm font-medium px-1 sm:px-2 py-0.5 sm:py-1 rounded ${
                      story.category === 'दिल्ली NCR' ? 'bg-yellow-600 text-white' :
                      story.category === 'न्यूज़' ? 'bg-gray-600 text-white' :
                      story.category === 'बिजनेस' ? 'bg-indigo-600 text-white' :
                      'bg-blue-600 text-white'
                    }`}>
                      {story.category}
                    </div>
                    {story.isPremium && (
                      <svg className="ml-1 sm:ml-2" width="12" height="12" sm:width="16" sm:height="16" viewBox="0 0 16 16" fill="#FFD700">
                        <path d="M8 0L10.472 5.528L16 8L10.472 10.472L8 16L5.528 10.472L0 8L5.528 5.528L8 0Z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base md:text-lg font-medium text-gray-800 group-hover:text-blue-700">
                    {story.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HindiNewsSection;