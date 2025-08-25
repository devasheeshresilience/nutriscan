
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { NutritionData } from '../types';
import { extractNutritionFromImage } from '../services/geminiService';
import { CameraIcon, BackIcon, SwitchCameraIcon } from './icons/Icons';

interface CameraScannerProps {
  onScanComplete: (data: NutritionData) => void;
  onCancel: () => void;
}

const CameraScanner: React.FC<CameraScannerProps> = ({ onScanComplete, onCancel }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const startCamera = useCallback(async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facingMode },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Could not access camera. Please check permissions.");
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setIsLoading(true);
    setError(null);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);

    const base64Image = canvas.toDataURL('image/jpeg').split(',')[1];

    try {
      const data = await extractNutritionFromImage(base64Image);
      onScanComplete(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFacingMode = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="relative w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-lg">
      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
      <canvas ref={canvasRef} className="hidden" />
      
      {isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center text-white z-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
          <p className="text-lg font-semibold">Analyzing Label...</p>
        </div>
      )}
      
      {error && (
        <div className="absolute bottom-20 left-4 right-4 bg-red-500 text-white p-3 rounded-lg text-center z-20">
          {error}
        </div>
      )}

      <div className="absolute top-4 left-4 z-10">
        <button onClick={onCancel} className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 transition">
          <BackIcon />
        </button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10">
        <button onClick={toggleFacingMode} className="p-3 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 transition">
            <SwitchCameraIcon />
        </button>
        <button onClick={handleCapture} disabled={isLoading} className="p-4 bg-white rounded-full text-indigo-600 shadow-xl transform hover:scale-110 transition disabled:opacity-50">
          <CameraIcon />
        </button>
        <div className="w-12 h-12"></div> {/* Spacer */}
      </div>
    </div>
  );
};

export default CameraScanner;
