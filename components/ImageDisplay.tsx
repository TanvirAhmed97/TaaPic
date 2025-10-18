
import React from 'react';
import { Loader } from './Loader';

interface ImageDisplayProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false }) => {
  return (
    <div className="bg-slate-800/50 rounded-2xl p-4 flex flex-col items-center justify-center aspect-square shadow-inner border border-slate-700">
      <h2 className="text-xl font-bold text-slate-300 mb-4">{title}</h2>
      <div className="relative w-full h-full flex items-center justify-center bg-slate-900 rounded-lg overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 z-10">
            <Loader />
            <p className="text-slate-400 mt-2">AI is creating magic...</p>
          </div>
        )}
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
        ) : (
          !isLoading && (
            <div className="text-center text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="mt-2">{title} image will appear here</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};
