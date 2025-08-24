import React from 'react';
import { SparklesIcon } from './Icons';

interface TextInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onSubmit: () => void;
    isLoading: boolean;
}

const TextInput: React.FC<TextInputProps> = ({ value, onChange, onSubmit, isLoading }) => {
    return (
        <div className="w-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-black/20 p-6 transition-all duration-300 focus-within:border-green-500">
            <textarea
                value={value}
                onChange={onChange}
                placeholder="Paste your AI-generated text here and see the magic happen..."
                className="w-full h-48 p-4 bg-gray-900/70 border border-gray-600 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-green-500/50 text-gray-200 placeholder-gray-500 transition-all duration-300"
                disabled={isLoading}
            />
            <div className="mt-4 flex justify-end">
                <button
                    onClick={onSubmit}
                    disabled={isLoading || !value.trim()}
                    className="flex items-center justify-center px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-full shadow-lg hover:shadow-green-500/40 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Analyzing...
                        </>
                    ) : (
                        <>
                           <SparklesIcon className="w-5 h-5 mr-2" />
                            Humanize Text
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default TextInput;