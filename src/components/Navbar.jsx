import React, { useState } from 'react'
import { HiMenuAlt3 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";

const Nav = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }

  const handleMenuClick = (name) => {
    setActiveItem(name);
    setIsOpen(false);
  }

  const menuItems = [
    {name: 'About us', href: '#about'},
    {name: 'Services', href: '#services'},
    {name: 'Use Cases', href: '#use-cases'},
    {name: 'Team', href: '#team'},
    {name: 'Testimonials', href: '#testimonials'},
  ]

  return (
    <nav>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* logo */}
          <div>
            <a href="/">
              <img src="/Equal.jpeg" alt="" className="h-12" />
            </a>
          </div>

          {/* nav items for large devices */}
          <div className="hidden md:flex space-x-8 items-center">
            {menuItems.map((item, index) => (
              <a
                onClick={() => handleMenuClick(item.name)}
                className={`text-black px-2 hover:text-purple-700
                transition-all duration-300
                  ${
                    activeItem === item.name
                      ? "  text-purple-700 underline underline-offset-4"
                      : ""
                  }
                `}
                key={index}
                href={item.href}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="border px-4 py-2 border-black
            hover:bg-purple-700 hover:border-purple-700 hover:text-white rounded-md
            transition-all duration-300 "
            >
              Request a quote
            </a>
          </div>

          {/* mobile menu */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-gray-500 focus:outline-none"
            >
              {isOpen ? (
                <IoMdClose className="size-8" />
              ) : (
                <HiMenuAlt3 className="size-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-4 pt-2 pb-3 space-y-2 sm:px-3">
            {menuItems.map((item, index) => (
              <a
                onClick={() => handleMenuClick(item.name)}
                className={`block text-black px-2 hover:text-purple-700 hover:border-b-2
                transition-all duration-300
                  ${activeItem === item.name ? "text-purple-600" : ""}
                `}
                key={index}
                href={item.href}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="block border px-4 py-2 border-black
            hover:bg-purple-700 hover:border-purple-700 hover:text-white rounded-md
            transition-all duration-300 "
            >
              Request a quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav
