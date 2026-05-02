import React from "react";

const StoryWrapper = () => {
  const featuredStory = {
    title: "मई 2025 में इन राशियों का चांदी की तरह चमकेगा भाग्य, जानें लकी राशियां",
    url: "https://www.abplive.com/astro/lucky-rashiya-these-zodiac-sign-luck-will-shine-on-may-2025-2929733",
    image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/22/03b86627076b6e6b8bdae4067f135aad1745300289827466_original.jpg?impolicy=abp_cdn&imwidth=400",
    category: "ऐस्ट्रो",
  };

  const subStories = [
    {
      title: "23 अप्रैल 2025 को मिथुन, कन्या, धनु, मीन राशि को मालव्य योग का मिलेगा लाभ",
      url: "https://www.abplive.com/astro/shubh-yog-on-23-april-2025-these-zodiacs-gemini-virgo-sagittarius-pisces-will-get-benefit-from-malavya-yoga-2929606",
      category: "ऐस्ट्रो",
    },
    {
      title: "लाइफ में धोखा देने में माहिर होता है ये पाप ग्रह, शनि-मंगल के साथ बैठ जाए तो खोल देता है तबाही के द्वार",
      url: "https://www.abplive.com/astro/shani-rahu-mangal-yuti-astrology-rahu-is-expert-in-cheating-in-life-shani-mangal-rahu-together-opens-the-doors-of-destruction-2929605",
      category: "ऐस्ट्रो",
    },
    {
      title: "आज के बाद शुरू होगा कर्मों का हिसाब, गुरु और शनि की जोड़ी तय करेगी भविष्य!",
      url: "https://www.abplive.com/astro/astrology-jupiter-and-saturn-will-decide-the-future-shani-dev-guru-jodi-accounting-of-deeds-will-begin-after-today-2929604",
      category: "ऐस्ट्रो",
    },
    {
      title: "शनि देगा न्याय, जो कर रहे थे छुपकर गलत, वो भेद आएगा खुलकर!",
      url: "https://www.abplive.com/astro/shani-rahu-yuti-pishach-yog-saturn-will-give-justice-those-who-were-doing-wrong-2929565",
      category: "ऐस्ट्रो",
    },
  ];

  const additionalStories = [
    {
      title: "मेष, सिंह, तुला, कुंभ, मीन राशि सहित 12 राशियों का पढ़ें 22 अप्रैल का राशिफल",
      url: "https://www.abplive.com/astro/aaj-ka-rashifal-22-april-2025-horoscope-today-2928996",
      category: "ऐस्ट्रो",
    },
    {
      title: "नौतपा आ रहा है… भीषण गर्मी और सूर्य के प्रकोप से चारों ओर मचेगा हाहाकार!",
      url: "https://www.abplive.com/astro/nautapa-2025-start-date-9-days-weather-tempreture-summer-heat-wave-sun-transit-in-rohini-nakshatra-2929046",
      category: "ऐस्ट्रो",
    },
    {
      title: "हनुमान की कहानी, जब मारुति के की सूर्य को निकलने की कोशिश, जानें फिर क्या हुआ ?",
      url: "https://www.abplive.com/photo-gallery/astro/kahani-dharm-ki-when-maruti-tried-to-eat-sun-mangalwar-hanuman-story-in-hindi-2925080",
      category: "ऐस्ट्रो",
    },
  ];

  const pagination = [
    { page: 1, url: "https://www.abplive.com/astro", active: true },
    { page: 2, url: "https://www.abplive.com/astro/page-2", active: false },
    { page: 3, url: "https://www.abplive.com/astro/page-3", active: false },
  ];

  return (
    <section className="py-6 px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Top Story Section */}
      <div className="flex flex-col md:flex-row gap-4 sm:gap-6 mb-6">
        {/* Featured Story */}
        <div className="w-full md:w-2/3">
          <a href={featuredStory.url} title={featuredStory.title} className="block group">
            <div className="relative">
              <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 text-xs sm:text-sm font-medium rounded">
                {featuredStory.category}
              </div>
              <div className="relative overflow-hidden rounded-lg aspect-w-16 aspect-h-9 mb-3 sm:mb-4">
                <img
                  src={featuredStory.image}
                  alt={featuredStory.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                  }}
                />
              </div>
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-red-600 line-clamp-2">
              {featuredStory.title}
            </h2>
          </a>
        </div>
        {/* Sub Stories */}
        <div className="w-full md:w-1/3 flex flex-col gap-3 sm:gap-4">
          {subStories.map((story, index) => (
            <a
              key={index}
              href={story.url}
              title={story.title}
              className="block group border-b border-gray-200 pb-2 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <div className="bg-red-600 text-white px-2 py-1 text-xs font-medium rounded">
                  {story.category}
                </div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 line-clamp-2">
                  {story.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Additional Stories */}
      <div className="mb-6">
        <div className="flex flex-col gap-3 sm:gap-4">
          {additionalStories.map((story, index) => (
            <a
              key={index}
              href={story.url}
              title={story.title}
              className="block group border-b border-gray-200 pb-2 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <div className="bg-red-600 text-white px-2 py-1 text-xs font-medium rounded">
                  {story.category}
                </div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 line-clamp-2">
                  {story.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2">
        <ul className="flex items-center gap-1 sm:gap-2">
          {pagination.map((page, index) => (
            <li key={index}>
              <a
                href={page.url}
                className={`px-2 py-1 sm:px-3 sm:py-1.5 text-sm font-medium rounded ${
                  page.active
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {page.page}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://www.abplive.com/astro/page-2"
              title="Next Page"
              className="px-2 py-1 sm:px-3 sm:py-1.5 text-gray-600 hover:text-red-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="8"
                height="12"
                viewBox="0 0 8 12"
                fill="none"
                className="inline-block"
              >
                <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#next-page" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default StoryWrapper;