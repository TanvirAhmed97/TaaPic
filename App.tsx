
import React, 'react';
import { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ImageDisplay } from './components/ImageDisplay';
import { Loader } from './components/Loader';
import { editImageWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setOriginalImage(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setEditedImageUrl(null);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!originalImage || !prompt) {
      setError('Please upload an image and provide an editing prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImageUrl(null);

    try {
      const generatedImageBase64 = await editImageWithGemini(originalImage, prompt);
      if (generatedImageBase64) {
        setEditedImageUrl(`data:image/png;base64,${generatedImageBase64}`);
      } else {
        throw new Error('The AI model did not return an image. Please try a different prompt.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(errorMessage);
      setError(`Failed to generate image. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const canGenerate = originalImage && prompt.trim().length > 0 && !isLoading;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 lg:p-8 font-sans">
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
            AI Photo Editor
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            Powered by Gemini (Nano Banana)
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column */}
          <aside className="lg:col-span-4 bg-slate-800/50 rounded-2xl p-6 shadow-2xl border border-slate-700">
            <div className="space-y-6">
              <div>
                <label className="text-lg font-semibold text-sky-300 mb-2 block">1. Upload Image</label>
                <ImageUpload onImageUpload={handleImageUpload} />
              </div>
              <div>
                <label htmlFor="prompt-input" className="text-lg font-semibold text-sky-300 mb-2 block">2. Describe Your Edit</label>
                <textarea
                  id="prompt-input"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., 'Make the sky a vibrant sunset' or 'Add a cute cat wearing sunglasses'"
                  className="w-full h-32 p-3 bg-slate-900 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors placeholder-slate-500"
                  rows={4}
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={!canGenerate}
                className={`w-full py-3 px-4 text-lg font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2
                  ${canGenerate 
                    ? 'bg-sky-600 hover:bg-sky-500 shadow-lg shadow-sky-600/30 transform hover:-translate-y-1' 
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
              >
                {isLoading ? (
                  <>
                    <Loader />
                    Generating...
                  </>
                ) : (
                  <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Generate Image
                  </>
                )}
              </button>
            </div>
            {error && (
              <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg">
                <p className="font-semibold">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            )}
          </aside>

          {/* Image Display Area */}
          <section className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <ImageDisplay title="Original" imageUrl={originalImageUrl} />
            <ImageDisplay title="Edited" imageUrl={editedImageUrl} isLoading={isLoading} />
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
