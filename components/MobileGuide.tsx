import React from 'react';
import { Smartphone } from 'lucide-react';

interface MobileGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileGuide: React.FC<MobileGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xs bg-white/95 backdrop-blur-2xl rounded-[24px] shadow-2xl border border-white/40 overflow-hidden">
        
        <div className="flex flex-col items-center text-center p-6">
          <div className="w-16 h-16 mb-5 bg-blue-50 rounded-full flex items-center justify-center text-[#007AFF]">
            <Smartphone size={32} strokeWidth={1.5} />
          </div>
          
          <h3 className="text-[19px] font-semibold text-gray-900 mb-2">如何随机抽取？</h3>
          <p className="text-gray-500 text-[15px] leading-relaxed mb-6 px-2">
            为了随机挑选照片，我们需要您先手动选择一批照片作为“卡池”。
          </p>

          <div className="bg-[#F2F2F7] rounded-xl p-5 w-full text-left mb-6 border border-gray-100">
            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#007AFF] text-white flex items-center justify-center text-[12px] font-bold mt-0.5">1</span>
                <span className="text-[14px] text-gray-700 leading-tight">点击 <span className="font-semibold text-black">骰子</span> 图标。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#007AFF] text-white flex items-center justify-center text-[12px] font-bold mt-0.5">2</span>
                <span className="text-[14px] text-gray-700 leading-tight">选择 <span className="font-semibold text-black">照片图库</span>。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#007AFF] text-white flex items-center justify-center text-[12px] font-bold mt-0.5">3</span>
                <span className="text-[14px] text-gray-700 leading-tight">选择整个相册或多张照片。<span className="text-[#007AFF] font-medium">我们会自动从中随机保留 10 张。</span></span>
              </li>
            </ol>
          </div>

          <button 
            onClick={onClose}
            className="w-full py-3.5 bg-[#007AFF] active:bg-[#0062cc] text-white font-semibold text-[17px] rounded-xl transition-colors shadow-sm"
          >
            明白了
          </button>
        </div>
      </div>
    </div>
  );
};