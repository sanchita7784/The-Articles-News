import React from 'react';

const CricketNewsSection = () => {
  const stories = [
    {
      id: 1,
      title: "'मुझे 20 साल हो गए, मैं तेरे कोच को भी जानता हूं', बीच मैच में किसको विराट कोहली ने दिखाई 'दादागिरी', वीडियो वायरल",
      url: "https://www.abplive.com/sports/ipl/virat-kohli-shows-dadagiri-says-it-been-20-years-i-know-your-coach-too-angry-video-goes-viral-2929063",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/4d6b0eed5752e4ccefd2679c155c273e1745214363503130_original.JPG?impolicy=abp_cdn&imwidth=300",
      category: "क्रिकेट",
      hasImage: true,
    },
    {
      id: 2,
      title: "टीम इंडिया के स्टार खिलाड़ियों में कौन शाकाहारी कौन मांसाहारी, देखिए पूरी लिस्ट",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-virat-kohli-rohit-sharma-to-ms-dhoni-know-indian-cricketers-who-are-non-vegetarian-and-vegetarian-see-full-list-2928949",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/075a2c6b4732d6f304a8ba5f7c3b39e117452028684491212_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "क्रिकेट",
      hasImage: true,
      isPhotoStory: true,
    },
    {
      id: 3,
      title: "IPL 2025 के बीच शाहरुख खान को लेकर भुवनेश्वर कुमार ने ये क्या कह दिया, वीडियो हो गया वायरल",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-rcb-bowler-bhuvneshwar-kumar-big-statement-on-kkr-owner-shahrukh-khan-in-latest-interview-with-ranveer-allahbadia-2928909",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/15912b43298a187be5acfad34ba2711517451972454911212_original.jpg?impolicy=abp_cdn&imwidth=300",
      category: "क्रिकेट",
      hasImage: true,
    },
    {
      id: 4,
      title: "MI vs CSK, IPL 2025: रोहित शर्मा के बल्ले ने उगली आग, रच दिया इतिहास, आलोचकों को दिया मुंहतोड़ जबाब",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-mi-vs-csk-rohit-sharma-created-history-gave-a-befitting-reply-to-critics-2928952",
      category: "क्रिकेट",
      hasImage: false,
    },
    {
      id: 5,
      title: "IPL 2025: चेन्नई सुपर किंग्स के खिलाफ रोहित शर्मा ने लगा दी रिकॉर्ड्स की झड़ी, आप भी देखिए",
      url: "https://www.abplive.com/sports/ipl/rohit-sharma-set-many-records-against-chennai-super-kings-you-should-also-see-2928984",
      category: "क्रिकेट",
      hasImage: false,
    },
    {
      id: 6,
      title: "'बहुत बकवास...', मैच के बाद प्लेयर्स के बीच की बातचीत पर भुवनेश्नर कुमार का धमाकेदार खुलासा",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-too-much-nonsense-bhuvneshwar-kumar-shocking-revelation-on-the-conversation-between-the-players-after-the-match-2928929",
      category: "क्रिकेट",
      hasImage: false,
    },
  ];

  const handleEmbedClick = (url) => {
    // Placeholder for embedWidget function
    console.log(`Embed widget clicked with URL: ${url}`);
    // Implement actual embed logic as needed
  };

  return (
    <section className="sub-category-data bg-white py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 md:mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" className="text-red-600 w-5 h-5 sm:w-6 sm:h-6">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">क्रिकेट</h2>
        </div>
        <div className="section-heading-more flex items-center gap-3 mt-2 sm:mt-0">
          <div className="section-embed">
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 18"
              fill="none"
              className="text-gray-600 hover:text-red-600 cursor-pointer w-4 h-4 sm:w-5 sm:h-5"
              onClick={() => handleEmbedClick('https://www.abplive.com/sharewidget/cricket.html')}
            >
              <path fill="currentColor" d="M15 0H5C2.24 0 0 2.24 0 5v8c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zm-5 14l-5-4h3V6h4v4h3l-5 4z"/>
            </svg>
          </div>
          <a
            href="https://www.abplive.com/sports/cricket"
            title="More Stories"
            aria-label="More Stories"
            className="more-section-story text-gray-600 hover:text-red-600 flex items-center"
          >
            <svg width="24" height="12" viewBox="0 0 33 16" fill="none" className="w-6 h-3 sm:w-8 sm:h-4">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Story Wrapper */}
      <section className="story-wrapper">
        <div className="story-column-data grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {stories.map(story => (
            <a
              key={story.id}
              href={story.url}
              title={story.title}
              className="sub-news-story block group"
            >
              <div className="story-labels mb-2">
                <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs sm:text-sm px-2 py-1 rounded">
                  {story.category}
                </div>
              </div>
              {story.hasImage && (
                <div className="imgpod-16x9 mb-2 sm:mb-3 md:mb-4 relative w-full aspect-[16/9] overflow-hidden rounded-lg">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://cdn.abplive.com/imagebank/default_16x9.png";
                    }}
                  />
                </div>
              )}
              <div className="story-title text-xs sm:text-sm md:text-base font-medium text-gray-900 group-hover:text-red-600 flex items-center gap-2">
                {story.isPhotoStory && (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-gray-600 w-3.5 h-3.5 sm:w-4 sm:h-4">
                    <path fill="currentColor" d="M14 2H2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM2 12V4h12v8H2zm3-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm6-2H7v4h4V6z"/>
                  </svg>
                )}
                {story.title}
              </div>
            </a>
          ))}
        </div>
      </section>
    </section>
  );
};

export default CricketNewsSection;