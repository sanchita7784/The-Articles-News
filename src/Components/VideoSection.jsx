import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const VideoSection = () => {
  // Latest Videos Data (matching image structure)
  const latestVideos = [
    {
      id: 1,
      title: "Breaking: 'नया जातीय संघर्ष शुरू करने की कोशिश'- CM Yogi | ABP NEWS",
      category: "न्यूज़",
      url: "https://www.abplive.com/videos/news/breaking-attempt-to-start-a-new-caste-conflict-cm-yogi-abp-news-2928109",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/b123ad9fe77cb2d2b6527d40c47114d81745051085479159_original.PNG?impolicy=abp_cdn&imwidth=470",
      isLatest: true
    },
    {
      id: 2,
      title: "Rana Sanga Controversy: राणा सांगा विवाद को लेकर अखिलेश बोले, 'सरकार बचा रही आरोपियों को'",
      url: "https://www.abplive.com/videos/news/rana-sanga-controversy-akhilesh-said-about-rana-sanga-controversy-the-government-is-protecting-the-accused-2928104",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/3f58080396d60fc48302d1115374c97d1745050768835159_original.PNG?impolicy=abp_cdn&imwidth=100"
    },
    {
      id: 3,
      title: "SP नेता रामजीलाल सुमन के घर हुई तोड़फोड़ को लेकर Akhilesh Yadav ने किसपर लगाया आरोप? | Breaking",
      url: "https://www.abplive.com/videos/news/who-did-akhilesh-yadav-blame-for-the-vandalism-at-sp-leader-ramjilal-suman-s-house-breaking-2928099",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/c31a5be7658c7be6adcc92061a7ef25f1745050316396159_original.PNG?impolicy=abp_cdn&imwidth=100"
    },
    {
      id: 4,
      title: "Murshidabad Violence: NCW की टीम पहुंची तो हिंसा के पीड़ितों ने रो-रोकर सुनाई आपबीती",
      url: "https://www.abplive.com/videos/news/murshidabad-violence-when-the-ncw-team-arrived-the-victims-of-violence-wept-and-narrated-their-ordeal-2928095",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/09a267fff6704dcc65d9916dbb68b8d51745049998990159_original.PNG?impolicy=abp_cdn&imwidth=100"
    },
    {
      id: 5,
      title: "Murshidabad Violence: NCW की टीम पहुंची तो हिंसा के पीड़ितों ने रो-रोकर सुनाई आपबीती",
      url: "https://www.abplive.com/videos/news/murshidabad-violence-when-the-ncw-team-arrived-the-victims-of-violence-wept-and-narrated-their-ordeal-2928095",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/09a267fff6704dcc65d9916dbb68b8d51745049998990159_original.PNG?impolicy=abp_cdn&imwidth=100"
    },
    {
      id: 6,
      title: "SP नेता रामजीलाल सुमन के घर हुई तोड़फोड़ को लेकर Akhilesh Yadav ने किसपर लगाया आरोप? | Breaking",
      url: "https://www.abplive.com/videos/news/who-did-akhilesh-yadav-blame-for-the-vandalism-at-sp-leader-ramjilal-suman-s-house-breaking-2928099",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/19/c31a5be7658c7be6adcc92061a7ef25f1745050316396159_original.PNG?impolicy=abp_cdn&imwidth=100"
    },
  ];

  // Section Heading Component
  const SectionHeading = ({ title, icon, moreLink }) => (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center">
        <div className="mr-3">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 0L20.944 11.056L32 16L20.944 20.944L16 32L11.056 20.944L0 16L11.056 11.056L16 0Z" fill="#FF0000"/>
          </svg>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      {moreLink && (
        <a href={moreLink} className="text-blue-600 hover:text-blue-800">
          <svg width="33" height="16" viewBox="0 0 33 16" fill="currentColor">
            <path d="M0 8H32M32 8L25 1M32 8L25 15" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </a>
      )}
    </div>
  );

  // Video Card Component
  const VideoCard = ({ video, isLarge = false }) => (
    <a href={video.url} className={`group ${isLarge ? 'block' : 'flex items-center'}`}>
      <div className={`relative ${isLarge ? 'mb-4' : 'flex-shrink-0 mr-3 w-24'}`}>
        <div className={`aspect-w-16 aspect-h-9 ${isLarge ? 'w-full' : 'w-24'}`}>
          <img 
            src={video.image} 
            alt={video.title} 
            className="w-full h-auto rounded-lg object-cover"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png';
            }}
          />
        </div>
        <div className={`absolute ${isLarge ? 'bottom-2 right-2 w-8 h-8' : 'bottom-1 right-1 w-4 h-4'} bg-red-600 rounded-full flex items-center justify-center`}>
          <svg viewBox="0 0 32 32" fill="none" className="text-white w-4 h-4 sm:w-6 sm:h-6">
            <path d="M16 0C7.163 0 0 7.163 0 16C0 24.837 7.163 32 16 32C24.837 32 32 24.837 32 16C32 7.163 24.837 0 16 0ZM12 22V10L22 16L12 22Z" fill="currentColor"/>
          </svg>
        </div>
        {video.category && (
          <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
            {video.category}
          </div>
        )}
        {(video.isLatest || video.isTrending) && (
          <div className="absolute top-2 right-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill={video.isLatest ? "#FF0000" : "#FFD700"}>
              {video.isLatest ? (
                <path d="M8 0L10.472 5.528L16 8L10.472 10.472L8 16L5.528 10.472L0 8L5.528 5.528L8 0Z"/>
              ) : (
                <path d="M16 8L12 0L8 8L0 12L8 16L12 24L16 16L24 12L16 8Z"/>
              )}
            </svg>
          </div>
        )}
      </div>
      <div>
        <h3 className={`font-bold ${isLarge ? 'text-lg md:text-xl text-white' : 'text-sm text-white group-hover:text-blue-700'}`}>
          {video.title}
        </h3>
      </div>
    </a>
  );

  return (
    <section className="container mx-auto px-4 py-8 ">
      {/* Latest Videos Section */}
      <div className="mb-12">
        <SectionHeading title="लेटेस्ट वीडियो" moreLink="https://www.abplive.com/videos" />
        <div className="bg-gray-800  p-5">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Main Video */}
            <div className="lg:w-2/3 w-full">
              <VideoCard video={latestVideos[0]} isLarge={true} />
            </div>
            {/* Side Videos */}
            <div className="lg:w-1/3 w-full overflow-y-auto max-h-[600px]">
              {latestVideos.slice(1, 6).map(video => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;