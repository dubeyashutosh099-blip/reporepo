
import React from 'react';
import { Loader } from './Loader';
import { ImageIcon } from './IconComponents';

interface ImageViewerProps {
  title: string;
  imageSrc?: string | null;
  isLoading?: boolean;
  placeholderText: string;
  children?: React.ReactNode;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  title,
  imageSrc,
  isLoading = false,
  placeholderText,
  children
}) => {
  return (
    <div className="w-full aspect-square bg-gray-800 border-2 border-dashed border-gray-700 rounded-2xl flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 flex items-center justify-center">
        {isLoading && <Loader />}
        {!isLoading && !imageSrc && (
          <div className="text-center text-gray-500 flex flex-col items-center gap-4">
             <ImageIcon className="w-16 h-16" />
            <p className="font-medium">{placeholderText}</p>
            {children}
          </div>
        )}
        {imageSrc && !isLoading && (
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover rounded-xl"
          />
        )}
      </div>
       <div className="absolute top-2 left-2 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
        {title}
      </div>
    </div>
  );
};
