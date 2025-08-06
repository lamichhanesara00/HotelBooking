import React, { useState, useEffect } from "react";
import { ChevronRight, Mountain, Users, Award, MapPin, Heart, Star } from "lucide-react";

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { number: "15+", label: "Years of Hospitality", icon: Award },
    { number: "500+", label: "National & International Guests", icon: Users },
    { number: "24/7", label: "Guest Support", icon: Heart },
    { number: "4.8", label: "Guest Rating", icon: Star }
  ];

  const features = [
    {
      title: "Authentic Sherpa Culture",
      description: "Experience the genuine warmth and traditions of Sherpa hospitality, welcoming both Nepali and international guests with equal care and cultural richness.",
      gradient: "from-orange-400 to-pink-500"
    },
    {
      title: "Prime Thamel Location",
      description: "Perfectly positioned for national guests exploring Kathmandu and international visitors discovering Nepal's vibrant markets, restaurants, and cultural landmarks.",
      gradient: "from-blue-400 to-purple-500"
    },
    {
      title: "Inclusive Hospitality",
      description: "Contemporary amenities and thoughtful service designed to meet the diverse needs of local Nepali travelers and guests from around the world.",
      gradient: "from-green-400 to-blue-500"
    }
  ];

  return (
    <div className="font-sans text-gray-800 overflow-hidden">
      {/* Enhanced Hero Section */}
      <div
        className="relative h-[65vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/Abouts.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Enhanced overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float opacity-30"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 1}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}
            >
              <Mountain className="w-6 h-6 text-white/40" />
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide drop-shadow-2xl mb-4 bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            Welcoming National & International Guests with Authentic Sherpa Hospitality
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group cursor-pointer transform hover:scale-110 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-orange-400 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl group-hover:shadow-orange-500/50">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome Section - Enhanced */}
      <section className="relative py-24 px-6 md:px-20 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Enhanced Text Content */}
            <div className="space-y-8">
              <div>
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold rounded-full mb-4">
                  Our Story
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
                  Welcome to Hotel{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                    Sherpa Soul
                  </span>
                </h2>
              </div>

              <div className="space-y-6 text-lg leading-relaxed text-gray-600">
                <p className="relative pl-6">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full"></div>
                  Nestled in the heart of Thamel, Kathmandu, Hotel Sherpa Soul offers a
                  unique blend of cultural charm, comfort, and convenience for both national and international travelers
                  exploring the wonders of Nepal.
                </p>
                <p className="relative pl-6">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                  Whether you're a local guest discovering your own country's treasures or an international visitor
                  exploring Nepal's majestic landscapes and historic sites, our hotel serves as the perfect base
                  with warm hospitality and modern amenities.
                </p>
                <p className="relative pl-6">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
                  At Hotel Sherpa Soul, we proudly welcome guests from across Nepal and around the world,
                  sharing the authentic essence of Sherpa warmth in the capital's most vibrant
                  neighborhood.
                </p>
              </div>

              <div className="pt-4">
                <button className="group bg-gradient-to-r from-gray-800 to-gray-900 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <MapPin className="inline-block mr-2 w-5 h-5" />
                  Explore Our Location
                  <ChevronRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Enhanced Image with overlays */}
            <div className="relative">
              <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img
                  src="/About.jpg"
                  alt="Hotel Sherpa Soul View"
                  className="w-full h-full object-cover"
                />
                {/* Image overlay effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                    <h4 className="font-bold text-gray-800 mb-2">Experience Nepal</h4>
                    <p className="text-gray-600 text-sm">
                      Your gateway to Nepal's beauty - serving local explorers and global travelers
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-60 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                Sherpa Soul
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover what makes our hotel the perfect choice for your Kathmandu adventure
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 cursor-pointer transform hover:scale-105 hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-xl`}>
                    <Mountain className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Vision Section */}
      <section className="relative py-24 px-6 md:px-20 bg-gradient-to-br from-orange-50 to-pink-50 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-orange-200/30 to-pink-200/30 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-200/30 to-blue-200/30 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="mb-12">
            <div className="inline-block p-6 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mb-8 shadow-2xl">
              <Heart className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
              Our{" "}
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                Vision
              </span>
            </h2>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/20">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
              To be the most trusted and beloved hotel in Kathmandu — where every
              guest, whether from Nepal or abroad, experiences the harmony of{" "}
              <span className="font-semibold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                Sherpa hospitality
              </span>
              , cultural richness, and thoughtful comfort that bridges local warmth with international standards
              in the heart of the Himalayas.
            </p>
          </div>

          <div className="mt-12">
            <button className="group bg-gradient-to-r from-orange-500 to-pink-500 text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-orange-500/25 transform hover:scale-105 transition-all duration-300">
              Start Your Journey
              <ChevronRight className="inline-block ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}