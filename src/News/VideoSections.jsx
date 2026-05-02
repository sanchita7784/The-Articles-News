
import React from 'react';

const videos = [
  {
    id: 1,
    title: "Waqf Law: BJP द्वारा 'आयोजित जन जागरण अभियान' पर क्या बोले मुस्लिम समाज के कार्यकर्ता और नेता",
    category: "न्यूज़",
    url: "https://www.abplive.com/videos/news/waqf-law-what-did-the-activists-and-leaders-of-muslim-society-say-about-the-public-awareness-campaign-organized-by-bjp-2928244",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/dbb40c20710eb5f132c6309d79b513e31745062092783159_original.PNG?impolicy=abp_cdn&imwidth=470",
    alt: "Waqf Law: BJP द्वारा 'आयोजित जन जागरण अभियान' पर क्या बोले मुस्लिम समाज के कार्यकर्ता और नेता",
    isLatest: true,
  },
  {
    id: 2,
    title: "Maharashtra Politics: क्या महाराष्ट्र में बनेगा नया समीकरण?",
    category: "न्यूज़",
    url: "https://www.abplive.com/videos/news/maharashtra-politics-will-a-new-equation-be-formed-in-maharashtra-2928242",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/1767df810f96b2abfd977111ea611a881745061767462159_original.PNG?impolicy=abp_cdn&imwidth=100",
    alt: "Maharashtra Politics: क्या महाराष्ट्र में बनेगा नया समीकरण?",
  },
  {
    id: 3,
    title: "Top News: इस घंटे की बड़ी खबरें | Seelampur Murder Case | Lady Don Arrested",
    category: "न्यूज़",
    url: "https://www.abplive.com/videos/news/top-news-big-news-of-this-hour-seelampur-murder-case-lady-don-arrested-2928239",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/4b736159c9d39d8ea8b1129ca11178c81745061409988159_original.PNG?impolicy=abp_cdn&imwidth=100",
    alt: "Top News: इस घंटे की बड़ी खबरें | Seelampur Murder Case | Lady Don Arrested",
  },
  {
    id: 4,
    title: "Seelampur हत्याकांड में लेडी डॉन जिकरा गिरफ्तार, साहिल अभी फरार",
    category: "न्यूज़",
    url: "https://www.abplive.com/videos/news/lady-don-zikra-arrested-in-seelampur-murder-case-sahil-still-absconding-2928229",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/274bc972635b0b032b1689bfa3338ef91745060652723159_original.PNG?impolicy=abp_cdn&imwidth=100",
    alt: "Seelampur हत्याकांड में लेडी डॉन जिकरा गिरफ्तार, साहिल अभी फरार",
  },
  {
    id: 5,
    title: "Mustafabad में हादसे के 9 घंटे बाद महिला को मलबे से निकाला गया",
    category: "न्यूज़",
    url: "https://www.abplive.com/videos/news/the-woman-was-pulled-out-of-the-rubble-9-hours-after-the-accident-in-mustafabad-2928226",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/1a292eb3be4bdf815bf5b5e7351382a21745060573792159_original.PNG?impolicy=abp_cdn&imwidth=100",
    alt: "Mustafabad में हादसे के 9 घंटे बाद महिला को मलबे से निकाला गया",
  },
];

const getCategoryColor = (category) => {
  switch (category) {
    case "न्यूज़":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const VideoSection = () => (
  <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
    {/* Section Heading */}
    <div className="flex justify-between items-center mb-4 sm:mb-6">
      <div className="flex items-center">
        <svg
          className="w-6 h-6 sm:w-8 sm:h-8 mr-2 text-gray-600"
          viewBox="0 0 32 32"
          fill="none"
          aria-label="Video Section Icon"
        >
          <path d="M6 6H26V26H6V6Z" stroke="currentColor" strokeWidth="2"/>
          <path d="M14 10L22 16L14 22V10Z" fill="currentColor"/>
        </svg>
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">लेटेस्ट वीडियो</h2>
      </div>
      <a
        href="https://www.abplive.com/videos/news"
        className="flex items-center text-sm sm:text-base text-blue-600 hover:text-blue-800"
        aria-label="More Videos"
      >
        <span className="mr-1">More Videos</span>
        <svg className="w-6 h-4 sm:w-8" viewBox="0 0 33 16" fill="none" aria-label="More Videos Icon">
          <path d="M1 8H31M31 8L25 1M31 8L25 15" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </a>
    </div>

    {/* Video Stories */}
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
      {/* Main Video */}
      <a
        href={videos[0].url}
        className="lg:w-2/3 block hover:opacity-90 transition-opacity"
      >
        <div className="mb-2 sm:mb-3 flex items-center space-x-2">
          <div
            className={`inline-block px-2 py-1 rounded text-xs sm:text-sm font-medium ${getCategoryColor(videos[0].category)}`}
          >
            {videos[0].category}
          </div>
          {videos[0].isLatest && (
            <div className="flex items-center" title="Published 0 minutes ago">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 text-red-500"
                viewBox="0 0 16 16"
                fill="none"
                aria-label="Latest Video Icon"
              >
                <path d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2ZM8 12C5.79086 12 4 10.2091 4 8C4 5.79086 5.79086 4 8 4C10.2091 4 12 5.79086 12 8C12 10.2091 10.2091 12 8 12ZM8.5 5H7.5V8.41421L10.3787 10.7071L11 9.58579L8.5 7.58579V5Z" fill="currentColor"/>
              </svg>
            </div>
          )}
        </div>
        <div className="relative mb-3 sm:mb-4 overflow-hidden rounded-lg aspect-video">
          <img
            src={videos[0].image}
            alt={videos[0].alt}
            className="w-full h-full object-cover"
            onError={(e) => (e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png')}
          />
          <span className="absolute bottom-2 right-2 text-white">
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8"
              viewBox="0 0 32 32"
              fill="none"
              aria-label="Play Video Icon"
            >
              <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity="0.5"/>
              <path d="M12 10L22 16L12 22V10Z" fill="white"/>
            </svg>
          </span>
        </div>
        <h3 className="text-base sm:text-lg lg:text-xl font-bold hover:text-blue-600 line-clamp-2 sm:line-clamp-3">
          {videos[0].title}
        </h3>
      </a>

      {/* Sub Videos */}
      <div className="lg:w-1/3 grid grid-cols-1 gap-3 sm:gap-4">
        {videos.slice(1).map((video) => (
          <a
            key={video.id}
            href={video.url}
            className="flex items-start space-x-2 sm:space-x-3 hover:bg-gray-50 transition-colors"
          >
            <div className="relative w-1/3 sm:w-1/4 flex-shrink-0 aspect-video rounded">
              <img
                src={video.image}
                alt={video.alt}
                className="w-full h-full object-cover rounded"
                onError={(e) => (e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png')}
              />
              <span className="absolute bottom-1 right-1 text-white">
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-label="Play Video Icon"
                >
                  <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity="0.5"/>
                  <path d="M12 10L22 16L12 22V10Z" fill="white"/>
                </svg>
              </span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm sm:text-base font-medium hover:text-blue-600 line-clamp-2 sm:line-clamp-3">
                {video.title}
              </h4>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default VideoSection;
