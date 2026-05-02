import React from 'react';

const DiscoverMore = () => {
  const cards = [
    {
      title: "US Politics Unspun",
      description: "No noise. No agenda. Just expert analysis of the issues that matter most from Anthony Zurcher, every Wednesday.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/raw/p0kkgb4b.jpg.webp",
      alt: "US Politics Unspun",
      link: "https://cloud.email.bbc.com/US_Politics_Unspun_Newsletter_Signup"
    },
    {
      title: "Download the BBC app",
      description: "Click here to download the BBC app for Apple and Android devices.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/raw/p0kd4xrj.png.webp",
      alt: "Download the BBC app",
      link: "https://bbc-global.onelink.me/Ezi6/n4y4nlv7"
    },
    {
      title: "World of Business",
      description: "Gain the leading edge with global insights for the boardroom and beyond, in your inbox every Wednesday.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/raw/p0jq6tfl.jpg.webp",
      alt: "World of Business",
      link: "https://cloud.email.bbc.com/WorldofBusiness_Newsletter_Signup"
    },
    {
      title: "Register for a BBC account",
      description: "Don't have time to read everything right now? Your BBC account lets you save articles and videos for later.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/raw/p0k21mq7.jpg.webp",
      alt: "Register for a BBC account",
      link: "https://account.bbc.com/auth/register/email"
    },
    {
      title: "Subscribe to the Essential List",
      description: "The week's best stories, handpicked by BBC editors, in your inbox every Tuesday and Friday.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/1920x1080/p0h74xp9.jpg.webp",
      alt: "Subscribe to the Essential List",
      link: "https://cloud.email.bbc.com/SignUp10_08"
    },
    {
      title: "Sign up to News Briefing",
      description: "News and expert analysis for every schedule. Get the morning and evening editions of our flagship newsletter in your inbox.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/1920x1080/p0h74xqs.jpg.webp",
      alt: "Sign up to News Briefing",
      link: "https://cloud.email.bbc.com/bbcnewsignup2"
    }
  ];

  return (
    <section 
      className="py-6 px-4 bg-white max-w-screen-xl mx-auto w-full box-border"
      data-testid="texas-section-outer"
      data-analytics-group="true"
      data-analytics_group_type="texas-6"
      data-analytics_group_position="19"
      data-analytics_group_item_count="6"
      data-analytics_group_name="Discover more from the BBC"
    >
      <div className="mb-6" data-testid="texas-section">
        <div className="relative flex items-center justify-center">
          <hr className="border-t border-gray-200 w-full absolute" />
          <div className="relative bg-white px-4">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
              Discover more from the BBC
            </h2>
          </div>
        </div>
      </div>

      <div 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        data-testid="texas-grid"
      >
        {cards.map((card, index) => (
          <div 
            key={index}
            className="group min-w-0 max-w-full"
            data-testid="edinburgh-card"
            data-indexcard="true"
          >
            <a 
              href={card.link} 
              target="_blank" 
              className="block h-full"
              data-testid="external-anchor"
              rel="noopener noreferrer"
              aria-label={`${card.title} - ${card.description}`}
            >
              <div className="h-full flex flex-col bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 min-w-0 max-w-full">
                <div className="mb-3 overflow-hidden rounded-t-lg relative">
                  <div className="relative pt-[56.25%] w-full max-w-full">
                    <img
                      src={card.imageUrl}
                      alt={card.alt}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 max-w-full"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-2 line-clamp-2">
                    {card.title}
                  </h3>
                  <p className="text-base sm:text-lg text-gray-600 flex-grow line-clamp-3">
                    {card.description}
                  </p>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiscoverMore;