'use client';

import React from 'react';
import Image from 'next/image';
import { Product } from '@/types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Content */}
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 text-center mb-4">Product Details</h2>
            
            {/* Image */}
            <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden mb-4">
              <Image
                src={product.image || '/images/placeholder.png'}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                }}
              />
            </div>

            {/* Product Info */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
            <p className="text-gray-600 mb-4">{product.description}</p>
            
            <p className="text-lg mb-2">
              <span className="text-gray-600">Price: </span>
              <span className="font-bold text-gray-800">${product.price.toFixed(2)}</span>
            </p>
            
            <p className="text-lg mb-6">
              <span className="text-gray-600">Availability: </span>
              <span className={`font-semibold ${product.inStock ? 'text-primary' : 'text-red-500'}`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                className={`flex-1 py-3 px-4 rounded-md text-white font-medium transition-colors duration-200 ${
                  product.inStock 
                    ? 'bg-primary hover:bg-primary-dark' 
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
                disabled={!product.inStock}
              >
                Add to Cart
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
