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
      title: "टीम इंडिया के स्टार खिलाड़ियों में कौ teve शाकाहारी कौन मांसाहारी, देखिए पूरी लिस्ट",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-virat-kohli-rohit-sharma-to-ms-dhoni-know-indian-cricketers-who-are-non-vegetarian-and-vegetarian-see-full-list-2928949",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/075a2c6b4732d6f304a8ba5f7c3b39e117452028684491212_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/c3a3a3e205d341624e3a6acfe3a97bc73ecf1.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/a038dcfb7e99b2e118a77de7cd5d451a715c9.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 2,
      title: "चेन्नई के सबसे युवा खिलाड़ी बने आयुष म्हात्रे, हैरान करने वाली है सबसे कम उम्र के टॉप-5 खिलाड़ियों की लिस्ट",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-youngest-players-to-debut-for-csk-in-ipl-history-ayush-mhatre-youngest-csk-debutant-noor-ahmad-matheesha-pathirana-ipl-2025-2928855",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/55bf4c3c90f6f71633448d614500d9851745160761047975_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/48f3f5ded0f8c0aa8a86816bd07a82ec4f254.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/718a80dab0527ad7b63dc67b2b1e81b0f5684.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 3,
      title: "विराट ने रचा इतिहास, बन गए IPL में सबसे ज्यादा 50+ स्कोर बनाने वाले बल्लेबाज; इस दिग्गज को पछाड़ा",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-virat-kohli-becomes-player-with-most-fifty-plus-scores-in-ipl-leaves-behind-david-warner-pbks-vs-rcb-2928820",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/541940f9907b1a4111bee0125f97325617451555309921173_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/e052c6b946487b622fedce088fcfc4ff44b4d.JPG?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/d8b453668706b3ac5f3b8689e18be27653f57.JPG?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 4,
      title: "वैभव सूर्यवंशी के मटन खाने पर लगी रोक, IPL के बीच नहीं मिलेगा पिज्जा",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-vaibhav-suryavanshi-mutton-pizza-not-allowed-for-him-said-childhood-coach-manish-ojha-ipl-2025-rajasthan-royals-2928598",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/63940bcfa10e3668bb8440680adf38b51745135463595344_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/b84b8ac51d53dca02f693893cb93f6942c3f0.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/de6f321e12fed7a9e77a1eb2728a58c1af3d4.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 5,
      title: "राहुल ने तोड़ा IPL के छक्कों का रिकॉर्ड, गुजरात के खिलाफ किया कारनामा",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-kl-rahul-200-ipl-sixes-record-gujarat-titans-vs-delhi-capitals-ipl-2025-2928207",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/93afc87621471e7785336e67723e48de1745058849705344_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/c41b2b18bfed76b3e287aa74570e0e611df18.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/31f3a93de67c07bac13dffc95de2e1e2bc271.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 6,
      title: "राहुल बेटी की पहली तस्वीर शेयर कर बताया नाम, जानें इसका मतलब",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-kl-rahul-athiya-shetty-shared-baby-girl-daughter-first-photo-name-evara-meaning-gift-of-god-2927513",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/19325ce3281b36f0295b9da3ea7ac6b41744967216177344_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/71805119ab4fa8d303bf5dccbae0d620e6aac.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/a5b6b4cfce94b0b4ee1725c09f29a2804e277.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 7,
      title: "राहुल की अथिया से कब हुई मुलाकात और कैसे हुआ प्यार? देखें अनसीन फोटोज़",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-kl-rahul-birthday-unseen-photos-with-athiya-shetty-first-meeting-romantic-love-story-2927273",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/d87839cfb324a2f0028e01ee15a0598e1744950871628344_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/9d531509dc03fa5b51815d4b558f5886d13c6.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/ef65bb5744833b742cc0c0bab5b9ec10fb8cf.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 8,
      title: "जब टैटू की वजह से राहुल के घर हुआ क्लेश! मां हुईं थी भयंकर गुस्सा",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-kl-rahul-birthday-first-tattoo-story-mother-got-angry-ipl-2025-delhi-capitals-player-2927252",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/bb24f98844f5b2b4aa356cd6e26af1c11744948303150344_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/f7a7f81ab2b1adf06dbcfccb0c8f5bfbaaf80.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/85b6f2dc41160aaee005075538cef38585fbb.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
    },
    {
      id: 9,
      title: "झूठा निकला मोहम्मद सिराज का दावा! दिल्ली कैपिटल्स के मिचेल स्टार्क ने खोल दी पोल",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-mitchell-starc-denies-any-advantage-of-saliva-in-ipl-2025-mohammed-siraj-claims-proven-wrong-ipl-saliva-rule-2927034",
      category: "स्पोर्ट्स",
      mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/b23c8b51d081ee162a8a9f21bb5c2b931744892954021975_original.jpg?impolicy=abp_cdn&imwidth=200",
      subImages: [
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/3816284294283d61b114e5a62a9cbe3ed642b.jpg?impolicy=abp_cdn&imwidth=200",
        "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/17/1e7aab7e20f383242d6df2947a3744ea99328.jpg?impolicy=abp_cdn&imwidth=200",
      ],
      photoCount: 6,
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
    <section className="photo-story bg-white py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 md:mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M14 2H2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM2 12V4h12v8H2zm3-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm6-2H7v4h4V6z"/>
            </svg>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">फोटो गैलरी</h2>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/photo-gallery/sports"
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
        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={12}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{ el: '.swiper-pagination', clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="photo-stories"
        >
          {galleries.map(gallery => (
            <SwiperSlide key={gallery.id}>
              <a
                href={gallery.url}
                title={gallery.title}
                className="photo-slide block group"
                role="group"
                aria-label={`${gallery.id} / ${galleries.length}`}
              >
                <div className="story-labels mb-2">
                  <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                    {gallery.category}
                  </div>
                </div>
                <div className="photo-stories-images mb-3 sm:mb-4 md:mb-6">
                  <div className="imgpod-16x9 mb-2 sm:mb-3 relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                    <img
                      src={gallery.mainImage}
                      alt={gallery.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                      }}
                    />
                    <div className="photo-count absolute bottom-2 right-2 bg-black bg-opacity-60 text-white text-xs sm:text-sm px-2 py-1 rounded flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 sm:w-4 sm:h-4">
                        <path fill="currentColor" d="M14 2H2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM2 12V4h12v8H2zm3-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm6-2H7v4h4V6z"/>
                      </svg>
                      <span>{gallery.photoCount} Photos</span>
                    </div>
                  </div>
                  <div className="photo-stories-images-sub-images flex gap-2">
                    {gallery.subImages.map((subImage, index) => (
                      <div key={index} className="imgpod-outer flex-1">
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
                <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600">
                  {gallery.title}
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

export default PhotoGallerySection;