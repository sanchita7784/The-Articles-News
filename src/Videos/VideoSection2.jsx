import React from "react";

const VideoStories = () => {
  const heroVideo = {
    id: 1,
    title: "5G Launch In India: जानिए 5G सेवा से भारत को क्या फायदा मिलेगा",
    url: "https://www.abplive.com/videos/technology/5g-launch-in-india-know-what-benefits-india-will-get-from-5g-service-2227991",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2022/10/01/e270149f555047211e2f96cff2d4ee671664603161465159_original.jpg?impolicy=abp_cdn&imwidth=470",
    category: "Technology",
  };

  const subVideos = [
    {
      id: 1,
      title: "Bulldozer In UP: काली कमाई के खिलाफ नहीं रुकेगी कार्रवाई, सरकार ने उठाया अब ये कदम !",
      url: "https://www.abplive.com/videos/states/bulldozer-in-uttar-pradesh-news-in-hindi-2152245",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2022/06/15/f1e32d613eaab71c8554b625f6bd4f0e_original.jpg?impolicy=abp_cdn&imwidth=100",
    },
    {
      id: 2,
      title: "फेसबुक ने अपनी होल्डिंग कंपनी का नाम बदल Meta किया, जानिए इसमें क्या है खास?",
      url: "https://www.abplive.com/videos/technology/facebook-is-changing-its-name-to-meta-as-it-focuses-on-the-virtual-world-1989233",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2021/10/29/e66bf2a29e079a66a021b13f44d883f8_original.png?impolicy=abp_cdn&imwidth=100",
    },
    {
      id: 3,
      title: "Metaverse.. इंटरनेट का वो अवतार जो बदल देगा पूरी दुनिया | Special Report",
      url: "https://www.abplive.com/videos/technology/what-is-metaverse-1980202",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2021/10/10/8bd21861560ffd23de1d463d0a46e224_original.jpg?impolicy=abp_cdn&imwidth=100",
    },
    {
      id: 4,
      title: "IPhone 13 और IPhone 13 Pro Series भारत में लॉन्च, जानें कीमत और Specification",
      url: "https://www.abplive.com/videos/technology/apple-launches-iphone-13-series-1968494",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2021/09/15/d247aa37493e698aa4d8c9dd763e1e6a_original.jpg?impolicy=abp_cdn&imwidth=100",
    },
  ];

  return (
    <section className="py-4 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-stone-900 text-white rounded-lg">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="mr-2 sm:mr-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="text-red-600 sm:w-32 sm:h-32">
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#video-label" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold"style={{fontSize:'2rem'}}>लेटेस्ट वीडियो</h2>
        </div>
        <div>
          <a
            href="https://www.abplive.com/videos/technology"
            title="More Videos"
            aria-label="More Videos"
            className="text-gray-600 hover:text-red-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="12"
              viewBox="0 0 33 16"
              fill="none"
              className="sm:w-33 sm:h-16"
            >
              <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#more-story" />
            </svg>
          </a>
        </div>
      </div>

      {/* Video Stories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Hero Video */}
        <a href={heroVideo.url} title={heroVideo.title} className="block group md:col-span-2">
          <div className="relative">
            <div className="absolute top-1 sm:top-2 left-1 sm:left-2 bg-red-600 text-white px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded">
              {heroVideo.category}
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-w-16 aspect-h-9">
              <img
                src={heroVideo.image}
                alt={heroVideo.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                }}
              />
              <span className="absolute bottom-2 right-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 32 32"
                  fill="none"
                  className="text-white sm:w-32 sm:h-32"
                >
                  <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#vid-icon" />
                </svg>
              </span>
            </div>
          </div>
          <h3 className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl font-bold group-hover:text-red-600 line-clamp-2">
            {heroVideo.title}
          </h3>
        </a>

        {/* Sub Videos */}
        <div className="space-y-3 sm:space-y-4">
          {subVideos.map((video) => (
            <a key={video.id} href={video.url} title={video.title} className="block group flex items-start">
              <div className="relative w-24 sm:w-32 flex-shrink-0 mr-2 sm:mr-3">
                <div className="relative overflow-hidden rounded-lg aspect-w-16 aspect-h-9">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                    }}
                  />
                  <span className="absolute bottom-1 right-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 32 32"
                      fill="none"
                      className="text-white sm:w-16 sm:h-16"
                    >
                      <use xlinkHref="https://www.abplive.com/abp-web/assets/images/desktop/sprite.svg#vid-icon" />
                    </svg>
                  </span>
                </div>
              </div>
              <h4 className="text-sm sm:text-base font-medium group-hover:text-red-600 line-clamp-3">
                {video.title}
              </h4>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoStories;