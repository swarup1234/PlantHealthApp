import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { DiagnosisResults } from './components/DiagnosisResults';
import { analyzePlantImage } from './services/geminiService';
import { PlantDiagnosis } from './types';
import { Leaf, Loader2 } from 'lucide-react';

export default function App() {
  const [diagnosis, setDiagnosis] = useState<PlantDiagnosis | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (base64: string, mimeType: string, fileUrl: string) => {
    setImageUrl(fileUrl);
    setDiagnosis(null);
    setError(null);
    setIsLoading(true);

    try {
      const result = await analyzePlantImage(base64, mimeType);
      setDiagnosis(result);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setDiagnosis(null);
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-600">
            <Leaf className="w-6 h-6" />
            <h1 className="text-xl font-bold tracking-tight">Plant Health Diagnostician</h1>
          </div>
          {diagnosis && (
            <button
              onClick={handleReset}
              className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              Analyze Another Plant
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!imageUrl ? (
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Is your plant feeling under the weather?
              </h2>
              <p className="text-lg text-slate-600 max-w-xl mx-auto">
                Upload a photo of your potted plant and our AI botanist will diagnose its health, detect issues, and provide actionable care recommendations.
              </p>
            </div>
            <ImageUploader onImageSelected={handleImageSelected} isLoading={isLoading} />
          </div>
        ) : (
          <div className="space-y-8">
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-24 space-y-4 animate-in fade-in duration-500">
                <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
                <p className="text-lg font-medium text-slate-600">Analyzing plant health...</p>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 text-rose-700 p-6 rounded-2xl text-center max-w-2xl mx-auto border border-rose-200">
                <p className="font-medium mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-lg font-medium transition-colors"
                >
                  Try Again
                </button>
              </div>
            )}

            {diagnosis && !isLoading && (
              <DiagnosisResults diagnosis={diagnosis} imageUrl={imageUrl} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
