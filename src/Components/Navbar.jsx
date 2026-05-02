import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import logo from '../assets/logo1.png';
import { useState, useRef } from 'react';
import Navbar from './LowerNavbar';
import { Link, Links } from 'react-router';
import Marquee from './Marquee';


const navigation = [
  { name: 'Home', href: '/', current: true },
  { name: 'News', href: '/news', current: false },
  { name: 'Sport', href: '/sports', current: false },
  { name: 'Business', href: '/business', current: false },
  { name: 'Innovation', href: '/innovation', current: false },
  { name: 'Astrology', href: '/rashiphal', current: false },
  // { name: 'Arts', href: '#', current: false },
  // { name: 'Travel', href: '#', current: false },
  // { name: 'Earth', href: '#', current: false },
  // { name: 'Audio', href: '#', current: false },
  { name: 'Video', href: '/video', current: false },
  { name: 'Live', href: '/live', current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function NavbarWithSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const searchInputRef = useRef(null);

  const handleSearchClick = () => {
    setSidebarOpen(true);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <>
      {/* Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-red-950 bg-opacity-50 z-40 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <img
              alt="BBC Logo"
              src={logo}
              className="h-8 w-auto"
            />
            <button
              className="rounded-full p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 focus:outline-none"
              onClick={() => setSidebarOpen(false)}
            >
              <span className="sr-only">Close sidebar</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="space-y-1 px-2 py-4">
              {/* Search Input */}
              <div className="mb-2">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search..."
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={classNames(
                    item.current
                      ? 'bg-gray-100 text-red-600 border-l-4 border-red-600'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
                    'block rounded-md px-3 py-2 text-sm font-medium transition duration-200'
                  )}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <a
                href="#"
                className="flex-1 text-center text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 py-2 px-4 rounded-full transition duration-200"
              >
                Signup
              </a>
              <a
                href="#"
                className="flex-1 text-center text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 py-2 px-4 rounded-full transition duration-200"
              >
                LogIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-gradient-to-r from-blue-200 via-red-300 to-red-100 fixed left-0 right-0 top-0 z-30 border-b border-gray-200">
        <div className="mx-auto max-w-8xl px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="relative flex h-16 items-center justify-between">
            {/* Left-side: Sidebar toggle and Search icon */}
            <div className="flex items-center space-x-2 sm:space-x-3 pl-2 sm:pl-4">
              <button
                className="group inline-flex items-center justify-center rounded-full p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-600 transition duration-200"
                onClick={() => setSidebarOpen(true)}
              >
                <span className="sr-only">Open sidebar</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="rounded-full bg-red-600 p-2 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200"
                onClick={handleSearchClick}
              >
                <span className="sr-only">Open search</span>
                <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Logo with centered alignment */}
            <div className="flex-1 flex justify-center">
              <img
                alt="BBC Logo"
                src={logo}
                className="h-8 sm:h-10 w-auto max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w[150px] xl:max-w-[180px] transition-transform duration-300 hover:scale-110 "
              />
            </div>

            {/* Right-side actions */}
            <div className="flex items-center pr-2 sm:pr-4 space-x-2 sm:space-x-3 md:space-x-4">
              <Link to
                ="/signup"
                className="text-xs sm:text-sm md:text-base lg:text-lg font-medium text-white transition duration-200 bg-blue-950  p-1 sm:p-2 px-2 sm:px-3 md:px-4 lg:px-5  hover:shadow-md"
              >
                Signup
              </Link>
              <Link
                to="/login"
                className="text-xs sm:text-sm md:text-base lg:text-lg font-medium text-white transition duration-200 bg-red-600  p-1 sm:p-2 px-2 sm:px-3 md:px-4 lg:px-5  hover:shadow-md"
              >
                LogIn
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Add padding to the top of your main content */}
      <div className="pt-16">
        {/* <Marquee/> */}
       <Navbar/>
      </div>
     
    </>
  );
}