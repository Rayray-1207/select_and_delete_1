import React, { useState, useRef, useEffect } from 'react';
import { Trash2, ArrowLeft, RefreshCw } from 'lucide-react';
import { Photo } from './types';
import { Button } from './components/Button';
import { PhotoGrid } from './components/PhotoGrid';
import { MobileGuide } from './components/MobileGuide';
import { Landing } from './components/Landing';
import { fileToBase64 } from './services/geminiService';

const TARGET_PHOTOS = 10;

// Type definition for the PWA install event
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // PWA Install Prompt Listener
  useEffect(() => {
    const handler = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      } else {
        console.log('User dismissed the install prompt');
      }
      setInstallPrompt(null);
    });
  };

  // Cleanup object URLs
  useEffect(() => {
    return () => {
      photos.forEach(p => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const shuffleAndPick = (files: File[], count: number): File[] => {
    const array = [...files];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array.slice(0, count);
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const allFiles = Array.from(files) as File[];
    const selectedFiles = shuffleAndPick(allFiles, TARGET_PHOTOS);
    
    const processedPhotos: Photo[] = [];

    for (const file of selectedFiles) {
        const previewUrl = URL.createObjectURL(file);
        const base64 = await fileToBase64(file);
        processedPhotos.push({
            id: crypto.randomUUID(),
            file,
            previewUrl,
            base64
        });
    }

    setPhotos((prev) => {
        prev.forEach(p => URL.revokeObjectURL(p.previewUrl));
        return processedPhotos;
    });
    
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleDelete = (id: string) => {
    setPhotos(prev => {
        const photoToDelete = prev.find(p => p.id === id);
        if (photoToDelete) {
            URL.revokeObjectURL(photoToDelete.previewUrl);
        }
        return prev.filter(p => p.id !== id);
    });
  };

  const handleClearAll = () => {
    photos.forEach(p => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // If no photos, show Landing
  if (photos.length === 0) {
    return (
      <>
        <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileSelect}
            multiple 
            accept="image/*" 
            className="hidden"
        />
        <Landing 
            onRoll={() => {
                triggerFileInput();
            }} 
            installPrompt={installPrompt}
            onInstall={handleInstallClick}
        />
        <div className="fixed bottom-8 left-0 right-0 flex justify-center">
             <button 
                onClick={() => setIsGuideOpen(true)} 
                className="px-4 py-2 text-gray-400 text-sm hover:text-gray-600 transition-colors"
            >
                使用说明
            </button>
        </div>
        <MobileGuide isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      </>
    );
  }

  // Main App View
  return (
    <div className="min-h-screen pb-24 md:pb-20 bg-[#EFEEEE]">
      <MobileGuide isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />

      {/* Neumorphic Header - Soft surface, no border */}
      <header className="sticky top-0 z-30 bg-[#EFEEEE] shadow-[0_4px_12px_-2px_rgba(0,0,0,0.05)]">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
            <Button 
                variant="icon" 
                onClick={handleClearAll}
                title="返回"
                className="!w-10 !h-10"
            >
                <ArrowLeft size={20} />
            </Button>
            
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-lg text-gray-700">
                    剩余 {photos.length} 张
                </h1>
            </div>
            
            <Button 
                variant="icon" 
                onClick={triggerFileInput}
                title="重抽"
                className="!w-10 !h-10"
            >
                <RefreshCw size={18} />
            </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileSelect}
            multiple 
            accept="image/*" 
            className="hidden"
        />

        {/* Controls Row */}
        <div className="flex items-center justify-end mb-8">
             <Button 
                variant="danger"
                onClick={handleClearAll}
                icon={<Trash2 size={18} />}
            >
                清空全部
            </Button>
        </div>

        {/* Grid */}
        <PhotoGrid photos={photos} onDelete={handleDelete} />

      </main>
    </div>
  );
}