
import React, { useState } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import ResultDisplay from './components/ResultDisplay';
import Footer from './components/Footer';
import Loader from './components/Loader';
import { humanizeText } from './services/geminiService';
import type { HumanizeResult } from './types';

const App: React.FC = () => {
    const [inputText, setInputText] = useState<string>('');
    const [result, setResult] = useState<HumanizeResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async () => {
        if (!inputText.trim()) {
            setError('Please enter some text to humanize.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const humanizedResult = await humanizeText(inputText);
            setResult(humanizedResult);
        } catch (err) {
            console.error(err);
            setError('An error occurred while communicating with the AI. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col">
            <div 
                className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10"
                style={{backgroundImage: 'url(https://picsum.photos/1920/1080?grayscale&blur=2)'}}
            ></div>
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center z-10">
                <div className="w-full max-w-4xl">
                    <TextInput 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />

                    {error && (
                        <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    {isLoading && <Loader />}

                    {result && !isLoading && (
                        <ResultDisplay 
                            originalText={inputText}
                            humanizedText={result.humanizedText}
                            changes={result.changes}
                        />
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
