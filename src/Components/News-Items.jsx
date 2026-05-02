import React from 'react';

const MoreNewsSection = () => {
  const newsItems = [
    {
      id: 1,
      title: "The Indian airport that halts flights for a divine procession",
      time: "4 hrs ago",
      category: "Asia",
      url: "/news/articles/c98gl5q09e6o"
    },
    {
      id: 2,
      title: "Singapore to hold general election on 3 May",
      time: "3 hrs ago",
      category: "Asia",
      url: "/news/articles/czjnm19n81zo"
    },
    {
      id: 3,
      title: "Hundreds may have been killed in recent Darfur attacks, says UN",
      time: "11 hrs ago",
      category: "Africa",
      url: "/news/articles/cy8e5kj5gmdo"
    },
    {
      id: 4,
      title: "El Salvador's leader will not return man deported from the US in error",
      time: "8 hrs ago",
      category: "World",
      url: "/news/articles/c9vedkm7w2do"
    },
    {
      id: 5,
      title: "Big drop in plays staged by UK theatres over past decade",
      time: "11 hrs ago",
      category: "Culture",
      url: "/news/articles/cd7vveqr7y9o"
    }
  ];

  return (
    <section 
      data-testid="ohio-section-outer-5"
      className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
    >
      {/* Section Header */}
      <div className="mb-6 relative">
        <hr className="absolute top-1/2 w-full border-t border-gray-200 z-0" />
        <div className="relative z-10 flex justify-center">
          <div className="bg-white px-4">
            <a 
              href="https://www.bbc.com/news/world" 
              className="flex items-center hover:text-red-600 transition-colors"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                More news
                <svg 
                  viewBox="0 0 32 32" 
                  width="1em" 
                  height="1em" 
                  className="ml-1 inline-block fill-current"
                >
                  <path d="M21.6 14.3 5.5 31h6.4l14.6-15L11.9 1H5.5l16.1 16.7v-3.4z"></path>
                </svg>
              </h2>
            </a>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        {newsItems.map((item) => (
          <div key={item.id} className="group min-w-0">
            <a 
              href={item.url} 
              className="block p-3 hover:bg-gray-50 rounded-lg transition-colors h-full"
            >
              <h3 className="text-base sm:text-lg font-medium mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                {item.title}
              </h3>
              <div className="flex items-center text-xs sm:text-sm text-gray-500">
                <span>{item.time}</span>
                <span className="mx-2">•</span>
                <span>{item.category}</span>
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MoreNewsSection;