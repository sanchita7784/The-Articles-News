import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Marquee from './Marquee';

const navigation = [
  { name: 'Home', href: '/', current: true },
  { name: 'News', href: '/news', current: false },
  { name: 'Sport', href: '/sports', current: false },
  { name: 'Business', href: '/business', current: false },
  { name: 'Innovation', href: '/innovation', current: false },
  { name: 'Astrology', href: '/rashiphal', current: false },
  { name: 'Arts', href: '/art', current: false },
  // { name: 'Travel', href: '/travel', current: false },
  // { name: 'Earth', href: '/earth', current: false },
  // { name: 'Audio', href: '/audio', current: false },
  { name: 'Video', href: '/video', current: false },
  { name: 'Live', href: '/live', current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Navbar() {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(
    navigation.find((item) => item.href === location.pathname)?.name || 'Home'
  );

  const handleLinkClick = (name) => {
    setActiveLink(name);
  };

  return (
    <nav className="bg-white fixed left-0 right-0 top-14 z-30 border-b border-gray-200">
      <Marquee />
      <div className="mx-auto max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          {/* Navigation links (desktop only) */}
          <div className="hidden md:flex md:items-center md:space-x-4 lg:space-x-6 flex-wrap justify-center w-full">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleLinkClick(item.name)}
                aria-current={activeLink === item.name ? 'page' : undefined}
                className={classNames(
                  activeLink === item.name
                    ? 'text-black border-b-2 border-black'
                    : 'text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-900',
                  'px-2 py-2 text-sm md:text-base lg:text-lg font-medium transition duration-200'
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}