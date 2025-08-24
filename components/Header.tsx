
import React from 'react';
import { BrainCircuitIcon } from './Icons';

const Header: React.FC = () => {
    return (
        <header className="py-6 px-4 z-20">
            <div className="container mx-auto flex flex-col items-center text-center">
                <div className="p-3 mb-4 bg-green-500/10 border border-green-400/30 rounded-full">
                    <BrainCircuitIcon className="w-10 h-10 text-green-400" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-300 via-teal-300 to-emerald-400">
                    AI Text Humanizer
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-gray-400">
                    Transform your text into authentic, engaging content that reads as if it were written by a human.
                </p>
            </div>
        </header>
    );
};

export default Header;
