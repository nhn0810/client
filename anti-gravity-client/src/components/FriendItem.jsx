import React from 'react';

const FriendItem = ({ name, status, message }) => {
    // Status color mapping
    const getStatusColor = (status) => {
        switch (status) {
            case 'online': return 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]';
            case 'away': return 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]';
            case 'ingame': return 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="group flex items-center p-2 mb-2 hover:bg-white/5 transition-colors cursor-pointer rounded-sm border-l-2 border-transparent hover:border-plus-secondary">
            {/* Avatar Circle with Status Indicator */}
            <div className="relative mr-3">
                <div className="w-8 h-8 rounded-full bg-gray-700 border border-gray-500 overflow-hidden">
                    {/* Placeholder Avatar Gradient */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800"></div>
                </div>
                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border border-gray-900 ${getStatusColor(status)}`}></div>
            </div>

            {/* Info */}
            <div className="flex flex-col min-w-0">
                <span className={`text-sm font-bold truncate ${status === 'offline' ? 'text-gray-500' : 'text-gray-200'} group-hover:text-white`}>
                    {name}
                </span>
                <span className="text-xs text-gray-500 truncate group-hover:text-plus-secondary/80">
                    {status === 'ingame' ? 'In Game' : message}
                </span>
            </div>
        </div>
    );
};

export default FriendItem;
