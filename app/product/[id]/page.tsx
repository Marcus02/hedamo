'use client';

import { use } from 'react';
import { products } from '@/app/data/products';
import { ProductHeader } from '@/app/components/ProductHeader';
import { NutritionCard } from '@/app/components/NutritionCard';
import { FeaturesCard } from '@/app/components/FeaturesCard';
import { TraceabilityCard } from '@/app/components/TraceabilityCard';
import { ReviewsCard } from '@/app/components/ReviewsCard';
import { SpecificationsCard } from '@/app/components/SpecificationsCard';
import { BackButton } from '@/app/components/BackButton';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BackButton />
        
        {/* Product Header */}
        <ProductHeader product={product} />

        {/* Cards Grid - Samsung Weather Inspired Layout */}
        <div className="grid gap-6 md:gap-8">
          {/* Main Information Row */}
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            <FeaturesCard features={product.features} />
            <NutritionCard nutrition={product.nutrition} />
          </div>

          {/* Secondary Information Row */}
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            <TraceabilityCard traceability={product.traceability} />
            <SpecificationsCard specifications={product.specifications} />
          </div>

          {/* Reviews Section - Full Width */}
          <div className="w-full">
            <ReviewsCard reviews={product.reviews} />
          </div>
        </div>
      </div>
    </div>
  );
}