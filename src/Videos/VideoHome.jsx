import React from 'react';
import VideoSection from './VideoSection1';
import VideoStories from './VideoSection2';
import SubCategoryData from './VideoSection3';
import Footer from '../Components/Footer';
import LatestVideosSection1 from './VideoSection4';
const LatestVideosSection = () => {
  const videos = [
    {
      id: 1,
      title: "IPL 2025 : क्या Shreyas Iyer की कप्तानी में Punjab Kings जीत पाएगी इस सीजन का Title? | Sports LIVE",
      category: "स्पोर्ट्स",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/25/7304311e17bafdbc12e98192ceffe8a31742901682925682_original.jpg?impolicy=abp_cdn&imwidth=470",
      url: "https://www.abplive.com/videos/sports/ipl-2025-will-punjab-kings-win-this-season-s-title-under-the-captaincy-of-shreyas-iyer-sports-live-2911788",
      hoverGif: "https://images.abplive.in/transcoding-videos/67e28f6bee2b1d690811afe1/hover_gif_67e28f6bee2b1d690811afe1.gif",
      isHero: true
    },
    {
      id: 2,
      title: "IPL 2025 : Rajasthan Royals क्या अपने नाम कर पाएगी दूसरा खिताब ? जानिए ताकत और कमज़ोरी | Sports LIVE",
      category: "स्पोर्ट्स",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/24/22e25ff66c30eb81897e62d95596c5941742820077563682_original.jpg?impolicy=abp_cdn&imwidth=100",
      url: "https://www.abplive.com/videos/sports/ipl-2025-will-rajasthan-royals-be-able-to-win-their-second-title-know-their-strengths-and-weaknesses-sports-live-2911090"
    },
    {
      id: 3,
      title: "India vs New Zealand Final : न्यूजीलैंड ने जीता टॉस, भारत पहले करेगा बॉलिंग |",
      category: "स्पोर्ट्स",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/09/ebd67af69d27df102c61adcb9740695d1741510017276159_original.JPG?impolicy=abp_cdn&imwidth=100",
      url: "https://www.abplive.com/videos/sports/india-vs-new-zealand-final-new-zealand-won-the-toss-india-will-bowl-first-2900329"
    },
    {
      id: 4,
      title: "IND vs NZ Highlights: Team India ने कैसे दी New Zealand को पटखनी?",
      category: "स्पोर्ट्स",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/03/02/0e5a8b42874e170dbb442155c3b207ec1740937555584159_original.jpg?impolicy=abp_cdn&imwidth=100",
      url: "https://www.abplive.com/videos/sports/ind-vs-nz-highlights-how-did-team-india-defeat-new-zealand-2895682"
    },
    {
      id: 5,
      title: "Ind Vs Pak: Virat Kohli ने Pakistan की उम्मीदों पर अपने तूफानी अंदाज में फेर दिया पानी | ABP News",
      category: "स्पोर्ट्स",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/02/23/f8f676b8129c171d54c166942b8906681740335075830159_original.jpg?impolicy=abp_cdn&imwidth=100",
      url: "https://www.abplive.com/videos/sports/ind-vs-pak-virat-kohli-dashed-pakistan-s-hopes-with-his-stormy-style-abp-news-2890954"
    }
  ];

  const handleImageHover = (e, hoverGif) => {
    if (hoverGif) {
      e.target.src = hoverGif;
    }
  };

  const handleImageReset = (e, originalSrc) => {
    e.target.src = originalSrc;
  };

  return (
    <>
   
    <section className="video-story bg-white py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto mt-10">
      {/* Section Heading */}
     
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 md:mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">लेटेस्ट वीडियो</h2>
        </div>
        <div className="section-heading-more mt-2 sm:mt-0">
          <a
            href="https://www.abplive.com/videos/sports"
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
      <section className="video-story-wrap flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-6">
        {/* Hero Video */}
        {videos.filter(video => video.isHero).map(video => (
          <a
            key={video.id}
            href={video.url}
            title={video.title}
            className="hero-news block lg:w-2/3 group"
          >
            <div className="story-labels">
              <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded mb-2 sm:mb-3">
                {video.category}
              </div>
            </div>
            <div className="relative w-full aspect-[16/9] mb-2 sm:mb-3 md:mb-4 overflow-hidden rounded-lg">
              <img
                src={video.image}
                alt={video.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                }}
                onMouseEnter={(e) => handleImageHover(e, video.hoverGif)}
                onMouseOut={(e) => handleImageReset(e, video.image)}
              />
              <span className="vid-icon absolute bottom-1.5 right-1.5 bg-black bg-opacity-60 rounded-full p-1.5 sm:p-2">
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none" className="text-white w-4 h-4 sm:w-5 sm:h-5">
                  <path fill="currentColor" d="M8 5v22l19-11L8 5z"/>
                </svg>
              </span>
            </div>
            <div className="hero-news-title text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-red-600">
              {video.title}
            </div>
          </a>
        ))}

        {/* Sub Videos */}
        <div className="sub-videos-column lg:w-1/3 space-y-2 sm:space-y-3 md:space-y-4">
          {videos.filter(video => !video.isHero).map(video => (
            <a
              key={video.id}
              href={video.url}
              title={video.title}
              className="sub-news-story block group"
            >
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="imgpod-outer flex-shrink-0 w-16 sm:w-20 md:w-24 lg:w-28">
                  <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                      }}
                    />
                    <span className="vid-icon absolute bottom-1 right-1 bg-black bg-opacity-60 rounded-full p-1 sm:p-1.5">
                      <svg width="12" height="12" viewBox="0 0 32 32" fill="none" className="text-white w-3 h-3 sm:w-4 sm:h-4">
                        <path fill="currentColor" d="M8 5v22l19-11L8 5z"/>
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600">
                  {video.title}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </section>
    <VideoSection/>
    <VideoStories/>
    <SubCategoryData/>
    <Footer/>
    </>
  );
};

export default LatestVideosSection;