import React from 'react';
import { X } from 'lucide-react';
import { Photo } from '../types';

interface PhotoGridProps {
  photos: Photo[];
  onDelete: (id: string) => void;
}

export const PhotoGrid: React.FC<PhotoGridProps> = ({ photos, onDelete }) => {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 rounded-3xl bg-[#EFEEEE] shadow-[inset_6px_6px_12px_#c5c5c5,inset_-6px_-6px_12px_#ffffff]">
        <div className="text-gray-400 mb-2 font-medium">未选择照片</div>
        <div className="text-sm text-gray-500">点击“重抽”以重新选择</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {photos.map((photo) => (
        <div 
          key={photo.id} 
          className="group relative p-3 bg-[#EFEEEE] rounded-3xl shadow-[8px_8px_16px_#c5c5c5,-8px_-8px_16px_#ffffff]"
        >
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)]">
            <img 
              src={photo.previewUrl} 
              alt="User selection" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Neumorphic Delete Button */}
          <div className="absolute -top-2 -right-2">
             <button 
              onClick={() => onDelete(photo.id)}
              className="w-10 h-10 flex items-center justify-center bg-[#EFEEEE] text-gray-400 rounded-full shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff] hover:text-red-500 active:shadow-[inset_2px_2px_4px_#c5c5c5,inset_-2px_-2px_4px_#ffffff] transition-all duration-200"
              title="删除照片"
            >
              <X size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};