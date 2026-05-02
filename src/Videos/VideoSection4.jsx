import React from 'react';

const LatestVideosSection1 = () => {
  const videos = [
    {
      id: 1,
      title: "क्या Share Market में फिर से लौटेगी रौनक? | Paisa Live",
      url: "https://www.abplive.com/videos/business/will-the-stock-market-regain-its-shine-paisa-live-2928906",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/70879cfe5ef9332d7d2055634edc9d411745173873771809_original.jpg?impolicy=abp_cdn&imwidth=470",
      category: "बिजनेस",
      isHero: true,
    },
    {
      id: 2,
      title: "ICICI बैंक & NIIT-IFBI कंपनी में बेचेगा अपनी 18.8% हिस्सेदारी, जानिए सौदे की वजह? | Paisa Live",
      url: "https://www.abplive.com/videos/business/icici-bank-niit-ifbi-will-sell-their-18-8-stake-in-the-company-know-the-reason-behind-the-deal-paisa-live-2928905",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/9ee423cf194b6e8aafe8b24c124d9e8c1745173369697809_original.jpg?impolicy=abp_cdn&imwidth=100",
      category: "बिजनेस",
      isHero: false,
    },
    {
      id: 3,
      title: "INTERVIEW: Real Estate Expert Monu Chauhan से जानिए Housing Finance की Growth & Indian Economy Predictions I Paisa Live",
      url: "https://www.abplive.com/videos/business/interview-know-housing-finance-growth-indian-economy-predictions-from-real-estate-expert-monu-chauhan-i-paisa-live-2928730",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/20/e5a7721941ae0f99d95f9c5590a34b5f1745147285091809_original.jpg?impolicy=abp_cdn&imwidth=100",
      category: "बिजनेस",
      isHero: false,
    },
    {
      id: 4,
      title: "ICICI Bank ने घटाएं अपने Saving Account और Fixed Deposit के Interest Rates, जानें क्या हैं नए Rates? I Paisa Live",
      url: "https://www.abplive.com/videos/business/loan-icici-bank-has-reduced-the-interest-rates-on-its-saving-account-and-fixed-deposit-know-what-are-the-new-rates-i-paisa-live-2928301",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/020ceea273bb0b9aa8991c9fc4099ab91745068053001809_original.jpg?impolicy=abp_cdn&imwidth=100",
      category: "बिजनेस",
      isHero: false,
    },
    {
      id: 5,
      title: "कैसे मिलेंगे BluSmart Wallet में फसें पैसे? जानिए पूरा Process | Paisa Live",
      url: "https://www.abplive.com/videos/business/how-to-get-the-money-stuck-in-blusmart-wallet-know-the-complete-process-paisa-live-2928129",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/f30d8a0c8c3e2f20cba37e7d99e8cc081745052301694809_original.jpg?impolicy=abp_cdn&imwidth=100",
      category: "बिजनेस",
      isHero: false,
    },
  ];

  return (
    <section className="video-story bg-white py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 md:mb-8">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900">लेटेस्ट वीडियो</h2>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/videos/business"
            title="More Videos"
            aria-label="More Videos"
            className="more-section-story text-gray-600 hover:text-red-600 flex items-center"
          >
            <svg width="24" height="12" viewBox="0 0 33 16" fill="none" className="w-6 h-3 sm:w-8 sm:h-4">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Video Story Wrapper */}
      <section className="video-story-wrap grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Hero Video */}
        {videos
          .filter(video => video.isHero)
          .map(video => (
            <a
              key={video.id}
              href={video.url}
              title={video.title}
              className="__hero_news block relative rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group md:col-span-2 lg:col-span-2"
            >
              <div className="story-labels mb-2">
                <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                  {video.category}
                </div>
              </div>
              <div className="imgpod-16x9 relative w-full aspect-[16/9] overflow-hidden rounded-lg mb-2 sm:mb-3">
                <img
                  src={video.image}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                  }}
                />
                <span className="vid-icon absolute bottom-2 right-2 bg-black bg-opacity-50 rounded-full p-1 sm:p-2">
                  <svg width="16" height="16" viewBox="0 0 32 32" fill="none" className="text-white w-4 h-4 sm:w-5 sm:h-5">
                    <path fill="currentColor" d="M16 3C8.8 3 3 8.8 3 16s5.8 13 13 13 13-5.8 13-13S23.2 3 16 3zm0 24C9.9 27 5 22.1 5 16S9.9 5 16 5s11 4.9 11 11-4.9 11-11 11zm-4-17v12l10-6-10-6z"/>
                  </svg>
                </span>
              </div>
              <div className="text-base sm:text-lg md:text-xl font-bold text-gray-900 group-hover:text-red-600 line-clamp-2">
                {video.title}
              </div>
            </a>
          ))}

        {/* Sub Videos Column */}
        <div className="sub-videos-column flex flex-col gap-3 sm:gap-4">
          {videos
            .filter(video => !video.isHero)
            .map(video => (
              <a
                key={video.id}
                href={video.url}
                title={video.title}
                className="sub-news-story block group flex items-start gap-2 sm:gap-3"
              >
                <div className="imgpod-outer flex-shrink-0 w-20 sm:w-24 md:w-20 lg:w-24 xl:w-28">
                  <div className="imgpod-16x9 relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                      }}
                    />
                    <span className="vid-icon absolute bottom-1 right-1 bg-black bg-opacity-50 rounded-full p-1">
                      <svg width="12" height="12" viewBox="0 0 32 32" fill="none" className="text-white w-3 h-3 sm:w-4 sm:h-4">
                        <path fill="currentColor" d="M16 3C8.8 3 3 8.8 3 16s5.8 13 13 13 13-5.8 13-13S23.2 3 16 3zm0 24C9.9 27 5 22.1 5 16S9.9 5 16 5s11 4.9 11 11-4.9 11-11 11zm-4-17v12l10-6-10-6z"/>
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="story-title text-xs sm:text-sm md:text-sm lg:text-base font-medium text-gray-900 group-hover:text-red-600 line-clamp-3">
                  {video.title}
                </div>
              </a>
            ))}
        </div>
      </section>
    </section>
  );
};

export default LatestVideosSection1;