import React from 'react';

const IplNewsSection = () => {
  const stories = [
    {
      id: 1,
      title: "'मुझे 20 साल हो गए, मैं तेरे कोच को भी जानता हूं', बीच मैच में किसको विराट कोहली ने दिखाई 'दादागिरी', वीडियो वायरल",
      category: "आईपीएल",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/4d6b0eed5752e4ccefd2679c155c273e1745214363503130_original.JPG?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/sports/ipl/virat-kohli-shows-dadagiri-says-it-been-20-years-i-know-your-coach-too-angry-video-goes-viral-2929063"
    },
    {
      id: 2,
      title: "MS Dhoni: IPL 2025 में फिर दिखेगा ‘कैप्टन कूल’ का करिश्मा! क्या कहती है कुंडली",
      category: "आईपीएल",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/16/c6bfe81ff5e9a6c9119063961c8277131744809100579257_original.png?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/astro/ms-dhoni-kundli-prediction-ipl-2025-guru-shani-mahadasha-2926205"
    },
    {
      id: 3,
      title: "टीम इंडिया के स्टार खिलाड़ियों में कौन शाकाहारी कौन मांसाहारी, देखिए पूरी लिस्ट",
      category: "आईपीएल",
      isPhoto: true,
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/21/075a2c6b4732d6f304a8ba5f7c3b39e117452028684491212_original.jpg?impolicy=abp_cdn&imwidth=300",
      url: "https://www.abplive.com/photo-gallery/sports/ipl-virat-kohli-rohit-sharma-to-ms-dhoni-know-indian-cricketers-who-are-non-vegetarian-and-vegetarian-see-full-list-2928949"
    },
    {
      id: 4,
      title: "IPL 2025 के बीच शाहरुख खान को लेकर भुवनेश्वर कुमार ने ये क्या कह दिया, वीडियो हो गया वायरल",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-rcb-bowler-bhuvneshwar-kumar-big-statement-on-kkr-owner-shahrukh-khan-in-latest-interview-with-ranveer-allahbadia-2928909"
    },
    {
      id: 5,
      title: "MI vs CSK, IPL 2025: रोहित शर्मा के बल्ले ने उगली आग, रच दिया इतिहास, आलोचकों को दिया मुंहतोड़ जबाब",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/ipl-2025-mi-vs-csk-rohit-sharma-created-history-gave-a-befitting-reply-to-critics-2928952"
    },
    {
      id: 6,
      title: "IPL 2025: चेन्नई सुपर किंग्स के खिलाफ रोहित शर्मा ने लगा दी रिकॉर्ड्स की झड़ी, आप भी देखिए",
      category: "आईपीएल",
      url: "https://www.abplive.com/sports/ipl/rohit-sharma-set-many-records-against-chennai-super-kings-you-should-also-see-2928984"
    }
  ];

  const handleEmbedClick = (e) => {
    // Placeholder for embedWidget function
    console.log('Embed widget clicked:', e.target.dataset.link);
  };

  return (
    <section className="sub-category-data bg-white py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="section-heading flex flex-wrap justify-between items-center mb-6">
        <div className="section-heading-wrap flex items-center">
          <div className="section-heading-wrap-icon mr-2">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-red-600">
              <path fill="currentColor" d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12z"/>
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">आईपीएल</h2>
        </div>
        <div className="section-heading-more flex items-center space-x-4 mt-2 sm:mt-0">
          <div className="section-embed">
            <svg
              width="20"
              height="18"
              viewBox="0 0 20 18"
              fill="none"
              className="text-gray-600 cursor-pointer hover:text-red-600"
              data-link="https://www.abplive.com/sharewidget/ipl.html"
              onClick={handleEmbedClick}
            >
              <path fill="currentColor" d="M0 0h20v18H0zM2 2h16v14H2z"/>
            </svg>
          </div>
          <a
            href="https://www.abplive.com/sports/ipl"
            title="More Stories"
            aria-label="More Stories"
            className="more-section-story text-gray-600 hover:text-red-600"
          >
            <svg width="33" height="16" viewBox="0 0 33 16" fill="none">
              <path fill="currentColor" d="M32.707 8.707a1 1 0 0 0 0-1.414L25.414.586A1 1 0 0 0 24 .586v14.828a1 1 0 0 0 1.414 0l7.293-7.707z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Story Wrapper */}
      <section className="story-wrapper">
        <div className="story-column-data grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map(story => (
            <a
              key={story.id}
              href={story.url}
              title={story.title}
              className="sub-news-story block group"
            >
              <div className="story-labels">
                <div className="story-labels-category-name inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mb-3">
                  {story.category}
                </div>
              </div>
              {story.image && (
                <div className="relative w-full aspect-[16/9] mb-4 overflow-hidden rounded-lg">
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
              <div className="story-title text-sm sm:text-base font-medium text-gray-900 group-hover:text-red-600 flex items-start">
                {story.isPhoto && (
                  <span className="story-type inline-block mr-1 mt-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-500">
                      <path fill="currentColor" d="M14 2H2v12h12V2zM4 4h8v8H4V4z"/>
                    </svg>
                  </span>
                )}
                <span>{story.title}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </section>
  );
};

export default IplNewsSection;