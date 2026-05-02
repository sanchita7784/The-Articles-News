import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const galleries = [
  {
    id: 1,
    title: "Baba Venga Predictions: बाबा वेंगा ने कर दी डरावनी भविष्यवाणी! केवल 41 साल बाद अमेरिका कर लेगा दुनिया को तबाह कर देने वाले हथियार की खोज",
    category: "विश्व",
    url: "https://www.abplive.com/photo-gallery/news/world-baba-venga-future-predictions-over-us-says-in-year-2066-america-will-discovers-environmental-destructor-weapon-2927880",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/64bec9960196c6759562f85f86613c3a17450321964831115_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/2fd9489dfe534435eca66f2bdfe1e13de5da1.jpg?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/3d1ca0c720e21856fb5f4fbb0a55290a75e3f.jpg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "Baba Venga Predictions: बाबा वेंगा ने कर दी डरावनी भविष्यवाणी! केवल 41 साल बाद अमेरिका कर लेगा दुनिया को तबाह कर देने वाले हथियार की खोज",
    photoCount: 8,
  },
  {
    id: 2,
    title: "बाबा वेंगा ने कर दी भविष्यवाणी! महज 18 सालों बाद दुनिया के इन हिस्सों पर होगा इस्लामिक शासन! क्या लिस्ट में है भारत का भी नाम",
    category: "विश्व",
    url: "https://www.abplive.com/photo-gallery/news/world-baba-venga-made-a-prediction-in-just-18-years-during-2043-44-country-of-europe-will-be-under-islamic-rule-2927420",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/1de2084e52ba143037cbf779a451924d17449598217651115_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/2b7ab8f285c03819ff704e71b79077a82e4fd.jpg?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/f5c1f138c33629df38e19f683df588dd63e6b.jpg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "बाबा वेंगा ने कर दी भविष्यवाणी! महज 18 सालों बाद दुनिया के इन हिस्सों पर होगा इस्लामिक शासन! क्या लिस्ट में है भारत का भी नाम",
    photoCount: 8,
  },
  {
    id: 3,
    title: "वंदे भारत से कैसे सुरक्षित होगा आपका श्रीनगर का सफर, कटरा पहुंच गई NSG, तस्वीरों में देखें",
    category: "इंडिया",
    url: "https://www.abplive.com/photo-gallery/news/india-vande-bharat-train-katrara-to-kashmir-nsg-commandos-conducted-special-train-intervention-drill-at-katra-ann-2927365",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/c2a46f7b02fecb3f6250f9de09157a7617449560990001115_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/761dd19a220eb9154574bc919e074dd552b40.jpg?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/2612426d655752f4888a44913aca58c95e379.jpg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "वंदे भारत से कैसे सुरक्षित होगा आपका श्रीनगर का सफर, कटरा पहुंच गई NSG, तस्वीरों में देखें",
    photoCount: 8,
  },
  {
    id: 4,
    title: "भारत में मौजूद है सोने का खजाना! इन 7 खदानों के बारे में कितना जानते हैं आप?",
    category: "इंडिया",
    url: "https://www.abplive.com/photo-gallery/news/india-these-7-gold-mines-in-india-are-the-oldest-and-rare-happens-to-be-in-these-states-2925588",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/c5517cdaa6cea5c59842bafaf4aae16417447172297401126_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/0151ebf9b2412323c7714a691130c4a493f44.png?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/1ba990ba6f1ad0d1865c2751b183d4e325cee.png?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "भारत में मौजूद है सोने का खजाना! इन 7 खदानों के बारे में कितना जानते हैं आप?",
    photoCount: 7,
  },
  {
    id: 5,
    title: "दो भागों में टूट जाएगा भारतीय उपमहाद्वीप ! विनाशकारी भूकंप से बार-बार कांपेगी धरती, नई स्टडी में डरावना दावा",
    category: "इंडिया",
    url: "https://www.abplive.com/photo-gallery/news/indiaIndian-plate-are-dividing-into-two-parts-new-study-found-reports-threaten-for-massive-earthquakes-2925143",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/9d479bbda992869e7fe297776a65a87c17446842073711126_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/a98d89e7b4ace0cf84fd3fe9f73e1e00bc956.png?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/15/ec119d9e579fc2648122b20bbc39a82f8237f.jpeg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "दो भागों में टूट जाएगा भारतीय उपमहाद्वीप ! विनाशकारी भूकंप से बार-बार कांपेगी धरती, नई स्टडी में डरावना दावा",
    photoCount: 4,
  },
  {
   id: 6,
    title: "कौन हैं ट्यूलिप सिद्दीक? जिनके पीछे पड़ गए मोहम्मद यूनुस, निकाला फरमान, शेख हसीना से खास कनेक्शन",
    category: "इंडिया",
    url: "https://www.abplive.com/photo-gallery/news/india-who-is-tulip-siddiq-sheikh-hasina-arrest-warrant-issued-in-bangladesh-more-details-2924420",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/f8837575528c4ec96715fdd162635bf51744593475326208_original.jpg?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/010c9c09d03ad5b77d55960ac4a24f613f099.jpg?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/e71777d5f011a150f43a1bc15d455e4fca0b3.jpg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "कौन हैं ट्यूलिप सिद्दीक? जिनके पीछे पड़ गए मोहम्मद यूनुस, निकाला फरमान, शेख हसीना से खास कनेक्शन",
    photoCount: 5,
  },
  {
    id: 7,
    title: "भारत का इकलौता शहर जहां नॉनवेज खाना अपराध! नहीं बेच सकते अंडा-मीट, हर थाली में परोसा जाता है शाकाहारी भोजन",
    category: "इंडिया",
    url: "https://www.abplive.com/photo-gallery/news/india-world-first-vegetarian-city-in-india-gujarat-palitana-know-why-it-is-famous-for-veg-food-2924519",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/eff7db9e3f310589fcce3cf5536f3e021744604631522208_original.jpg?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/d9f54577124c9ca2cf91353321c560641b8f0.jpg?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/14/b6d1237c2ad53084dd1a5004f2d089e56d1d8.jpg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "भारत का इकलौता शहर जहां नॉनवेज खाना अपराध! नहीं बेच सकते अंडा-मीट, हर थाली में परोसा जाता है शाकाहारी भोजन",
    photoCount: 5,
  },
  {
    id: 8,
    title: "रात में टिमटिमाते तारों के बीच स्पेस से कैसा दिखता है भारत? NASA ने शेयर कीं PHOTOS",
    category: "इंडिया",
    url: "https://www.abplive.com/photo-gallery/news/india-international-space-station-shares-magnificent-pictures-of-earth-taken-from-outer-space-2924152",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/13/9ebbf7c331a17fff522fcb257b6d347a17445358132401126_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/13/ea8d100548e88425bbb7a0370a82658dba73b.png?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/13/567dbf9d614ef9efba372dcb766ca6db420e4.png?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "रात में टिमटिमाते तारों के बीच स्पेस से कैसा दिखता है भारत? NASA ने शेयर कीं PHOTOS",
    photoCount: 4,
  },
  {
    id: 9,
    title: "Dominican Republic Nightclub News: सिंगर की मौके पर मौत, मैनेजर की खून से सनी शर्ट बरामद, म्यूजिक कंसर्ट हादसे की तस्वीरें विचलित कर देंगी",
    category: "विश्व",
    url: "https://www.abplive.com/photo-gallery/news/world-dominican-republic-nightclub-roof-collapse-see-horrific-photo-of-incident-more-than-90-people-died-above-150-were-several-injured-2921605",
    mainImage: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/09/2ff2790726bb9749343833a8503750b817441891289361115_original.png?impolicy=abp_cdn&imwidth=200",
    subImages: [
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/09/fe11397ec056489068d6dd79f8b1b24621c75.jpg?impolicy=abp_cdn&imwidth=200",
      "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/09/cb7ed9c3032ae925734f955496038d80772bd.jpg?impolicy=abp_cdn&imwidth=200",
    ],
    alt: "Dominican Republic Nightclub News: सिंगर की मौके पर मौत, मैनेजर की खून से सनी शर्ट बरामद, म्यूजिक कंसर्ट हादसे की तस्वीरें विचलित कर देंगी",
    photoCount: 8,
  },
];

const getCategoryColor = (category) => {
  switch (category) {
    case "विश्व":
      return "bg-blue-100 text-blue-800";
    case "इंडिया":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const PhotoGallerySection = () => (
  <section className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
    {/* Section Heading */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-4">
      <div className="flex items-center">
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-2 text-gray-600"
          viewBox="0 0 32 32"
          fill="none"
          aria-label="Photo Gallery Icon"
        >
          <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
          <path d="M12 12H20V20H12V12Z" fill="currentColor" />
        </svg>
        <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold">फोटो गैलरी</h2>
      </div>
      <a
        href="https://www.abplive.com/photo-gallery/news"
        className="flex items-center text-xs sm:text-sm md:text-base text-blue-600 hover:text-blue-800"
        aria-label="More Galleries"
      >
        <span className="mr-1">More Galleries</span>
        <svg
          className="w-5 h-3 sm:w-6 sm:h-4"
          viewBox="0 0 33 16"
          fill="none"
          aria-label="More Galleries Icon"
        >
          <path d="M1 8H31M31 8L25 1M31 8L25 15" stroke="currentColor" strokeWidth="2" />
        </svg>
      </a>
    </div>

    {/* Photo Stories Swiper */}
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={12}
      slidesPerView={1}
      breakpoints={{
        0: { slidesPerView: 1, spaceBetween: 12 },
        640: { slidesPerView: 2, spaceBetween: 16 },
        768: { slidesPerView: 2.5, spaceBetween: 18 },
        1024: { slidesPerView: 3, spaceBetween: 20 },
        1280: { slidesPerView: 4, spaceBetween: 24 },
      }}
      navigation={{
        nextEl: '.swiper-next-button',
        prevEl: '.swiper-prev-button',
      }}
      pagination={{ el: '.swiper-pagination', clickable: true }}
      autoplay={{ delay: 10000, disableOnInteraction: false }}
      className="relative"
    >
      {galleries.map((gallery) => (
        <SwiperSlide
          key={gallery.id}
          role="group"
          aria-label={`Gallery ${gallery.id} of ${galleries.length}`}
        >
          <a href={gallery.url} className="block hover:opacity-90 transition-opacity">
            <div className="mb-2">
              <div
                className={`inline-block px-2 py-1 rounded text-xs sm:text-sm font-medium ${getCategoryColor(
                  gallery.category
                )}`}
              >
                {gallery.category}
              </div>
            </div>
            <div className="mb-3 sm:mb-4">
              <div className="relative mb-2 aspect-[16/9] rounded-lg overflow-hidden">
                <img
                  src={gallery.mainImage}
                  alt={gallery.alt}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png')}
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 flex items-center bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs sm:text-sm">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 mr-1"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-label="Photo Count Icon"
                  >
                    <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="8" cy="8" r="2" fill="currentColor" />
                  </svg>
                  {gallery.photoCount} Photos
                </div>
              </div>
              <div className="flex gap-2">
                {gallery.subImages.map((subImage, idx) => (
                  <div key={idx} className="w-1/2 aspect-[16/9] rounded overflow-hidden">
                    <img
                      src={subImage}
                      alt={`${gallery.alt} sub-image ${idx + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png')}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
            <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-medium hover:text-blue-600 line-clamp-3">
              {gallery.title}
            </h3>
          </a>
        </SwiperSlide>
      ))}
      <div className="swiper-prev-button absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer bg-gray-800 bg-opacity-50 p-2 sm:p-3 rounded-full hidden md:block">
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" viewBox="0 0 23 63" fill="none" aria-label="Previous Slide">
          <path d="M22 1L1 31.5L22 62" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="swiper-next-button absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer bg-gray-800 bg-opacity-50 p-2 sm:p-3 rounded-full hidden md:block">
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" viewBox="0 0 23 63" fill="none" aria-label="Next Slide">
          <path d="M1 1L22 31.5L1 62" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="swiper-pagination mt-4 flex justify-center space-x-2"></div>
    </Swiper>
  </section>
);

export default PhotoGallerySection;