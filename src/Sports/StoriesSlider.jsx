import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const SportsNewsSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const topStories = [
    {
      id: 1,
      title: "'मुझे 20 साल हो गए, मैं तेरे कोच को भी जानता हूं', बीच मैच में किसको विराट कोहली ने दिखाई 'दादागिरी', वीडियो वायरल",
      category: "आईपीएल",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/4d6b0eed5752e4ccefd2679c155c273e1745214363503130_original.JPG?impolicy=abp_cdn&imwidth=470",
      url: "https://www.abplive.com/sports/ipl/virat-kohli-shows-dadagiri-says-it-been-20-years-i-know-your-coach-too-angry-video-goes-viral-2929063"
    }
  ];

  const subStories = [
    {
      id: 2,
      title: "MS Dhoni: IPL 2025 में फिर दिखेगा 'कैप्टन कूल' का करिश्मा! क्या कहती है कुंडली",
      category: "ऐस्ट्रो",
      url: "https://www.abplive.com/astro/ms-dhoni-kundli-prediction-ipl-2025-guru-shani-mahadasha-2926205"
    },
    {
      id: 3,
      title: "टीम इंडिया के स्टार खिलाड़ियों में कौन शाकाहारी कौन मांसाहारी, देखिए पूरी लिस्ट",
      category: "आईपीएल",
      isPhoto: true,
      url: "https://www.abplive.com/photo-gallery/sports/ipl-virat-kohli-rohit-sharma-to-ms-dhoni-know-indian-cricketers-who-are-non-vegetarian-and-vegetarian-see-full-list-2928949"
    },
    {
      id: 4,
      title: "IPL 2025 के बीच शाहरुख खान को लेकर भुवनेश्वर कुमार ने ये क्या कह दिया, वीडियो हो गया वायरल",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-rcb-bowler-bhuvneshwar-kumar-big-statement-on-kkr-owner-shahrukh-khan-in-latest-interview-with-ranveer-allahbadia-2928909"
    },
    {
      id: 5,
      title: "MI vs CSK, IPL 2025: रोहित शर्मा के बल्ले ने उगली आग, रच दिया इतिहास, आलोचकों को दिया मुंहतोड़ जबाब",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-mi-vs-csk-rohit-sharma-created-history-gave-a-befitting-reply-to-critics-2928952"
    }
  ];

  const sliderStories = [
    [
      {
        id: 6,
        title: "IPL 2025: चेन्नई सुपर किंग्स के खिलाफ रोहित शर्मा ने लगा दी रिकॉर्ड्स की झड़ी, आप भी देखिए",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/ipl/rohit-sharma-set-many-records-against-chennai-super-kings-you-should-also-see-2928984"
      },
      {
        id: 7,
        title: "'बहुत बकवास...', मैच के बाद प्लेयर्स के बीच की बातचीत पर भुवनेश्नर कुमार का धमाकेदार खुलासा",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/ipl/ipl-2025-too-much-nonsense-bhuvneshwar-kumar-shocking-revelation-on-the-conversation-between-the-players-after-the-match-2928929"
      },
      {
        id: 8,
        title: "पानी में मस्ती करतीं दिखीं सारा तेंदुलकर, खूबसूरत तस्वीरें वायरल, किसके साथ गईं ट्रिप पर जानिए",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/cricket/sara-tendulkar-seen-having-fun-in-water-beautiful-pictures-viral-see-photos-2928942"
      },
      {
        id: 9,
        title: "पाकिस्तान की फजीहत, PSL के लाइव मैच में फोन पर IPL देखते हुए पकड़ा गया शख्स, वीडियो वायरल",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/cricket/pakistan-fan-watching-ipl-match-during-live-psl-game-goes-viral-social-media-reacts-2928917"
      },
      {
        id: 10,
        title: "MI vs CSK: MI ने लिया चेपॉक का बदला, रोहित-सूर्यकुमार ने की बंपर धुलाई; मुंबई 9 विकेट से जीती",
        category: "स्पोर्ट्स",
        isLive: true,
        url: "https://www.abplive.com/sports/ipl/mumbai-indians-vs-chennai-super-kings-playing-11-live-updates-mi-vs-csk-live-score-ball-by-ball-commentary-jiohotstar-ms-dhoni-hardik-pandya-2928795"
      }
    ],
    [
      {
        id: 11,
        title: "कल वैभव आज आयुष म्हात्रे, CSK ने इस बच्चे को दिया डेब्यू का मौका; किस्मत से IPL 2025 में मिली थी एंट्री",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/ipl/ipl-2025-csk-squad-17-years-old-ayush-mhatre-making-ipl-debut-mi-vs-csk-match-ayush-mhatre-age-2928833"
      },
      {
        id: 12,
        title: "विराट ने रचा इतिहास, बन गए IPL में सबसे ज्यादा 50+ स्कोर बनाने वाले बल्लेबाज; इस दिग्गज को पछाड़ा",
        category: "स्पोर्ट्स",
        isPhoto: true,
        url: "https://www.abplive.com/photo-gallery/sports/ipl-virat-kohli-becomes-player-with-most-fifty-plus-scores-in-ipl-leaves-behind-david-warner-pbks-vs-rcb-2928820"
      },
      {
        id: 13,
        title: "RCB ने 2 दिन के अंदर पंजाब से लिया बदला, घर में घुसकर 7 विकेट से रौंदा; विराट का ऐतिहासिक अर्धशतक",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/ipl/pbks-vs-rcb-highlights-ipl-2025-royal-challengers-bengaluru-beats-punjab-kings-by-7-wickets-virat-kohli-devdutt-padikkal-shreyas-iyer-2928777"
      },
      {
        id: 14,
        title: "आरसीबी ने पंजाब को 7 विकेट से हराया, कोहली का दमदार अर्धशतक",
        category: "स्पोर्ट्स",
        isLive: true,
        url: "https://www.abplive.com/sports/ipl/pbks-vs-rcb-live-score-updates-punjab-kings-vs-royal-challengers-bengaluru-live-scorecard-commentary-ipl-2025-mullanpur-2928633"
      },
      {
        id: 15,
        title: "बाइक जैसी स्पीड! विराट कोहली ने दौड़कर भागे 4 रन; दमदार फिटनेस से लूटी महफिल",
        category: "स्पोर्ट्स",
        url: "https://www.abplive.com/sports/ipl/virat-kohli-ran-four-runs-with-devdutt-padikkal-during-pbks-vs-rcb-match-ipl-2025-virat-kohli-fitness-2928787"
      }
    ]
  ];

  return (
    <section className="category-top-story bg-white py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-wrap justify-between items-center mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-red-600">
              <use xlinkHref="#top-story-label" />
            </svg>
          </div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">स्पोर्ट्स न्यूज़</h1>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/sports/page-2"
            title="More Stories"
            aria-label="More Stories"
            className="more-section-story text-gray-600 hover:text-red-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="33" height="16" viewBox="0 0 33 16" fill="none">
              <use xlinkHref="#more-story" />
            </svg>
          </a>
        </div>
      </div>

      {/* Story Wrapper */}
      <section className="story-wrapper mb-8">
        <div className="top-story-wrap flex flex-col lg:flex-row gap-6">
          {/* Main Story */}
          <div className="top-story-wrap-col-1 lg:w-2/3">
            {topStories.map(story => (
              <a
                key={story.id}
                href={story.url}
                title={story.title}
                className="hero-news block group"
              >
                <div className="story-labels">
                  <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mb-3">
                    {story.category}
                  </div>
                </div>
                <div className="relative w-full aspect-[16/9] mb-4 overflow-hidden rounded-lg">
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

          {/* Sub Stories */}
          <div className="top-story-wrap-col-2 lg:w-1/3">
            {subStories.map(story => (
              <a
                key={story.id}
                href={story.url}
                title={story.title}
                className="sub-news-story block mb-4 pb-4 border-b border-gray-200 last:border-0 last:mb-0 last:pb-0 group"
              >
                <div className="story-labels">
                  <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mb-2">
                    {story.category}
                  </div>
                </div>
                <div className="story-title text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 flex items-start">
                  {story.isPhoto && (
                    <span className="story-type inline-block mr-1 mt-1">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-500">
                        <use xlinkHref="#photo-story" />
                      </svg>
                    </span>
                  )}
                  <span>{story.title}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Category Stories Slider */}
        <section className="category-stories mt-8">
          <div className="category-stories-slider">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 10000, disableOnInteraction: false }}
              loop={true}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1, spaceBetween: 16 },
                768: { slidesPerView: 1, spaceBetween: 20 },
                1024: { slidesPerView: 1, spaceBetween: 24 },
              }}
              className="my-6"
            >
              {sliderStories.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className="category-stories-slider-slide grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {slide.map(story => (
                      <a
                        key={story.id}
                        href={story.url}
                        title={story.title}
                        className="sub-news-story block p-4 bg-gray-50 rounded-lg group hover:bg-gray-100 transition-colors"
                      >
                        <div className="story-labels">
                          <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mb-2">
                            {story.category}
                          </div>
                        </div>
                        <div className="story-title text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 flex items-start">
                          {story.isPhoto && (
                            <span className="story-type inline-block mr-1 mt-1">
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-500">
                                <use xlinkHref="#photo-story" />
                              </svg>
                            </span>
                          )}
                          {story.isLive && (
                            <span className="story-type-blog inline-block mr-1">
                              <svg width="36" height="17" viewBox="0 0 36 17" fill="none" className="text-red-600">
                                <use xlinkHref="#liveblog" />
                              </svg>
                            </span>
                          )}
                          <span>{story.title}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      </section>

      {/* Pagination */}
      <div className="category-pagination">
        <ul className="flex flex-wrap justify-center items-center gap-2">
          <li>
            <a
              href=""
              className="bg-red-600 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium"
            >
              1
            </a>
          </li>
          <li>
            <a
              href=""
              className="bg-gray-200 text-gray-700 w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium hover:bg-gray-300"
            >
              2
            </a>
          </li>
          <li>
            <a
              href=""
              className="bg-gray-200 text-gray-700 w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium hover:bg-gray-300"
            >
              3
            </a>
          </li>
          <li>
            <a
              href=""
              className="bg-gray-200 text-gray-700 w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium hover:bg-gray-300"
            >
              4
            </a>
          </li>
          <li>
            <a
              href=""
              className="bg-gray-200 text-gray-700 w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium hover:bg-gray-300"
            >
              5
            </a>
          </li>
          <li>
            <a
              href=""
              title="Next Page"
              className="bg-gray-200 text-gray-700 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="12" viewBox="0 0 8 12" fill="none">
                <use xlinkHref="#next-page" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default SportsNewsSection;