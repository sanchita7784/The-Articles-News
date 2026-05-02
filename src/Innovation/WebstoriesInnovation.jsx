import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const WebStories = () => {
  const webStories = [
    {
      id: 1,
      title: "Free Fire में अकेले लड़ो और जीतो! जानिए Solo Match जीतने के 10 धमाकेदार टिप्स जो प्रो प्लेयर्स भी छुपाते हैं",
      url: "https://www.abplive.com/web-stories/technology/free-fire-max-tips-and-tricks-know-10-amazing-tips-to-win-solo-match-2928974",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/6e94fa8b88763a3fd3c09db03c68738a17452076827591071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 2,
      title: "ये हैं टॉप 5 Games जो देते हैं PUBG को टक्कर! फटाफट चेक करें लिस्ट",
      url: "https://www.abplive.com/web-stories/technology/these-are-the-top-5-games-that-compete-with-pubg-check-the-list-quickly-2928968",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/b7d06fa4c124631296a9feb6f46d520217452073487991071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 3,
      title: "Free Fire में Gloo Wall का ऐसा इस्तेमाल किसी ने नहीं बताया होगा! प्रो लेवल ट्रिक्स जानें और बनें मैच के किंग",
      url: "https://www.abplive.com/web-stories/technology/how-to-use-gloo-wall-in-free-fire-max-learn-pro-level-tricks-and-become-the-king-of-the-match-2928977",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/ed0b0946648534fe75cfc143fc0940d017452080019131071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 4,
      title: "5 हजार रुपये गिर गई 8GB रैम और 6400mAh बैटरी वाले 5G फोन की कीमत, यहां मिल रही जबरदस्त डील",
      url: "https://www.abplive.com/web-stories/mobile/iqoo-neo-10r-5g-discount-offer-on-amazon-samsung-galaxy-a56-5g-oneplus-nord-4-5g-check-details-2927946",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/f496438f3dfa35917600727be0169d3917450401011151071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "मोबाइल",
    },
    {
      id: 5,
      title: "क्या सॉकेट में लगा हुआ मोबाइल चार्जर खाता है बिजली?",
      url: "https://www.abplive.com/web-stories/technology/does-a-mobile-charger-plugged-into-a-socket-consume-electricity-2927935",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/57ea3328ba3ab53ce33a8d6c371931bf17450394294651071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 6,
      title: "1500 KM दूर कैसे फोन पर चली जाती है आवाज?",
      url: "https://www.abplive.com/web-stories/technology/how-does-the-voice-reach-the-phone-1500-km-away-know-the-technology-2928455",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/faf066b66fc4e227c18bf4d3ef0e7fa417451205772711071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 7,
      title: "प्लेन किस तकनीक की वजह से हवा में रुक जाता है?",
      url: "https://www.abplive.com/web-stories/technology/due-to-which-technology-the-plane-stops-in-the-air-2928456",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/f3fff47845b2934660db1776a613adac17451208432781071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 8,
      title: "नबंर डायल करने पर कैसे लग जाता है फोन?",
      url: "https://www.abplive.com/web-stories/technology/how-does-the-call-get-connected-after-dialing-a-number-2928454",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/c107ed3fcc3f5b3267a3a34252b5dfd217451202777751071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 9,
      title: "अब फोन में जरूरी है इतने GB RAM, गूगल ने बढ़ी दी लिमिट, जानें नया नियम",
      url: "https://www.abplive.com/web-stories/technology/google-has-increased-the-limit-now-this-much-gb-ram-is-required-in-the-phone-know-the-new-rule-2928267",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/31169d02c7c1a633557cbc295e98d38d17450646595281071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
    {
      id: 10,
      title: "रीलीज के दूसरे दिन ही ऑनलाइन लीक हो गई केसरी: चैपटर 2, लोग ऐसे कर रहे डाउनलोड",
      url: "https://www.abplive.com/web-stories/technology/kesari-chapter-2-got-leaked-online-on-the-second-day-of-its-release-know-how-to-download-it-2928135",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/f92278a4047f1ee635a7e4471dffef5b17450532557341071_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "टेक्नोलॉजी",
    },
  ];

  return (
    <section className="py-4 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="mr-2 sm:mr-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="text-red-600 sm:w-32 sm:h-32">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#web-story-label" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold">वेब स्टोरीज</h2>
        </div>
        <div>
          <a
            href="https://www.abplive.com/web-stories/technology"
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
              className="sm:w-33 sm:h-16"
            >
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#more-story" />
            </svg>
          </a>
        </div>
      </div>

      {/* Web Stories Carousel */}
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={12}
          slidesPerView={2.5}
          navigation={{
            nextEl: ".swiper-next-button",
            prevEl: ".swiper-prev-button",
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: {
              slidesPerView: 2.5,
              spaceBetween: 12,
            },
            640: {
              slidesPerView: 3.5,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 4.2,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          }}
          className="swiper-container"
        >
          {webStories.map((story) => (
            <SwiperSlide key={story.id} className="flex flex-col">
              <a href={story.url} title={story.title} className="block group">
                <div className="relative">
                  <div className="absolute top-1 sm:top-2 left-1 sm:left-2 bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">
                    {story.category}
                  </div>
                  <div className="relative overflow-hidden rounded-lg aspect-w-9 aspect-h-16 mb-2 sm:mb-3">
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
                </div>
                <h3 className="text-sm sm:text-base font-medium group-hover:text-red-600 line-clamp-3">
                  {story.title}
                </h3>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-prev-button absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer">
          <svg width="18" height="48" viewBox="0 0 23 63" fill="none" className="text-gray-600 sm:w-23 sm:h-63">
            <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#prev-arrow" />
          </svg>
        </div>
        <div className="swiper-next-button absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer">
          <svg width="18" height="48" viewBox="0 0 23 63" fill="none" className="text-gray-600 sm:w-23 sm:h-63">
            <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#next-arrow" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default WebStories;