import React, { useState, useCallback } from 'react';
import ImageDropzone from './components/ImageDropzone';
import AspectRatioSelector from './components/AspectRatioSelector';
import SkeletonLoader from './components/SkeletonLoader';
import { generateThumbnail } from './services/geminiService';
import type { AspectRatio, UploadedFile } from './types';

const App: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUploaded = useCallback((file: UploadedFile) => {
    setUploadedFile(file);
  }, []);

  const handleGenerateClick = async () => {
    if (!uploadedFile || !prompt.trim()) {
      setError("Please upload an image and enter a prompt.");
      return;
    }

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      const result = await generateThumbnail(
        uploadedFile.base64,
        uploadedFile.mimeType,
        prompt,
        aspectRatio
      );
      setGeneratedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const isGenerateDisabled = !uploadedFile || !prompt.trim() || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            AI Thumbnail Generator
          </h1>
          <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
            Create stunning, click-worthy thumbnails in seconds. Upload an image, describe your vision, and let AI do the rest.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls Panel */}
          <div className="bg-gray-800/50 p-6 rounded-2xl shadow-2xl space-y-6 flex flex-col backdrop-blur-sm border border-gray-700">
            <div className="space-y-2">
                <h2 className="text-lg font-semibold text-gray-200">1. Upload Image</h2>
                <ImageDropzone 
                    onFileUploaded={handleFileUploaded} 
                    uploadedFilePreview={uploadedFile?.preview || null} 
                />
            </div>
            
            <div className="space-y-2">
                <h2 className="text-lg font-semibold text-gray-200">2. Describe Your Thumbnail</h2>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A vibrant, futuristic city at night with neon lights..."
                    className="w-full h-28 p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-white placeholder-gray-400"
                />
            </div>

            <div className="space-y-2">
                <h2 className="text-lg font-semibold text-gray-200">3. Choose Aspect Ratio</h2>
                <AspectRatioSelector
                    selectedRatio={aspectRatio}
                    onRatioChange={(ratio) => setAspectRatio(ratio)}
                />
            </div>

            <button
                onClick={handleGenerateClick}
                disabled={isGenerateDisabled}
                className="w-full py-4 mt-auto text-lg font-semibold rounded-lg transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            >
              {isLoading ? 'Generating...' : 'Generate Thumbnail'}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-gray-800/50 p-6 rounded-2xl shadow-2xl flex flex-col justify-center items-center backdrop-blur-sm border border-gray-700 min-h-[400px] lg:min-h-0">
             {error && (
              <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
                <h3 className="font-bold">Error</h3>
                <p>{error}</p>
              </div>
            )}
            {!isLoading && !generatedImage && !error && (
              <div className="text-center text-gray-500">
                <p className="text-lg font-medium">Your generated thumbnail will appear here.</p>
              </div>
            )}
            {isLoading && <SkeletonLoader aspectRatio={aspectRatio} />}
            {generatedImage && (
                <div className="w-full">
                    <h2 className="text-xl font-semibold mb-4 text-center text-gray-200">Generation Complete!</h2>
                    <img
                        src={generatedImage}
                        alt="Generated thumbnail"
                        className="w-full rounded-xl shadow-2xl"
                    />
                </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
