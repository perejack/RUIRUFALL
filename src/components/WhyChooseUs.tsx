const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-ruiru-light to-ruiru-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-72 h-72 bg-ruiru-primary rounded-full -translate-y-36 -translate-x-36"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-ruiru-accent rounded-full translate-y-48 translate-x-48"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-ruiru-primary/10 text-ruiru-primary px-6 py-3 rounded-full mb-6 border border-ruiru-primary/20">
            <span className="text-sm font-bold uppercase tracking-wider">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-ruiru-dark mb-6">
            Why <span className="text-ruiru-primary">Ruiru</span> <span className="text-ruiru-accent">Mabati?</span>
          </h2>
          <p className="text-xl text-ruiru-dark/70 max-w-3xl mx-auto">
            Kenya's most trusted roofing manufacturer with over 15 years of excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Why Choose Us */}
          <div className="space-y-8">
            <div className="bg-ruiru-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-ruiru-primary/10">
              <div className="flex items-start space-x-4">
                <div className="bg-ruiru-primary p-3 rounded-xl shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-ruiru-dark mb-3">Premium Quality Guarantee</h3>
                  <p className="text-ruiru-dark/70 leading-relaxed">
                    Our products feature the KEBS Diamond Mark of Quality, ensuring rustproof, 
                    weather-resistant materials suitable for all Kenyan atmospheric conditions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-ruiru-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-ruiru-accent/10">
              <div className="flex items-start space-x-4">
                <div className="bg-ruiru-accent p-3 rounded-xl shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-ruiru-dark mb-3">15-Year Warranty</h3>
                  <p className="text-ruiru-dark/70 leading-relaxed">
                    We stand behind our products with an industry-leading 15-year warranty, 
                    giving you peace of mind and long-term value for your investment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Benefits */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-ruiru-primary to-ruiru-secondary p-8 rounded-2xl shadow-2xl text-white">
              <h3 className="text-3xl font-bold mb-8 text-center">Benefits of Ruiru Mabati</h3>
              <div className="space-y-6">
                {[
                  { icon: "🛡️", title: "Rustproof & Weather-Resistant", desc: "Built to withstand Kenya's diverse climate" },
                  { icon: "⭐", title: "KEBS Diamond Mark Quality", desc: "Certified excellence you can trust" },
                  { icon: "🎨", title: "Wide Variety of Options", desc: "Multiple profiles and colors available" },
                  { icon: "🏆", title: "15-Year Warranty", desc: "Long-term protection guarantee" },
                  { icon: "🚚", title: "Free Delivery Service", desc: "Delivered to your doorstep within 72 hours" }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="text-2xl bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition-colors duration-300">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                      <p className="text-white/80 text-sm">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-ruiru-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-ruiru-primary/10 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-ruiru-dark mb-4">
              Ready to Experience the Ruiru Difference?
            </h3>
            <p className="text-ruiru-dark/70 mb-6">
              Join thousands of satisfied customers across Kenya who trust Ruiru Mabati for their roofing needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-ruiru-accent hover:bg-ruiru-red-dark text-white font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Get Free Quote
              </button>
              <button className="bg-ruiru-primary hover:bg-ruiru-secondary text-white font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                View Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
