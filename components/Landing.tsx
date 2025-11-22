import React from 'react';
import { Dices, Download } from 'lucide-react';

interface LandingProps {
  onRoll: () => void;
  installPrompt?: any;
  onInstall?: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onRoll, installPrompt, onInstall }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#EFEEEE] px-6 animate-in fade-in duration-500">
      <div className="w-full max-w-sm flex flex-col items-center text-center">
        
        <div className="mb-12">
            <h1 className="text-3xl font-bold text-gray-700 tracking-wider opacity-80">照片清理</h1>
        </div>

        {/* Relief Effect Dice Button - Smaller size, adjusted shadows, no rotation */}
        <button
          onClick={onRoll}
          className="group relative flex items-center justify-center w-40 h-40 bg-[#EFEEEE] rounded-[40px] shadow-[16px_16px_32px_#c5c5c5,-16px_-16px_32px_#ffffff] transition-all duration-300 hover:shadow-[20px_20px_40px_#c5c5c5,-20px_-20px_40px_#ffffff] active:scale-[0.96] active:shadow-[inset_8px_8px_16px_#c5c5c5,inset_-8px_-8px_16px_#ffffff]"
          aria-label="开始抽取"
        >
          {/* Icon styling - Removed rotation */}
          <div className="text-gray-500 transition-colors duration-300 group-hover:text-[#8daecf]">
            <Dices size={80} strokeWidth={1.2} />
          </div>
        </button>
        
        <p className="mt-16 text-gray-400 text-xs font-medium tracking-wide">
            从图库中选一组，我们将随机保留10张
        </p>

        {/* Install Button - Only shows if browser supports PWA install and event was captured */}
        {installPrompt && onInstall && (
           <button
            onClick={onInstall}
            className="mt-8 px-6 py-3 flex items-center gap-2 bg-[#EFEEEE] text-gray-600 font-medium rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] hover:shadow-[8px_8px_16px_#c5c5c5,-8px_-8px_16px_#ffffff] active:shadow-[inset_4px_4px_8px_#c5c5c5,inset_-4px_-4px_8px_#ffffff] transition-all duration-200"
          >
            <Download size={18} />
            <span>安装应用</span>
          </button>
        )}
      </div>
    </div>
  );
};