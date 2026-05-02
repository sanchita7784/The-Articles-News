import React, { useState, useRef } from 'react';

const MustWatchSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const videos = [
    {
      id: 1,
      title: "Key immigration moments from Trump and Bukele meeting",
      description: "The meeting comes after the Trump administration mistakenly deported a Maryland resident due to an 'administrative error.'",
      time: "17 hrs ago",
      category: "World",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/fdf2/live/28db54f0-1956-11f0-8a1e-3ff815141b98.jpg.webp",
      alt: "US President Donald Trump, right, and Nayib Bukele, El Salvador's president, shake hands during a meeting in the Oval Office of the White House"
    },
    {
      id: 2,
      title: "Watch: JD Vance drops college football trophy at White House ceremony",
      description: "The Ohio State Buckeyes team was invited to meet President Donald Trump to celebrate the team's title-winning season.",
      time: "14 hrs ago",
      category: "US & Canada",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/e503/live/03ce23a0-1973-11f0-b1b3-7358f8d35a35.jpg.webp",
      alt: "JD Vance wears a red tie and blue suit as he holds the top half of a golden trophy, which the black base has fallen off of."
    },
    {
      id: 3,
      title: "Watch from launch to landing: All-female crew travels into space",
      description: "The flight, carrying celebrities like Katy Perry and Gayle King, reached a height of about 60 miles (96.6km) above Earth.",
      time: "20 hrs ago",
      category: "US & Canada",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/34a4/live/c49ce2e0-1966-11f0-a455-cf1d5f751d2f.jpg.webp",
      alt: "Crew float inside space capsule."
    },
    {
      id: 4,
      title: "Katy Perry says she feels 'super connected to love'",
      description: "The pop star says the flight was 'all for the benefit of Earth' after touching back down as part of an all-women crew.",
      time: "20 hrs ago",
      category: "US & Canada",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/8ab6/live/a2d465d0-1942-11f0-b1b3-7358f8d35a35.jpg.webp",
      alt: "Katy Perry speaking to reporters about her space flight"
    },
    {
      id: 5,
      title: "'You can see how much Rory McIlroy's win means to everyone here'",
      description: "Supporters watched the drama from Holywood Golf Club, where Rory learned the sport as a child.",
      time: "19 hrs ago",
      category: "Northern Ireland",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/dd15/live/588f03c0-1949-11f0-a455-cf1d5f751d2f.png.webp",
      alt: "The lady captain of Holywood golf club"
    },
    {
      id: 6,
      title: "BBC visits scene of destruction in Sumy after Russian attack",
      description: "The BBC's James Waterhouse describes the scene of a Russian strike that has killed at least 34 people.",
      time: "2 days ago",
      category: "Europe",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/aa99/live/f44c4f30-1899-11f0-8a1e-3ff815141b98.jpg.webp",
      alt: "The remains of a burned-out car on a street in Sumy, Ukraine."
    },
    {
      id: 7,
      title: "Moorland devastated by major wildfire",
      description: "Drone footage shows the scale of damage following the blaze on Marsden Moor last week.",
      time: "24 hrs ago",
      category: "England",
      image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/af3c/live/65b7cbb0-191f-11f0-8a1e-3ff815141b98.jpg.webp",
      alt: "Large scale of burnt moorland, viewed from above."
    },
    {
      id: 8,
      title: "A historic look at the iconic VW campervan",
      description: "The Travel Show sets off on a journey to celebrate an instantly recognisable travel icon, the VW campervan.",
      time: "1 day ago",
      category: "Adventures",
      image: "https://ichef.bbci.co.uk/images/ic/480x270/p0l3ky1l.jpg.webp",
      alt: "A historic look at the iconic VW campervan"
    }
  ];

  const scrollToIndex = (index) => {
    if (carouselRef.current) {
      const card = carouselRef.current.children[index];
      if (card) {
        const scrollLeft = card.offsetLeft - (carouselRef.current.offsetWidth - card.offsetWidth) / 2;
        carouselRef.current.scrollTo({
          left: scrollLeft,
          behavior: 'smooth'
        });
        setCurrentIndex(index);
      }
    }
  };

  const nextSlide = () => {
    const newIndex = Math.min(currentIndex + 1, videos.length - 1);
    scrollToIndex(newIndex);
  };

  const prevSlide = () => {
    const newIndex = Math.max(currentIndex - 1, 0);
    scrollToIndex(newIndex);
  };

  return (
    <section 
      data-testid="texas-section-outer"
      className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
    >
      {/* Section Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="relative flex-1">
          <hr className="absolute top-1/2 w-full border-t border-gray-200 z-0" />
          <div className="relative z-10 inline-block bg-white pr-4">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold">Must watch</h2>
          </div>
        </div>
        
        {/* Navigation Arrows */}
        <div className="flex space-x-2">
          <button 
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`p-2 rounded-full ${currentIndex === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            aria-label="Previous videos"
          >
            <svg viewBox="0 0 32 32" width="20" height="20" className="fill-current">
              <path d="M10.4 14.3 26.5 31h-6.4L5.5 16 20.1 1h6.4L10.4 17.7v-3.4z"></path>
            </svg>
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentIndex >= videos.length - 1}
            className={`p-2 rounded-full ${currentIndex >= videos.length - 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            aria-label="Next videos"
          >
            <svg viewBox="0 0 32 32" width="20" height="20" className="fill-current">
              <path d="M21.6 14.3 5.5 31h6.4l14.6-15L11.9 1H5.5l16.1 16.7v-3.4z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Video Carousel */}
      <div className="relative">
        <div 
          ref={carouselRef}
          className="grid grid-flow-col auto-cols-[90%] sm:auto-cols-[45%] lg:auto-cols-[30%] gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        >
          {videos.map((video) => (
            <div 
              key={video.id}
              className="snap-start min-w-0"
            >
              <a href="#" className="block group">
                <div className="relative aspect-video rounded-lg overflow-hidden">
                  <img
                    src={video.image}
                    alt={video.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                    <div className="bg-black bg-opacity-60 text-white p-3 rounded-full">
                      <svg viewBox="0 0 32 32" width="24" height="24" className="fill-current">
                        <path d="M29 16 5.8 1v30L29 16z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-base sm:text-lg font-bold line-clamp-2 group-hover:text-red-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1 line-clamp-2">{video.description}</p>
                  <div className="flex items-center text-xs sm:text-sm text-gray-500 mt-2">
                    <span>{video.time}</span>
                    <span className="mx-2">•</span>
                    <span>{video.category}</span>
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

export default MustWatchSection;