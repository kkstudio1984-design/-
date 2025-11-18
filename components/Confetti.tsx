import React, { useMemo } from 'react';

const ConfettiPiece: React.FC<{ style: React.CSSProperties }> = ({ style }) => {
    return <div className="absolute w-2 h-4 opacity-70" style={style}></div>;
};

const Confetti: React.FC = () => {
    const confettiCount = 150;
    const pieces = useMemo(() => {
        return Array.from({ length: confettiCount }).map((_, i) => {
            const duration = 3 + Math.random() * 4;
            const delay = Math.random() * 2;
            const style: React.CSSProperties = {
                left: `${Math.random() * 100}vw`,
                top: `${-20 - Math.random() * 80}px`,
                backgroundColor: `hsl(${Math.random() * 360}, 90%, 70%)`,
                transform: `rotate(${Math.random() * 360}deg)`,
                animation: `fall ${duration}s ${delay}s linear forwards`,
            };
            return <ConfettiPiece key={i} style={style} />;
        });
    }, []);

    return (
        <>
            <style>
            {`
                @keyframes fall {
                    to {
                        transform: translateY(110vh) rotate(720deg);
                        opacity: 0;
                    }
                }
            `}
            </style>
            <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                {pieces}
            </div>
        </>
    );
};

export default Confetti;
