import React, { useState, useMemo } from 'react';
import type { ChangeDetail } from '../types';
import { ArrowRightIcon, CheckCircleIcon, DocumentTextIcon, ClipboardIcon, EyeIcon } from './Icons';

interface ResultDisplayProps {
    originalText: string;
    humanizedText: string;
    changes: ChangeDetail[];
}

const ChangeCard: React.FC<{ change: ChangeDetail }> = ({ change }) => (
    <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700">
        <p className="text-sm text-gray-400 line-through">{change.original}</p>
        <div className="flex items-center my-2">
            <ArrowRightIcon className="w-4 h-4 text-green-400 mr-2" />
            <p className="text-md text-green-300">{change.changedTo}</p>
        </div>
        <p className="text-xs text-gray-500 italic">Reason: {change.reason}</p>
    </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ humanizedText, changes }) => {
    const [copyText, setCopyText] = useState('Copy');
    const [showHighlights, setShowHighlights] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(humanizedText);
        setCopyText('Copied!');
        setTimeout(() => setCopyText('Copy'), 2000);
    };

    const escapeRegExp = (string: string) => {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    };

    const highlightedHtml = useMemo(() => {
        if (!showHighlights) return null;
        
        let highlighted = humanizedText;
        const sortedChanges = [...changes].sort((a, b) => b.changedTo.length - a.changedTo.length);
        
        sortedChanges.forEach(change => {
            if (change.changedTo.trim()) {
                 const regex = new RegExp(escapeRegExp(change.changedTo), 'g');
                 highlighted = highlighted.replace(regex, `<mark class="bg-green-500/20 text-green-200 px-1 py-0.5 rounded">${change.changedTo}</mark>`);
            }
        });
        return { __html: highlighted.replace(/\n/g, '<br />') };
    }, [humanizedText, changes, showHighlights]);


    return (
        <div className="mt-12 w-full animate-fade-in">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-black/20 p-6 md:p-8">
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-green-400 flex items-center mb-3 sm:mb-0">
                            <CheckCircleIcon className="w-8 h-8 mr-3" />
                            Humanized Result
                        </h2>
                        <div className="flex items-center space-x-2 flex-shrink-0">
                            <button 
                                onClick={() => setShowHighlights(!showHighlights)} 
                                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${showHighlights ? 'bg-teal-500/20 text-teal-300' : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'}`}
                                aria-pressed={showHighlights}
                            >
                                <EyeIcon className="w-5 h-5 mr-2" />
                                {showHighlights ? 'Hide Changes' : 'Highlight Changes'}
                            </button>
                            <button 
                                onClick={handleCopy} 
                                className="flex items-center px-3 py-2 text-sm font-medium rounded-md bg-gray-700/50 text-gray-300 hover:bg-gray-700 transition-colors duration-200 w-[90px] justify-center"
                            >
                                <ClipboardIcon className="w-5 h-5 mr-2" />
                                {copyText}
                            </button>
                        </div>
                    </div>
                    <div className="p-4 bg-gray-900/70 border border-gray-600 rounded-lg min-h-[150px]">
                        {showHighlights && highlightedHtml ? (
                            <div className="text-gray-200 leading-relaxed" dangerouslySetInnerHTML={highlightedHtml} />
                        ) : (
                            <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{humanizedText}</p>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="text-xl md:text-2xl font-bold text-teal-300 flex items-center mb-4">
                        <DocumentTextIcon className="w-7 h-7 mr-3" />
                        Summary of Changes
                    </h3>
                    {changes.length > 0 ? (
                        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                            {changes.map((change, index) => (
                                <ChangeCard key={index} change={change} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400">No significant changes were needed. The original text was already quite good!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResultDisplay;