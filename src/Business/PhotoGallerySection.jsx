import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const PhotoGallerySection = () => {
  const galleries = [
    {
      id: 1,
      title: "पेंशन की पेमेंट से जुड़ी काम की खबर: लाइफ सर्टिफिकेट से डियरनेस रिलीफ, पेंशनर्स की सुविधा के लिए RBI के ये 8 बड़े नियम",
      url: "https://www.abplive.com/photo-gallery/business/from-dearness-relief-to-life-certificate-special-instructions-given-by-rbi-to-banks-for-the-convenience-of-pensioners-2924875",
      category: "बिजनेस",
      photoCount: 8,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/7963a574a31dc99dac61a43d9558d70e17446299312891160_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/7d9b419919af71ebe4318e285682a3353aca6.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/3116d60ad5ca3b562b2bee96af32532b3d4fe.jpg?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 2,
      title: "Anant Ambani Padyatra: ब्राह्मणों का हुजूम, मुर्गियों का रेस्क्यू और रात में सड़कों पर सफर... यहां देखिए अनंत अंबानी की पैदल यात्रा की तस्वीरें",
      url: "https://www.abplive.com/photo-gallery/business/anant-ambani-140-km-pad-yatra-crowd-of-brahmins-rescue-of-chickens-and-travelling-on-roads-at-night-see-the-pictures-2916743",
      category: "बिजनेस",
      photoCount: 5,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/01/65372c4b7b62a27d2e3438376e58f9291743516005856617_original.png?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/01/48644eded538a77faf8b41aa5277626b7ba95.png?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/01/a0de399a978f84ea7ba922ef23ce5a68439c3.png?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 3,
      title: "ना हिंदू हैं ना ईसाई, जानिए राम जन्मभूमि घड़ी बनाने वाली कंपनी के मालिक का धर्म क्या है?",
      url: "https://www.abplive.com/photo-gallery/business/ram-janmabhoomi-limited-edition-watch-salman-khan-know-what-is-the-religion-of-jacob-arabo-owner-of-ram-janmabhoomi-watch-making-company-jacob-co-2914240",
      category: "बिजनेस",
      photoCount: 7,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/28/cbd2b8f665a57f52f5b4a3d5784c5bb51743172620190617_original.png?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/28/cef0fc7f273927dec44b3fea466947a615a84.png?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/28/1559ab2c35022dbeb5ac68970f91efda57587.png?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 4,
      title: "Gold Reserve: सोने से लिखी है इन मुस्लिम देशों की किस्मत, सिर्फ इस अकेले देश के पास है 6 लाख किलो सोना",
      url: "https://www.abplive.com/photo-gallery/business/these-muslim-countries-have-the-most-gold-turkey-alone-has-6-lakh-kilos-of-gold-2908298",
      category: "बिजनेस",
      photoCount: 6,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/20/406a869fd1e923ca4111ea1eec6aa5801742477848727617_original.png?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/20/e49a8053066e7f9801e9e9f71aadac72ac406.png?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/20/cc6145ec5599b95abb83872135aae17f5b34d.png?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 5,
      title: "Multibagger Penny Stock: 1 लाख का बन गया 3 करोड़ से ज्यादा, 2 रुपये से 300 रुपये तक पहुंची एक शेयर की कीमत",
      url: "https://www.abplive.com/photo-gallery/business/best-multibagger-penny-stock-jindal-steel-and-power-limited-made-more-than-3-crores-from-1-lakh-2903471",
      category: "बिजनेस",
      photoCount: 7,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/13/ec4196d1148f2761ef8bd96007fd8ad71741865255569617_original.jpeg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/13/e01f7f8cadbd7a8523dc306c98eb14c4fe9f1.png?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/13/df03b4256c413e2ff4c296f34dbf6fc18c32b.png?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 6,
      title: "अब NPS फंड को आसानी से एक अकाउंट से दूसरे में करा सकेंगे ट्रांसफर, जानें क्या है D-Remit फीचर?",
      url: "https://www.abplive.com/photo-gallery/business/with-the-help-of-d-remit-feature-transfer-nps-funds-without-any-hassle-know-the-details-2899950",
      category: "बिजनेस",
      photoCount: 6,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/08/8eb36d25460746f5f2a5041e9680f80e17414413066461160_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/08/c67ea08c0b2a9f1771e04d80add8fca44a035.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/08/92787889c5d82a458be4a8818883c5fe43564.jpg?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 7,
      title: "दिल्ली में इन महिलाओं के खाते में हर महीने आएंगे 2500 रुपये, आज से शुरू हो रहा रजिस्ट्रेशन; जानें पूरी डिटेल",
      url: "https://www.abplive.com/photo-gallery/business/registration-for-mahila-samridhi-yojana-starts-from-today-in-delhi-2899927",
      category: "बिजनेस",
      photoCount: 8,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/08/033dcbfe765b3d181c0136921621bf9917414377737031160_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/08/34d0b1b5a2f808a5dec943b5cebf0d4cb23a6.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/08/b5090730dd5521d22c7af0801c69a8683142b.jpg?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 8,
      title: "UAN नंबर के बिना भी आप चेक कर सकते हैं अपना PF Balance, कॉल या SMS के जरिए तुरंत मिलेगी मदद",
      url: "https://www.abplive.com/photo-gallery/business/check-your-pf-balance-without-uan-number-will-get-help-through-missed-call-or-sms-on-these-numbers-2899240",
      category: "बिजनेस",
      photoCount: 7,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2024/11/29/2f28e540a11b6b84110ab77bafddfa061732845853105267_original.jpeg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/07/1d599b510b0cc3232b134ab65f2df1ecceb28.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/07/bb0b212e4afa84ae1e0009690b749a03e9ece.jpg?impolicy=abp_cdn&imwidth=200",
      ],
    },
    {
      id: 9,
      title: "PM Internship Scheme के लिए रजिस्ट्रेशन की यह है आखिरी तारीख, जानें इससे जुड़ी हर डिटेल",
      url: "https://www.abplive.com/photo-gallery/business/pm-internship-scheme-last-date-of-registration-how-to-apply-and-know-the-benefits-2898975",
      category: "बिजनेस",
      photoCount: 8,
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/07/d3e85847c6c1f18a924307267cd4def817413311811511160_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/07/3a3bb32e41c378e1756832141f215c3381fa2.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/07/a251e20af7ddc08f69907f9f3d6c2b7fe64de.jpg?impolicy=abp_cdn&imwidth=200",
      ],
    },
  ];

  useEffect(() => {
    // Custom styles for Swiper pagination and navigation
    const style = document.createElement('style');
    style.innerHTML = `
      .swiper-pagination-bullet {
        background: #6b7280;
        opacity: 0.5;
        width: 8px;
        height: 8px;
        margin: 0 4px;
      }
      .swiper-pagination-bullet-active {
        background: #dc2626;
        opacity: 1;
      }
      .swiper-button-prev, .swiper-button-next {
        color: #dc2626;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 50%;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .swiper-button-prev::after, .swiper-button-next::after {
        font-size: 18px;
      }
      .swiper-button-disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      @media (max-width: 640px) {
        .swiper-button-prev, .swiper-button-next {
          width: 30px;
          height: 30px;
        }
        .swiper-button-prev::after, .swiper-button-next::after {
          font-size: 14px;
        }
      }
      .swiper {
        padding: 0 10px;
      }
      .swiper-slide {
        display: flex;
        flex-direction: column;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <section className="photo-story bg-white py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 md:mb-8">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900">फोटो गैलरी</h2>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/photo-gallery/business"
            title="More Galleries"
            aria-label="More Galleries"
            className="more-section-story text-gray-600 hover:text-red-600 flex items-center"
          >
            <svg width="24" height="12" viewBox="0 0 33 16" fill="none" className="w-6 h-3 sm:w-8 sm:h-4">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Photo Story Wrapper */}
      <section className="photo-story-wrap">
        <div className="photo-stories relative">
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={10}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            pagination={{ el: '.swiper-pagination', clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 10 },
              480: { slidesPerView: 2, spaceBetween: 12 },
              640: { slidesPerView: 2, spaceBetween: 15 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
              1280: { slidesPerView: 5, spaceBetween: 20 },
            }}
            className="photo-gallery"
          >
            {galleries.map(gallery => (
              <SwiperSlide key={gallery.id}>
                <a
                  href={gallery.url}
                  title={gallery.title}
                  className="photo-slide block rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group h-full"
                >
                  <div className="story-labels mb-2">
                    <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                      {gallery.category}
                    </div>
                  </div>
                  <div className="photo-stories-images mb-2 sm:mb-3">
                    <div className="imgpod-16x9 relative w-full aspect-[16/9] overflow-hidden rounded-lg mb-2">
                      <img
                        src={gallery.mainImage}
                        alt={gallery.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                        }}
                      />
                      <div className="photo-count absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs sm:text-sm px-2 py-1 rounded flex items-center">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mr-1 w-3.5 h-3.5 sm:w-4 sm:h-4">
                          <path fill="currentColor" d="M14 2H2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 10H2V4h12v8zm-8-6H4v4h2V6zm6 0h-2v4h2V6z"/>
                        </svg>
                        {gallery.photoCount} Photos
                      </div>
                    </div>
                    <div className="photo-stories-images-sub-images flex gap-2">
                      {gallery.subImages.map((subImage, index) => (
                        <div key={index} className="imgpod-outer flex-1 min-w-0">
                          <div className="imgpod-16x9 relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                            <img
                              src={subImage}
                              alt={gallery.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600 line-clamp-3">
                    {gallery.title}
                  </div>
                </a>
              </SwiperSlide>
            ))}
            <div className="swiper-button-prev swiper-button absolute top-1/2 -left-2 sm:-left-4 transform -translate-y-1/2 z-10"></div>
            <div className="swiper-button-next swiper-button absolute top-1/2 -right-2 sm:-right-4 transform -translate-y-1/2 z-10"></div>
            <div className="swiper-pagination mt-4 flex justify-center"></div>
          </Swiper>
        </div>
      </section>
    </section>
  );
};

export default PhotoGallerySection;