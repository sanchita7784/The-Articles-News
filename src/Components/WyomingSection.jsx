import React from 'react';

const WyomingSection = () => {
  // Travel articles data
  const travelArticles = [
    {
      id: 1,
      title: "Thailand's cooling rice dish to beat the heat",
      description: "The sweltering heat during Buddhist New Year calls for khao chae, a fragrant and refreshing bowl of rice delicately scented with flowers.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/512x512/p0hq72jn.png.webp",
      imageAlt: "Khao chae (soaked rice) is an icy, seasonal dish served with myriad accoutrements",
      date: "1 day ago",
      category: "Travel",
      link: "/travel/article/20240412-thailands-cooling-rice-dish-to-beat-the-heat",
      hasImage: true
    },
    {
      id: 2,
      title: "Songkran: The world's biggest water fight",
      date: "2 days ago",
      category: "Travel",
      link: "/travel/article/20250411-songkran-the-worlds-biggest-water-fight",
      hasImage: false
    },
    {
      id: 3,
      title: "Why Iceland is getting happier every year",
      date: "3 days ago",
      category: "Travel",
      link: "/travel/article/20250411-why-icelanders-are-happier-than-ever",
      hasImage: false
    },
    {
      id: 4,
      title: "Britain's new foodie town with six Michelin stars",
      date: "4 days ago",
      category: "Travel",
      link: "/travel/article/20250410-britains-tastiest-town-where-michelin-chefs-and-gingerbread-queens-reign",
      hasImage: false
    }
  ];

  // World's Table articles data
  const worldsTableArticles = [
    {
      id: 1,
      title: "The return of Sicily's ancient 'white gold'",
      description: "Manna is mentioned 17 times in the Bible and was harvested in the Mediterranean for more than a millennium. Now, a farmer is reviving this ancient 'superfood'.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/512x512/p0hq72jn.png.webp",
      imageAlt: "A close up of Manna (Credit: Alamy)",
      date: "29 Mar 2025",
      category: "Travel",
      link: "/travel/article/20250328-the-return-of-sicilys-ancient-white-gold",
      hasImage: true
    },
    {
      id: 2,
      title: "Ottolenghi: Food is how we connect",
      date: "28 Mar 2025",
      category: "Travel",
      link: "/travel/article/20250327-yotam-ottolenghi-interview-influential-katty-kay",
      hasImage: false
    },
    {
      id: 3,
      title: "The unexpected origins of Houston's iconic po' boy",
      date: "24 Mar 2025",
      category: "Travel",
      link: "/travel/article/20250321-the-unexpected-origins-of-houstons-favourite-po-boy",
      hasImage: false
    },
    {
      id: 4,
      title: "Lithuania's fermented drink to ward off a cold",
      date: "15 Mar 2025",
      category: "Travel",
      link: "/travel/article/20250313-lithuanias-fermented-drink-to-ward-off-a-cold",
      hasImage: false
    }
  ];

  // Earth articles data
  const earthArticles = [
    {
      id: 1,
      title: "Iraq sandstorm leaves many with breathing problems",
      description: "The sandstorm blanketed southern regions in an eerie, orange haze and shut down airports.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/512x512/p0hq72jn.png.webp",
      imageAlt: "During a sandstorm in Najaf, Iraq on 14 April 2024",
      date: "14 hrs ago",
      category: "Middle East",
      link: "/news/articles/c0kxznxyx5do",
      hasImage: true
    },
    {
      id: 2,
      title: "Resurrecting Italy's 'dead' sea - with plants",
      date: "1 day ago",
      category: "Future",
      link: "/future/article/20250411-saving-italys-polluted-mar-piccolo-using-plants",
      hasImage: false
    },
    {
      id: 3,
      title: "5.2-magnitude earthquake hits California near San Diego",
      date: "19 hrs ago",
      category: "US & Canada",
      link: "/news/articles/cvg9ndjvjl9o",
      hasImage: false
    },
    {
      id: 4,
      title: "Ant smugglers caught with hundreds of prized insects in Kenya",
      date: "1 day ago",
      category: "Africa",
      link: "/news/articles/cd6jn5exv24o",
      hasImage: false
    }
  ];

  // Video articles data
  const videoArticles = [
    {
      id: 1,
      title: "Inside one of the world's most remote restaurants",
      description: "'Off-Map Destination' winner Wolfgat offers a menu made from hyper-local and foraged ingredients.",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/512x512/p0hq72jn.png.webp",
      imageAlt: "2 HW637 D",
      date: "4 days ago",
      category: "World's Table",
      link: "/reel/video/p0l3vw35/inside-one-of-the-world-s-most-remote-restaurants",
      hasImage: true,
      isVideo: true
    },
    {
      id: 2,
      title: "The bitcoin miners in rural Zambia",
      date: "4 days ago",
      category: "Tech Now",
      link: "/reel/video/p0l3kppx/the-bitcoin-miners-in-rural-zambia",
      hasImage: false,
      isVideo: true
    },
    {
      id: 3,
      title: "'One to one' with John Lennon and Yoko Ono",
      date: "5 days ago",
      category: "Film & TV",
      link: "/reel/video/p0l3gdnp/-one-to-one-with-john-lennon-and-yoko-ono",
      hasImage: false,
      isVideo: true
    },
    {
      id: 4,
      title: "What's inside a black hole?",
      date: "6 days ago",
      category: "Science",
      link: "/reel/video/p0l39967/what-s-inside-a-black-hole-",
      hasImage: false,
      isVideo: true
    }
  ];

  // Card component for articles with images
  const ImageCard = ({ article }) => (
    <div data-testid="dundee-card" data-indexcard="true" className="group">
      <a href={article.link} data-testid="internal-link" className="block">
        <div className="mb-4 overflow-hidden rounded-lg">
          <div className="aspect-w-16 aspect-h-9 relative">
            <img
              src={article.imageUrl}
              alt={article.imageAlt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {article.isVideo && (
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 32 32" width="48" height="48" className="text-white">
                  <path d="M29 16 5.8 1v30L29 16z" fill="currentColor"></path>
                </svg>
              </div>
            )}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-2">
            {article.title}
          </h2>
          {article.description && (
            <p className="text-gray-700 mb-3">{article.description}</p>
          )}
          <div className="flex items-center text-sm text-gray-500">
            <span>{article.date}</span>
            <span className="mx-2">•</span>
            <span>{article.category}</span>
          </div>
        </div>
      </a>
    </div>
  );

  // Card component for text-only articles
  const TextCard = ({ article }) => (
    <div data-testid="chester-card" data-indexcard="true" className="group">
      <a href={article.link} data-testid="internal-link" className="block">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-2">
            {article.title}
          </h2>
          <div className="flex items-center text-sm text-gray-500">
            <span>{article.date}</span>
            <span className="mx-2">•</span>
            <span>{article.category}</span>
          </div>
        </div>
      </a>
    </div>
  );

  // Card component for video articles without images
  const VideoTextCard = ({ article }) => (
    <div data-testid="chester-card" data-indexcard="true" className="group">
      <a href={article.link} data-testid="internal-link" className="block">
        <div className="mb-4 flex items-start">
          <div className="mr-3 text-blue-700">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <path d="M29 16 5.8 1v30L29 16z" fill="currentColor"></path>
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-2">
              {article.title}
            </h2>
            <div className="flex items-center text-sm text-gray-500">
              <span>{article.date}</span>
              <span className="mx-2">•</span>
              <span>{article.category}</span>
            </div>
          </div>
        </div>
      </a>
    </div>
  );

  // Section title component
  const SectionTitle = ({ title, link }) => (
    <div className="relative flex items-center justify-between mb-6">
      <div className="flex items-center w-full">
        <hr className="border-t border-gray-200 flex-grow absolute" />
        <div className="relative bg-white pr-4">
          <a href={link} className="flex items-center group">
            <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 flex items-center">
              {title}
              <svg viewBox="0 0 32 32" width="16" height="16" className="ml-2">
                <path d="M21.6 14.3 5.5 31h6.4l14.6-15L11.9 1H5.5l16.1 16.7v-3.4z"></path>
              </svg>
            </h2>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section 
      data-testid="wyoming-section-outer" 
      className="py-8 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div data-testid="wyoming-section" className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Travel Section */}
          <div>
            <SectionTitle title="Travel" link="https://www.bbc.com/travel" />
            <div className="grid grid-cols-1 gap-6">
              {travelArticles.map((article) => (
                article.hasImage ? (
                  <ImageCard key={article.id} article={article} />
                ) : (
                  <TextCard key={article.id} article={article} />
                )
              ))}
            </div>
          </div>

          {/* World's Table Section */}
          <div>
            <SectionTitle title="World's Table" link="https://www.bbc.com/travel/worlds-table" />
            <div className="grid grid-cols-1 gap-6">
              {worldsTableArticles.map((article) => (
                article.hasImage ? (
                  <ImageCard key={article.id} article={article} />
                ) : (
                  <TextCard key={article.id} article={article} />
                )
              ))}
            </div>
          </div>
        </div>
      </div>

      <div data-testid="wyoming-section" className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Earth Section */}
          <div>
            <SectionTitle title="Earth" link="https://www.bbc.com/future-planet" />
            <div className="grid grid-cols-1 gap-6">
              {earthArticles.map((article) => (
                article.hasImage ? (
                  <ImageCard key={article.id} article={article} />
                ) : (
                  <TextCard key={article.id} article={article} />
                )
              ))}
            </div>
          </div>

          {/* Video Section */}
          <div>
            <SectionTitle title="Video" link="https://www.bbc.com/video" />
            <div className="grid grid-cols-1 gap-6">
              {videoArticles.map((article) => (
                article.hasImage ? (
                  <ImageCard key={article.id} article={article} />
                ) : (
                  <VideoTextCard key={article.id} article={article} />
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WyomingSection;