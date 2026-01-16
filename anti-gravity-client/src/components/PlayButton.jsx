import React from 'react';

const PlayButton = () => {
    const [isAnimating, setIsAnimating] = React.useState(false);

    const handlePlay = () => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 300); // Reset animation after duration

        console.log("Play button clicked!");
        // TODO: [BACKEND_INTEGRATION] - Matchmaking API Call
        // Mocking matchmaking request
        return new Promise(resolve => {
            setTimeout(() => {
                console.log("Mock: Matchmaking started...");
                resolve({ status: 'queueing', estimatedTime: 60 });
            }, 500);
        });
    };

    return (
        <div className={`relative group cursor-pointer inline-block ${isAnimating ? 'animate-detroit-smash' : ''}`} onClick={handlePlay}>
            {/* Background Decoration/Shadow possibility if needed, but sticking to core style first */}
            <button
                className="
                    relative
                    bg-plus-primary
                    text-white
                    font-bangers
                    text-3xl
                    uppercase
                    tracking-widest
                    px-10
                    py-2
                    border-[3px]
                    border-ink-black
                    skew-mha
                    transition-transform
                    duration-200
                    group-hover:scale-105
                    group-active:scale-95
                    shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                    overflow-hidden
                "
            >
                {/* Flash Effect on Hover */}
                <div className="hover-flash absolute inset-0 pointer-events-none skew-x-[7deg]"></div>

                <span className="block skew-x-[7deg] relative z-10">
                    Play
                </span>
            </button>
        </div>
    );
};

export default PlayButton;
