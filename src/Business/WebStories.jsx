import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const WebStories = () => {
  const stories = [
    {
      title: "जानें 15 अप्रैल को क्या है आपके शहर में डीज़ल की कीमत",
      url: "https://www.abplive.com/web-stories/business/price-of-diesel-in-your-city-today-2925309",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/47b5e5ae5c6336419f9a3709cc3d1a5b17446988497251211_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "बिजनेस"
    },
    {
      title: "जाने क्या है आज यानी 14 अप्रैल को आपके शहर में गोल्ड की कीमत",
      url: "https://www.abplive.com/web-stories/business/gold-price-today-14-april-2025-2924529",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/4100291f4c239540b65b29030ebe4ee517446079988991211_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "बिजनेस"
    },
    {
      title: "बिकने वाली बिल गेट्स की हवेली, ये है कीमत",
      url: "https://www.abplive.com/web-stories/business/bill-gates-florida-mansion-is-up-for-sale-again-know-the-price-2923627",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/026772ce09aea560b3932fbd25e4604417444492603911211_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "बिजनेस"
    },
    {
      title: "वैश्विक व्यापार समस्याओं का समाधान DGFT हेल्पडेस्क शुरू",
      url: "https://www.abplive.com/web-stories/business/dgft-helpdesk-launched-to-resolve-global-trade-problems-2923540",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/b17d447148884741fd8c4e37c245694417444422792931211_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "बिजनेस"
    },
    {
      title: "यहाँ भारत के सबसे अमीर राज्य",
      url: "https://www.abplive.com/web-stories/business/indias-richest-states-2923074",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/11/54636f243ab378627b2245a83d71d39c17443679261801211_original.jpg?impolicy=abp_cdn&imwidth=200",
      category: "बिजनेस"
    },
    {
      title: "गूगल ने सैकड़ों कर्मचारियों को दिखाया बाहर का रास्ता",
      url: "https://www.abplive.com/web-stories/business/layoff-in-google-2923044",
      image: "https://cdn.abplive.com/imagebank/default_9x16.png",
      category: "बिजनेस"
    },
    {
      title: "April 11 Gold Price: जानें आज क्या है आपके शहर में सोने-चांदी के नए रेट्स",
      url: "https://www.abplive.com/web-stories/business/new-rates-of-gold-and-silver-in-your-city-today-2922889",
      image: "https://cdn.abplive.com/imagebank/default_9x16.png",
      category: "बिजनेस"
    },
    {
      title: "ईपीएफओ की नई पहल अब डिमांड ड्राफ्ट से करें पिछले बकाया का भुगतान",
      url: "https://www.abplive.com/web-stories/business/epfo-new-initiative-now-pay-past-dues-through-demand-draft-2922426",
      image: "https://cdn.abplive.com/imagebank/default_9x16.png",
      category: "बिजनेस"
    },
    {
      title: "10th Apiil: जाने क्या है आज डीज़ल की कीमत आपके शहर में",
      url: "https://www.abplive.com/web-stories/business/price-of-diesel-in-your-city-today-2922263",
      image: "https://cdn.abplive.com/imagebank/default_9x16.png",
      category: "बिजनेस"
    },
    {
      title: "10th April: जाने क्या है आज गोल्ड की कीमत आपके शहर में",
      url: "https://www.abplive.com/web-stories/business/gold-price-today-2922130",
      image: "https://cdn.abplive.com/imagebank/default_9x16.png",
      category: "बिजनेस"
    }
  ];

  return (
    <section className="reel-story bg-white py-4 px-4 md:px-6 lg:px-8 ">
      {/* Section Heading */}
      <div className="section-heading flex justify-between items-center mb-4">
        <div className="section-heading-wrap flex items-center ">
          <div className="section-heading-wrap-icon mr-2 ">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-red-600">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#web-story-label"></use>
            </svg>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">वेब स्टोरीज</h2>
        </div>
        <div className="section-heading-more">
          <a
            href="https://www.abplive.com/web-stories/business"
            title="More Web Stories"
            aria-label="More Web Stories"
            className="more-section-story text-gray-600 hover:text-red-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="33" height="16" viewBox="0 0 33 16" fill="none">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#more-story"></use>
            </svg>
          </a>
        </div>
      </div>

      {/* Stories Slider */}
      <section className="reel-story-wrap ">
        <div className="reel-stories relative bg-stone-900 pt-10" >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={{
              nextEl: ".swiper-next-button",
              prevEl: ".swiper-prev-button",
            }}
            pagination={{
              clickable: true,
              el: ".swiper-pagination",
            }}
            autoplay={{
              delay: 3000, // 3 seconds delay between slides
              disableOnInteraction: false, // continue autoplay even when user interacts with slider
            }}
            loop={true} // enable infinite loop
            breakpoints={{
              320: {
                slidesPerView: 1.2,
                spaceBetween: 16
              },
              480: {
                slidesPerView: 2.2,
                spaceBetween: 16
              },
              640: {
                slidesPerView: 3.2,
                spaceBetween: 16
              },
              768: {
                slidesPerView: 4.2,
                spaceBetween: 20
              },
              1024: {
                slidesPerView: 5.2,
                spaceBetween: 20
              }
            }}
            className="webstories-swiper"
          >
            {stories.map((story, index) => (
              <SwiperSlide key={index}>
                <a
                  href={story.url}
                  title={story.title}
                  className="video-slide block rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  
                >
                  <div className="story-labels absolute top-2 left-2 z-10">
                    <div className="story-labels-category-name bg-red-600 text-white text-xs px-2 py-1 rounded">
                      {story.category}
                    </div>
                  </div>
                  <div className="imgpod-9x16 mb-3 relative aspect-[9/16]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://cdn.abplive.com/imagebank/default_9x16.png";
                      }}
                    />
                  </div>
                  <div className="story-title text-sm font-medium text-gray-900 hover:text-red-600 p-2"style={{color:'white'}}>
                    {story.title}
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <div className="swiper-button swiper-prev-button absolute left-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer hidden md:block">
            <svg width="23" height="63" viewBox="0 0 23 63" fill="none" className="text-gray-600 hover:text-red-600">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#prev-arrow"></use>
            </svg>
          </div>
          <div className="swiper-button swiper-next-button absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer hidden md:block">
            <svg width="23" height="63" viewBox="0 0 23 63" fill="none" className="text-gray-600 hover:text-red-600">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#next-arrow"></use>
            </svg>
          </div>

          {/* Pagination */}
          <div className="swiper-pagination flex justify-center mt-4 space-x-2"></div>
        </div>
      </section>
    </section>
  );
};

export default WebStories;