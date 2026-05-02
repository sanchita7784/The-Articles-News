import React from 'react';

const AdvertisementSection = () => {
  return (
    <div className="container mx-auto px-4 py-8 mt-3">
      {/* Leaderboard Ad (Desktop Only) */}
      <div className="hidden md:block ">
        <div className="bg-gray-200 rounded-lg p-4 flex items-center justify-center h-40">
          <span className="text-gray-600">Leaderboard Ad (728x90)</span>
        </div>
      </div>

      {/* Mobile Banner Ad (Mobile Only) */}
      <div className="md:hidden">
        <div className="bg-gray-200 rounded-lg p-4 flex items-center justify-center h-50">
          <span className="text-gray-600">Mobile Banner (320x50)</span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Main Content */}
        <div className="flex-1">
          {/* Article Content would go here */}
          {/* <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-2xl font-bold mb-4">Latest News Article</h2>
            <p className="text-gray-700 mb-4">
              This is where your news article content would appear. The surrounding 
              advertisements will adapt to different screen sizes while maintaining 
              good visibility.
            </p> */}
            {/* In-article Ad (Desktop) */}
            {/* <div className="hidden md:block my-6">
              <div className="bg-gray-200 rounded-lg p-4 flex items-center justify-center h-60">
                <span className="text-gray-600">In-Article Ad (300x250)</span>
              </div>
            </div> */}
            {/* <p className="text-gray-700">
              The article continues here after the in-article advertisement 
              on desktop views. On mobile, this ad would appear in a different 
              location to maintain readability.
            </p> */}
          {/* </div> */}
        </div>

        {/* Sidebar with Ads */}
        <div className="w-full md:w-72 flex-shrink-0">
          {/* Square Ad */}
          {/* <div className="bg-gray-200 rounded-lg p-4 flex items-center justify-center h-72 mb-6">
            <span className="text-gray-600">Square Ad (300x250)</span>
          </div> */}

          {/* Vertical Banner (Desktop Only) */}
          {/* <div className="hidden md:block bg-gray-200 rounded-lg p-4 flex items-center justify-center h-96 mb-6">
            <span className="text-gray-600">Vertical Banner (300x600)</span>
          </div> */}

          {/* Mobile Rectangle Ad (Mobile Only) */}
          {/* <div className="md:hidden bg-gray-200 rounded-lg p-4 flex items-center justify-center h-48 mb-6">
            <span className="text-gray-600">Mobile Rectangle (300x250)</span>
          </div> */}
        </div>
      </div>

      {/* Bottom Banner Ad */}
      {/* <div className="mt-8">
        <div className="bg-gray-200 rounded-lg p-4 flex items-center justify-center h-28">
          <span className="text-gray-600">Bottom Banner (728x90)</span>
        </div>
      </div> */}
    </div>
  );
};

export default AdvertisementSection;