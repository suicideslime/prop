
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h2 className="text-xl font-bold text-propitious-primary mb-4">
              Propitious<span className="text-propitious-secondary">.</span>
            </h2>
            <p className="text-gray-600 mb-4">
              Find your perfect home in Nigeria. We connect property owners with tenants looking for their dream homes.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-propitious-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-propitious-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-propitious-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link to="/list-property" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Property Types</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/properties?type=house" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Houses
                </Link>
              </li>
              <li>
                <Link to="/properties?type=apartment" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Apartments
                </Link>
              </li>
              <li>
                <Link to="/properties?type=premium" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Premium Properties
                </Link>
              </li>
              <li>
                <Link to="/properties?type=land" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Land
                </Link>
              </li>
              <li>
                <Link to="/properties?type=commercial" className="text-gray-600 hover:text-propitious-primary transition-colors">
                  Commercial Properties
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 text-propitious-primary mt-0.5" />
                <span className="text-gray-600">hello@propitious.ng</span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-2 text-propitious-primary mt-0.5" />
                <span className="text-gray-600">+234 (0) 800 PROPITIOUS</span>
              </li>
              <li className="text-gray-600">
                <p>123 Victoria Island,</p>
                <p>Lagos, Nigeria</p>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Propitious Home Finder Naija. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/terms" className="text-gray-600 hover:text-propitious-primary text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-gray-600 hover:text-propitious-primary text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookie-policy" className="text-gray-600 hover:text-propitious-primary text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
