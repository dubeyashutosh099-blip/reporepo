
import React, { useState, useCallback } from 'react';
import { UploadedImage } from './types';
import { generatePortrait } from './services/geminiService';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageViewer } from './components/ImageViewer';
import { SparklesIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<UploadedImage | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const prompt = "A hyper-realistic close-up portrait of the person in the uploaded photo as a confident model in a moody, editorial setup. Their face is lit with contrasting amber and blue light, highlighting sharp features, textured skin, and a piercing gaze. They wear a dark velvet jacket, slightly open at the collar, with a subtle chain visible. The background is a deep charcoal haze with soft flares and fog, evoking luxury and cinematic elegance.";

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage({
        file,
        base64: reader.result as string,
      });
      setGeneratedImage(null);
      setError(null);
    };
    reader.onerror = () => {
      setError("Failed to read the image file. Please try another one.");
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const generated = await generatePortrait(originalImage.base64, originalImage.file.type, prompt);
      setGeneratedImage(generated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <Header />
      <main className="w-full max-w-7xl flex flex-col items-center flex-grow">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Left Column: Upload & Original Image */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-center text-cyan-400">1. Your Photo</h2>
            <ImageViewer
              title="Original"
              imageSrc={originalImage?.base64}
              placeholderText="Upload an image to begin"
            >
              {!originalImage && <ImageUploader onImageUpload={handleImageUpload} disabled={isLoading} />}
            </ImageViewer>
            {originalImage && (
                <div className="mt-4 flex justify-center">
                    <ImageUploader onImageUpload={handleImageUpload} disabled={isLoading} />
                </div>
            )}
          </div>

          {/* Right Column: Prompt & Generated Image */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-center text-purple-400">2. AI Portrait</h2>
            <ImageViewer
              title="Generated"
              imageSrc={generatedImage}
              isLoading={isLoading}
              placeholderText="Your generated portrait will appear here"
            />
          </div>
        </div>

        {/* Prompt and Generate Button Section */}
        {originalImage && (
          <div className="w-full max-w-4xl mt-10 bg-gray-800/50 rounded-2xl p-6 border border-gray-700 backdrop-blur-sm">
            <p className="text-gray-300 italic text-center">
              <span className="font-semibold text-gray-200">Using Prompt:</span> "{prompt}"
            </p>
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleGenerateClick}
                disabled={isLoading || !originalImage}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
              >
                <SparklesIcon className="w-6 h-6" />
                {isLoading ? 'Generating...' : 'Generate Portrait'}
              </button>
            </div>
          </div>
        )}
        
        {error && (
            <div className="mt-6 w-full max-w-4xl bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
                <p><span className="font-bold">Error:</span> {error}</p>
            </div>
        )}
      </main>
      <footer className="w-full text-center p-4 mt-8 text-gray-500 text-sm">
        <p>Powered by Google Gemini. For demonstration purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
