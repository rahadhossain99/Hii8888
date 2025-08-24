
import React from 'react';

const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center my-16 text-center">
            <div className="relative w-16 h-16">
                <div className="absolute border-4 border-t-4 border-green-500 border-t-transparent rounded-full w-full h-full animate-spin"></div>
                <div className="absolute border-4 border-t-4 border-teal-500 border-t-transparent rounded-full w-full h-full animate-spin-slow opacity-75" style={{animationDelay: '0.1s'}}></div>
            </div>
            <p className="mt-6 text-lg text-gray-400">AI is thinking...</p>
            <p className="text-sm text-gray-500">Crafting the perfect human-like text.</p>
        </div>
    );
};

export default Loader;
