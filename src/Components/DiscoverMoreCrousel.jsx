import React from 'react';

const Discover = () => {
  const audioItems = [
    {
      title: "The Documentary Podcast",
      subtitle: "Assignment: New Zealand: What counts as Maori equality?",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0l09cn0.jpg.webp",
      imageAlt: "The Documentary Podcast, Assignment: New Zealand: What counts as Maori equality?",
      duration: "27 mins",
      link: "/audio/play/p0l4bdvn"
    },
    {
      title: "Football Daily",
      subtitle: "How To Win The Champions League: Jose Mourinho",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0l4c1ff.jpg.webp",
      imageAlt: "Football Daily, How To Win The Champions League: Jose Mourinho",
      duration: "36 mins",
      link: "/audio/play/p0l4c131"
    },
    {
      title: "Global News Podcast",
      subtitle: "Trump administration to freeze over $2 billion for Harvard",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0d17xyt.jpg.webp",
      imageAlt: "Global News Podcast, Trump administration to freeze over $2 billion for Harvard",
      duration: "29 mins",
      link: "/audio/play/p0l4j2s8"
    },
    {
      title: "World Business Report",
      subtitle: "Xi Jingping hits back at US tariffs",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0dv471q.jpg.webp",
      imageAlt: "World Business Report, Xi Jingping hits back at US tariffs",
      duration: "26 mins",
      link: "/audio/play/p0l4bhvm"
    },
    {
      title: "Americast",
      subtitle: "Americanswers! Does Trump want to bring back the man his administration mistakenly deported?",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0j72y80.jpg.webp",
      imageAlt: "Americast, Americanswers! Does Trump want to bring back the man his administration mistakenly deported?",
      duration: "29 mins",
      link: "/audio/play/p0l4cjyx"
    },
    {
      title: "Football Daily",
      subtitle: "Monday Night Club: The tale of two keepers",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0l4d3jr.jpg.webp",
      imageAlt: "Football Daily, Monday Night Club: The tale of two keepers",
      duration: "51 mins",
      link: "/audio/play/p0l4d3hj"
    },
    {
      title: "Global News Podcast",
      subtitle: "Zelensky urges Trump to visit Ukraine to witness war devastation",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0d17xyt.jpg.webp",
      imageAlt: "Global News Podcast, Zelensky urges Trump to visit Ukraine to witness war devastation",
      duration: "27 mins",
      link: "/audio/play/p0l4b714"
    },
    {
      title: "World Business Report",
      subtitle: "Why is tech giant, Meta, in court?",
      imageUrl: "https://ichef.bbci.co.uk/images/ic/480x270/p0dv471q.jpg.webp",
      imageAlt: "World Business Report, Why is tech giant, Meta, in court?",
      duration: "26 mins",
      link: "/audio/play/p0l4d778"
    }
  ];

  return (
    <section
      className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
      data-testid="iowa-section-outer"
      data-analytics-group="true"
      data-analytics_group_type="iowa-8"
      data-analytics_group_position="14"
      data-analytics_group_item_count="8"
      data-analytics_group_link="https://www.bbc.com/audio"
      data-analytics_group_name="Latest audio"
    >
      <div className="mb-6" data-testid="iowa-section">
        <div className="relative flex items-center justify-between">
          <div className="flex items-center w-full">
            <hr
              className="border-t border-gray-200 flex-grow absolute"
              data-testid="iowa-line"
            />
            <div
              className="relative bg-white px-4"
              data-testid="section-title-wrapper"
            >
              <a
                href="https://www.bbc.com/audio"
                className="flex items-center group"
                data-testid="external-anchor"
                target="_self"
              >
                <h2
                  className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 flex items-center"
                  data-testid="iowa-title"
                >
                  Latest audio
                  <svg
                    viewBox="0 0 32 32"
                    width="1em"
                    height="1em"
                    className="ml-2 w-4 h-4"
                    data-testid="section-title-chevron"
                  >
                    <path d="M21.6 14.3 5.5 31h6.4l14.6-15L11.9 1H5.5l16.1 16.7v-3.4z"></path>
                  </svg>
                </h2>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        data-testid="iowa-grid"
      >
        {audioItems.map((item, index) => (
          <div
            key={index}
            className="group min-w-0"
            data-testid="ipswich-card"
            data-indexcard="true"
          >
            <div className="h-full flex flex-col bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <a
                href={item.link}
                className="block flex-grow"
                data-testid="internal-link"
                aria-label={`${item.title} - ${item.subtitle}`}
              >
                <div className="mb-3 overflow-hidden rounded-t-lg relative">
                  <div className="relative pt-[56.25%]">
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 rounded-full p-3">
                    <svg
                      viewBox="0 0 14 14"
                      width="24"
                      height="24"
                      className="text-white"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M3.5415 13.2501L3.5415 0.750122L5.0415 0.750122L5.0415 13.2501L3.5415 13.2501Z"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8.9585 11.8751L8.9585 2.12512L10.4585 2.12512L10.4585 11.8751L8.9585 11.8751Z"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0.833496 9.16549L0.833496 4.83215L2.3335 4.83215L2.3335 9.16549L0.833496 9.16549Z"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.25 9.70963L6.25 4.29297L7.75 4.29297L7.75 9.70963L6.25 9.70963Z"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.6665 9.16549L11.6665 4.83215L13.1665 4.83215L13.1665 9.16549L11.6665 9.16549Z"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                      ></path>
                    </svg>
                  </div>
                </div>
                <div className="flex-grow p-4">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-700 mb-1 line-clamp-1">
                    {item.title}
                  </h2>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-2 line-clamp-2">
                    {item.subtitle}
                  </h1>
                </div>
              </a>
              <div className="flex items-center justify-between mt-2 px-4 pb-4">
                <button
                  type="button"
                  data-testid="ipswich-follow-button"
                  aria-label="Follow"
                  className="flex items-center text-gray-700 hover:text-blue-700 transition-colors duration-200 p-2"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 12 14"
                    className="mr-2"
                    aria-hidden="true"
                  >
                    <path
                      d="M5.99996 9.43351L9.46496 11.0741L9.46496 2.0125L2.53496 2.0125L2.53496 11.0741L5.99996 9.43351ZM0.959961 13.5625L0.959961 0.4375L11.04 0.4375L11.04 13.5625L5.99996 11.1761L0.959961 13.5625Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                  <span className="text-base sm:text-lg">Save</span>
                </button>
                <p
                  data-testid="audio-progress-time-left"
                  className="text-base sm:text-lg text-gray-500"
                >
                  {item.duration}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Discover;