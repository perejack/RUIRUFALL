
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Award, Truck } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative min-h-[700px] overflow-hidden bg-gradient-to-br from-ruiru-light via-ruiru-white to-ruiru-cream">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-ruiru-primary to-ruiru-secondary rounded-full opacity-10 -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-ruiru-accent to-ruiru-red-dark rounded-full opacity-10 translate-y-40 -translate-x-40"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-ruiru-primary to-ruiru-accent rounded-full opacity-5 -translate-x-32 -translate-y-32"></div>
      </div>

      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://ruirumabati.co.ke/images/2023/07/02/ruiru-slide2.jpg" 
          alt="High Quality Roofing Solutions" 
          className="w-full h-full object-cover opacity-20" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ruiru-white/90 via-ruiru-cream/80 to-ruiru-light/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-ruiru-primary/10 text-ruiru-dark px-4 py-2 rounded-full mb-6 border border-ruiru-primary/20">
              <Award className="w-4 h-4 mr-2 text-ruiru-primary" />
              <span className="text-sm font-semibold">KEBS Certified • 15 Years Warranty</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-ruiru-dark">Premium</span>
              <br />
              <span className="text-ruiru-primary">Roofing</span>
              <br />
              <span className="text-ruiru-accent">Solutions</span>
            </h1>
            
            <p className="text-lg md:text-xl text-ruiru-dark/80 max-w-2xl mb-8 leading-relaxed">
              Discover Kenya's most trusted roofing manufacturer. Ruiru Mabati delivers 
              <strong className="text-ruiru-primary"> durable, beautiful, and affordable</strong> roofing 
              solutions for homes and businesses nationwide.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
              <Link 
                to="/contact" 
                className="group bg-ruiru-accent hover:bg-ruiru-red-dark text-white font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link 
                to="/products" 
                className="group bg-ruiru-primary hover:bg-ruiru-secondary text-white font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                View Products
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-ruiru-white/80 backdrop-blur-sm p-4 rounded-xl border border-ruiru-primary/20 shadow-lg">
                <Shield className="w-8 h-8 text-ruiru-primary mb-2" />
                <h3 className="font-bold text-ruiru-dark">15 Years Warranty</h3>
                <p className="text-sm text-ruiru-dark/70">Guaranteed quality</p>
              </div>
              <div className="bg-ruiru-white/80 backdrop-blur-sm p-4 rounded-xl border border-ruiru-primary/20 shadow-lg">
                <Award className="w-8 h-8 text-ruiru-accent mb-2" />
                <h3 className="font-bold text-ruiru-dark">KEBS Certified</h3>
                <p className="text-sm text-ruiru-dark/70">Quality assured</p>
              </div>
              <div className="bg-ruiru-white/80 backdrop-blur-sm p-4 rounded-xl border border-ruiru-primary/20 shadow-lg">
                <Truck className="w-8 h-8 text-ruiru-primary mb-2" />
                <h3 className="font-bold text-ruiru-dark">Free Delivery</h3>
                <p className="text-sm text-ruiru-dark/70">Within 72 hours</p>
              </div>
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">
            <div className="bg-gradient-to-br from-ruiru-primary to-ruiru-secondary p-8 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://ruirumabati.co.ke/images/2023/07/02/ruiru-slide2.jpg" 
                alt="Premium Roofing Products" 
                className="w-full h-80 object-cover rounded-2xl shadow-lg" 
              />
              <div className="absolute -bottom-4 -right-4 bg-ruiru-accent text-white p-6 rounded-2xl shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
