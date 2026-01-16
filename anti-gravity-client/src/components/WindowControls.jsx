import React from 'react';

const WindowControls = () => {
    const handleMinimize = () => {
        if (window.electronAPI && window.electronAPI.windowMin) {
            window.electronAPI.windowMin();
        }
    };

    const handleClose = () => {
        if (window.electronAPI && window.electronAPI.windowClose) {
            window.electronAPI.windowClose();
        }
    };

    return (
        <div className="flex items-center gap-2 pr-2 no-drag">
            <button
                onClick={handleMinimize}
                className="w-8 h-6 bg-gray-600 hover:bg-gray-500 text-white flex items-center justify-center skew-mha transition-colors duration-200"
                aria-label="Minimize"
            >
                <div className="w-3 h-0.5 bg-white skew-x-[7deg]"></div>
            </button>
            <button
                onClick={handleClose}
                className="w-8 h-6 bg-gray-600 hover:bg-plus-primary text-white flex items-center justify-center skew-mha transition-colors duration-200 group"
                aria-label="Close"
            >
                <span className="font-bangers text-sm skew-x-[7deg] group-hover:scale-125 transition-transform duration-200">X</span>
            </button>
        </div>
    );
};

export default WindowControls;
