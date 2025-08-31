'use client';

import { Star, MessageCircle, ThumbsUp, User } from 'lucide-react';

interface ReviewsCardProps {
  reviews: Array<{
    id: number;
    name: string;
    rating: number;
    comment: string;
    date: string;
    verified: boolean;
  }>;
}

export function ReviewsCard({ reviews }: ReviewsCardProps) {
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  return (
    <div className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-orange-400/10 rounded-3xl" />
      <div 
        className="absolute inset-0 bg-cover bg-center rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800')"
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Customer Reviews</h3>
            <p className="text-sm text-gray-600">What our customers say</p>
          </div>
        </div>

        {/* Overall Rating */}
        <div className="mb-6 p-6 bg-gradient-to-r from-yellow-50/80 to-orange-50/80 rounded-2xl border border-yellow-100/50">
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-700 mb-2">{averageRating.toFixed(1)}</div>
              <div className="flex items-center justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(averageRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-yellow-600 font-medium">Based on {totalReviews} reviews</div>
            </div>
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
              <ThumbsUp className="w-10 h-10 text-yellow-600" />
            </div>
          </div>
        </div>

        {/* Individual Reviews */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 group/review hover:shadow-md"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-900">{review.name}</span>
                      {review.verified && (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2 leading-relaxed">{review.comment}</p>
                  <div className="text-sm text-gray-500">{review.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Review Summary */}
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50/80 to-emerald-50/80 rounded-2xl border border-green-100/50 backdrop-blur-sm">
          <p className="text-sm text-green-700 font-medium">
            💬 Join our community of satisfied customers and share your experience!
          </p>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-600/5 to-orange-600/5" />
      </div>
    </div>
  );
}