import React from "react";

const IndiaNewsSection = () => {
  const newsStories = [
    {
      id: 1,
      title: "'दवाओं और इंसुलिन से पाया छुटकारा', वर्ल्ड लिवर डे पर अमित शाह ने बताया अपना फिटनेस सीक्रेट",
      category: "इंडिया",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/f8c2fe3ed1408ce693616af7859fe8b617450605794961200_original.jpg?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/news/india/world-liver-day-amit-shah-shared-his-health-experience-tells-fitness-secret-to-youth-medicine-insulin-2928228",
      isLatest: true,
    },
    {
      id: 2,
      title: "'दो महीने में मारे गए 23 हिंदू', बांग्लादेश में अल्पसंख्यक नेता की हत्या पर मल्लिकार्जुन खरगे का पीएम मोदी पर निशाना",
      category: "इंडिया",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/590d5a4996af05b3b4357d49d6911e1f1745057800948426_original.jpg?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/news/india/congress-chief-mallikarjun-kharge-slams-pm-narendra-modi-over-attack-on-hindus-in-bangladesh-2928192",
    },
    {
      id: 3,
      title: "मुर्शिदाबाद में हिंसा पीड़ितों से मिले राज्यपाल और NCW चेयरपर्सन, मिथुन चक्रवर्ती बोले- बंगाल में लगे राष्ट्रपति शासन",
      category: "इंडिया",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/349b35fd91830afe4e351eeb5d80770f1745055375849208_original.jpg?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/news/india/murshidabad-violence-governor-and-ncw-chairperson-met-the-victims-mithun-chakraborty-demands-president-rule-2928161",
    },
    {
      id: 4,
      title: "जब अमेरिका ने भारत पर हमले के लिए बनाया था प्लान! जानें क्यों दुश्मन बन गया था US?",
      category: "इंडिया",
      url: "https://www.abplive.com/news/india/america-had-planned-an-attack-on-india-in-1991-know-how-war-like-situation-made-during-kashmir-crisis-2928092",
    },
    {
      id: 5,
      title: "'जिम्मेदारी सही तरह निभाएं', बांग्लादेश में हिंदू नेता की हत्या पर भारत की यूनुस को फटकार",
      category: "इंडिया",
      url: "https://www.abplive.com/news/india/india-condemns-bangladesh-muhammad-yunus-interim-govt-after-death-of-hindu-leader-bhabesh-chandra-roy-in-dinajpur-ann-2928123",
    },
    {
      id: 6,
      title: "'बंगाल में हिंदू बने शरणार्थी', मुर्शिदाबाद हिंसा पर भड़के मिथुन चक्रवर्ती, उठाई राष्ट्रपति शासन की मांग",
      category: "इंडिया",
      url: "https://www.abplive.com/news/india/hindus-become-refugees-in-bengal-mithun-chakraborty-furious-over-murshidabad-violence-raised-demand-for-president-rule-2928143",
    },
  ];

  const handleEmbedClick = () => {
    console.log("Embed widget clicked");
  };

  return (
    <section className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
        <div className="flex items-center">
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-2 text-gray-600"
            viewBox="0 0 32 32"
            fill="none"
            aria-label="Category Icon"
          >
            <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
            <path d="M12 12H20V20H12V12Z" fill="currentColor" />
          </svg>
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold">इंडिया</h2>
        </div>
        <div className="flex items-center space-x-3 sm:space-x-4">
          <button
            onClick={handleEmbedClick}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
            aria-label="Embed widget"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
              viewBox="0 0 20 18"
              fill="none"
              aria-label="Embed Icon"
            >
              <path d="M1 9L7 15L13 9L7 3L1 9ZM13 3V15M7 9H19" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <a
            href="https://www.abplive.com/news/india"
            className="flex items-center text-blue-600 hover:text-blue-800 text-sm sm:text-base"
            aria-label="More Stories"
          >
            <span className="mr-1">More</span>
            <svg
              className="w-5 h-3 sm:w-6 sm:h-4"
              viewBox="0 0 33 16"
              fill="none"
              aria-label="More Stories Icon"
            >
              <path d="M1 8H31M31 8L25 1M31 8L25 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </a>
        </div>
      </div>

      {/* News Stories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {newsStories.map((story) => (
          <a
            key={story.id}
            href={story.url}
            className="block hover:shadow-lg transition-shadow rounded-lg overflow-hidden bg-white"
          >
            {story.image && (
              <div className="relative aspect-[16/9] bg-gray-100">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png")}
                  loading="lazy"
                />
              </div>
            )}
            <div className="p-3 sm:p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="inline-block px-2 py-1 rounded text-xs sm:text-sm font-medium bg-green-100 text-green-800">
                  {story.category}
                </span>
                {story.isLatest && (
                  <span className="text-xs sm:text-sm text-gray-500 flex items-center">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-red-500"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-label="Latest Icon"
                    >
                      <path
                        d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2ZM8 12C5.79086 12 4 10.2091 4 8C4 5.79086 5.79086 4 8 4C10.2091 4 12 5.79086 12 8C12 10.2091 10.2091 12 8 12ZM8.5 5H7.5V8.41421L10.3787 10.7071L11 9.58579L8.5 7.58579V5Z"
                        fill="currentColor"
                      />
                    </svg>
                    Latest
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-medium hover:text-blue-600 transition-colors line-clamp-3">
                {story.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default IndiaNewsSection;