import React from "react";

const BreakingNewsSection = () => {
  // Data from the provided HTML
  const heroStory = {
    title: "देशभर में फिर ठप हुई UPI सेवा, डिजिटल पेमेंट करने में आ रही बड़ी परेशानी",
    url: "https://www.abplive.com/news/india/upi-service-down-again-phonepe-google-pay-pyatm-users-are-unable-to-send-and-recieve-money-2923582",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/5b50e754e6a4b1e11d0c15305274d0b71744445865500208_original.jpg?impolicy=abp_cdn&imwidth=470",
    alt: "देशभर में फिर ठप हुई UPI सेवा, डिजिटल पेमेंट करने में आ रही बड़ी परेशानी",
  };

  const subBreakingNews = [
    {
      title: "मराठी बनाम गैर-मराठी विवाद फिर गरमाया, राज ठाकरे के बेटे ने CM फडणवीस से करी यह मांग",
      url: "https://www.abplive.com/states/maharashtra/raj-thackeray-son-amit-thackeray-demands-cm-devendra-fadnavis-on-marathi-vs-non-marathi-dispute-2923536",
    },
    {
      title: "गुजरात को लगा करारा झटका, ग्लेन फिलिप्स IPL 2025 से हुए बाहर",
      url: "https://www.abplive.com/sports/ipl/glenn-phillips-ruled-out-groin-injury-gujarat-titans-ipl-2025-lsg-vs-gt-2923511",
    },
    {
      title: "सैफ पर हुए हमले वाली रात क्या- क्या हुआ था? पुलिस की चार्जशीट में करीना ने बताई हर बात",
      url: "https://www.abplive.com/entertainment/bollywood/saif-ali-khan-attack-case-mumbai-police-1613-pages-chargesheet-reveal-kareena-kapoor-statement-ann-2923401",
    },
    {
      title: "अगले कुछ दिनों में ट्रेन से जाने का है प्लान, तो पढ़ लें ये खबर, रेलवे ने इस रूट की 100 से ज्यादा ट्रेनें कीं कैंसिल",
      url: "https://www.abplive.com/utility-news/indian-railway-cancelled-more-than-hundreds-trains-of-this-route-check-the-list-before-travelling-2923479",
    },
  ];

  const subNewsStories = [
    {
      title: "मेष, सिंह, कन्या, कुंभ, मीन राशि सहित 12 राशियों का पढ़ें 13 अप्रैल का कल का राशिफल",
      url: "https://www.abplive.com/astro/kal-ka-rashifal-13-april-2025-tomorrow-horoscope-for-aries-libra-capricorn-and-all-zodiac-signs-2923308",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/e7d05754088f3b458ee9b66d69b831ed1744403313880660_original.jpg?impolicy=abp_cdn&imwidth=470",
      alt: "मेष, सिंह, कन्या, कुंभ, मीन राशि सहित 12 राशियों का पढ़ें 13 अप्रैल का कल का राशिफल",
    },
    {
      title: "भारतीय अर्थव्यवस्था पर जलवायु परिवर्तन का हो सकता है बड़ा असर, 2030 तक 34 मिलियन नौकरियों पर खतरा",
      url: "https://www.abplive.com/business/climate-change-economic-impact-asia-pacific-2025-abpp-2923034",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/11/98ee07e0962f652a3dd83e08b7185dd21744366386119524_original.jpg?impolicy=abp_cdn&imwidth=470",
      alt: "भारतीय अर्थव्यवस्था पर जलवायु परिवर्तन का हो सकता है बड़ा असर, 2030 तक 34 मिलियन नौकरियों पर खतरा",
      isPremium: true,
    },
    {
      title: "आरबीआई का बड़ा ऐलान, बैंकिंग सिस्टम में लिक्विडिटी बढ़ाने के लिए डाले जाएंगे 40 हजार करोड़ रुपये कैश",
      url: "https://www.abplive.com/business/rbi-will-infuse-40-thousand-crore-in-banking-system-to-increase-liquidity-2923567",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/a8dd1572c83b017b820c1c78ac29b0ab17444444307671160_original.jpg?impolicy=abp_cdn&imwidth=470",
      alt: "आरबीआई का बड़ा ऐलान, बैंकिंग सिस्टम में लिक्विडिटी बढ़ाने के लिए डाले जाएंगे 40 हजार करोड़ रुपये कैश",
    },
    {
      title: "दुबई में बैठे शख्स को पता था मुंबई हमलों का पूरा प्लान? 26/11 के गुनहगार तहव्वुर राणा से NIA दागेगी ये सवाल",
      url: "https://www.abplive.com/news/india/tahawwur-hussain-rana-extradition-from-us-nia-to-ask-questions-about-dubai-man-on-26-11-attack-2923488",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/12/a9375103afffe4b1304f5e2a5328019f1744437998356208_original.jpg?impolicy=abp_cdn&imwidth=470",
      alt: "दुबई में बैठे शख्स को पता था मुंबई हमलों का पूरा प्लान? 26/11 के गुनहगार तहव्वुर राणा से NIA दागेगी ये सवाल",
    },
  ];

  return (
    <section className="bg-white py-11">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Lead Section */}
        <div className="flex flex-col lg:flex-row gap-6 bg-red-900 p-10 ">
          {/* Hero Story */} 
          <a
            href={heroStory.url}
            title={heroStory.title}
            className="flex-1 block bg-white shadow-md hover:shadow-lg transition-shadow duration-300 "
          >
            <div className="relative aspect-[16/9] overflow-hidden  ">
              <img
                src={heroStory.image}
                alt={heroStory.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                }}
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                {heroStory.title}
              </h2>
            </div>
          </a>

          {/* Sub-Breaking News */}
          <div className="flex-1 flex flex-col gap-4">
            {subBreakingNews.map((story, index) => (
              <a
                key={index}
                href={story.url}
                title={story.title}
                className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors duration-300 text-white"
                style={{fontWeight:'900'}}
              >
                <span className="flex-shrink-0 text-blue-600">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 14 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 8L13 1L7 8L13 15L1 8Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className="text-base sm:text-lg font-medium line-clamp-2">
                  {story.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Sub-News Stories */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {subNewsStories.map((story, index) => (
            <a
              key={index}
              href={story.url}
              title={story.title}
              className="block bg-white  shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-[16/9] overflow-hidden ">
                <img
                  src={story.image}
                  alt={story.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                  }}
                />
              </div>
              <div className="p-4 flex items-center">
                {story.isPremium && (
                  <span className="mr-2 text-yellow-500">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M8 2l2 4h4l-3 3l1 4l-4-2l-4 2l1-4l-3-3h4l2-4z" />
                    </svg>
                  </span>
                )}
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-300 line-clamp-3">
                  {story.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BreakingNewsSection;