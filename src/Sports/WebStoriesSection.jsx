import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const WebStoriesSection = () => {
  const stories = [
    {
      id: 1,
      title: "पहले टेस्ट मैच के एक ओवर में कितनी गेंद होती थीं? जानें",
      url: "https://www.abplive.com/web-stories/cricket/how-many-bowls-were-bowled-in-one-over-before-in-test-cricket-old-rules-aus-vs-eng-2928796",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/561397e38b2b1a65a86d0a8ebe37bb2717451529348491173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "क्रिकेट",
    },
    {
      id: 2,
      title: "कैसे खरीदें IPL 2025 के फाइनल मुकाबले का टिकट?",
      url: "https://www.abplive.com/web-stories/ipl/how-to-buy-ipl-2025-final-ticket-eden-gardens-2928864",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/61d92fe821b6869b90b1c77e99faddee17451621388501173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
    {
      id: 3,
      title: "IPL 2025 के रोबोट डॉग को मिला नाम",
      url: "https://www.abplive.com/web-stories/ipl/ipl-2025-robot-dog-got-its-name-champak-2928850",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/6a07c8f8f6ddfd1c93f1c86ef95c0fcd17451601530511173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
    {
      id: 4,
      title: "IPL में सबसे ज्यादा अर्धशतक लगाने वाले 5 बल्लेबाज, कितने नंबर पर हैं विराट?",
      url: "https://www.abplive.com/web-stories/ipl/top-five-batsman-with-most-half-centuries-in-ipl-virat-kohli-david-warner-rohit-sharma-kl-rahul-2928837",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/22bf6335f6b0776dde31ce4aec6ff84317451572934201173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
    {
      id: 5,
      title: "IPL 2025 की बेस्ट अनकैप्ड इलेवन, किसी भी टीम को दे सकती है मात",
      url: "https://www.abplive.com/web-stories/ipl/ipl-2025-best-uncapped-eleven-which-can-beat-any-team-vaibhav-sooryavanshi-priyansh-arya-2928699",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/eed7efdc458384632f0ea339574c2b1a17451446985981173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
    {
      id: 6,
      title: "IPL के पहले सीजन में बॉल ब्वॉय थे श्रेयस अय्यर, जानें कब मिला खेलने का मौका",
      url: "https://www.abplive.com/web-stories/ipl/shreyas-iyer-was-a-ball-boy-in-first-season-of-ipl-indian-premier-league-2025-punjab-kings-2928667",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/ae29d5a4a0c888a3c0f89388d96e29ff17451416215171173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
    {
      id: 7,
      title: "हैदराबाद में मैच के समय हलीम खाते थे जडेजा, जानें क्या होता है यह फूड",
      url: "https://www.abplive.com/web-stories/sports/ajay-jadeja-used-to-eat-haleem-food-know-about-this-former-indian-cricketer-2928367",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/f9babfbe45f0a095c74b2fbb3387e5b917450798547611173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "स्पोर्ट्स",
    },
    {
      id: 8,
      title: "क्रिकेट मैच से पहले फुटबॉल क्यों खेलते हैं खिलाड़ी?",
      url: "https://www.abplive.com/web-stories/cricket/why-cricketers-play-football-before-cricket-match-like-virat-kohli-ms-dhoni-rohit-sharma-2928353",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/5e06f0a99e19e6ffb4824dc066ba595a17450772024991173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "क्रिकेट",
    },
    {
      id: 9,
      title: "गुजरात और दिल्ली मैच में बना बड़ा रिकॉर्ड, पहली बार हुआ ऐसा",
      url: "https://www.abplive.com/web-stories/ipl/gujarat-titans-chased-and-delhi-capitals-did-not-defend-score-of-over-200-for-the-first-time-in-ipl-history-gt-vs-dc-2928340",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/3a9a8fae582f9040f5f909cedfff1d9917450747725211173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
    {
      id: 10,
      title: "वैभव सूर्यवंशी बने IPL में डेब्यू करने वाले सबसे युवा खिलाड़ी, देखें टॉप-5 प्लेयर्स की लिस्ट",
      url: "https://www.abplive.com/web-stories/ipl/vaibhav-sooryavanshi-youngest-player-to-debut-in-ipl-see-top-5-players-list-rr-vs-lsg-2928330",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/1794f0d24360c623ab274ca91347e9a717450721100561173_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "आईपीएल",
    },
  ];

  useEffect(() => {
    // Custom styles for Swiper navigation and pagination
    const style = document.createElement('style');
    style.innerHTML = `
      .swiper-button-prev, .swiper-button-next {
        background: rgba(0, 0, 0, 0.5);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        color: white;
        --swiper-navigation-size: 20px;
      }
      .swiper-button-prev:after, .swiper-button-next:after {
        font-size: 20px;
      }
      .swiper-pagination-bullet {
        background: #6b7280;
        opacity: 0.5;
      }
      .swiper-pagination-bullet-active {
        background: #dc2626;
        opacity: 1;
      }
      @media (max-width: 640px) {
        .swiper-button-prev, .swiper-button-next {
          width: 32px;
          height: 32px;
          --swiper-navigation-size: 16px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <section className="reel-story bg-white py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 md:mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">वेब स्टोरीज</h2>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/web-stories/sports"
            title="More Web Stories"
            aria-label="More Web Stories"
            className="more-section-story text-gray-600 hover:text-red-600 flex items-center"
          >
            <svg width="24" height="12" viewBox="0 0 33 16" fill="none" className="w-6 h-3 sm:w  sm:w-8 sm:h-4">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Reel Story Wrapper */}
      <section className="reel-story-wrap">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={2.5}
          spaceBetween={12}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{ el: '.swiper-pagination', clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3.5, spaceBetween: 16 },
            768: { slidesPerView: 4.2, spaceBetween: 20 },
            1024: { slidesPerView: 5.5, spaceBetween: 20 },
          }}
          className="reel-stories"
        >
          {stories.map(story => (
            <SwiperSlide key={story.id}>
              <a
                href={story.url}
                title={story.title}
                className="video-slide block group"
                role="group"
                aria-label={`${story.id} / ${stories.length}`}
              >
                <div className="story-labels mb-2">
                  <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                    {story.category}
                  </div>
                </div>
                <div className="imgpod-9x16 mb-3 sm:mb-4 relative w-full aspect-[9/16] overflow-hidden rounded-lg">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://cdn.abplive.com/imagebank/default_9x16.png";
                    }}
                  />
                </div>
                <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600">
                  {story.title}
                </div>
              </a>
            </SwiperSlide>
          ))}
          <div className="swiper-button-prev absolute top-1/2 -left-2 sm:-left-4 transform -translate-y-1/2 z-10"></div>
          <div className="swiper-button-next absolute top-1/2 -right-2 sm:-right-4 transform -translate-y-1/2 z-10"></div>
          <div className="swiper-pagination mt-4"></div>
        </Swiper>
      </section>
    </section>
  );
};

export default WebStoriesSection;