import React from 'react';

const KabaddiNewsSection = () => {
  const stories = [
    {
      id: 1,
      title: "हरियाणा की इस खिलाड़ी ने पति के खिलाफ दर्ज कराई FIR, दहेज उत्पीड़न का है आरोप",
      url: "https://www.abplive.com/sports/haryana-saweety-boora-files-fir-against-deepak-hooda-for-dowry-kabaddi-player-2893636",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/02/27/e3fbf01715d5d075a93a80137b79003917406620547661173_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "कबड्डी",
      hasImage: true,
    },
    {
      id: 2,
      title: "तमिलनाडु से शुरू हुआ 4000 साल पुराना खेल, अब दुबई के रेगिस्तान में बिखेरेगा जलवा",
      url: "https://www.abplive.com/sports/kabaddi/real-kabaddi-league-dubai-exhibition-match-set-for-upcoming-sunday-kabaddi-news-2842087",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2024/12/14/f6fb39e78c92672a31fd725b48be1f9b1734154787566975_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "कबड्डी",
      hasImage: true,
    },
    {
      id: 3,
      title: "भारत ने दिया पाकिस्तान को 440 वोल्ट का झटका, अब इस खेल में भी नहीं होगा दोनों का मुकाबला?",
      url: "https://www.abplive.com/sports/kabaddi/champions-trophy-2025-india-kabaddi-team-not-travelling-to-pakistan-for-kabaddi-friendly-series-ind-vs-pak-2823817",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2024/11/15/88cf67ddcbd6bcbc445634cc166e276c1731661300163854_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "कबड्डी",
      hasImage: true,
    },
    {
      id: 4,
      title: "आज से शुरू होगा 'कबड्डी' का रोमांच, भारतीय कप्तान की टीम ढाएगी कहर; PKL 11 में आज 3 चैंपियन टीम एक्शन में",
      url: "https://www.abplive.com/sports/kabaddi/when-and-where-to-watch-pkl-11-live-streaming-18-october-telugu-titans-bengaluru-bulls-dabang-delhi-u-mumba-pawan-sehrawat-ashu-malik-pro-kabaddi-league-2806099",
      category: "कबड्डी",
      hasImage: false,
    },
    {
      id: 5,
      title: "ऑक्शन में सबसे महंगे बिके सचिन, इन 5 खिलाड़ियों पर हुई पैसों की बारिश",
      url: "https://www.abplive.com/sports/kabaddi/pkl-auction-2024-most-expensive-player-sachin-here-know-top-5-players-latest-sports-news-2762042",
      category: "कबड्डी",
      hasImage: false,
    },
    {
      id: 6,
      title: "ईरान के इस खिलाड़ी पर हुई पैसों की बारिश, हरियाणा स्‍टीलर्स ने 2 करोड़ 7 लाख रुपये में खरीदा",
      url: "https://www.abplive.com/sports/kabaddi/pkl-2024-auction-here-know-update-pro-kabaddi-league-latest-sports-news-2762013",
      category: "कबड्डी",
      hasImage: false,
    },
  ];

  const handleEmbedClick = (url) => {
    // Placeholder for embedWidget function
    console.log(`Embed widget clicked with URL: ${url}`);
    // Implement actual embed logic as needed
  };

  return (
    <section className="sub-category-data bg-white py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 md:mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">कबड्डी</h2>
        </div>
        <div className="section-heading-more flex items-center gap-3 mt-2 sm:mt-0">
          <div className="section-embed">
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 18"
              fill="none"
              className="text-gray-600 hover:text-red-600 cursor-pointer w-4 h-4 sm:w-5 sm:h-5"
              onClick={() => handleEmbedClick('https://www.abplive.com/sharewidget/kabaddi.html')}
            >
              <path fill="currentColor" d="M15 0H5C2.24 0 0 2.24 0 5v8c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zm-5 14l-5-4h3V6h4v4h3l-5 4z"/>
            </svg>
          </div>
          <a
            href="https://www.abplive.com/sports/kabaddi"
            title="More Stories"
            aria-label="More Stories"
            className="more-section-story text-gray-600 hover:text-red-600 flex items-center"
          >
            <svg width="24" height="12" viewBox="0 0 33 16" fill="none" className="w-6 h-3 sm:w-8 sm:h-4">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Story Wrapper */}
      <section className="story-wrapper">
        <div className="story-column-data grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {stories.map(story => (
            <a
              key={story.id}
              href={story.url}
              title={story.title}
              className="sub-news-story block group"
            >
              <div className="story-labels mb-2">
                <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                  {story.category}
                </div>
              </div>
              {story.hasImage && (
                <div className="imgpod-16x9 mb-2 sm:mb-3 md:mb-4 relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                    }}
                  />
                </div>
              )}
              <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600">
                {story.title}
              </div>
            </a>
          ))}
        </div>
      </section>
    </section>
  );
};

export default KabaddiNewsSection;