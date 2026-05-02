import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PhotoStories = () => {
  const photoStories = [
    {
      id: 1,
      title: "Google को तगड़ा झटका, एंटीट्रस्ट केस में मिली हार, बेचना पड़ेगा Ad मैनेजर!",
      url: "https://www.abplive.com/photo-gallery/technology/google-gets-a-big-blow-loses-the-antitrust-case-will-have-to-sell-ad-manager-2928950",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/430ef681f9abfbfa3ff970d88dffdfc717452040207341071_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/963062019362dd24d415fafa33c120e28c970.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/97805418a977c5b44c6d259a135aae1b58a77.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 6,
    },
    {
      id: 2,
      title: "आपका स्मार्टफोन सुनता है आपकी सारी बातें, फोन का ये फीचर करता है जासूसी, जानें कैसे करें सेटिंग में बदलाव",
      url: "https://www.abplive.com/photo-gallery/technology/mobile-spying-your-smartphone-listens-to-all-your-conversations-know-how-to-change-the-settings-2921333",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/09/072a627fcde1808e37d4810cd46db8e017441709222741071_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/09/f8d47b62b834c22843a0fa58ede11b3af2a4d.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/09/8a24dbda480128c0fad77e45b096d85b4cf7f.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 6,
    },
    {
      id: 3,
      title: "पांच डेटिंग ऐप जो सिर्फ मुसलमानों के लिए है, क्या आप जानते हैं इनका नाम",
      url: "https://www.abplive.com/photo-gallery/technology/top-5-five-dating-apps-which-are-only-for-muslims-2927471",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/3532a1b3459fd0254a06e68fe3352d001744965622042268_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/f3ccdd27d2000e3f9255a7e3e2c488002e652.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/156005c5baf40ff51a327f1c34f2975b33c5f.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 8,
    },
    {
      id: 4,
      title: "IPL 2025: हार्दिक पांडेया-धोनी संग ग्राउंड पर मस्ती करता दिखा रोबोटिक डॉग, क्या है ये नई टेक्नोलॉजी, जानिए",
      url: "https://www.abplive.com/photo-gallery/technology/ipl-2025-robotic-dog-seen-with-hardik-pandya-and-dhoni-what-is-this-new-technology-2927372",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/67a18aec02a26cba5c00305feb3f61521744957052816268_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/cfefb54e80bcffa8b74ce6c425fdc3dfbf2f2.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/c00250536e14d76682c8bee06b2aaaf7906fe.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 10,
    },
    {
      id: 5,
      title: "इन स्मार्टफोन्स में मिलती है 6000mAh की बैटरी! कीमत 15 हजार से भी कम, देखें कौन-कौन से मॉडल्स हैं शामिल",
      url: "https://www.abplive.com/photo-gallery/technology/mobile-these-smartphones-have-6000mah-battery-price-is-less-than-15-thousand-check-list-here-2924478",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/ef3d22c4fc2d16d9942577cac69ca89e17446039793421071_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/1ab42d4648e80b6dc14d1305bc418c296f3aa.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/0e91dfa417132dde440fb92fdea4fd78d80d3.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 6,
    },
    {
      id: 6,
      title: "WhatsApp पर चल रहा ब्लरी इमेज स्कैम, जानें कैसे लोगों को बना रहे निशाना और कितना है खतरनाक?",
      url: "https://www.abplive.com/photo-gallery/technology/whatsapp-blurry-image-scam-is-going-on-know-how-people-are-being-targeted-and-how-dangerous-is-it-2924002",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/13/ec7110ecff289750057329732be5097a17445218836711071_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/13/94e7fc247da9ad560dd3e4d73eac047c0068e.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/13/18aefa5ad18ff2f436a06a5d2eb146a0dc981.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 6,
    },
    {
      id: 7,
      title: "अब गर्मी से राहत पाना हुआ आसान, यहां 35% से भी ज्यादा सस्ते मिल रहे Air Coolers",
      url: "https://www.abplive.com/photo-gallery/technology/gadgets-best-air-coolers-discount-offer-on-amazon-bajaj-crompton-havells-symphony-check-details-here-2923615",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/cf936671d6f64e622c057451e88c5e6317444481802241071_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/7785c0a51eed7950e653779e33ed722d30ec0.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/445220246ddfd671fbc49427f311b6371616c.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 6,
    },
    {
      id: 8,
      title: "कहीं डुप्लीकेट iPhone तो नहीं खरीद लाए आप? इन 5 तरीकों से तुरंत पता लगाएं",
      url: "https://www.abplive.com/photo-gallery/technology/how-to-check-iphone-is-original-or-duplicate-with-serial-number-know-5-easy-ways-to-find-it-2923345",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/10f7fe996c2d3d633870ae2e356b5c6517444283360221118_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/134ce63057f068a219a0df338fb0b723c1ead.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/adaf0ad2e085c835a82b2f021fe236ae80d7d.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 9,
    },
    {
      id: 9,
      title: "इस सप्ताह लॉन्च होने वाले हैं ये बेहतरीन 5G Smartphone, बजट रेंज वाले डिवाइस भी हैं शामिल, फटाफट चैक करें लिस्ट",
      url: "https://www.abplive.com/photo-gallery/technology/mobile-upcoming-5g-smartphones-in-april-2025-lava-realme-iqoo-vivo-check-list-here-2920616",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/08/a8f0bc7aab7c2417a153ffc95c999e1f17440852749601071_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/08/719482d8e31d12acc46450378823e28a2ce8f.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/08/2ae1637293994a67349537cc7f681aa574267.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      category: "टेक्नोलॉजी",
      photoCount: 6,
    },
  ];

  return (
    <section className="py-4 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="mr-2 sm:mr-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="text-red-600 sm:w-32 sm:h-32">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#photogallery-label" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold">फोटो गैलरी</h2>
        </div>
        <div>
          <a
            href="https://www.abplive.com/photo-gallery/technology"
            title="More Galleries"
            aria-label="More Galleries"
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

      {/* Photo Stories Carousel */}
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={12}
          slidesPerView={2}
          navigation={{
            nextEl: ".swiper-next-button",
            prevEl: ".swiper-prev-button",
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: {
              slidesPerView: 2,
              spaceBetween: 12,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          }}
          className="swiper-container"
        >
          {photoStories.map((story) => (
            <SwiperSlide key={story.id} className="flex flex-col">
              <a href={story.url} title={story.title} className="block group">
                <div className="relative">
                  <div className="absolute top-1 sm:top-2 left-1 sm:left-2 bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">
                    {story.category}
                  </div>
                  <div className="relative overflow-hidden rounded-lg aspect-w-16 aspect-h-9 mb-2 sm:mb-3">
                    <img
                      src={story.mainImage}
                      alt={story.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                      }}
                    />
                    <div className="absolute bottom-1 sm:bottom-2 right-1 sm:right-2 flex items-center bg-black bg-opacity-50 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="mr-1 sm:w-2 sm:h-1">
                        <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#photo-story" />
                      </svg>
                      {story.photoCount} Photos
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2 mb-2 sm:mb-3">
                  {story.subImages.map((subImage, index) => (
                    <div key={index} className="relative overflow-hidden rounded-lg aspect-w-16 aspect-h-9 flex-1">
                      <img
                        src={subImage}
                        alt={`${story.title} sub-image ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                        }}
                      />
                    </div>
                  ))}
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

export default PhotoStories;