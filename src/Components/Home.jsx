import React from 'react';
import MoreNewsSection from './News-Items';
import MustWatchSection from './MustWatchSection';
import SustainabilitySection from './SustainabilitySection';
import OnlyFromBBC from './OnlyfromBBC';
import LatestAudio from './LatestAudio';
import WyomingSection from './WyomingSection';
import Footer from './Footer'
import Discover from './DiscoverMoreCrousel';
import AdvertisementSection from './AdvertisementSection';
import NavbarWithSidebar from './Navbar';
import BreakingNewsSection from './BreakingNewsSection';
import HindiNewsSection from './HindiNewsSection';
import VideoSection from './VideoSection';
import MovieReviews from './MovieReview';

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
      className="w-full py-6 px-4 sm:py-8 sm:px-6 bg-white box-border"
      data-testid="texas-section-outer"
      data-analytics-group="true"
      data-analytics_group_type="texas-6"
      data-analytics_group_position="19"
      data-analytics_group_item_count="6"
      data-analytics_group_name="Discover more from the BBC"
    >
      <div className="max-w-screen-xl mx-auto w-full px-2 sm:px-4">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-center mb-2 sm:mb-0">
            <hr className="w-full sm:w-auto sm:flex-grow border-t border-gray-300 my-2 sm:my-0" />
            <div className="w-full sm:w-auto px-2 sm:px-4 flex items-center justify-between sm:justify-center">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 whitespace-nowrap">
                Discover more from the BBC
              </h2>
              <div className="ml-2 sm:ml-4 flex space-x-2">
                <button 
                  disabled
                  aria-label="Previous Page"
                  className="p-2 rounded-full disabled:opacity-50"
                >
                  <svg viewBox="0 0 32 32" width="20" height="20" className="sm:w-6 sm:h-6 text-gray-600">
                    <path d="M10.4 14.3 26.5 31h-6.4L5.5 16 20.1 1h6.4L10.4 17.7v-3.4z" fill="currentColor"></path>
                  </svg>
                </button>
                <button 
                  aria-label="Next Page"
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <svg viewBox="0 0 32 32" width="20" height="20" className="sm:w-6 sm:h-6 text-gray-600">
                    <path d="M21.6 14.3 5.5 31h6.4l14.6-15L11.9 1H5.5l16.1 16.7v-3.4z" fill="currentColor"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 min-w-0"
              data-testid="edinburgh-card"
              data-indexcard="true"
            >
              <a 
                href={card.link} 
                target="_self" 
                className="block h-full"
                data-testid="external-anchor"
                rel="noopener noreferrer"
              >
                <div className="h-full flex flex-col">
                  <div className="relative pt-[56.25%] overflow-hidden">
                    <img
                      src={card.imageUrl}
                      alt={card.alt}
                      className="absolute top-0 left-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-base sm:text-lg font-bold mb-2 text-gray-900 line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm flex-grow line-clamp-3">
                      {card.description}
                    </p>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const NewsSection = () => {
  const newsItems = [
    {
      id: 1,
      title: "Trump freezes $2bn in Harvard funding after university rejects demands",
      description: "The White House sent a sweeping list of requirements to the university last week, which it said were aimed at fighting antisemitism.",
      time: "37 mins ago",
      category: "US & Canada",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/0ee3/live/02d49ae0-1993-11f0-8126-d16688a09449.jpg.webp",
      alt: "April 12: A protester holds a sign reading 'Educate, Don't Capitulate!!' featuring Harvard University shields during a rally at Cambridge Common."
    },
    {
      id: 2,
      title: "Trump blames Zelensky for starting war after massive Russian attack",
      description: "The US president said that you 'don't start a war against someone 20 times your size' and hope people give you missiles.",
      time: "47 mins ago",
      category: "World",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/3e0c/live/8d2d3540-19c4-11f0-a455-cf1d5f751d2f.jpg.webp",
      alt: "A woman lays flowers and a soft toy at a makeshift memorial on the site of a missile attack in Sumy, northeastern Ukraine, on April 14, 2025"
    },
    {
      id: 3,
      title: "Sudan's siege city - BBC smuggles in phones to reveal hunger and fear",
      description: "Rare accounts of life in el-Fasher - the last major city in Darfur controlled by the Sudanese army.",
      time: "4 hrs ago",
      category: "Africa",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/ed2b/live/1df61010-162d-11f0-8a1e-3ff815141b98.jpg.webp",
      alt: "Hafiza and her young brother - she is wearing a green headscarf and he is wearing a grey, blue and yellow hoodie."
    },
    {
      id: 4,
      title: "Vance says good chance of UK-US trade deal, as Trump moves closer to pharma and chip tariffs",
      description: "The US vice president suggests a US-UK trade deal may be easier than an US-EU deal, due to 'a much more reciprocal relationship'.",
      time: "",
      category: "",
      image: "",
      alt: "",
      isLive: true
    },
    {
      id: 5,
      title: "Iraq sandstorm leaves many with breathing problems",
      description: "The sandstorm blanketed southern regions in an eerie, orange haze and shut down airports.",
      time: "6 hrs ago",
      category: "Middle East",
      image: "",
      alt: ""
    },
    {
      id: 6,
      title: "The Taliban banned Afghan girls from school. Low-paid carpet weaving is now their lifeline",
      description: "The BBC speaks to young women who are now working to support their families in one of few jobs they are allowed to do.",
      time: "4 hrs ago",
      category: "Asia",
      image: "",
      alt: ""
    },
    {
      id: 7,
      title: "Palestinian student activist arrested at US citizenship interview",
      description: "The green card holder was held 'in direct retaliation' for his role in campus protests, says his lawyer.",
      time: "10 hrs ago",
      category: "US & Canada",
      image: "",
      alt: ""
    }
  ];
  const exclusiveItems = [
    {
      id: 1,
      title: "Finland's bid to win Europe's start-up crown",
      description: "Helsinki wants to become a top European start-up hub, but can it challenge London and Stockholm?",
      time: "12 hrs ago",
      category: "",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/6686/live/95a1d9d0-106c-11f0-b234-07dc7691c360.jpg.webp",
      alt: "Four young entrepreneurs sit on an orange sofa at Maria 01 in Helsinki"
    },
    {
      id: 2,
      title: "Resurrecting Italy's 'dead' sea - with plants",
      description: "Decades of industrialisation have polluted the waters of Italy's Mar Piccolo and brought mussel farming to its knees. Can plants bring back a traditional way of life?",
      time: "1 day ago",
      category: "Future",
      image: "https://ichef.bbci.co.uk/images/ic/480x270/p0l3v2fq.jpg.webp",
      alt: "When mussel farming, the ropes must be exposed to air every 50-60 days to clean off marine organisms"
    }
  ];

  return (
    <>
    {/* <NavbarWithSidebar/> */}
    {/* <AdvertisementSection/> */}
    <BreakingNewsSection/>
      <section 
        data-testid="vermont-section-outer" 
        className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* First two featured news cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {newsItems.slice(0, 2).map((item) => (
              <div key={item.id} className="bg-white shadow-md overflow-hidden min-w-0">
                <a href="#" className="block">
                  <div className="relative aspect-video">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 line-clamp-2">{item.title}</h2>
                    <p className="text-gray-600 mb-3 text-sm sm:text-base line-clamp-3">{item.description}</p>
                    <div className="flex items-center text-xs sm:text-sm text-gray-500">
                      <span>{item.time}</span>
                      <span className="mx-2">•</span>
                      <span>{item.category}</span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Third featured news card */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-md overflow-hidden min-w-0">
              <a href="#" className="block">
                <div className="relative aspect-video">
                  <img
                    src={newsItems[2].image}
                    alt={newsItems[2].alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 line-clamp-2">{newsItems[2].title}</h2>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base line-clamp-3">{newsItems[2].description}</p>
                  <div className="flex items-center text-xs sm:text-sm text-gray-500">
                    <span>{newsItems[2].time}</span>
                    <span className="mx-2">•</span>
                    <span>{newsItems[2].category}</span>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Remaining news cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newsItems.slice(3).map((item) => (
              <div key={item.id} className="bg-white shadow-md overflow-hidden min-w-0">
                <a href="#" className="block">
                  {item.image && (
                    <div className="relative aspect-video">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    {item.isLive && (
                      <div className="flex items-center mb-2">
                        <svg width="16" height="16" viewBox="0 0 32 32" className="mr-1 text-red-600">
                          <path id="outer" d="M13.3922 31.3913C6.25751 30.2611 0.846472 24.5392 0.0835577 17.3057C-0.410924 12.714 1.3127 7.95289 4.63278 4.61868C12.2761 -3.01046 25.1467 -0.891255 29.922 8.78645C32.6204 14.2257 31.9988 20.5268 28.2972 25.4293C24.8924 29.922 19.0151 32.2672 13.3922 31.3913ZM19.0858 28.6505C20.329 28.3255 22.2363 27.4778 23.2394 26.7856C24.2142 26.1215 25.8955 24.4686 26.616 23.4655C27.4213 22.3352 28.2972 20.4986 28.6787 19.0999C29.1167 17.4611 29.1167 14.0986 28.6787 12.4597C28.0288 10.0721 26.7573 7.96702 24.963 6.22927C23.6774 5.01426 22.9003 4.4774 21.3745 3.75687C19.3683 2.81029 18.3087 2.59837 15.7939 2.59837C13.2791 2.59837 12.2195 2.81029 10.2134 3.75687C8.68753 4.4774 7.91049 5.01426 6.62484 6.22927C4.83058 7.96702 3.57318 10.0721 2.90916 12.488C2.4712 14.0703 2.4712 17.4893 2.90916 19.0717C3.57318 21.4876 4.83058 23.5926 6.62484 25.3304C8.15067 26.7856 9.35155 27.5344 11.386 28.2973C13.5193 29.1026 16.7829 29.258 19.0858 28.6505Z" fill="currentColor"></path>
                          <path id="inner" d="M13.8318 24.0437C10.5541 23.2949 7.94042 20.6671 7.24815 17.3894C6.42872 13.5042 8.40665 9.57661 12.0658 7.83886C16.2901 5.84681 21.4327 7.72584 23.4389 12.0066C25.6287 16.683 23.1422 22.2918 18.1974 23.8459C16.9965 24.2274 15.0186 24.3122 13.8318 24.0437Z" fill="currentColor"></path>
                        </svg>
                        <span className="text-red-600 font-medium">LIVE</span>
                      </div>
                    )}
                    <h2 className="text-base sm:text-lg font-bold mb-2 line-clamp-2">{item.title}</h2>
                    <p className="text-gray-600 mb-3 text-sm sm:text-base line-clamp-3">{item.description}</p>
                    {(item.time || item.category) && (
                      <div className="flex items-center text-xs sm:text-sm text-gray-500">
                        {item.time && <span>{item.time}</span>}
                        {item.time && item.category && <span className="mx-2">•</span>}
                        {item.category && <span>{item.category}</span>}
                      </div>
                    )}
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
        <hr className="mt-5 border-t-2 border-gray-900" />
      </section>
<AdvertisementSection/>
      <section 
        data-testid="indiana-section-outer"
        className="py-8 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
      >
        <div className="mb-6 relative">
          <hr className="absolute top-1/2 w-full border-t border-gray-200 z-0" />
          <div className="relative z-10 flex justify-center">
            <div className="bg-white px-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Only from the BBC</h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {exclusiveItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 min-w-0">
              <a href="#" className="block">
                <div className="relative aspect-video">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 line-clamp-2">{item.title}</h2>
                  <p className="text-gray-600 mb-3 text-sm sm:text-base line-clamp-3">{item.description}</p>
                  <div className="flex items-center text-xs sm:text-sm text-gray-500">
                    <span>{item.time}</span>
                    {item.category && (
                      <>
                        <span className="mx-2">•</span>
                        <span>{item.category}</span>
                      </>
                    )}
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>
      <HindiNewsSection/>
      <section 
        data-testid="southcarolina-section-outer"
        className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
      >
        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 min-w-0">
          <div className="flex flex-col sm:flex-row" style={{backgroundImage: 'linear-gradient(black, red)'}}>
            {/* Text Content */}
            <div className="p-4 sm:p-6 flex-1 order-2 sm:order-1">
              <div className="mb-4">
                <a href="/audio/play/p0l4dg5p" className="block">
                  <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-white line-clamp-2">
                    Sudan: Hundreds of thousands flee Darfur refugee camp
                  </h1>
                  <p className="text-gray-400 text-sm sm:text-base line-clamp-3">
                    The UN says it's likely that more than 400 died after attacks by RSF paramilitaries
                  </p>
                </a>
              </div>

              {/* Audio Controls */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center space-x-4">
                  <a href="/audio/play/p0l4dg5p" className="flex items-center">
                    <button 
                      type="button"
                      className="bg-red-600 text-white rounded-full p-2 hover:bg-red-700 transition-colors"
                      aria-label="Play podcast"
                    >
                      <svg 
                        viewBox="0 0 32 32" 
                        width="24" 
                        height="24" 
                        className="fill-current"
                      >
                        <path d="M29 16 5.8 1v30L29 16z"></path>
                      </svg>
                    </button>
                    <span className="ml-2 text-gray-300 text-sm sm:text-base">25 mins</span>
                  </a>
                </div>

                <button 
                  type="button"
                  className="text-gray-600 hover:text-gray-900 flex items-center"
                  aria-label="Save podcast"
                >
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 12 14" 
                    className="fill-current mr-1 text-white"
                  >
                    <path d="M5.99996 9.43351L9.46496 11.0741L9.46496 2.0125L2.53496 2.0125L2.53496 11.0741L5.99996 9.43351ZM0.959961 13.5625L0.959961 0.4375L11.04 0.4375L11.04 13.5625L5.99996 11.1761L0.959961 13.5625Z"></path>
                  </svg>
                  <span className="text-white text-sm sm:text-base">Save</span>
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="relative aspect-video sm:aspect-square sm:w-1/3 lg:w-1/4 order-1 sm:order-2">
              <a href="/audio/play/p0l4dg5p" className="block h-full">
                <img
                  src="https://ichef.bbci.co.uk/images/ic/480x270/p0d17xyt.jpg.webp"
                  alt="Global News Podcast, Sudan: Hundreds of thousands flee Darfur refugee camp"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white p-1 rounded">
                  <svg 
                    viewBox="0 0 14 14" 
                    width="20" 
                    height="20" 
                    className="fill-current"
                  >
                    <path fillRule="evenodd" clipRule="evenodd" d="M3.5415 13.2501L3.5415 0.750122L5.0415 0.750122L5.0415 13.2501L3.5415 13.2501Z"></path>
                    <path fillRule="evenodd" clipRule="evenodd" d="M8.9585 11.8751L8.9585 2.12512L10.4585 2.12512L10.4585 11.8751L8.9585 11.8751Z"></path>
                    <path fillRule="evenodd" clipRule="evenodd" d="M0.833496 9.16549L0.833496 4.83215L2.3335 4.83215L2.3335 9.16549L0.833496 9.16549Z"></path>
                    <path fillRule="evenodd" clipRule="evenodd" d="M6.25 9.70963L6.25 4.29297L7.75 4.29297L7.75 9.70963L6.25 9.70963Z"></path>
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.6665 9.16549L11.6665 4.83215L13.1665 4.83215L13.1665 9.16549L11.6665 9.16549Z"></path>
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
<VideoSection/>
      <MoreNewsSection />
      <AdvertisementSection/>
      <MustWatchSection />
      <SustainabilitySection />
      <AdvertisementSection/>
      <OnlyFromBBC />
      <LatestAudio />
      <AdvertisementSection/>
      <Discover/>
      <MovieReviews/>
      <Footer/>
      <AdvertisementSection/>
    </>
  );
};

export default NewsSection;