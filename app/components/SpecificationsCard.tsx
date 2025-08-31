'use client';

import { Package, Clock, Database, Box } from 'lucide-react';

interface SpecificationsCardProps {
  specifications: {
    weight: string;
    shelf_life: string;
    storage: string;
    packaging: string;
  };
}

export function SpecificationsCard({ specifications }: SpecificationsCardProps) {
  return (
    <div className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-3xl" />
      <div 
        className="absolute inset-0 bg-cover bg-center rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/6812540/pexels-photo-6812540.jpeg?auto=compress&cs=tinysrgb&w=800')"
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Specifications</h3>
            <p className="text-sm text-gray-600">Product details & care</p>
          </div>
        </div>

        {/* Specifications Grid */}
        <div className="space-y-4">
          <div className="p-4 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 group/spec hover:shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Box className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-600 font-medium">Weight</div>
                <div className="font-semibold text-gray-900">{specifications.weight}</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 group/spec hover:shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-pink-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-600 font-medium">Shelf Life</div>
                <div className="font-semibold text-gray-900">{specifications.shelf_life}</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 group/spec hover:shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Database className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-600 font-medium">Storage</div>
                <div className="font-semibold text-gray-900">{specifications.storage}</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 group/spec hover:shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-600 font-medium">Packaging</div>
                <div className="font-semibold text-gray-900">{specifications.packaging}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Care Instructions */}
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50/80 to-pink-50/80 rounded-2xl border border-purple-100/50 backdrop-blur-sm">
          <p className="text-sm text-purple-700 font-medium">
            📦 Premium packaging designed for freshness and sustainability
          </p>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-600/5 to-pink-600/5" />
      </div>
    </div>
  );
}