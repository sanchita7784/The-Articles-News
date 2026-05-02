import React from 'react';

const OnlyFromBBC = () => {
  const articles = [
    {
      title: "The 1950s French horror that inspired Psycho",
      description: "Seventy years old this year, Henri-Georges Clouzot's Les Diaboliques is a masterclass in macabre dread – and inspired Hitchcock's classic among others.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0l4c0mj.jpg.webp",
      imageAlt: "A black and white still of two female leads from Les Diaboliques (Credit: Alamy)",
      time: "6 hrs ago",
      category: "Culture",
      link: "/culture/article/20250414-the-1950s-french-horror-that-inspired-psycho"
    },
    {
      title: "South Africa's new 'Big Five' safari destination",
      description: "Once emptied of wildlife, South Africa's Babanango Game Reserve is now home to the Big Five – thanks to a bold rewilding project led by Zulu communities and global conservationists.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0l490cl.jpg.webp",
      imageAlt: "Two zebras looking back into the camera at Zulu Rock Lodge, South Africa (Credit: Felipe Bascunan)",
      time: "3 hrs ago",
      category: "Travel",
      link: "/travel/article/20250414-south-africas-new-big-five-safari-destination"
    }
  ];

  return (
    <section 
      className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
      data-testid="indiana-section-outer"
      data-analytics-group="true"
      data-analytics_group_type="indiana-2"
      data-analytics_group_position="3"
      data-analytics_group_item_count="2"
      data-analytics_group_name="Only from the BBC"
    >
      <div className="mb-6" data-testid="indiana-section">
        <div className="relative flex items-center justify-center">
          <hr className="border-t border-gray-200 w-full absolute" data-testid="indiana-line" />
          <div className="relative bg-white px-4" data-testid="section-title-wrapper">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900" data-testid="indiana-title">
              Only from the BBC
            </h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6" data-testid="indiana-grid-2">
        {articles.map((article, index) => (
          <div 
            key={index} 
            className="group min-w-0" 
            data-testid="edinburgh-card" 
            data-indexcard="true"
          >
            <a href={article.link} className="block h-full" data-testid="internal-link">
              <article className="h-full flex flex-col bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="mb-3 overflow-hidden rounded-t-lg" data-testid="card-media-wrapper">
                  <div className="relative pt-[56.25%]">
                    <img
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="flex flex-col flex-grow p-4" data-testid="card-text-wrapper">
                  <div className="mb-2">
                    <h3 
                      className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 line-clamp-2" 
                      data-testid="card-headline"
                    >
                      {article.title}
                    </h3>
                  </div>
                  <p 
                    className="text-gray-600 text-sm sm:text-base mb-3 flex-grow line-clamp-3" 
                    data-testid="card-description"
                  >
                    {article.description}
                  </p>
                  <div className="flex items-center text-xs sm:text-sm text-gray-500">
                    <span data-testid="card-metadata-lastupdated">{article.time}</span>
                    <span className="mx-2" data-testid="card-metadata-separator">•</span>
                    <span className="text-gray-700 font-medium" data-testid="card-metadata-tag">{article.category}</span>
                  </div>
                </div>
              </article>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OnlyFromBBC;