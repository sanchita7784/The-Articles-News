import React from "react";

const SustainabilitySection = () => {
  const articles = [
    {
      title: "The people growing their own toilet paper",
      description: "One million trees worldwide are cut down each year to make toilet paper – but some people are cultivating a minty-smelling plant as an alternative.",
      date: "5 Dec 2024",
      category: "Future",
      image: {
        src: "https://ichef.bbci.co.uk/images/ic/480x270/p0k8m7rb.jpg.webp",
        srcSet: "https://ichef.bbci.co.uk/images/ic/160x90/p0k8m7rb.jpg.webp 160w, https://ichef.bbci.co.uk/images/ic/240x135/p0k8m7rb.jpg.webp 240w, https://ichef.bbci.co.uk/images/ic/320x180/p0k8m7rb.jpg.webp 320w, https://ichef.bbci.co.uk/images/ic/480x270/p0k8m7rb.jpg.webp 480w, https://ichef.bbci.co.uk/images/ic/640x360/p0k8m7rb.jpg.webp 640w, https://ichef.bbci.co.uk/images/ic/800x450/p0k8m7rb.jpg.webp 800w, https://ichef.bbci.co.uk/images/ic/1024x576/p0k8m7rb.jpg.webp 1024w, https://ichef.bbci.co.uk/images/ic/1376x774/p0k8m7rb.jpg.webp 1376w, https://ichef.bbci.co.uk/images/ic/1920x1080/p0k8m7rb.jpg.webp 1920w",
        alt: "The leaves of the plant used for toilet paper next to a mint leaf (Credit: Robin Greenfield)"
      },
      link: "/future/article/20241203-the-people-growing-their-own-sustainable-toilet-paper-plant"
    },
    {
      title: "Why 'wear, wash, repeat' makes sense",
      description: "Repeatedly wearing our favourite item has more advantages than you might think. It's like a 'wearable hug', and it's better for the planet, writes Matilda Welin.",
      date: "19 Sep 2023",
      category: "Culture",
      image: {
        src: "https://ichef.bbci.co.uk/images/ic/480x270/p0gf9pyn.png.webp",
        srcSet: "https://ichef.bbci.co.uk/images/ic/160x90/p0gf9pyn.png.webp 160w, https://ichef.bbci.co.uk/images/ic/240x135/p0gf9pyn.png.webp 240w, https://ichef.bbci.co.uk/images/ic/320x180/p0gf9pyn.png.webp 320w, https://ichef.bbci.co.uk/images/ic/480x270/p0gf9pyn.png.webp 480w, https://ichef.bbci.co.uk/images/ic/640x360/p0gf9pyn.png.webp 640w, https://ichef.bbci.co.uk/images/ic/800x450/p0gf9pyn.png.webp 800w, https://ichef.bbci.co.uk/images/ic/1024x576/p0gf9pyn.png.webp 1024w, https://ichef.bbci.co.uk/images/ic/1376x774/p0gf9pyn.png.webp 1376w, https://ichef.bbci.co.uk/images/ic/1920x1080/p0gf9pyn.png.webp 1920w",
        alt: "Taylor Swift hugging herself wearing large cardigan in video still"
      },
      link: "/culture/article/20230918-why-wearing-one-favourite-garment-all-the-time-makes-sense"
    },
    {
      title: "How to use the best bit of a fruit",
      description: "Instead of throwing away edible and nutrient-rich peel of bananas, oranges and other fruits and veg, here are five ways to make the most of them.",
      date: "25 Jan 2025",
      category: "Future",
      image: {
        src: "https://ichef.bbci.co.uk/images/ic/480x270/p0klwz2x.jpg.webp",
        srcSet: "https://ichef.bbci.co.uk/images/ic/160x90/p0klwz2x.jpg.webp 160w, https://ichef.bbci.co.uk/images/ic/240x135/p0klwz2x.jpg.webp 240w, https://ichef.bbci.co.uk/images/ic/320x180/p0klwz2x.jpg.webp 320w, https://ichef.bbci.co.uk/images/ic/480x270/p0klwz2x.jpg.webp 480w, https://ichef.bbci.co.uk/images/ic/640x360/p0klwz2x.jpg.webp 640w, https://ichef.bbci.co.uk/images/ic/800x450/p0klwz2x.jpg.webp 800w, https://ichef.bbci.co.uk/images/ic/1024x576/p0klwz2x.jpg.webp 1024w, https://ichef.bbci.co.uk/images/ic/1376x774/p0klwz2x.jpg.webp 1376w, https://ichef.bbci.co.uk/images/ic/1920x1080/p0klwz2x.jpg.webp 1920w",
        alt: "A person peels a sweet potato using a peeler (Credit: Getty Images)"
      },
      link: "/future/article/20250124-eat-the-peel-why-you-might-be-throwing-away-the-best-bit-of-your-fruit"
    }
  ];

  return (
    <section 
      className="py-6 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto w-full box-border"
      data-testid="nevada-section-outer-3" 
      data-analytics-group="true" 
      data-analytics_group_type="nevada-3" 
      data-analytics_group_position="10" 
      data-analytics_group_item_count="3" 
      data-analytics_group_link="https://www.bbc.com/future/tags/sustainability-on-a-shoestring" 
      data-analytics_group_name="Sustainability on a Shoestring"
    >
      <div data-testid="nevada-section-3">
        {/* Section Header */}
        <div className="flex items-center mb-6">
          <hr className="flex-grow border-t border-gray-300" data-testid="nevada-line" />
          <div className="px-4">
            <a 
              href="https://www.bbc.com/future/tags/sustainability-on-a-shoestring" 
              data-testid="external-anchor" 
              target="_self" 
              className="group flex items-center hover:no-underline"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                Sustainability on a Shoestring
                <svg 
                  viewBox="0 0 32 32" 
                  width="1em" 
                  height="1em" 
                  className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                >
                  <path d="M21.6 14.3 5.5 31h6.4l14.6-15L11.9 1H5.5l16.1 16.7v-3.4z"></path>
                </svg>
              </h2>
            </a>
          </div>
        </div>

        {/* Card Grid */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          data-testid="nevada-grid-3"
        >
          {articles.map((article, index) => (
            <div 
              key={index}
              data-testid="dundee-card" 
              data-indexcard="true" 
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow min-w-0"
            >
              <a 
                href={article.link}
                data-testid="internal-link" 
                className="block h-full"
              >
                <div className="h-full flex flex-col">
                  {/* Image */}
                  <div className="relative pt-[56.25%] overflow-hidden">
                    <img
                      src={article.image.src}
                      srcSet={article.image.srcSet}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      loading="lazy"
                      alt={article.image.alt}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-grow flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3">
                      {article.description}
                    </p>
                    <div className="mt-auto flex items-center text-xs sm:text-sm text-gray-500">
                      <span data-testid="card-metadata-lastupdated">
                        {article.date}
                      </span>
                      <span className="mx-2" data-testid="card-metadata-separator">•</span>
                      <span 
                        data-testid="card-metadata-tag"
                        className="font-medium text-gray-700"
                      >
                        {article.category}
                      </span>
                    </div>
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

export default SustainabilitySection;