'use client';

import { MapPin, Calendar, User, Award, TrendingUp } from 'lucide-react';

interface TraceabilityCardProps {
  traceability: {
    origin: string;
    harvestDate: string;
    beekeeper: string;
    certifications: string[];
    sustainabilityScore: number;
  };
}

export function TraceabilityCard({ traceability }: TraceabilityCardProps) {
  return (
    <div className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-3xl" />
      <div 
        className="absolute inset-0 bg-cover bg-center rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/1367192/pexels-photo-1367192.jpeg?auto=compress&cs=tinysrgb&w=800')"
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Traceability</h3>
            <p className="text-sm text-gray-600">From farm to table</p>
          </div>
        </div>

        {/* Sustainability Score */}
        <div className="mb-6 p-4 bg-gradient-to-r from-green-50/80 to-emerald-50/80 rounded-2xl border border-green-100/50">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-green-600 font-medium mb-1">Sustainability Score</div>
              <div className="text-2xl font-bold text-green-700">{traceability.sustainabilityScore}/100</div>
            </div>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Traceability Details */}
        <div className="space-y-4">
          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/detail">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600 font-medium">Origin</div>
                <div className="font-semibold text-gray-900">{traceability.origin}</div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/detail">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-purple-600" />
              <div>
                <div className="text-sm text-gray-600 font-medium">Harvest Date</div>
                <div className="font-semibold text-gray-900">{traceability.harvestDate}</div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/detail">
            <div className="flex items-center space-x-3">
              <User className="w-5 h-5 text-indigo-600" />
              <div>
                <div className="text-sm text-gray-600 font-medium">Beekeeper</div>
                <div className="font-semibold text-gray-900">{traceability.beekeeper}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-6 p-4 bg-gradient-to-r from-amber-50/80 to-orange-50/80 rounded-2xl border border-amber-100/50 backdrop-blur-sm">
          <div className="flex items-center space-x-2 mb-3">
            <Award className="w-5 h-5 text-amber-600" />
            <span className="text-sm font-medium text-amber-700">Certifications</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {traceability.certifications.map((cert, index) => (
              <span
                key={index}
                className="bg-white/80 text-amber-700 px-3 py-1 rounded-lg text-xs font-medium border border-amber-200"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-600/5 to-indigo-600/5" />
      </div>
    </div>
  );
}