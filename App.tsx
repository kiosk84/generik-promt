import React, { useState, useCallback, useEffect, useRef } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Header from './components/Header';
import SettingsPanel from './components/SettingsPanel';
import LoadingSpinner from './components/LoadingSpinner';
import SparklesIcon from './components/icons/SparklesIcon';
import ImageIcon from './components/icons/ImageIcon';
import CopyIcon from './components/icons/CopyIcon';
import CheckIcon from './components/icons/CheckIcon';
import DownloadIcon from './components/icons/DownloadIcon';
import type { Settings, SettingCategory, StyleOption } from './types';
import { LIGHTING_OPTIONS, CAMERA_ANGLE_OPTIONS, MOOD_OPTIONS, INITIAL_PROMPT } from './constants';
import { enhancePrompt, generateImage } from './services/geminiService';

// --- Style Icons ---
const PhotorealisticIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.776 48.776 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" /></svg>;
const FantasyIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>;
const CyberpunkIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 4.5v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-3.75h1.5m9 0h1.5m-9-3.75h1.5m9 0h1.5m-9-3.75h1.5m9 0h1.5m-9-3.75h1.5m9 0h1.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" /><path strokeLinecap="round" strokeLinejoin="round" d="M8.663 5.337a6 6 0 0110.674 4.33 5.98 5.98 0 01-1.48 4.657 5.98 5.98 0 01-4.656 1.482 6 6 0 01-4.33-10.675z" /></svg>;
const AnimeIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 9l.313-1.034a8.948 8.948 0 013.38-4.238 8.948 8.948 0 015.187-1.696C20.25 2.25 21 3.25 21 4.5c0 1.25-.75 2.25-1.92 2.472a8.948 8.948 0 01-5.187 1.696 8.948 8.948 0 01-3.38 4.238L9 15M3.75 9h1.5m-1.5 3h1.5m-1.5 3h1.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 15c-2.25 2.25-2.25 5.25 0 7.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 9c-2.25-2.25-2.25-5.25 0-7.5" /></svg>;
const ImpressionistIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.664 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.162 1.163-.188 1.743-.14a4.5 4.5 0 004.474-4.474c.036-.58.01-1.193-.14-1.743m-4.744 4.744l-1.06-1.06c-.317-.317-.74-.54-1.208-.622m-1.06 1.06l-1.06-1.06c-.317-.317-.54-.74-.622-1.208m1.682 2.27a4.5 4.5 0 01-6.364-6.364M3 12a9 9 0 1118 0 9 9 0 01-18 0z" /></svg>;
const CinematicIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 7.5h-.75A2.25 2.25 0 004.5 9.75v7.5a2.25 2.25 0 002.25 2.25h7.5a2.25 2.25 0 002.25-2.25v-7.5a2.25 2.25 0 00-2.25-2.25h-.75m0-3l-3-3m0 0l-3 3m3-3v11.25m6-2.25h.75a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-7.5a2.25 2.25 0 01-2.25-2.25v-.75" /></svg>;

const STYLE_OPTIONS: StyleOption[] = [
  { id: 'photorealistic', name: 'Фотореализм', icon: <PhotorealisticIcon /> },
  { id: 'fantasy_art', name: 'Фэнтези', icon: <FantasyIcon /> },
  { id: 'cyberpunk', name: 'Киберпанк', icon: <CyberpunkIcon /> },
  { id: 'anime', name: 'Аниме', icon: <AnimeIcon /> },
  { id: 'impressionistic', name: 'Импрессионизм', icon: <ImpressionistIcon /> },
  { id: 'cinematic', name: 'Кинематограф', icon: <CinematicIcon /> },
];

const App: React.FC = () => {
    const [originalPrompt, setOriginalPrompt] = useState<string>(INITIAL_PROMPT);
    const [enhancedPrompt, setEnhancedPrompt] = useState<string>('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    
    const [selectedStyle, setSelectedStyle] = useState<string>(STYLE_OPTIONS[0].id);
    const [settings, setSettings] = useState<Settings>({
        lighting: LIGHTING_OPTIONS[0],
        cameraAngle: CAMERA_ANGLE_OPTIONS[0],
        mood: MOOD_OPTIONS[0],
    });

    const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState<boolean>(false);
    
    const isInitialMount = useRef(true);

    const handleSettingChange = useCallback(<K extends SettingCategory>(category: K, value: Settings[K]) => {
        setSettings(prev => ({ ...prev, [category]: value }));
    }, []);
    
    // Smart Reset: Clear the generated results if the user changes any of the source inputs.
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }
        setEnhancedPrompt('');
        setGeneratedImage(null);
        setError(null);
    }, [originalPrompt, selectedStyle, settings]);

    const handleEnhanceClick = useCallback(async () => {
        if (!originalPrompt.trim()) {
            setError("Пожалуйста, введите историю для улучшения.");
            return;
        }
        setError(null);
        setIsEnhancing(true);
        setEnhancedPrompt('');
        setGeneratedImage(null);

        try {
            const result = await enhancePrompt(originalPrompt, selectedStyle, settings);
            setEnhancedPrompt(result);
        } catch (err: any) {
            setError(err.message || 'Произошла неизвестная ошибка при улучшении.');
        } finally {
            setIsEnhancing(false);
        }
    }, [originalPrompt, selectedStyle, settings]);

    const handleGenerateClick = useCallback(async () => {
        if (!enhancedPrompt.trim()) {
            setError("Пожалуйста, улучшите промпт перед созданием изображения.");
            return;
        }
        setError(null);
        setIsGenerating(true);
        setGeneratedImage(null);

        try {
            const imageUrl = await generateImage(enhancedPrompt);
            setGeneratedImage(imageUrl);
        } catch (err: any) {
            setError(err.message || 'Произошла неизвестная ошибка при создании изображения.');
        } finally {
            setIsGenerating(false);
        }
    }, [enhancedPrompt]);

    const handleCopy = useCallback(() => {
        if (!enhancedPrompt) return;
        navigator.clipboard.writeText(enhancedPrompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [enhancedPrompt]);

    const handleDownload = useCallback(() => {
        if (!generatedImage) return;
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = 'ai-generated-image.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [generatedImage]);

    const isBusy = isEnhancing || isGenerating;
    
    const PanelWrapper: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => (
        <div className={`p-[1.5px] bg-gradient-to-br from-purple-800/60 via-gray-800/20 to-cyan-600/60 rounded-2xl ${className}`}>
            <div className="h-full w-full bg-gray-900/80 backdrop-blur-lg rounded-[15px] p-6">
                {children}
            </div>
        </div>
    );

    return (
        <>
            <AnimatedBackground />
            <main className="relative min-h-screen text-white p-4 sm:p-6 lg:p-8 flex flex-col items-center">
                <Header />
                
                <div className="w-full max-w-7xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* --- CONTROLS COLUMN --- */}
                    <PanelWrapper>
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="story-input" className="block text-lg font-semibold text-gray-300 mb-2">1. Ваша идея для истории</label>
                                <textarea
                                    id="story-input"
                                    value={originalPrompt}
                                    onChange={(e) => setOriginalPrompt(e.target.value)}
                                    placeholder="Начните с простой истории..."
                                    className="w-full h-40 bg-gray-900/70 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 focus:border-purple-500 transition duration-200 resize-none disabled:opacity-50"
                                    disabled={isBusy}
                                />
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold text-gray-300 mb-3">2. Выберите стиль</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {STYLE_OPTIONS.map(style => (
                                        <button
                                            key={style.id}
                                            onClick={() => setSelectedStyle(style.id)}
                                            disabled={isBusy}
                                            className={`h-24 px-2 py-3 text-xs font-semibold rounded-lg transition-all duration-200 flex flex-col items-center justify-center border-2 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${
                                                selectedStyle === style.id
                                                    ? 'bg-cyan-500 border-cyan-400 text-white shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-300'
                                                    : 'bg-gray-700/50 border-gray-600 hover:bg-gray-600/50 hover:border-cyan-500/50 focus:ring-cyan-500'
                                            }`}
                                        >
                                            <div className="w-7 h-7 mb-1.5">{style.icon}</div>
                                            {style.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-300 mb-3">3. Тонкая настройка</h3>
                                <SettingsPanel settings={settings} onSettingChange={handleSettingChange} disabled={isBusy} />
                            </div>
                            
                            <div className="pt-4">
                                 <button
                                    onClick={handleEnhanceClick}
                                    disabled={isBusy || !originalPrompt.trim()}
                                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center text-lg shadow-lg hover:shadow-xl hover:shadow-purple-600/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500"
                                >
                                    <SparklesIcon className="w-6 h-6 mr-2" />
                                    {isEnhancing ? 'Улучшение...' : 'Улучшить промпт'}
                                </button>
                            </div>
                        </div>
                    </PanelWrapper>

                    {/* --- RESULTS COLUMN --- */}
                    <PanelWrapper>
                         <div className="space-y-6 flex flex-col h-full">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <h3 id="generated-prompt-heading" className="text-lg font-semibold text-gray-300">4. Сгенерированный промпт</h3>
                                     {enhancedPrompt && !isEnhancing && (
                                        <button
                                            onClick={handleCopy}
                                            className="p-1.5 text-gray-400 rounded-md hover:bg-gray-700 hover:text-white transition-colors disabled:opacity-50"
                                            aria-label={copied ? "Скопировано!" : "Копировать промпт"}
                                            title={copied ? "Скопировано!" : "Копировать промпт"}
                                        >
                                            {copied ? <CheckIcon className="w-5 h-5 text-green-400"/> : <CopyIcon className="w-5 h-5"/>}
                                        </button>
                                    )}
                                </div>
                                <div className="w-full min-h-[120px] bg-gray-900/70 border border-gray-600 rounded-md flex items-center justify-center transition-all duration-300">
                                    {isEnhancing ? (
                                        <LoadingSpinner message="Создаем ваш промпт..." />
                                    ) : (
                                        <textarea
                                            aria-labelledby="generated-prompt-heading"
                                            value={enhancedPrompt}
                                            onChange={(e) => setEnhancedPrompt(e.target.value)}
                                            placeholder="Ваш улучшенный промпт появится здесь."
                                            className="w-full h-full min-h-[120px] p-3 bg-transparent border-0 rounded-md text-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500 transition-shadow placeholder-gray-500"
                                            disabled={isBusy}
                                        />
                                    )}
                                </div>
                            </div>
                            
                            <div className="flex-grow flex flex-col">
                                <h3 id="visual-result-heading" className="text-lg font-semibold text-gray-300 mb-2">5. Визуальный результат</h3>
                                <div aria-labelledby="visual-result-heading" className="relative aspect-video w-full bg-gray-900/70 border border-gray-600 rounded-lg flex items-center justify-center overflow-hidden flex-grow">
                                    {isGenerating ? (
                                        <LoadingSpinner message="Создаем ваш шедевр..." />
                                    ) : generatedImage ? (
                                        <>
                                            <img src={generatedImage} alt="Generated from prompt" className={`w-full h-full object-cover transition-opacity duration-1000 opacity-0`} onLoad={(e) => e.currentTarget.classList.remove('opacity-0')} />
                                            <button 
                                                onClick={handleDownload}
                                                className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm p-2 rounded-full text-white hover:bg-black/80 transition-all duration-200"
                                                aria-label="Скачать изображение"
                                                title="Скачать изображение"
                                            >
                                                <DownloadIcon className="w-5 h-5" />
                                            </button>
                                        </>
                                    ) : (
                                        <div className="text-center text-gray-500">
                                            <ImageIcon className="w-16 h-16 mx-auto mb-2 opacity-50" />
                                            <p>Ваше сгенерированное изображение появится здесь.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {error && <div role="alert" className="text-red-400 bg-red-900/50 border border-red-600 p-3 rounded-md text-sm transition-all">{error}</div>}

                            <div className="pt-4">
                                <button
                                    onClick={handleGenerateClick}
                                    disabled={isBusy || !enhancedPrompt.trim()}
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center text-lg shadow-lg hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400"
                                >
                                    <ImageIcon className="w-6 h-6 mr-2" />
                                    {isGenerating ? 'Генерация...' : 'Создать изображение'}
                                </button>
                            </div>
                        </div>
                    </PanelWrapper>
                </div>
            </main>
        </>
    );
};

export default App;