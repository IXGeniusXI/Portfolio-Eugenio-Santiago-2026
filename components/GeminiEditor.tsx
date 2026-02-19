
import React, { useState, useCallback } from 'react';
import { geminiService } from '../services/geminiService';
import { Button } from './Button';

interface GeminiEditorProps {
  darkMode?: boolean;
}

export const GeminiEditor: React.FC<GeminiEditorProps> = ({ darkMode }) => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const borderColor = darkMode ? 'border-white' : 'border-black';

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }, []);

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setIsProcessing(true);
    setError(null);
    try {
      const edited = await geminiService.editImage(image, prompt);
      if (edited) {
        setImage(edited);
      } else {
        setError("AI failed to process. Check if the prompt is appropriate.");
      }
    } catch (err) {
      setError("An error occurred during AI processing.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col max-w-4xl mx-auto">
      <div className={`border-b ${borderColor} pb-4 mb-8`}>
        <h2 className="text-2xl font-bold uppercase tracking-tighter">GEMINI ART EDITOR</h2>
        <p className="text-[10px] uppercase opacity-60">TRANSFORM IMAGES USING GOOGLE AI</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 flex-grow overflow-y-auto pr-4">
        <div className="space-y-6">
          <div 
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`relative border-2 border-dashed transition-all duration-300 p-1 aspect-square flex flex-col items-center justify-center cursor-pointer group
              ${isDragging 
                ? (darkMode ? 'border-white bg-white/10 scale-[0.98]' : 'border-black bg-gray-100 scale-[0.98]')
                : `${darkMode ? 'border-white/20 hover:border-white' : 'border-black/20 hover:border-black'}`
              }
            `}
            onClick={() => document.getElementById('fileInput')?.click()}
          >
            {image ? (
              <img src={image} className="w-full h-full object-contain" alt="Target for editing" />
            ) : (
              <div className="text-center p-8">
                <div className="mb-4 opacity-20 group-hover:opacity-40 transition-opacity">
                   <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="M21 15l-5-5L5 21" />
                   </svg>
                </div>
                <p className="text-[10px] uppercase font-bold tracking-widest leading-relaxed">
                  DRAG IMAGE HERE<br/>
                  <span className="opacity-40 font-normal">OR CLICK TO UPLOAD</span>
                </p>
              </div>
            )}
            
            {isDragging && (
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center pointer-events-none">
                <p className={`text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-2 border shadow-2xl ${
                  darkMode ? 'bg-[#0a0a0a] border-white' : 'bg-white border-black'
                }`}>DROP NOW</p>
              </div>
            )}
          </div>
          
          <input 
            id="fileInput"
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
            className="hidden"
          />
        </div>

        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">MODIFICATION PROMPT</label>
            <textarea 
              className={`w-full h-40 p-5 border ${borderColor} bg-transparent focus:outline-none text-xs leading-relaxed uppercase placeholder:opacity-30 ${
                darkMode ? 'focus:bg-white/5' : 'focus:bg-gray-50'
              }`}
              placeholder="E.G., 'ADD A RETRO GLITCH EFFECT' OR 'CONVERT TO A MINIMALIST CHARCOAL SKETCH'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <Button 
            darkMode={darkMode}
            className="w-full py-5 text-[11px]" 
            onClick={handleEdit} 
            disabled={isProcessing || !image || !prompt}
          >
            {isProcessing ? 'GENERATING...' : 'APPLY AI TRANSFORMATION'}
          </Button>

          {error && (
            <div className="p-4 border border-red-500/50 bg-red-50/5 text-red-500">
               <p className="text-[9px] font-bold uppercase tracking-widest">{error}</p>
            </div>
          )}

          <div className={`mt-8 border-t ${darkMode ? 'border-white/10' : 'border-black/10'} pt-6`}>
            <h3 className="text-[10px] font-bold uppercase mb-4 tracking-[0.2em]">PROTOCOL</h3>
            <ul className="text-[9px] space-y-3 list-none pl-0 opacity-50 uppercase tracking-tight">
              <li className="flex gap-3"><span>01</span> <span>UPLOAD SOURCE ASSET VIA DRAG OR SELECTION.</span></li>
              <li className="flex gap-3"><span>02</span> <span>DEFINE TRANSFORMATION PARAMETERS IN TEXT.</span></li>
              <li className="flex gap-3"><span>03</span> <span>GEMINI 2.5 FLASH IMAGE PROCESSING INITIALIZED.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
