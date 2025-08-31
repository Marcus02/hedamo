'use client';

import { CheckCircle, Sparkles } from 'lucide-react';

interface FeaturesCardProps {
  features: string[];
}

export function FeaturesCard({ features }: FeaturesCardProps) {
  return (
    <div className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 rounded-3xl" />
      <div 
        className="absolute inset-0 bg-cover bg-center rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/1367192/pexels-photo-1367192.jpeg?auto=compress&cs=tinysrgb&w=800')"
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Key Features</h3>
            <p className="text-sm text-gray-600">What makes this special</p>
          </div>
        </div>

        <div className="space-y-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-4 rounded-2xl hover:bg-green-50/80 transition-all duration-500 group/card hover:shadow-md"
            >
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600 group-hover/card:scale-125 transition-transform duration-300" />
              </div>
              <span className="text-gray-700 font-medium group-hover/card:text-green-700 transition-colors duration-300">
                {feature}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-2xl border border-blue-100/50 backdrop-blur-sm">
          <p className="text-sm text-blue-700 font-medium">
            🌿 Sustainably produced with environmental responsibility
          </p>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-green-600/5 to-emerald-600/5" />
      </div>
    </div>
  );
}