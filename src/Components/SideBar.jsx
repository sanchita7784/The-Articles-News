import React, { useState, useMemo } from "react";

const Sidebar = ({ isSidebarOpen, toggleSidebar, isMobile }) => {
  // Mock weather data (replace with OpenWeatherMap API if desired)
  const weatherData = useMemo(
    () => ({
      current: {
        city: "New York",
        temp: 22,
        condition: "Sunny",
        icon: "https://openweathermap.org/img/wn/01d@2x.png",
      },
      forecast: [
        {
          day: "Sun",
          temp: 23,
          condition: "Clear",
          icon: "https://openweathermap.org/img/wn/01d@2x.png",
        },
        {
          day: "Mon",
          temp: 20,
          condition: "Cloudy",
          icon: "https://openweathermap.org/img/wn/04d@2x.png",
        },
        {
          day: "Tue",
          temp: 19,
          condition: "Rain",
          icon: "https://openweathermap.org/img/wn/10d@2x.png",
        },
        {
          day: "Wed",
          temp: 21,
          condition: "Partly Cloudy",
          icon: "https://openweathermap.org/img/wn/03d@2x.png",
        },
        {
          day: "Thu",
          temp: 24,
          condition: "Sunny",
          icon: "https://openweathermap.org/img/wn/01d@2x.png",
        },
      ],
    }),
    []
  );

  // Mock Bitcoin data (replace with CoinGecko API if desired)
  const bitcoinData = useMemo(
    () => ({
      price: 83576,
      change24h: 0.23,
      change7d: 5.49,
    }),
    []
  );
  const articles = [
    {
      id: 1,
      title:
        "2026 विधानसभा चुनाव पर निगाहें, AIADMK ने फिर लिया U-Turn... जानें BJP के साथ गठबंधन के मायने",
      href: "https://www.aajtak.in/opinion-analysis-/story/tamil-nadu-bjp-aiadmk-alliance-amit-shah-edappadi-palaniswami-k-annamalai-ntc-rptc-2215062-2025-04-12",
      image:
        "https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67fa3369b668b-aiadmk-bjp-alliance-123324301-16x9.jpg?size=300:170",
      alt: "AIADMK BJP Alliance",
      isFeatured: true,
    },
    {
      id: 2,
      title:
        "वक्फ चेतना अभियान... पसमांदा मुसलमानों के बीच पैठ बनाना बीजेपी के लिए जरूरी या मजबूरी?",
      href: "https://www.aajtak.in/opinion-analysis-/story/waqf-awareness-campaign-of-bjp-to-make-pasmanda-muslims-vote-is-it-necessary-or-compulsion-for-bjp-opns2-dskc-2214356-2025-04-11",
      image:
        "https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f8f6ec390da-wakf-board-bill-support-043436280-16x9.jpg?size=100:58",
      alt: "wakf board bill support",
      isFeatured: false,
    },
    {
      id: 3,
      title:
        "कांग्रेस के गुजरात अधिवेशन में प्रियंका गांधी की दिलचस्प गैरमौजूदगी, आखिर सवाल तो उठने ही थे",
      href: "https://www.aajtak.in/opinion-analysis-/story/priyanka-gandhi-interesting-absence-from-the-gujarat-session-what-reason-opns2-dskc-2214184-2025-04-11",
      image:
        "https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f8c997d1a6b-rahul-gandhi-and-priyanka-gandhi-file-photo-pti-114938885-16x9.jpg?size=100:58",
      alt: "Rahul Gandhi and Priyanka gandhi (File Photo: PTI)",
      isFeatured: false,
    },
  ];
  const rates = [
    {
      id: 1,
      name: "Gold (24K)",
      rate: "₹5,200/g",
      change: "+0.5%",
      trend: "up",
    },
    { id: 2, name: "Silver", rate: "₹65.5/g", change: "-0.2%", trend: "down" },
    {
      id: 3,
      name: "Diamond (1ct)",
      rate: "₹1,25,000",
      change: "+1.2%",
      trend: "up",
    },
  ];
  return (
    <div
      className={`bg-blue-950 text-white w-56 sm:w-80 space-y-6 py-6 sm:py-8 px-3 sm:px-4 fixed inset-y-0 left-0 transform ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      } md:static md:translate-x-0 transition-transform duration-300 ease-in-out z-40 md:flex md:flex-col md:min-h-screen`}
      style={{backgroundColor:'#001636'}}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-4 mt-30">
        <div className="flex items-center space-x-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 sm:h-8 sm:w-8 text-blue-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <span className="text-xl sm:text-2xl font-bold">
            The Article News
          </span>
        </div>
        {isMobile && (
          <button
            className="p-2 rounded-md hover:bg-gray-700"
            onClick={toggleSidebar}
            aria-label="Close sidebar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Weather Forecast Section */}
      <div className="flex-1 px-2 space-y-4 overflow-y-auto">
        <div className="bg-gray-900 rounded-md p-3 sm:p-4">
          <h3 className="text-sm sm:text-base font-semibold text-white mb-3">
            Weather Forecast
          </h3>
          {/* Current Weather */}
          <div className="flex items-center space-x-2 mb-4">
            <img
              src={weatherData.current.icon}
              alt={weatherData.current.condition}
              className="h-8 w-8 sm:h-10 sm:w-10"
              loading="lazy"
            />
            <div>
              <p className="text-sm sm:text-base font-medium text-gray-200">
                {weatherData.current.city}
              </p>
              <p className="text-xs sm:text-sm text-gray-400">
                {weatherData.current.temp}°C, {weatherData.current.condition}
              </p>
            </div>
          </div>
          {/* 5-Day Forecast */}
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide md:flex-col space-x-2 md:space-x-0 md:space-y-2">
            {weatherData.forecast.map((day) => (
              <div
                key={day.day}
                className="snap-center flex-shrink-0 w-24 sm:w-28 md:w-full flex items-center space-x-2 p-2 rounded-md hover:bg-gray-700 transition duration-200 md:flex-row"
              >
                <img
                  src={day.icon}
                  alt={day.condition}
                  className="h-6 w-6 sm:h-7 sm:w-7"
                  loading="lazy"
                />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-300">
                    {day.day}
                  </p>
                  <p className="text-xs text-gray-400">{day.temp}°C</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bitcoin Trend Rates Section */}
        <div className="bg-gray-900 rounded-md p-3 sm:p-4">
          <h3 className="text-sm sm:text-base font-semibold text-white mb-3">
            Bitcoin Trends
          </h3>
          <div className="space-y-3">
            {/* Current Price */}
            <div className="flex items-center justify-between">
              <p className="text-sm sm:text-base text-gray-300">
                Current Price
              </p>
              <p className="text-sm sm:text-base font-medium text-white">
                ${bitcoinData.price.toLocaleString()}
              </p>
            </div>
            {/* 24h Change */}
            <div className="flex items-center justify-between">
              <p className="text-xs sm:text-sm text-gray-400">24h Change</p>
              <p
                className={`text-xs sm:text-sm font-medium ${
                  bitcoinData.change24h >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {bitcoinData.change24h >= 0 ? "+" : ""}
                {bitcoinData.change24h}%
              </p>
            </div>
            {/* 7d Change */}
            <div className="flex items-center justify-between">
              <p className="text-xs sm:text-sm text-gray-400">7d Change</p>
              <p
                className={`text-xs sm:text-sm font-medium ${
                  bitcoinData.change7d >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {bitcoinData.change7d >= 0 ? "+" : ""}
                {bitcoinData.change7d}%
              </p>
            </div>
          </div>
        </div>
        <div className="advertisement p-10 bg-gray-100 w-full h-80">
          <h4>✨Advertisement</h4>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-lg mb-3 text-gray-800">
            Today's Rates
          </h3>

          <div className="space-y-3">
            {rates.map((item) => (
              <div key={item.id} className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-700">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Last updated: 10:30 AM
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {item.rate}
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      item.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {item.change}
                    {item.trend === "up" ? (
                      <svg
                        className="w-3 h-3 inline ml-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 15l7-7 7 7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-3 h-3 inline ml-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100">
            <button className="w-full py-2 px-3 bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium rounded-md transition duration-150">
              View All Rates
            </button>
          </div>
        </div>
        <div className="bg-gray-900 rounded-md p-2 sm:p-3">
          {/* Header */}
          <div className="flex items-center gap-1 mb-2 sm:mb-3">
            <svg
              className="w-4 h-4 sm:w-5 h-5 text-red-600"
              viewBox="0 0 55 55"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#D91F26"
                d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"
              />
            </svg>
            <h2 className="text-sm sm:text-base font-semibold text-gray-200">
              <a
                href="https://www.aajtak.in/opinion-analysis"
                className="hover:text-blue-400 transition-colors duration-300"
                aria-label="विचार एवं विश्लेषण category"
              >
                विचार एवं विश्लेषण
              </a>
            </h2>
          </div>

          {/* Featured Article */}
          {articles
            .filter((article) => article.isFeatured)
            .map((article) => (
              <div key={article.id} className="mb-2 sm:mb-3">
                <a
                  href={article.href}
                  className="block rounded-md hover:bg-gray-700 transition-colors duration-300"
                  aria-label={article.title}
                >
                  <div className="relative aspect-[4/3] h-24 sm:h-32 overflow-hidden rounded-md">
                    <img
                      src={article.image}
                      alt={article.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-gray-200 line-clamp-1 hover:text-blue-400 transition-colors duration-300">
                    {article.title}
                  </h3>
                </a>
              </div>
            ))}

          {/* Small Articles */}
          <ul className="space-y-2 sm:space-y-3 border-b border-gray-700 pb-2 sm:pb-3">
            {articles
              .filter((article) => !article.isFeatured)
              .map((article) => (
                <li key={article.id}>
                  <a
                    href={article.href}
                    className="flex gap-2 p-1 sm:p-2 rounded-md hover:bg-gray-700 transition-colors duration-300"
                    aria-label={article.title}
                  >
                    <div className="relative aspect-[4/3] h-8 sm:h-10 flex-shrink-0 rounded-md overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="text-xs sm:text-sm font-medium text-bank-gray-200 line-clamp-1 hover:text-blue-400 transition-colors duration-300">
                      {article.title}
                    </h3>
                  </a>
                </li>
              ))}
          </ul>
          <div className="advertisement p-10 bg-gray-100 w-full h-80">
            <h4>✨Advertisement</h4>
          </div>
          {/* More Link */}
          <div className="mt-2 sm:mt-3">
            <a
              href="https://www.aajtak.in/opinion-analysis"
              className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-gray-200 hover:text-blue-400 hover:underline transition-colors duration-300"
              aria-label="More opinion and analysis articles"
            >
              और भी
              <svg
                className="w-4 h-4 text-gray-200"
                viewBox="0 0 32 32"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 4 V28 L26 16 z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="advertisement p-10 bg-gray-100 w-full h-200">
          <h4>✨Advertisement</h4>
        </div>
        <div className="w-full space-y-6">
          {/* Explained Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" viewBox="0 0 55 55" fill="#D91F26">
                  <path d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"></path>
                </svg>
                <h2 className="text-lg font-semibold">
                  <a
                    href="https://www.aajtak.in/explained"
                    className="hover:text-red-600 transition-colors"
                  >
                    Explained
                  </a>
                </h2>
              </div>
            </div>

            <div className="p-4">
              <a
                href="https://www.aajtak.in/explained/story/germany-wants-to-bring-back-gold-in-american-bank-what-is-gold-repatriation-ntcpmj-dskc-2213949-2025-04-11"
                className="block mb-4 group"
              >
                <div className="relative rounded-md overflow-hidden">
                  <img
                    src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f89835f28f5-germany-wants-to-bring-back-gold-in-american-bank-what-is-gold-repatriation-111856297-16x9.jpg?size=300:170"
                    alt="दूसरे विश्व युद्ध के बाद कई देशों ने अपना गोल्ड रिजर्व अमेरिका में रखा."
                    className="w-full h-auto rounded-md group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-white font-medium text-sm">
                      क्या अमेरिका दूसरे देशों को उनका ही सोना लौटाने से मना कर
                      सकता है?
                    </h3>
                  </div>
                </div>
              </a>

              <ul className="space-y-3 border-b border-gray-200 pb-4">
                <li>
                  <a
                    href="https://www.aajtak.in/explained/story/mumbai-terror-attack-accused-tahawwur-rana-to-be-investigated-by-nia-what-is-nia-court-ntcpmj-dskc-2213502-2025-04-10"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f7b1caad6ec-mumbai-terror-attack-accused-tahawwur-rana-to-be-investigated-by-nia-what-is-nia-court-105548938-16x9.jpg?size=100:58"
                        alt="नेशनल इनवेस्टिगेशन एजेंसी देश की सुरक्षा से जुड़े मामले देखती है."
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        कैसी होती है NIA की अदालत, जहां चलेगा तहव्वुर राणा का
                        मामला?
                      </h3>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.aajtak.in/explained/story/murder-prediction-tool-to-identify-people-who-are-likely-to-commit-grave-crimes-ntcpmj-dskc-2213237-2025-04-10"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f776f7a5830-murder-prediction-tool-to-identify-people-who-are-likely-to-commit-grave-crimes-10445049-16x9.jpg?size=100:58"
                        alt="ब्रिटिश न्याय मंत्रालय संभावित हत्यारों को पहचानने की प्रोसेस में है."
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        क्या संभावित हत्यारों की पहले ही हो सकती है पहचान, क्या
                        होता है कॉमन?
                      </h3>
                    </div>
                  </a>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://www.aajtak.in/explained"
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  और भी
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                  >
                    <path d="M8 4 V28 L26 16 z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* India Today Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" viewBox="0 0 55 55" fill="#D91F26">
                  <path d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"></path>
                </svg>
                <h2 className="text-lg font-semibold">
                  <a
                    href="https://www.indiatoday.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-600 transition-colors"
                  >
                    India Today
                  </a>
                </h2>
              </div>
            </div>

            <div className="p-4">
              <ul className="space-y-3 border-b border-gray-200 pb-4">
                <li>
                  <a
                    href="https://www.indiatoday.in/india/story/sukhbir-singh-badal-re-elected-unopposed-as-shiromani-akali-dal-president-november-2024-resigned-religious-misconduct-2707990-2025-04-12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202504/sukhbir-singh-badal-120550327-16x9_0.jpg?size=100:58"
                        alt="Sukhbir Badal"
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        Sukhbir Badal back as Akali chief months after resigning
                        over religious misconduct
                      </h3>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.indiatoday.in/world/story/us-illegal-immigrants-registration-rule-indian-h1b-visa-green-card-holders-documentation-2707985-2025-04-12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202504/us-immigration-rule-124836982-16x9_0.png?size=100:58"
                        alt="US Immigration"
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        Indian H1-B, green card holders need to carry ID 24x7?
                        What new US rule says
                      </h3>
                    </div>
                  </a>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://www.indiatoday.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  और भी
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                  >
                    <path d="M8 4 V28 L26 16 z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full space-y-6">
          {/* Defense News Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" viewBox="0 0 55 55" fill="#D91F26">
                  <path d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"></path>
                </svg>
                <h2 className="text-lg font-semibold">
                  <a
                    href="https://www.aajtak.in/defence-news"
                    className="hover:text-red-600 transition-colors"
                  >
                    डिफेंस न्यूज
                  </a>
                </h2>
              </div>
            </div>

            <div className="p-4">
              <ul className="space-y-3 border-b border-gray-200 pb-4">
                <li>
                  <a
                    href="https://www.aajtak.in/defence-news/story/drdo-trials-of-long-range-glide-bomb-gaurav-from-su-30-mki-aircraft-ntc-rpti-2214755-2025-04-11"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f95634c2ba8-drdo-glide-bomb-gaurav-114935290-16x9.png?size=100:58"
                        alt="सुखोई से 'गौरव' लॉन्ग-रेंज ग्लाइड बम का सफल परीक्षण"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        स्वदेशी 'गौरव' ग्लाइड बम का सफल परीक्षण, 100 किमी तक
                        सटीकता से भेद सकता है टारगेट
                      </h3>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.aajtak.in/defence-news/story/the-26-rafale-m-jets-from-france-are-crucial-in-the-strategic-cold-war-between-india-and-china-heres-why-dskc-2214011-2025-04-11"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f8a7a822673-rafale-m-fighter-jet-11245161-16x9.jpg?size=100:58"
                        alt="Rafale-M Fighter Jet"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        26 राफेल-M कैसे बदल देंगे हिंद महासागर में भारत-चीन के
                        बीच पावर बैलेंस?
                      </h3>
                    </div>
                  </a>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://www.aajtak.in/defence-news"
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  और भी
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                  >
                    <path d="M8 4 V28 L26 16 z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="advertisement p-10 bg-gray-100 w-full h-100">
            <h4>✨Advertisement</h4>
          </div>
          <div className="w-full space-y-6">
          {/* Explained Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" viewBox="0 0 55 55" fill="#D91F26">
                  <path d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"></path>
                </svg>
                <h2 className="text-lg font-semibold">
                  <a
                    href="https://www.aajtak.in/explained"
                    className="hover:text-red-600 transition-colors"
                  >
                    Explained
                  </a>
                </h2>
              </div>
            </div>

            <div className="p-4">
              <a
                href="https://www.aajtak.in/explained/story/germany-wants-to-bring-back-gold-in-american-bank-what-is-gold-repatriation-ntcpmj-dskc-2213949-2025-04-11"
                className="block mb-4 group"
              >
                <div className="relative rounded-md overflow-hidden">
                  <img
                    src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f89835f28f5-germany-wants-to-bring-back-gold-in-american-bank-what-is-gold-repatriation-111856297-16x9.jpg?size=300:170"
                    alt="दूसरे विश्व युद्ध के बाद कई देशों ने अपना गोल्ड रिजर्व अमेरिका में रखा."
                    className="w-full h-auto rounded-md group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-white font-medium text-sm">
                      क्या अमेरिका दूसरे देशों को उनका ही सोना लौटाने से मना कर
                      सकता है?
                    </h3>
                  </div>
                </div>
              </a>

              <ul className="space-y-3 border-b border-gray-200 pb-4">
                <li>
                  <a
                    href="https://www.aajtak.in/explained/story/mumbai-terror-attack-accused-tahawwur-rana-to-be-investigated-by-nia-what-is-nia-court-ntcpmj-dskc-2213502-2025-04-10"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f7b1caad6ec-mumbai-terror-attack-accused-tahawwur-rana-to-be-investigated-by-nia-what-is-nia-court-105548938-16x9.jpg?size=100:58"
                        alt="नेशनल इनवेस्टिगेशन एजेंसी देश की सुरक्षा से जुड़े मामले देखती है."
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        कैसी होती है NIA की अदालत, जहां चलेगा तहव्वुर राणा का
                        मामला?
                      </h3>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.aajtak.in/explained/story/murder-prediction-tool-to-identify-people-who-are-likely-to-commit-grave-crimes-ntcpmj-dskc-2213237-2025-04-10"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/aajtak/images/story/202504/67f776f7a5830-murder-prediction-tool-to-identify-people-who-are-likely-to-commit-grave-crimes-10445049-16x9.jpg?size=100:58"
                        alt="ब्रिटिश न्याय मंत्रालय संभावित हत्यारों को पहचानने की प्रोसेस में है."
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        क्या संभावित हत्यारों की पहले ही हो सकती है पहचान, क्या
                        होता है कॉमन?
                      </h3>
                    </div>
                  </a>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://www.aajtak.in/explained"
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  और भी
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                  >
                    <path d="M8 4 V28 L26 16 z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* India Today Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" viewBox="0 0 55 55" fill="#D91F26">
                  <path d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"></path>
                </svg>
                <h2 className="text-lg font-semibold">
                  <a
                    href="https://www.indiatoday.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-600 transition-colors"
                  >
                    India Today
                  </a>
                </h2>
              </div>
            </div>

            <div className="p-4">
              <ul className="space-y-3 border-b border-gray-200 pb-4">
                <li>
                  <a
                    href="https://www.indiatoday.in/india/story/sukhbir-singh-badal-re-elected-unopposed-as-shiromani-akali-dal-president-november-2024-resigned-religious-misconduct-2707990-2025-04-12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202504/sukhbir-singh-badal-120550327-16x9_0.jpg?size=100:58"
                        alt="Sukhbir Badal"
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        Sukhbir Badal back as Akali chief months after resigning
                        over religious misconduct
                      </h3>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.indiatoday.in/world/story/us-illegal-immigrants-registration-rule-indian-h1b-visa-green-card-holders-documentation-2707985-2025-04-12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <img
                        src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202504/us-immigration-rule-124836982-16x9_0.png?size=100:58"
                        alt="US Immigration"
                        className="w-full h-auto rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                        Indian H1-B, green card holders need to carry ID 24x7?
                        What new US rule says
                      </h3>
                    </div>
                  </a>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://www.indiatoday.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  और भी
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                  >
                    <path d="M8 4 V28 L26 16 z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
          {/* Literature Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" viewBox="0 0 55 55" fill="#D91F26">
                  <path d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"></path>
                </svg>
                <h2 className="text-lg font-semibold">
                  <a
                    href="https://www.aajtak.in/literature"
                    className="hover:text-red-600 transition-colors"
                  >
                    साहित्य
                  </a>
                </h2>
              </div>
            </div>

            <div className="p-4">
              <ul className="space-y-3 border-b border-gray-200 pb-4">
                <li>
                  <a
                    href="https://www.aajtak.in/literature/review/story/13-months-in-the-himalayas-is-the-journey-of-a-monk-who-went-in-search-of-spirituality-ntcpvp-dskc-2206849-2025-04-02"
                    className="block group"
                  >
                    <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                      ध्यान-साधना और एकांत... अध्यात्म की खोज में निकले एक
                      संन्यासी की यात्रा है 'हिमालय में 13 महीने'
                    </h3>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.aajtak.in/literature/stories/story/story-jilaani-sahab-ki-dawat-storybox-with-jamshed-rpti-2189625-2025-03-16"
                    className="block group"
                  >
                    <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                      कहानी : जिलानी साहब की दावत | स्टोरीबॉक्स विद जमशेद
                    </h3>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.aajtak.in/literature/story/womens-on-stage-literature-world-hindi-urdu-poetess-lata-haya-shariqa-malik-sujata-babusha-kohali-aisha-ayub-anupam-singh-ntc-dskc-2184805-2025-03-08"
                    className="block group"
                  >
                    <h3 className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors">
                      Women's Day पर शायरात और कवयित्रियों से जानिए, कैसा होता
                      है 'मंच पर महिला होना'?
                    </h3>
                  </a>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://www.aajtak.in/literature"
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  और भी
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                  >
                    <path d="M8 4 V28 L26 16 z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="advertisement p-10 bg-gray-100 w-full h-80">
        <h4>✨Advertisement</h4>
      </div>
      <div className="bg-gray-900 rounded-md p-2 sm:p-3">
        {/* Header */}
        <div className="flex items-center gap-1 mb-2 sm:mb-3">
          <svg
            className="w-4 h-4 sm:w-5 h-5 text-red-600"
            viewBox="0 0 55 55"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#D91F26"
              d="M9.867,4h35.258c3.242,0,5.876,2.628,5.876,5.876v35.258c-0.011,2.373-1.452,4.508-3.644,5.406c-2.186,0.921-4.711,0.433-6.404-1.234L5.695,14.048c-1.67-1.687-2.158-4.218-1.234-6.404C5.359,5.446,7.494,4.012,9.867,4"
            />
          </svg>
          <h2 className="text-sm sm:text-base font-semibold text-gray-200">
            <a
              href="https://www.aajtak.in/opinion-analysis"
              className="hover:text-blue-400 transition-colors duration-300"
              aria-label="विचार एवं विश्लेषण category"
            >
              विचार एवं विश्लेषण
            </a>
          </h2>
        </div>

        {/* Featured Article */}
        {articles
          .filter((article) => article.isFeatured)
          .map((article) => (
            <div key={article.id} className="mb-2 sm:mb-3">
              <a
                href={article.href}
                className="block rounded-md hover:bg-gray-700 transition-colors duration-300"
                aria-label={article.title}
              >
                <div className="relative aspect-[4/3] h-24 sm:h-32 overflow-hidden rounded-md">
                  <img
                    src={article.image}
                    alt={article.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-gray-200 line-clamp-1 hover:text-blue-400 transition-colors duration-300">
                  {article.title}
                </h3>
              </a>
            </div>
          ))}

        {/* Small Articles */}
        <ul className="space-y-2 sm:space-y-3 border-b border-gray-700 pb-2 sm:pb-3">
          {articles
            .filter((article) => !article.isFeatured)
            .map((article) => (
              <li key={article.id}>
                <a
                  href={article.href}
                  className="flex gap-2 p-1 sm:p-2 rounded-md hover:bg-gray-700 transition-colors duration-300"
                  aria-label={article.title}
                >
                  <div className="relative aspect-[4/3] h-8 sm:h-10 flex-shrink-0 rounded-md overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-xs sm:text-sm font-medium text-bank-gray-200 line-clamp-1 hover:text-blue-400 transition-colors duration-300">
                    {article.title}
                  </h3>
                </a>
              </li>
            ))}
        </ul>

        <div className="advertisement p-10 bg-gray-100 w-full h-80">
          <h4>✨Advertisement</h4>
        </div>

        {/* More Link */}
        <div className="mt-2 sm:mt-3">
          <a
            href="https://www.aajtak.in/opinion-analysis"
            className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-gray-200 hover:text-blue-400 hover:underline transition-colors duration-300"
            aria-label="More opinion and analysis articles"
          >
            और भी
            <svg
              className="w-4 h-4 text-gray-200"
              viewBox="0 0 32 32"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 4 V28 L26 16 z" />
            </svg>
          </a>
        </div>
      </div>
      {/* Sidebar Footer */}
      <div className="border-t border-gray-700 mt-4 pt-4 px-2">
        {[
          // {
          //   name: 'Settings',
          //   icon: 'M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z',
          // },
          // {
          //   name: 'Logout',
          //   icon: 'M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z',
          // },
        ].map((item) => (
          <a
            key={item.name}
            href="#"
            className="flex items-center space-x-2 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-md group text-sm sm:text-base min-h-10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-white"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path fillRule="evenodd" d={item.icon} clipRule="evenodd" />
            </svg>
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
