'use client';

import { ArrowLeft, Home } from 'lucide-react';
import Link from 'next/link';

export function BackButton() {
  return (
    <div className="mb-6">
      <Link href="/">
        <button className="group flex items-center space-x-3 bg-white/80 backdrop-blur-sm hover:bg-white text-gray-700 hover:text-green-700 px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border border-gray-200 hover:border-green-200">
          <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Products</span>
          <Home className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
        </button>
      </Link>
    </div>
  );
}