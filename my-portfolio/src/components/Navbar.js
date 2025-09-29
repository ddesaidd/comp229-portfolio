// Navigation Component
import { useState } from 'react';
import { Home, User, Briefcase, GraduationCap, Settings, Mail } from 'lucide-react';
import Logo from './Logo';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const pages = [
    { name: 'Home', icon: Home },
    { name: 'About', icon: User },
    { name: 'Projects', icon: Briefcase },
    { name: 'Education', icon: GraduationCap },
    { name: 'Services', icon: Settings },
    { name: 'Contact', icon: Mail }
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Logo />
          
          <div className="hidden md:flex space-x-8">
            {pages.map((page) => (
              <button
                key={page.name}
                onClick={() => setCurrentPage(page.name)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === page.name
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <page.icon size={18} />
                <span>{page.name}</span>
              </button>
            ))}
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            {pages.map((page) => (
              <button
                key={page.name}
                onClick={() => {
                  setCurrentPage(page.name);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-2 px-4 py-3 text-left ${
                  currentPage === page.name
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <page.icon size={18} />
                <span>{page.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;