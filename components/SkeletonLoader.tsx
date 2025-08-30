import React from 'react';
import type { AspectRatio } from '../types';

interface SkeletonLoaderProps {
  aspectRatio: AspectRatio;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ aspectRatio }) => {
  const ratioClass = aspectRatio === '16:9' ? 'aspect-[16/9]' : 'aspect-[9/16]';
  
  return (
    <div className={`w-full ${ratioClass} bg-gray-700 rounded-xl overflow-hidden animate-pulse`}>
       <div className="w-full h-full bg-gray-700"></div>
    </div>
  );
};

export default SkeletonLoader;
