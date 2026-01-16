import React from 'react';
import { useUser } from '../context/UserContext';

const ProfileCard = () => {
    const { user, loading } = useUser();

    if (loading) return (
        <div className="relative w-[280px] h-[50px] group cursor-default opacity-50">
            <div className="absolute inset-0 bg-plus-bg/80 border-[3px] border-ink-black skew-mha animate-pulse"></div>
        </div>
    );

    if (!user) return null;

    return (
        <div className="relative w-[280px] h-[50px] group cursor-default">
            {/* Main Container - Skewed Tech Aesthetic */}
            <div className="
                absolute inset-0 
                bg-plus-bg/80 
                border-[3px] border-ink-black 
                skew-mha
                flex items-center px-4
                overflow-hidden
                backdrop-blur-sm
            ">
                {/* Decoration: angled strip */}
                <div className="absolute top-0 right-0 w-[20px] h-full bg-plus-secondary/20 skew-x-[-15deg] border-l border-ink-black/20"></div>

                {/* Content Container - Counter Skewed */}
                <div className="skew-x-[7deg] flex items-center w-full gap-3">
                    {/* Avatar Placeholder */}
                    <div className="w-8 h-8 rounded-full bg-gray-600 border border-white/50 shadow-inner overflow-hidden flex-shrink-0">
                        <div className="w-full h-full bg-gradient-to-tr from-gray-700 to-gray-500"></div>
                    </div>

                    {/* Text Details */}
                    <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-white font-bold text-sm tracking-wide leading-none truncate">{user.name.toUpperCase()}</span>
                        <span className="text-plus-secondary text-xs uppercase tracking-wider font-bangers">Level {user.level}</span>
                    </div>

                    {/* Exp Bar */}
                    <div className="w-20 h-2 bg-gray-800 border border-gray-600 skew-x-[-10deg] relative overflow-hidden flex-shrink-0">
                        <div
                            className="absolute inset-y-0 left-0 bg-plus-secondary transition-all duration-1000 ease-out"
                            style={{ width: `${user.xp}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
