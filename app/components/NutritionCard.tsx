'use client';

import { Apple, Zap, Heart } from 'lucide-react';

interface NutritionCardProps {
  nutrition: {
    calories: number;
    sugar: string;
    carbs: string;
    protein: string;
    fat: string;
    fiber: string;
    sodium: string;
  };
}

export function NutritionCard({ nutrition }: NutritionCardProps) {
  return (
    <div className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-orange-400/10 rounded-3xl" />
      <div 
        className="absolute inset-0 bg-cover bg-center rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800')"
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Apple className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Nutrition Facts</h3>
            <p className="text-sm text-gray-600">Per 100g serving</p>
          </div>
        </div>

        {/* Calories Highlight */}
        <div className="mb-6 p-4 bg-gradient-to-r from-amber-50/80 to-orange-50/80 rounded-2xl border border-amber-100/50">
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-700 mb-1">{nutrition.calories}</div>
            <div className="text-sm text-amber-600 font-medium">calories</div>
          </div>
        </div>

        {/* Nutrition Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/nutrition">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4 text-amber-600" />
              <span className="text-xs text-gray-600 font-medium">Carbs</span>
            </div>
            <div className="text-lg font-bold text-gray-900">{nutrition.carbs}</div>
          </div>

          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/nutrition">
            <div className="flex items-center space-x-2 mb-2">
              <Heart className="w-4 h-4 text-red-500" />
              <span className="text-xs text-gray-600 font-medium">Protein</span>
            </div>
            <div className="text-lg font-bold text-gray-900">{nutrition.protein}</div>
          </div>

          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/nutrition">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-4 h-4 bg-yellow-400 rounded-full" />
              <span className="text-xs text-gray-600 font-medium">Fat</span>
            </div>
            <div className="text-lg font-bold text-gray-900">{nutrition.fat}</div>
          </div>

          <div className="p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-300 group/nutrition">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-4 h-4 bg-green-400 rounded-full" />
              <span className="text-xs text-gray-600 font-medium">Fiber</span>
            </div>
            <div className="text-lg font-bold text-gray-900">{nutrition.fiber}</div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50/80 to-emerald-50/80 rounded-2xl border border-green-100/50 backdrop-blur-sm">
          <p className="text-sm text-green-700 font-medium">
            🍯 Natural sugars from pure honey - no artificial sweeteners
          </p>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-600/5 to-orange-600/5" />
      </div>
    </div>
  );
}