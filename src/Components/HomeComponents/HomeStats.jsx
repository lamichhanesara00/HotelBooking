import React from "react";
import { Star, MapPin, Users, Award, Coffee } from "lucide-react";
export default function HomeStats() {
  return (
    <div>
      <section className=" py-12">
        <div className="container mx-auto px-8 lg:px-12">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* TripAdvisor Rating */}
            <div className=" transition-all duration-300">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <div className="flex justify-center items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-green-500 text-green-500"
                      />
                    ))}
                  </div>
                  <div className="text-3xl font-bold text-gray-800">4.8</div>
                  <div className="text-sm text-gray-600 font-medium">
                    TripAdvisor
                  </div>
                  <div className="text-xs text-gray-500">500+ Reviews</div>
                </div>
              </div>
            </div>

            {/* Google Reviews */}
            <div className=" transition-all duration-300">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Star className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <div className="flex justify-center items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-blue-500 text-blue-500"
                      />
                    ))}
                  </div>
                  <div className="text-3xl font-bold text-gray-800">4.9</div>
                  <div className="text-sm text-gray-600 font-medium">
                    Google
                  </div>
                  <div className="text-xs text-gray-500">600+ Reviews</div>
                </div>
              </div>
            </div>

            {/* Happy Guests */}
            <div className=" transition-all duration-300">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-orange-600" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-800">15K+</div>
                  <div className="text-sm text-gray-600 font-medium">
                    Happy Guests
                  </div>
                  <div className="text-xs text-gray-500">Since 2018</div>
                </div>
              </div>
            </div>

            {/* Years of Excellence */}
            <div className=" transition-all duration-300">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <Coffee className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-800">6+</div>
                  <div className="text-sm text-gray-600 font-medium">Years</div>
                  <div className="text-xs text-gray-500">Of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
