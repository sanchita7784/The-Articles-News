import React from "react";

const WorldNewsSection = () => {
  const newsStories = [
    {
      id: 1,
      title: "'पीएम मोदी से बात करना सम्मान की बात', बोले एलन मस्क, भारत दौरे पर किया बड़ा खुलासा",
      category: "विश्व",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/a63b5757de41acb79390143519adc17f17450562134431118_original.jpg?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/news/world/elon-musk-said-honour-to-speak-with-pm-modi-will-visit-india-later-this-year-2928177"
    },
    {
      id: 2,
      title: "यूनुस सरकार से नहीं संभल रहा बांग्लादेश! 2024 में हिंदुओं के खिलाफ 2200 हिंसक घटनाएं दे रही गवाही",
      category: "विश्व",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/bdd9c91c8a7e21e6f7330ef39bebacd617450589829891200_original.jpg?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/news/world/hindu-leader-kidnapped-and-beaten-to-death-dinajpur-bangladesh-attacks-on-temples-and-killing-of-hindus-continue-under-mohammad-yunus-government-ann-2928174"
    },
    {
      id: 3,
      title: "'अगर मैं मरूं तो ऐसी...', इजरायली हमले में मारी गई गाजा की फोटो पत्रकार ने मौत से पहले किया था पोस्ट",
      category: "विश्व",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/0a059e67b2b9bcb2e8617f0f013d33ef17450514638181115_original.png?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/news/world/gaza-photojournalist-fatima-hassouna-killed-during-israeli-strike-before-her-marriage-written-emotional-social-media-post-2928103"
    },
    {
      id: 4,
      title: "अफगानिस्तान में हिली धरती, झटकों के बाद घरों से दौड़े लोग, 5.9 थी रिक्टर स्केल पर तीव्रता",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/earthquake-jolts-5-9-magnitude-hits-afghanistan-ajikistan-border-region-tremors-felt-in-kashmir-2928038"
    },
    {
      id: 5,
      title: "रूस-यूक्रेन के बीच सीजफायर को लेकर ट्रंप ने फिर दी धमकी, बोले- अगर ऐसा न हुआ तो...",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/us-president-donald-trump-again-threatens-ceasefire-between-russia-and-ukraine-2928028"
    },
    {
      id: 6,
      title: "कनाडा में इंडियन स्टूडेंट की गोली मारकर हत्या, बस स्टैंड पर इंतजार कर रही थी हरसिमरत रंधावा",
      category: "विश्व",
      url: "https://www.abplive.com/news/world/canada-21-year-old-indian-student-harsimrat-randhawa-shot-dead-after-get-hit-by-stray-bullet-in-ontario-2927958"
    }
  ];

  const handleEmbedClick = () => {
    console.log("Embed widget clicked");
  };

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
        <div className="flex items-center">
          <svg className="w-6 h-6 sm:w-8 sm:h-8 mr-2 text-gray-600" viewBox="0 0 32 32" fill="none" aria-label="Category Icon">
            <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 12H20V20H12V12Z" fill="currentColor"/>
          </svg>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">विश्व</h2>
        </div>
        <div className="flex items-center space-x-3 sm:space-x-4">
          <button 
            onClick={handleEmbedClick}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
            aria-label="Embed widget"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" viewBox="0 0 20 18" fill="none" aria-label="Embed Icon">
              <path d="M1 9L7 15L13 9L7 3L1 9ZM13 3V15M7 9H19" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          <a
            href="https://www.abplive.com/news/world"
            className="flex items-center text-blue-600 hover:text-blue-800"
            aria-label="More Stories"
          >
            <span className="mr-1 text-sm sm:text-base">More</span>
            <svg className="w-6 h-3 sm:w-8 sm:h-4" viewBox="0 0 33 16" fill="none" aria-label="More Stories Icon">
              <path d="M1 8H31M31 8L25 1M31 8L25 15" stroke="currentColor" strokeWidth="2"/>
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
            className="block hover:shadow-md transition-shadow rounded-lg overflow-hidden bg-white"
          >
            {story.image && (
              <div className="aspect-video bg-gray-100 relative">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png")}
                />
              </div>
            )}
            <div className="p-3 sm:p-4">
              <div className="mb-2">
                <span className="inline-block px-2 py-1 rounded text-xs sm:text-sm font-medium bg-blue-100 text-blue-800">
                  {story.category}
                </span>
              </div>
              <h3 className="text-sm sm:text-base lg:text-lg font-medium hover:text-blue-600 transition-colors line-clamp-3">
                {story.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default WorldNewsSection;