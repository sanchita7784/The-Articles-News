import React from 'react';
import logo from '../assets/logo1.png';

const Footer = () => {
  const { useState, useEffect, useRef } = React;

  
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const buttonRef = useRef(null);

    // Handle clicks outside the dropdown to close it
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target) &&
          buttonRef.current &&
          !buttonRef.current.contains(event.target)
        ) {
          setIsDropdownOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    const toggleDropdown = () => {
      setIsDropdownOpen((prev) => !prev);
    };

  return (
<footer
          className="w-full max-w-full bg-white py-4 px-3 sm:px-4 lg:px-6 overflow-x-hidden"
          data-testid="main-footer"
        >
          {/* BBC Logo */}
          <div className="flex justify-center mb-4">
            <a href="/" className="inline-block">
              <img
                alt="BBC Logo"
                src={logo}
                className="h-10 w-auto"
              />
            </a>
          </div>

          {/* Main Navigation Links */}
          <nav className="mb-4" aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-xs sm:text-sm">
              {[
                "Home",
                "News",
                "Sport",
                "Business",
                "Innovation",
                "Culture",
                "Arts",
                "Travel",
                "Earth",
                "Audio",
                "Video",
                "Live",
                "Weather",
                "BBC Shop",
                "BritBox",
              ].map((item) => (
                <li key={item}>
                  <a
                    href={
                      item === "Home"
                        ? "https://www.bbc.com/"
                        : `/${item.toLowerCase()}`
                    }
                    className="text-gray-800 hover:text-blue-700 transition-colors whitespace-nowrap"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Language Selector with Bottom Dropdown */}
          <div className="mb-4">
            <div className="flex justify-center">
              <button
                ref={buttonRef}
                type="button"
                className="flex items-center text-gray-800 hover:text-blue-700 transition-colors text-xs sm:text-sm"
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
                onClick={toggleDropdown}
              >
                BBC in other languages
                <svg
                  viewBox="0 0 32 32"
                  className={`w-4 h-4 ml-1 sm:w-5 sm:h-5 transition-transform ${
                    isDropdownOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                  aria-hidden="true"
                >
                  <path d="M26.7 12.6 16 23.2 5.3 12.6V8.9h21.4v3.7z"></path>
                </svg>
              </button>
            </div>

            {/* Language Dropdown */}
            {isDropdownOpen && (
              <div
                ref={dropdownRef}
                className="mt-2 w-96 sm:w-[32rem] lg:w-[40rem] mx-auto bg-white rounded-md shadow-lg border border-gray-200 max-h-[60vh] overflow-y-auto"
              >
                <div className="py-3 px-4">
                  <h3 className="text-sm font-semibold text-gray-800 mb-2">
                    The BBC is in multiple languages
                  </h3>
                  <h4 className="text-xs font-medium text-gray-600 mb-3">
                    Read the BBC In your own language
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                    {[
                      { name: "Oduu Afaan Oromootiin", url: "https://www.bbc.com/afaanoromoo" },
                      { name: "Amharic ዜና በአማርኛ", url: "https://www.bbc.com/amharic" },
                      { name: "Arabic عربي", url: "https://www.bbc.com/arabic" },
                      { name: "Azeri AZƏRBAYCAN", url: "https://www.bbc.com/azeri" },
                      { name: "Bangla বাংলা", url: "https://www.bbc.com/bengali" },
                      { name: "Burmese မြန်မာ", url: "https://www.bbc.com/burmese" },
                      { name: "Chinese 中文网", url: "https://www.bbc.com/zhongwen/simp" },
                      { name: "French AFRIQUE", url: "https://www.bbc.com/afrique" },
                      { name: "Hausa HAUSA", url: "https://www.bbc.com/hausa" },
                      { name: "Hindi हिन्दी", url: "https://www.bbc.com/hindi" },
                      { name: "Gaelic NAIDHEACHDAN", url: "https://www.bbc.com/naidheachdan" },
                      { name: "Gujarati ગુજરાતીમાં સમાચાર", url: "https://www.bbc.com/gujarati" },
                      { name: "Igbo AKỤKỌ N’IGBO", url: "https://www.bbc.com/igbo" },
                      { name: "Indonesian INDONESIA", url: "https://www.bbc.com/indonesia" },
                      { name: "Japanese 日本語", url: "https://www.bbc.com/japanese" },
                      { name: "Kinyarwanda GAHUZA", url: "https://www.bbc.com/gahuza" },
                      { name: "Kirundi KIRUNDI", url: "https://www.bbc.com/gahuza" },
                      { name: "Korean 한국어", url: "https://www.bbc.com/korean" },
                      { name: "Kyrgyz Кыргыз", url: "https://www.bbc.com/kyrgyz" },
                      { name: "Marathi मराठी", url: "https://www.bbc.com/marathi" },
                      { name: "Nepali नेपाली", url: "https://www.bbc.com/nepali" },
                      { name: "Noticias para hispanoparlantes", url: "https://www.bbc.com/mundo" },
                      { name: "Pashto پښتو", url: "https://www.bbc.com/pashto" },
                      { name: "Persian فارسی", url: "https://www.bbc.com/persian" },
                      { name: "Pidgin", url: "https://www.bbc.com/pidgin" },
                      { name: "Portuguese BRASIL", url: "https://www.bbc.com/portuguese" },
                      { name: "Punjabi ਪੰਜਾਬੀ ਖ਼ਬਰਾਂ", url: "https://www.bbc.com/punjabi" },
                      { name: "Russian НА РУССКОМ", url: "https://www.bbc.com/russian" },
                      { name: "Serbian NA SRPSKOM", url: "https://www.bbc.com/serbian/lat" },
                      { name: "Sinhala සිංහල", url: "https://www.bbc.com/sinhala" },
                      { name: "Somali SOMALI", url: "https://www.bbc.com/somali" },
                      { name: "Swahili HABARI KWA KISWAHILI", url: "https://www.bbc.com/swahili" },
                      { name: "Tamil தமிழில் செய்திகள்", url: "https://www.bbc.com/tamil" },
                      { name: "Telugu తెలుగు వార్తలు", url: "https://www.bbc.com/telugu" },
                      { name: "Thai ข่าวภาษาไทย", url: "https://www.bbc.com/thai" },
                      { name: "Tigrinya ዜና ብትግርኛ", url: "https://www.bbc.com/tigrinya" },
                      { name: "Turkish TÜRKÇE", url: "https://www.bbc.com/turkce" },
                      { name: "Ukrainian УКРАЇНСЬКA", url: "https://www.bbc.com/ukrainian" },
                      { name: "Urdu اردو", url: "https://www.bbc.com/urdu" },
                      { name: "Uzbek O'ZBEK", url: "https://www.bbc.com/uzbek" },
                      { name: "Vietnamese TIẾNG VIỆT", url: "https://www.bbc.com/vietnamese" },
                      { name: "Welsh NEWYDDION", url: "https://www.bbc.com/cymrufyw" },
                      { name: "Yoruba ÌRÒYÌN NÍ YORÙBÁ", url: "https://www.bbc.com/yoruba" },
                    ].map((language) => (
                      <li key={language.name}>
                        <a
                          href={language.url}
                          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-700 transition-colors"
                          target="_self"
                          data-testid="external-anchor"
                        >
                          {language.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Social Media Links */}
          <div className="mb-4 text-center">
            <h2 className="text-xs sm:text-sm font-medium mb-2">Follow BBC on:</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {["x", "facebook", "instagram", "tiktok", "linkedin", "youtube"].map(
                (platform) => (
                  <button
                    key={platform}
                    type="button"
                    aria-label={`Follow BBC on ${platform}`}
                    className="text-gray-800 hover:text-blue-700 transition-colors"
                  >
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6"
                      viewBox={
                        platform === "x"
                          ? "0 0 14 14"
                          : platform === "facebook"
                          ? "0 0 9 16"
                          : platform === "instagram"
                          ? "0 0 18 17"
                          : platform === "tiktok"
                          ? "0 0 16 19"
                          : platform === "linkedin"
                          ? "0 0 15 15"
                          : "0 0 19 15"
                      }
                      aria-hidden="true"
                    >
                      {platform === "x" && (
                        <path d="M8.3319 5.92804L13.5437 0H12.3087L7.78327 5.14724L4.16883 0H0L5.46574 7.78354L0 14H1.2351L6.01406 8.56434L9.83117 14H14L8.3316 5.92804H8.3319ZM6.64026 7.85211L6.08647 7.07705L1.68013 0.909776H3.57717L7.13314 5.88696L7.68693 6.66202L12.3093 13.1316H10.4122L6.64026 7.85241V7.85211Z"></path>
                      )}
                      {platform === "facebook" && (
                        <path d="M6.80799 2.65602H8.31199V0.112024C7.58379 0.0363015 6.85211 -0.00108342 6.11999 2.38913e-05C3.94399 2.38913e-05 2.456 1.32802 2.456 3.76002V5.85601H0V8.70401H2.456V16H5.39999V8.70401H7.84799L8.21599 5.85601H5.39999V4.04002C5.39999 3.20002 5.62399 2.65602 6.80799 2.65602Z"></path>
                      )}
                      {platform === "instagram" && (
                        <path d="M12.7227 0.189697H5.28726C4.13732 0.190927 3.03482 0.648288 2.22168 1.46143C1.40854 2.27456 0.951181 3.37706 0.949951 4.52701V11.9624C0.951181 13.1124 1.40854 14.2149 2.22168 15.028C3.03482 15.8411 4.13732 16.2985 5.28726 16.2997H12.7227C13.8726 16.2985 14.9751 15.8411 15.7882 15.028C16.6014 14.2149 17.0587 13.1124 17.06 11.9624V4.52701C17.0587 3.37706 16.6014 2.27456 15.7882 1.46143C14.9751 0.648288 13.8726 0.190927 12.7227 0.189697ZM9.00496 11.9624C8.26967 11.9624 7.55089 11.7444 6.93952 11.3359C6.32815 10.9274 5.85164 10.3467 5.57026 9.66741C5.28887 8.98809 5.21525 8.24058 5.3587 7.51942C5.50215 6.79826 5.85622 6.13583 6.37615 5.6159C6.89608 5.09597 7.55851 4.74189 8.27968 4.59845C9.00084 4.455 9.74834 4.52862 10.4277 4.81C11.107 5.09139 11.6876 5.56789 12.0961 6.17927C12.5046 6.79064 12.7227 7.50942 12.7227 8.24471C12.7216 9.23039 12.3296 10.1754 11.6326 10.8724C10.9357 11.5694 9.99064 11.9614 9.00496 11.9624ZM13.6521 4.52701C13.4683 4.52701 13.2886 4.4725 13.1357 4.37038C12.9829 4.26825 12.8638 4.12309 12.7934 3.95326C12.7231 3.78343 12.7047 3.59656 12.7405 3.41626C12.7764 3.23597 12.8649 3.07037 12.9949 2.94038C13.1249 2.8104 13.2905 2.72188 13.4708 2.68602C13.6511 2.65016 13.8379 2.66856 14.0078 2.73891C14.1776 2.80926 14.3227 2.92838 14.4249 3.08123C14.527 3.23407 14.5815 3.41376 14.5815 3.59759C14.5815 3.84409 14.4836 4.08049 14.3093 4.25479C14.135 4.42909 13.8986 4.52701 13.6521 4.52701ZM11.4834 8.24471C11.4834 8.7349 11.3381 9.21409 11.0657 9.62167C10.7934 10.0293 10.4063 10.3469 9.95343 10.5345C9.50055 10.7221 9.00221 10.7712 8.52144 10.6756C8.04066 10.5799 7.59904 10.3439 7.25242 9.99725C6.9058 9.65063 6.66975 9.20901 6.57412 8.72823C6.47849 8.24746 6.52757 7.74912 6.71516 7.29624C6.90275 6.84336 7.22042 6.45628 7.628 6.18394C8.03558 5.9116 8.51477 5.76624 9.00496 5.76624C9.66229 5.76624 10.2927 5.02737 10.7575 5.49217C11.2223 5.95697 11.4834 6.58738 11.4834 7.24471Z"></path>
                      )}
                      {/* {platform === "tiktok" && (
                        <path d="M12.6992 2.92929C12.0014 2.13265 11.6168 1.10958 11.6171 0.0505371H8.46271V12.7089C8.43838 13.3939 8.14918 14.0427 7.65601 14.5187C7.16284 14.9948 6.50419 15.2609 5.81875 15.261C4.36917 15.261 3.16458 14.0768 3.16458 12.6068C3.16458 10.851 4.85917 9.53408 6.60479 10.0751V6.84929C3.08292 6.3797 0 9.11554 0 12.6068C0 16.0062 2.8175 18.4255 5.80854 18.4255C9.01396 18.4255 11.6171 15.8224 11.6171 12.6068V6.18575C12.8962 7.10434 14.4319 7.5972 16.0067 7.5945V4.44012C16.0067 4.44012 14.0875 4.532 12.6992 2.92929Z"></path>
                      )} */}
                      {platform === "linkedin" && (
                        <path d="M3.14795 1.57476C3.14775 1.99221 2.98172 2.39247 2.68639 2.6875C2.39107 2.98253 1.99063 3.14816 1.57319 3.14795C1.15575 3.14775 0.755481 2.98172 0.460451 2.68639C0.16542 2.39107 -0.000208525 1.99064 1.97032e-07 1.57319C0.000208919 1.15575 0.166238 0.755481 0.461564 0.460451C0.756889 0.16542 1.15732 -0.000208525 1.57476 1.97032e-07C1.99221 0.000208919 2.39247 0.166238 2.6875 0.461564C2.98253 0.756889 3.14816 1.15732 3.14795 1.57476ZM3.19517 4.31348H0.0472195V14.1666H3.19517V4.31348ZM8.16894 4.31348H5.03673V14.1666H8.13746V8.99607C8.13746 6.11569 11.8914 5.84811 11.8914 8.99607V14.1666H15V7.92576C15 3.07004 9.44386 3.25105 8.13746 5.63563L8.16894 4.31348Z"></path>
                      )}
                      {platform === "youtube" && (
                        <path d="M9.48685 0.29126C9.98138 0.293864 11.2186 0.305151 12.5337 0.35464L13.0004 0.37374C14.3238 0.431911 15.6463 0.532624 16.3029 0.703663C17.178 0.934609 17.8652 1.60661 18.0976 2.4592C18.468 3.81362 18.5144 6.45474 18.5199 7.09462L18.5208 7.22659V7.37766C18.5144 8.01753 18.468 10.6595 18.0976 12.0131C17.8624 12.8683 17.1743 13.5411 16.3029 13.7686C15.6463 13.9397 14.3238 14.0404 13.0004 14.0985L12.5337 14.1185C11.2186 14.1671 9.98138 14.1793 9.48685 14.181L9.26921 14.1819H9.03306C7.98658 14.1758 3.60989 14.1315 2.21705 13.7686C1.34283 13.5377 0.654744 12.8657 0.422296 12.0131C0.051861 10.6587 0.00555653 8.01753 0 7.37766V7.09462C0.00555653 6.45474 0.051861 3.81275 0.422296 2.4592C0.657523 1.60401 1.34561 0.931136 2.21798 0.704532C3.60989 0.340748 7.98751 0.296469 9.03399 0.29126H9.48685ZM7.40778 4.19824V10.2758L12.9643 7.23701L7.40778 4.19824Z"></path>
                      )}
                    </svg>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Legal Links */}
          <nav className="mb-4">
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-[10px] sm:text-xs">
              {[
                {
                  text: "Terms of Use",
                  url: "https://www.bbc.co.uk/usingthebbc/terms",
                },
                { text: "About the BBC", url: "https://www.bbc.co.uk/aboutthebbc" },
                {
                  text: "Privacy Policy",
                  url: "https://www.bbc.com/usingthebbc/privacy/",
                },
                {
                  text: "Cookies",
                  url: "https://www.bbc.com/usingthebbc/cookies/",
                },
                {
                  text: "Accessibility Help",
                  url: "https://www.bbc.co.uk/accessibility/",
                },
                { text: "Contact the BBC", url: "https://www.bbc.co.uk/contact" },
                {
                  text: "Advertise with us",
                  url: "https://www.bbc.com/advertisingcontact",
                },
                {
                  text: "Do not share or sell my info",
                  url: "https://www.bbc.com/usingthebbc/cookies/how-can-i-change-my-bbc-cookie-settings/",
                },
                {
                  text: "Contact technical support",
                  url: "https://www.bbc.com/contact-bbc-com-help",
                },
              ].map((item) => (
                <li key={item.text}>
                  <a
                    href={item.url}
                    className="text-gray-600 hover:text-blue-700 transition-colors whitespace-nowrap"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <div className="text-center text-[10px] sm:text-xs text-gray-600">
            <p>
              Copyright 2025 BBC. All rights reserved. The BBC is not responsible
              for the content of external sites.
            </p>
            <p className="mt-1">
              <a
                href="https://www.bbc.co.uk/editorialguidelines/guidance/feeds-and-links"
                className="text-gray-600 hover:text-blue-700 transition-colors font-medium"
              >
                Read about our approach to external linking.
              </a>
            </p>
          </div>
        </footer>
  );
};

export default Footer;