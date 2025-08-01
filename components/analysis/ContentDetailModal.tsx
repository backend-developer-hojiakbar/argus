
import React, { useState, useEffect, useCallback } from 'react';
import { CollectedContent, GeminiAnalysisResult, ContentStatus } from '../../types';
import Badge from '../ui/Badge';
import Spinner from '../ui/Spinner';
import { ICONS } from '../../constants';
import { analyzeContentWithGeminiStream, parseGeminiJson, translateTextWithGemini, analyzeImageWithGemini } from '../../services/geminiService';
import AddToCaseModal from './AddToCaseModal';
import { useAppContext } from '../../context/AppContext';

interface ContentDetailModalProps {
    content: CollectedContent;
    onClose: () => void;
}

const ContentDetailModal: React.FC<ContentDetailModalProps> = ({ content, onClose }) => {
    const { updateContentStatus } = useAppContext();
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<GeminiAnalysisResult | null>(null);
    const [streamingText, setStreamingText] = useState<string>('');
    const [isComplete, setIsComplete] = useState(false);
    const [isTranslating, setIsTranslating] = useState(false);
    const [translatedText, setTranslatedText] = useState<string | null>(null);
    const [status, setStatus] = useState<ContentStatus>(content.status);
    const [isImageLoading, setIsImageLoading] = useState(false);
    const [imageAnalysisResult, setImageAnalysisResult] = useState<string | null>(null);
    const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);

    const handleAnalysis = useCallback(async () => {
        setIsLoading(true);
        setAnalysisResult(null);
        setStreamingText('');
        setIsComplete(false);
        
        let fullResponse = '';
        try {
            for await (const chunk of analyzeContentWithGeminiStream(content.content)) {
                fullResponse += chunk;
                setStreamingText(fullResponse);
            }
            const parsedResult = parseGeminiJson(fullResponse);
            setAnalysisResult(parsedResult);
        } catch (error) {
            console.error("Error in analysis stream:", error);
            const errorResult = parseGeminiJson(fullResponse); // Try to parse even on error
            setAnalysisResult(errorResult);
        } finally {
            setIsLoading(false);
            setIsComplete(true);
        }

    }, [content.content]);

    const handleImageAnalysis = useCallback(async () => {
        if (!content.imageUrl) return;
        setIsImageLoading(true);
        setImageAnalysisResult(null);
        try {
            const result = await analyzeImageWithGemini(content.imageUrl);
            setImageAnalysisResult(result);
        } catch (error) {
            console.error("Error analyzing image:", error);
            setImageAnalysisResult("Rasmni tahlil qilib bo'lmadi.");
        } finally {
            setIsImageLoading(false);
        }
    }, [content.imageUrl]);
    
    const handleTranslate = async () => {
        setIsTranslating(true);
        setTranslatedText(null);
        const translation = await translateTextWithGemini(content.content, "O'zbek");
        setTranslatedText(translation);
        setIsTranslating(false);
    };

    const handleStatusChange = (newStatus: ContentStatus) => {
        setStatus(newStatus);
        updateContentStatus(content.id, newStatus);
    }
    
    const futuristicButtonClasses = "font-bold py-2 px-4 rounded border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
    const primaryButtonClasses = `bg-cyber-cyan border-cyber-cyan text-black hover:bg-cyber-cyan-light hover:shadow-lg hover:shadow-glow-cyan ${futuristicButtonClasses}`;
    const secondaryButtonClasses = `bg-slate-700/50 border-slate-600 hover:bg-slate-700 text-text-primary ${futuristicButtonClasses}`;
    const dangerButtonClasses = `bg-danger/80 border-danger hover:bg-danger text-white hover:shadow-lg hover:shadow-glow-danger ${futuristicButtonClasses}`;


    useEffect(() => {
        // Automatically run analysis when modal opens
        handleAnalysis();
        if(content.imageUrl) {
          handleImageAnalysis();
        }
    }, [handleAnalysis, handleImageAnalysis, content.imageUrl]);

    const renderAnalysis = () => {
        if (isLoading && streamingText === '') {
            return <div className="flex flex-col items-center justify-center h-full"><Spinner /><p className="mt-2 text-sm text-text-secondary">AI ga ulanmoqda...</p></div>;
        }
        if (isLoading || !isComplete) {
             return (
                <pre className="font-mono text-sm whitespace-pre-wrap break-words text-text-primary h-full overflow-y-auto">
                    <code className="text-electric-lime" style={{ textShadow: '0 0 5px currentColor' }}>
                        {streamingText}
                        <span className="inline-block w-2 h-4 bg-electric-lime ml-1 animate-blink"></span>
                    </code>
                </pre>
            );
        }
        if (analysisResult) {
            return (
                <div className="space-y-3 w-full animate-fadeIn">
                    <div className="flex justify-between items-baseline">
                        <p className="text-text-secondary">Tahdid Darajasi:</p>
                        <Badge level={analysisResult.threatLevel} className="text-base" />
                    </div>
                    <p className="text-text-secondary">Kategoriya: <span className="text-text-primary font-semibold">{analysisResult.threatCategory}</span></p>
                    <p className="text-text-secondary">Ishonch Darajasi: <span className="text-text-primary font-semibold">{(analysisResult.confidenceScore * 100).toFixed(1)}%</span></p>
                    <div>
                        <p className="text-text-secondary mb-1">Xulosa:</p>
                        <p className="text-text-primary text-sm bg-slate-800/50 p-2 rounded">{analysisResult.summary}</p>
                    </div>
                     <div>
                        <p className="text-text-secondary mb-1">Asoslash:</p>
                        <p className="text-text-primary text-sm bg-slate-800/50 p-2 rounded">{analysisResult.reasoning}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary mb-1">Kalit Soʻzlar:</p>
                        <div className="flex flex-wrap gap-2">
                            {analysisResult.keywords.map(kw => <span key={kw} className="bg-cyber-cyan/20 text-cyber-cyan-light text-xs px-2 py-1 rounded">{kw}</span>)}
                        </div>
                    </div>
                </div>
            )
        }
        return <p className="text-text-secondary">Tahlil yakunlandi. Natija ma'lumotlari mavjud emas.</p>;
    }


    return (
        <>
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="bg-slate-900/60 backdrop-blur-xl rounded-lg shadow-2xl shadow-glow-cyan w-full max-w-6xl h-full max-h-[90vh] flex flex-col border border-glass-edge">
                <header className="flex justify-between items-center p-4 border-b border-glass-edge">
                    <div className="flex items-center gap-4">
                        <h2 id="modal-title" className="text-xl font-bold text-cyber-cyan-light" style={{textShadow: '0 0 6px #06b6d4'}}>Kontent Tafsilotlari</h2>
                        <Badge level={status} className="text-base" />
                    </div>
                    <button onClick={onClose} className="text-text-secondary hover:text-text-primary" aria-label="Yopish">
                         <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.close}</svg>
                    </button>
                </header>
                <div className="flex-grow overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8">
                    {/* Left side: Original Content */}
                    <section className="space-y-4 flex flex-col" aria-labelledby="original-post-heading">
                        <h3 id="original-post-heading" className="text-lg font-semibold text-cyber-cyan" style={{textShadow: '0 0 4px currentColor'}}>Asl Post</h3>
                        {content.imageUrl && <img src={content.imageUrl} alt="Content" className="rounded-lg w-full object-cover mb-2 max-h-64 border border-glass-edge" />}
                         <div className="bg-slate-800/50 p-4 rounded-lg space-y-2 text-sm border border-glass-edge/50">
                             <div className="flex justify-between text-text-secondary">
                                <span>Muallif: <span className="text-text-primary">{content.author}</span></span>
                                <span>Manba: <a href={content.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-cyber-cyan hover:underline">{content.sourceName}</a></span>
                            </div>
                            <div className="text-text-secondary">
                                Vaqt Belgisi: <span className="text-text-primary">{new Date(content.timestamp).toLocaleString()}</span>
                            </div>
                            {content.location && (
                                 <div className="text-text-secondary">
                                    Joylashuv: <span className="text-text-primary">{content.location.city} ({content.location.lat}, {content.location.lon})</span>
                                </div>
                            )}
                        </div>
                        <div className="text-text-primary bg-slate-800/50 p-4 rounded-lg border border-glass-edge/50 flex-grow">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="text-text-secondary">Kontent</h4>
                                <button onClick={handleTranslate} disabled={isTranslating} className="flex items-center text-xs space-x-1 bg-slate-700/50 border-slate-600 hover:bg-slate-700 text-text-primary px-2 py-1 rounded disabled:opacity-50">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.translate}</svg>
                                    <span>{isTranslating ? 'Tarjima qilinmoqda...' : 'Tarjima qilish'}</span>
                                </button>
                            </div>
                            <p>{content.content}</p>
                            {translatedText && (
                                <div className="mt-4 pt-4 border-t border-glass-edge">
                                    <h5 className="font-semibold text-text-secondary">Tarjima (O'zbek):</h5>
                                    <p className="text-sm italic text-text-secondary">{translatedText}</p>
                                </div>
                            )}
                        </div>
                    </section>
                    {/* Right side: AI Analysis */}
                    <section className="space-y-4 flex flex-col" aria-labelledby="ai-analysis-heading">
                        <div className="flex justify-between items-center">
                            <h3 id="ai-analysis-heading" className="text-lg font-semibold text-cyber-cyan" style={{textShadow: '0 0 4px currentColor'}}>AI Matn Tahlili (Gemini)</h3>
                             <button onClick={handleAnalysis} disabled={isLoading} className="flex items-center space-x-2 text-sm bg-cyber-cyan/80 text-black font-semibold px-3 py-1 rounded-md hover:bg-cyber-cyan-light disabled:bg-gray-500 disabled:cursor-not-allowed">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.sparkles}</svg>
                                <span>Qayta tahlil qilish</span>
                            </button>
                        </div>
                        <div className="bg-slate-800/50 p-4 rounded-lg border border-glass-edge/50 flex-grow flex items-center justify-center min-h-[200px]">
                           {renderAnalysis()}
                        </div>
                        {content.imageUrl && (
                             <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-cyber-cyan" style={{textShadow: '0 0 4px currentColor'}}>AI Rasm Tahlili (Gemini)</h3>
                                <div className="bg-slate-800/50 p-4 rounded-lg border border-glass-edge/50 min-h-[100px] flex items-center justify-center">
                                    {isImageLoading ? <Spinner /> : <pre className="text-text-secondary text-sm whitespace-pre-wrap font-sans">{imageAnalysisResult}</pre>}
                                </div>
                            </div>
                        )}
                    </section>
                </div>
                 <footer className="flex justify-between items-center p-4 border-t border-glass-edge">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-secondary">Harakatlar:</span>
                        <button onClick={() => handleStatusChange('Koʻrib chiqilmoqda')} disabled={status === 'Koʻrib chiqilmoqda'} className={`${secondaryButtonClasses} disabled:border-purple-500/50 disabled:bg-purple-900/50 disabled:text-purple-400`}>'Ko'rib chiqilmoqda' deb belgilash</button>
                        <button onClick={() => handleStatusChange('Hal qilingan')} disabled={status === 'Hal qilingan'} className={`${secondaryButtonClasses} disabled:border-green-500/50 disabled:bg-green-900/50 disabled:text-green-400`}>'Hal qilingan' deb belgilash</button>
                    </div>
                    <div className="space-x-2">
                         <button onClick={() => setIsCaseModalOpen(true)} className={primaryButtonClasses}>Ishga qo'shish</button>
                         <button className={`${dangerButtonClasses} flex items-center gap-2`}>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.bolt}</svg>
                            <span>Eskalatsiya</span>
                         </button>
                         <button onClick={onClose} className={secondaryButtonClasses}>Yopish</button>
                    </div>
                </footer>
            </div>
        </div>
        {isCaseModalOpen && <AddToCaseModal content={content} onClose={() => setIsCaseModalOpen(false)} />}
        </>
    );
};

export default ContentDetailModal;
