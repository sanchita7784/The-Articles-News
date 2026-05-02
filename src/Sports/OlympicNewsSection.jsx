import React from 'react';

const OlympicsNewsSection = () => {
  const stories = [
    {
      id: 1,
      title: "ओलंपिक्स से बाहर इंग्लैंड क्रिकेट टीम! 6 टीमों के नियम का तोड़ निकाल चली नई चाल",
      url: "https://www.abplive.com/sports/olympics/england-and-scotland-reportedly-merging-to-make-great-britain-cricket-team-comeback-2028-la-olympics-cricket-2928145",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/5eded9d52ef8cf1867a49211f4aea4841745055484509975_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ओलंपिक",
      hasImage: true,
      isPhotoStory: false,
    },
    {
      id: 2,
      title: "करीब डेढ़ सदी पुराने शहर में जमेगा क्रिकेट का रंग, 2028 ओलंपिक्स में यहां खेले जाएंगे मैच",
      url: "https://www.abplive.com/sports/olympics/2028-los-angeles-olympics-cricket-venue-announced-ponoma-fairgrounds-california-2028-olympics-2926430",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/16/8afe08a46ae6a47421a140c1162067d01744816507720975_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ओलंपिक",
      hasImage: true,
      isPhotoStory: false,
    },
    {
      id: 3,
      title: "ओलंपिक्स में नहीं खेल पाएंगे क्रिकेट के सूरमा, सिर्फ इतनी टीम लेंगी भाग; ताजा अपडेट सुन चौंक जाएंगे",
      url: "https://www.abplive.com/sports/olympics/cricket-in-olympics-2028-los-angeles-only-6-teams-play-olympic-games-cricket-rules-in-olympics-2922093",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/10/6dc6a40237df0ffb70f66c2fde2a94c01744262490010975_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "ओलंपिक",
      hasImage: true,
      isPhotoStory: false,
    },
    {
      id: 4,
      title: "नीरज चोपड़ा ने चुपचाप की शादी, जानें कौन है गोल्डन बॉय की दुल्हनिया",
      url: "https://www.abplive.com/photo-gallery/sports/olympic-gold-medalist-neeraj-chopra-get-married-know-who-is-his-wife-2866368",
      category: "ओलंपिक",
      hasImage: false,
      isPhotoStory: true,
    },
    {
      id: 5,
      title: "ओलंपिक और चेस चैंपियनशिप से टी20 वर्ल्ड कप तक, इस साल खेल जगत में भारत का रहा ऐसा प्रदर्शन",
      url: "https://www.abplive.com/sports/year-ender-sport-2024-india-overall-sports-performance-this-year-neeraj-chopra-manu-bhaker-paris-olympics-2024-virat-kohli-rohit-sharma-t20-world-cup-2843272",
      category: "ओलंपिक",
      hasImage: false,
      isPhotoStory: false,
    },
    {
      id: 6,
      title: "एक्शन में ICC चेयरमैन जय शाह, ओलंपिक्स में क्रिकेट का 'हल्ला बोल'; ऑस्ट्रेलिया जाकर किया बड़ा खेल",
      url: "https://www.abplive.com/sports/icc-chairman-jay-shah-meets-with-brisbane-2032-olympics-organizing-committee-amir-india-vs-australia-border-gavaskar-trophy-2024-2841046",
      category: "ओलंपिक",
      hasImage: false,
      isPhotoStory: false,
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
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">ओलिंपिक</h2>
        </div>
        <div className="section-heading-more flex items-center gap-3 mt-2 sm:mt-0">
          <div className="section-embed">
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 18"
              fill="none"
              className="text-gray-600 hover:text-red-600 cursor-pointer w-4 h-4 sm:w-5 sm:h-5"
              onClick={() => handleEmbedClick('https://www.abplive.com/sharewidget/olympics.html')}
            >
              <path fill="currentColor" d="M15 0H5C2.24 0 0 2.24 0 5v8c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zm-5 14l-5-4h3V6h4v4h3l-5 4z"/>
            </svg>
          </div>
          <a
            href="https://www.abplive.com/sports/olympics"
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
              <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600 flex items-center gap-2">
                {story.isPhotoStory && (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-gray-600 w-3.5 h-3.5 sm:w-4 sm:h-4">
                    <path fill="currentColor" d="M14 2H2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM2 12V4h12v8H2zm3-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm6-2H7v4h4V6z"/>
                  </svg>
                )}
                <span>{story.title}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </section>
  );
};

export default OlympicsNewsSection;