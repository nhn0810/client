import React from 'react';
import WindowControls from './WindowControls';

const TitleBar = () => {
    return (
        <div className="h-[32px] bg-plus-bg flex items-center justify-between px-4 select-none drag-region border-b border-gray-800 w-full relative">
            <div className="flex items-center gap-2">
                {/* Placeholder for Icon if needed, or just text */}
                <span className="font-bangers text-white tracking-wider text-sm mt-0.5">PLUS ULTRA HUB</span>
            </div>
            <WindowControls />
        </div>
    );
};

export default TitleBar;
