import React from "react";

const Panchang = () => {
  const panchangData = {
    date: "April 22, 2025",
    day: "मंगलवार, नई दिल्ली",
    sunrise: "05:49:10",
    sunset: "18:50:42",
    details: [
      { label: "तिथि", value: "नवमी - 18:16:32" },
      { label: "नक्षत्र", value: "श्रवण - 12:45:22" },
      { label: "योग", value: "शुभ - 21:12:40" },
      { label: "करण", value: "तैतिल - 06:44:50 तक, गर - 18:16:32" },
      { label: "पक्ष", value: "कृष्ण" },
      { label: "वार", value: "मंगलवार" },
      { label: "अमान्त महीना", value: "चैत्र" },
      { label: "पूर्णिमान्त महीना", value: "वैशाख" },
      { label: "चन्द्र राशि", value: "मकर - 24:32:34" },
      { label: "शक सम्वत", value: "1947 विश्वावसु" },
      { label: "विक्रम सम्वत", value: "2082" },
      { label: "अभिजीत", value: "11:53:53 से 12:45:59" },
      { label: "राहुकाल", value: "15:35:19 से 17:13:01" },
    ],
  };

  return (
    <section className="py-4 px-2 sm:px-4 md:px-6 lg:px-8 max-w-md mx-auto w-full bg-white shadow-md rounded-lg">
      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="text-center sm:text-left">
            <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
              {panchangData.date}
            </div>
            <div className="text-sm sm:text-base text-gray-600">
              {panchangData.day}
            </div>
          </div>
        </div>

        {/* Sunrise and Sunset */}
        <div className="flex justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 34 34"
                fill="none"
                className="text-orange-500"
              >
                <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#icon-sunrise" />
              </svg>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-600">सूर्योदय</div>
              <div className="text-sm sm:text-base font-medium text-gray-900">
                {panchangData.sunrise}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 34 34"
                fill="none"
                className="text-orange-500"
              >
                <use xlinkHref="https://www.abplive.com/abp-web/assets/images/mobile/sprite.svg#icon-sunset" />
              </svg>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-600">सूर्यास्त</div>
              <div className="text-sm sm:text-base font-medium text-gray-900">
                {panchangData.sunset}
              </div>
            </div>
          </div>
        </div>

        {/* Panchang Details */}
        <div className="grid gap-2 sm:gap-3">
          {panchangData.details.map((item, index) => (
            <div
              key={index}
              className="flex flex-wrap items-baseline gap-x-2 text-sm sm:text-base"
            >
              <strong className="font-semibold text-gray-900 min-w-[80px] sm:min-w-[100px]">
                {item.label} :
              </strong>
              <span className="text-gray-700">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Panchang;