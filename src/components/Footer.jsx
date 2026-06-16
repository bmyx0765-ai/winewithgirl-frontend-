import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLocationDot, 
  faPhone, 
  faEnvelope, 
  faClock 
} from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Escorts', href: '/escorts' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Condition', href: '/terms-and-conditions' },
  ];

  const topCities = [
    'Delhi', 'Kota', 'Nagpur', 'Chandigarh', 'Mumbai', 
    'Surat', 'Indore', 'Hyderabad', 'Pune', 'Bhopal'
  ];

  return (
    <footer className="bg-black text-white pt-16 font-sans">
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          
          {/* COLUMN 1: LOGO */}
          <div className="flex items-start">
            <h2 className="text-3xl font-bold tracking-tighter">LOGO</h2>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <nav aria-label="Quick links">
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-[17px] font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUMN 3: TOP CITIES */}
          <nav aria-label="Top cities">
            <h3 className="text-xl font-semibold mb-6">Top Cities</h3>
            <ul className="space-y-3">
              {topCities.map((city) => (
                <li key={city}>
                  <Link 
                    href={`/escorts-in-${city.toLowerCase()}`} 
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-[17px] font-light"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUMN 4: CONTACT US */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact us</h3>
            <address className="not-italic space-y-5">
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faLocationDot} className="text-[#C40233] text-lg w-5" />
                <span className="text-gray-200 text-[17px]">Available across India</span>
              </div>
              
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faPhone} className="text-[#86efac] text-lg w-5" />
                <a href="tel:+91987654321" className="text-gray-200 hover:text-white text-[17px]">
                  +91 987654321
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faEnvelope} className="text-[#00ACEE] text-lg w-5" />
                <a href="mailto:info@example.com" className="text-gray-200 hover:text-white text-[17px]">
                  info@example.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faClock} className="text-[#FACC15] text-lg w-5" />
                <span className="text-gray-200 text-[17px]">24/7 Availability</span>
              </div>
            </address>
          </div>

        </div>
      </div>

      {/* BOTTOM COPYRIGHT BAR */}
      <div className="bg-[#A50021] py-4 text-center px-4">
        <p className="text-sm text-gray-100 font-light tracking-wide">
          © {currentYear} All rights reserved. Designed by {' '}
          <a 
            href="https://girlswithwine.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="underline hover:text-white"
          >
            Wine With Girl 
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;