import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import LatestVideosSection from './BusinessVideoSection';
import PhotoGallerySection from './PhotoGallerySection';
import WebStories from './WebStories';
import Footer from '../Components/Footer';

const BusinessNewsSection = () => {
  const topStories = [
    {
      title: "अगर अमेरिका से किया व्यापार समझौता तो चीन लेगा बदला, जारी की चेतावनी, जानें बीजिंग खतरनाक प्लान",
      url: "https://www.abplive.com/business/china-big-warning-for-countries-signing-trade-deals-with-united-states-2929170",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/cb924d1a13be00170e2140d3b98a38f31745220120929120_original.jpg?impolicy=abp_cdn&imwidth=470",
      isLatest: true,
    },
  ];

  const secondaryStories = [
    {
      id: 1,
      title: "बदल रहे ATM नियम: 1 मई से पैसा निकालना और बैंलेस चेक करना होगा महंगा, जानें क्या लगेगा चार्ज",
      url: "https://www.abplive.com/business/cash-withdrawal-and-check-balance-rules-will-change-from-1-may-know-latest-hikes-2929128",
    },
    {
      id: 2,
      title: "मार्च तिमाही के धमाकेदार रिजल्ट के बाद Just Dial के शेयर पर टूट पड़े निवेशक, 13 परसेंट उछलकर इतनी हुई कीमत",
      url: "https://www.abplive.com/business/just-dial-share-jumped-up-to-13-percent-these-are-the-key-factors-behind-the-just-dial-shares-surge-2929121",
    },
    {
      id: 3,
      title: "लंबी छुट्टियों के बाद तेजी के साथ खुला शेयर बाजार, इन 10 शेयरों में दिख रही ज्यादा हलचल",
      url: "https://www.abplive.com/business/stock-market-opened-with-a-boom-after-a-long-weekend-sensex-jumped-by-600-points-2929056",
    },
    {
      id: 4,
      title: "'जिस जॉब मॉडल ने भारत को बनाया, अब वो बर्बादी की कगार पर', एक्सपर्ट की बड़ी चेतावनी",
      url: "https://www.abplive.com/business/marcellus-investment-saurabh-mukherjea-warns-job-model-that-built-india-is-dying-2929034",
    },
  ];

  const sliderStories = [
    [
      {
        id: 5,
        title: "सोना खरीदने जा रहे हैं तो रुकिए...यहां पढ़िए क्या कह रहे हैं एक्सपर्ट, गिरेगा भाव या 1 लाख के पार जाएगी कीमत",
        url: "https://www.abplive.com/business/gold-mcx-price-is-it-right-to-buy-gold-now-know-what-experts-say-about-gold-2928797",
        isVideo: false,
      },
      {
        id: 6,
        title: "गौतम अडानी की ये कंपनी दे सकती है छप्परफाड़ रिटर्न, प्रॉफिट और रेवेन्यू के मामले में सबसे आगे",
        url: "https://www.abplive.com/business/gautam-adani-company-adani-energy-solutions-can-give-superhit-returns-2928773",
        isVideo: false,
      },
      {
        id: 7,
        title: "विजय केडिया ने बताया कैसे आप बन सकते हैं करोड़पति! कहा- नहीं चाहिए लाखों की सैलरी, देखें वीडियो",
        url: "https://www.abplive.com/business/vijay-kedia-told-how-you-can-become-a-millionaire-said-i-dont-need-a-salary-of-lakhs-2928746",
        isVideo: false,
      },
      {
        id: 8,
        title: "INTERVIEW: Real Estate Expert Monu Chauhan से जानिए Housing Finance की Growth & Indian Economy Predictions I Paisa Live",
        url: "https://www.abplive.com/videos/business/interview-know-housing-finance-growth-indian-economy-predictions-from-real-estate-expert-monu-chauhan-i-paisa-live-2928730",
        isVideo: true,
      },
      {
        id: 9,
        title: "Nifty Bank हो गया है 'बुल' पर सवार...अब बैंकिंग स्टॉक भरेंगे निवेशकों की तिजोरी, पढ़े पूरी रिपोर्ट",
        url: "https://www.abplive.com/business/nifty-bank-is-riding-the-bull-now-banking-stocks-will-fill-investors-coffers-read-the-full-report-2928707",
        isVideo: false,
      },
      {
        id: 10,
        title: "बिकवाली भूल जमकर भारतीय शेयरों में पैसे लगा रहे हैं FPIs, 2 दिनों में 10,824 करोड़ रुपये का किया निवेश",
        url: "https://www.abplive.com/business/fpis-are-investing-heavily-in-indian-shares-invested-10824-crore-in-2-days-2928675",
        isVideo: false,
      },
      {
        id: 11,
        title: "मुकेश अंबानी की हर रोज की कमाई जानकर उड़ जाएंगे आपके होश, हर घंटे होता है करोड़ों का प्रॉफिट",
        url: "https://www.abplive.com/business/mukesh-ambani-net-worth-and-daily-earnings-will-leave-you-surprised-know-the-details-2928640",
        isVideo: false,
      },
      {
        id: 12,
        title: "सेंसेक्स की टॉप-10 कंपनियों का मार्केट कैप 3.84 करोड़ रुपये बढ़ा, इस बैंक को हुआ सबसे ज्यादा फायदा",
        url: "https://www.abplive.com/business/market-cap-of-the-top-10-companies-of-sensex-increased-by-3-84-crore-rupees-hdfc-bank-benefited-the-most-2928588",
        isVideo: false,
      },
      {
        id: 13,
        title: "RBI ने क्यों किया सोमवार को बैंक बंद रहने का ऐलान? देखें अप्रैल में और कौन-कौन से दिन बैंकों की रहेगी छुट्टी",
        url: "https://www.abplive.com/business/banks-will-also-remain-closed-on-21-april-know-why-rbi-declared-bank-holiday-on-21-april-2928558",
        isVideo: false,
      },
    ],
    [
      {
        id: 14,
        title: "Gold Price Today: सोना 21 अप्रैल को हुआ कितना सस्ता? क्या ये खरीदने का सही मौका? जानें आपके शहर के नए रेट्स",
        url: "https://www.abplive.com/business/gold-price-on-21st-april-2025-monday-know-latest-rates-of-silver-and-gold-2928957",
        isVideo: false,
      },
      {
        id: 15,
        title: "बैंकिंग स्टॉक्स में तेजी से गुलजार भारतीय शेयर बाजार, 540 अंक उछला सेंसेक्स, 24000 के करीब निफ्टी",
        url: "https://www.abplive.com/business/stock-market-today-21-april-bse-nse-sensex-nifty-know-latest-updates-here-2928973",
        isVideo: false,
      },
      {
        id: 16,
        title: "ट्रंप के टैरिफ ने बरपाया पूरी दुनिया पर कहर, लेकिन कैसे नहीं हिला पाया भारतीय बाजार!",
        url: "https://www.abplive.com/business/how-indian-market-full-recover-amid-global-uncertainty-and-trump-tariff-2928937",
        isVideo: false,
      },
      {
        id: 17,
        title: "मिलेगी राहत? कच्चे तेल की कीमतों में बड़ी गिरावट, टूटा पिछले साल का रिकार्ड, जानें नई कीमत",
        url: "https://www.abplive.com/business/crude-oil-price-lowest-in-last-four-years-may-get-relief-of-people-2928914",
        isVideo: false,
      },
      {
        id: 18,
        title: "क्या Share Market में फिर से लौटेगी रौनक? | Paisa Live",
        url: "https://www.abplive.com/videos/business/will-the-stock-market-regain-its-shine-paisa-live-2928906",
        isVideo: true,
      },
      {
        id: 19,
        title: "ICICI बैंक & NIIT-IFBI कंपनी में बेचेगा अपनी 18.8% हिस्सेदारी, जानिए सौदे की वजह? | Paisa Live",
        url: "https://www.abplive.com/videos/business/icici-bank-niit-ifbi-will-sell-their-18-8-stake-in-the-company-know-the-reason-behind-the-deal-paisa-live-2928905",
        isVideo: true,
      },
      {
        id: 20,
        title: "72, 114 और 144 का नियम... आसान फॉर्मूले से जानिए कब कितनी गुना बढ़ेगा आपका निवेश किया हुआ पैसा",
        url: "https://www.abplive.com/business/rule-of-72-114-and-144-know-with-a-simple-formula-when-and-how-many-times-your-invested-money-will-grow-2928890",
        isVideo: false,
      },
      {
        id: 21,
        title: "पोर्टफोलियो में नहीं हैं तो तुरंत कर लीजिए शामिल...इन 6 बड़ी कंपनियों के शेयर बरसाने वाले हैं पैसा",
        url: "https://www.abplive.com/business/many-stocks-including-tcs-infosys-hdfc-bank-and-swaraj-engines-are-going-to-give-dividend-2928875",
        isVideo: false,
      },
      {
        id: 22,
        title: "सिर्फ राजा-महाराजा नहीं इन लोगों के पास भी है अरबों का सोना, यहां पढ़िए सबके नाम",
        url: "https://www.abplive.com/business/gold-price-not-just-kings-and-maharajas-these-people-also-have-gold-worth-billions-2928842",
        isVideo: false,
      },
    ],
  ];

  useEffect(() => {
    // Custom styles for Swiper pagination
    const style = document.createElement('style');
    style.innerHTML = `
      .swiper-pagination-bullet {
        background: #6b7280;
        opacity: 0.5;
      }
      .swiper-pagination-bullet-active {
        background: #dc2626;
        opacity: 1;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
    <section className="category-section bg-white py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto mt-12">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 md:mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h1 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">बिजनेस न्यूज़</h1>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/business/page-2"
            title="More Stories"
            aria-label="More Stories"
            className="more-section-story text-gray-600 hover:text-red-600 flex items-center"
          >
            <svg width="24" height="12" viewBox="0 0 33 16" fill="none" className="w-6 h-3 sm:w-8 sm:h-4">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Story Wrapper */}
      <section className="story-wrapper">
        {/* Top Story */}
        <div className="top-story-wrap grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {/* Main Story */}
          <div className="top-story-wrap-col-1 lg:col-span-2">
            {topStories.map((story, index) => (
              <a
                key={index}
                href={story.url}
                title={story.title}
                className="hero-news block relative rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="story-labels absolute top-2 left-2 z-10 flex items-center gap-2">
                  <div className="story-labels-category-name bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                    बिजनेस
                  </div>
                  {story.isLatest && (
                    <div className="story-labels-story-type bg-black text-white text-xs sm:text-sm px-2 py-1 rounded flex items-center">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mr-1 w-3.5 h-3.5 sm:w-4 sm:h-4 text-white">
                        <path fill="currentColor" d="M8 0a8 8 0 1 0 8 8 8 8 0 0 0-8-8zm0 14a6 6 0 1 1 6-6 6 6 0 0 1-6 6zm1-9H7v5h4V7H9z"/>
                      </svg>
                      Latest
                    </div>
                  )}
                </div>
                <div className="imgpod-16x9 relative w-full aspect-[16/9] overflow-hidden rounded-lg mb-2 sm:mb-3 md:mb-4">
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
                <div className="hero-news-title text-base sm:text-lg md:text-xl font-bold text-gray-900 group-hover:text-red-600">
                  {story.title}
                </div>
              </a>
            ))}
          </div>

          {/* Secondary Stories */}
          <div className="top-story-wrap-col-2 flex flex-col gap-3 sm:gap-4">
            {secondaryStories.map(story => (
              <a
                key={story.id}
                href={story.url}
                title={story.title}
                className="sub-news-story block group"
              >
                <div className="story-labels mb-1">
                  <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                    बिजनेस
                  </div>
                </div>
                <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600">
                  {story.title}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Category Stories Slider */}
        <section className="category-stories mb-4 sm:mb-6">
          <div className="category-stories-slider">
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              pagination={{ el: '.swiper-pagination', clickable: true }}
              autoplay={{ delay: 10000, disableOnInteraction: false }}
              loop={true}
              breakpoints={{
                640: { slidesPerView: 1, slidesPerGroup: 1 },
                768: { slidesPerView: 2, slidesPerGroup: 2 },
                1024: { slidesPerView: 3, slidesPerGroup: 3 },
              }}
              className="swiper-container"
            >
              {sliderStories.flat().map((story, index) => (
                <SwiperSlide key={story.id}>
                  <a
                    href={story.url}
                    title={story.title}
                    className="sub-news-story block p-2 sm:p-3 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all duration-300 group"
                  >
                    <div className="story-labels mb-1">
                      <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                        बिजनेस
                      </div>
                    </div>
                    <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600 flex items-center gap-2">
                      {story.isVideo && (
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-gray-600 w-3.5 h-3.5 sm:w-4 sm:h-4">
                          <path fill="currentColor" d="M8 0a8 8 0 1 0 8 8 8 8 0 0 0-8-8zm0 14a6 6 0 1 1 6-6 6 6 0 0 1-6 6zm-2-8v4l4-2-4-2z"/>
                        </svg>
                      )}
                      <span>{story.title}</span>
                    </div>
                  </a>
                </SwiperSlide>
              ))}
              <div className="swiper-pagination mt-4"></div>
            </Swiper>
          </div>
        </section>
      </section>

      {/* Pagination */}
      <div className="category-pagination flex justify-center mt-4 sm:mt-6">
        <ul className="flex items-center gap-2">
          <li>
            <a
              href="https://www.abplive.com/business"
              className="bg-red-600 text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-medium"
            >
              1
            </a>
          </li>
          {[2, 3, 4, 5].map(page => (
            <li key={page}>
              <a
                href={`https://www.abplive.com/business/page-${page}`}
                className="bg-gray-200 text-gray-700 hover:bg-red-600 hover:text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-medium"
              >
                {page}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://www.abplive.com/business/page-2"
              title="Next Page"
              className="bg-gray-200 text-gray-700 hover:bg-red-600 hover:text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-medium flex items-center"
            >
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" className="inline-block">
                <path fill="currentColor" d="M2 0L0 2h2v8H0l2 2 2-2H2V2h2L2 0z"/>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
    <LatestVideosSection/>
    <PhotoGallerySection/>
    <WebStories/>
    <Footer/>
    </>
  );
};

export default BusinessNewsSection;