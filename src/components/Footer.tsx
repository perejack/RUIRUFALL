import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-ruiru-dark to-ruiru-secondary text-white py-12 md:py-16 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-ruiru-primary rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-ruiru-accent rounded-full translate-y-24 -translate-x-24"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-ruiru-primary to-ruiru-accent p-3 rounded-xl shadow-lg">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Ruiru Mabati</h2>
                <p className="text-ruiru-light">Rolling Mills Limited</p>
              </div>
            </div>
            <p className="text-ruiru-light leading-relaxed mb-6">
              Premium quality roofing solutions with 15 years warranty. KEBS certified products 
              designed for durability, functionality, and affordability across Kenya.
            </p>
            <div className="flex space-x-4">
              <div className="bg-ruiru-primary hover:bg-ruiru-accent p-3 rounded-full cursor-pointer transition-colors duration-300">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="bg-ruiru-primary hover:bg-ruiru-accent p-3 rounded-full cursor-pointer transition-colors duration-300">
                <Phone className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white border-b-2 border-ruiru-primary pb-2">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-ruiru-light hover:text-ruiru-primary transition-colors duration-300 flex items-center group">
                <span className="w-2 h-2 bg-ruiru-accent rounded-full mr-3 group-hover:bg-ruiru-primary transition-colors duration-300"></span>
                Home
              </Link></li>
              <li><Link to="/products" className="text-ruiru-light hover:text-ruiru-primary transition-colors duration-300 flex items-center group">
                <span className="w-2 h-2 bg-ruiru-accent rounded-full mr-3 group-hover:bg-ruiru-primary transition-colors duration-300"></span>
                Products
              </Link></li>
              <li><Link to="/about" className="text-ruiru-light hover:text-ruiru-primary transition-colors duration-300 flex items-center group">
                <span className="w-2 h-2 bg-ruiru-accent rounded-full mr-3 group-hover:bg-ruiru-primary transition-colors duration-300"></span>
                About Us
              </Link></li>
              <li><Link to="/manufacturing" className="text-ruiru-light hover:text-ruiru-primary transition-colors duration-300 flex items-center group">
                <span className="w-2 h-2 bg-ruiru-accent rounded-full mr-3 group-hover:bg-ruiru-primary transition-colors duration-300"></span>
                Manufacturing
              </Link></li>
              <li><Link to="/contact" className="text-ruiru-light hover:text-ruiru-primary transition-colors duration-300 flex items-center group">
                <span className="w-2 h-2 bg-ruiru-accent rounded-full mr-3 group-hover:bg-ruiru-primary transition-colors duration-300"></span>
                Contact Us
              </Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white border-b-2 border-ruiru-primary pb-2">Reach Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-ruiru-primary p-2 rounded-lg mt-1">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-ruiru-light font-medium">Email</p>
                  <p className="text-white">sales@ruirumabati.co.ke</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-ruiru-accent p-2 rounded-lg mt-1">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-ruiru-light font-medium">Sales & WhatsApp</p>
                  <p className="text-white">+254 755 071 166</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-ruiru-primary p-2 rounded-lg mt-1">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-ruiru-light font-medium">Address</p>
                  <p className="text-white text-sm leading-relaxed">
                    Ruiru Kamiti Road, Ruiru<br />
                    P.O.BOX 33319-00600<br />
                    Nairobi, Kenya
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-ruiru-primary mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-ruiru-light text-sm">
              © 2024 Ruiru Mabati Rolling Mills Ltd. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-ruiru-light">KEBS Certified</span>
              <span className="text-ruiru-light">15 Years Warranty</span>
              <span className="text-ruiru-light">Free Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
