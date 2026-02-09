import React, { useEffect, useState } from 'react';

const SplashScreen = ({ onComplete }) => {
    const [fade, setFade] = useState(false);

    useEffect(() => {
        // Start fade out after 2.5 seconds
        const timer1 = setTimeout(() => {
            setFade(true);
        }, 2500);

        // Complete after fade animation (3s total)
        const timer2 = setTimeout(() => {
            onComplete();
        }, 3000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [onComplete]);

    return (
        <div className={`
      fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-dark transition-opacity duration-500
      ${fade ? 'opacity-0 pointer-events-none' : 'opacity-100'}
    `}>
            {/* Animated Background Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
                <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
            </div>

            <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 mb-6 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg animate-fade-in relative">
                    <div className="absolute inset-0 bg-white/20 blur-xl rounded-full"></div>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="56"
                        height="56"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="relative z-10"
                    >
                        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
                        <path d="M12 8v8" />
                        <path d="M8 12h8" />
                    </svg>
                </div>

                <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-primary/80 bg-clip-text text-transparent mb-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    CareVault
                </h1>

                <p className="text-muted tracking-wide text-sm uppercase animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    Future of Health Data
                </p>

                <div className="mt-8 flex gap-2 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
