import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const MovieReviews = () => {
  // Movie review data
  const movies = [
    {
      id: 1,
      title: "द सीक्रेट ऑफ देवकाली",
      genre: "मिस्ट्री थ्रिलर",
      director: "Director : नीरज चौहान",
      rating: 3,
      url: "https://www.abplive.com/movie-review/entertainment/movie-review-the-secret-of-devkaali-review-mahesh-manjrekar-niraj-chauhan-sanjay-mishra-film-review-in-hindi-2927403",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/2e7deba953720cb9df3515b8775620c01744958198322209_original.jpg?impolicy=abp_cdn&imwidth=470"
    },
    {
      id: 2,
      title: "केसरी चैप्टर 2",
      genre: "कोर्टरूम ड्रामा",
      director: "Director : करण सिंह त्यागी",
      rating: 4,
      url: "https://www.abplive.com/movie-review/entertainment/movie-review-kesari-chapter-2-review-akshay-kumar-ananya-panday-r-madhvan-historical-drama-movie-review-in-hindi-2927386",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/18/ce6a99d71f146970d89ebb60204cec4c1744957708590355_original.jpg?impolicy=abp_cdn&imwidth=470"
    },
    {
      id: 3,
      title: "लॉगआउट",
      genre: "थ्रिलर",
      director: "Director : अमित गोलानी",
      rating: 3.5,
      url: "https://www.abplive.com/movie-review/entertainment/movie-review-logout-review-babil-khan-movie-shows-legative-parts-of-social-media-and-mobile-addiction-and-influencers-life-2926360",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/16/e09632bf309fa4cdf20027a92e1e0b0c1744807836490920_original.png?impolicy=abp_cdn&imwidth=470"
    },
    {
      id: 4,
      title: "छोरी 2",
      genre: "हॉरर",
      director: "Director : विशाल फूरिया",
      rating: 3.5,
      url: "https://www.abplive.com/movie-review/entertainment/movie-review-chhorii-2-review-nushrratt-bharuccha-soha-ali-khan-movie-is-must-watch-for-horror-movie-lovers-2922584",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/10/11ba21268e3265570c1a54f5c7e201fc1744297904212920_original.png?impolicy=abp_cdn&imwidth=470"
    },
    {
      id: 5,
      title: "अकाल",
      genre: "एक्शन ड्रामा",
      director: "Director : गिप्पी ग्रेवाल",
      rating: 3.5,
      url: "https://www.abplive.com/movie-review/entertainment/regional-cinema-akaal-review-gippy-grewal-and-karan-johar-made-a-grand-movie-in-punjabi-know-reasons-to-watch-and-star-rating-2922467",
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2025/04/10/42983602edf17217e5095974e7b4283e1744284767361920_original.png?impolicy=abp_cdn&imwidth=470"
    }
  ];

  // Section Heading Component
  const SectionHeading = () => (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center">
        <div className="mr-3">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 0L20.944 11.056L32 16L20.944 20.944L16 32L11.056 20.944L0 16L11.056 11.056L16 0Z" fill="#FF0000"/>
          </svg>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">मूवी रिव्यू</h2>
      </div>
      <a 
        href="https://www.abplive.com/entertainment/movie-review" 
        className="text-blue-600 hover:text-blue-800"
        aria-label="More Movie Reviews"
      >
        <svg width="33" height="16" viewBox="0 0 33 16" fill="currentColor">
          <path d="M0 8H32M32 8L25 1M32 8L25 15" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </a>
    </div>
  );

  // Movie Card Component
  const MovieCard = ({ movie }) => (
    <a 
      href={movie.url} 
      className="block w-full bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="relative">
        <div className="aspect-w-16 aspect-h-9">
          <img 
            src={movie.image} 
            alt={movie.title} 
            className="w-full h-auto object-cover"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://cdn.abplive.com/imagebank/default_16x9.png';
            }}
          />
        </div>
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
          news
        </div>
      </div>
      
      {/* Rating Bar */}
      <div className="p-3">
        <div className="flex items-center mb-2">
          <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
            <div 
              className="bg-yellow-500 h-2 rounded-full" 
              style={{ width: `${movie.rating * 20}%` }}
            ></div>
          </div>
          <span className="text-sm font-semibold text-gray-700">
            {movie.rating}/5
          </span>
        </div>
        
        {/* Movie Details */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{movie.title}</h3>
          <p className="text-sm text-gray-600 mb-1">{movie.genre}</p>
          <p className="text-xs text-gray-500">{movie.director}</p>
        </div>
        
        {/* Full Review Link */}
        <div className="flex items-center text-blue-600 text-sm font-medium">
          पूर्ण रिव्ह्यू
          <svg className="ml-1" width="16" height="17" viewBox="0 0 16 19" fill="currentColor">
            <path d="M1 9H15M15 9L8 2M15 9L8 16" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    </a>
  );

  return (
    <section className="container mx-auto px-4 py-8">
      <SectionHeading />
      
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView={2.5}
          navigation={{
            nextEl: '.swiper-next-button',
            prevEl: '.swiper-prev-button',
          }}
          breakpoints={{
            640: {
              slidesPerView: 3.5,
            },
            768: {
              slidesPerView: 4.5,
            },
            1024: {
              slidesPerView: 5,
            }
          }}
        >
          {movies.map(movie => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
          
          {/* Custom Navigation */}
          <div className="swiper-prev-button absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-r-lg p-2 shadow-md cursor-pointer">
            <svg width="23" height="63" viewBox="0 0 23 63" fill="#FF0000">
              <path d="M22.5 1L1 31.5L22.5 62" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="swiper-next-button absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-l-lg p-2 shadow-md cursor-pointer">
            <svg width="23" height="63" viewBox="0 0 23 63" fill="#FF0000">
              <path d="M0.5 1L22 31.5L0.5 62" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
        </Swiper>
      </div>
    </section>
  );
};

export default MovieReviews;