import React, { useState, useEffect } from 'react';
import FriendItem from './FriendItem';

const SocialSidebar = () => {
    const [friends, setFriends] = useState([]);

    useEffect(() => {
        // TODO: [BACKEND_INTEGRATION] - Fetch Friends List API
        // Mocking friend list
        setFriends([
            { id: 1, name: "Uravity", status: "online", message: "Floating..." },
            { id: 2, name: "Ingenium", status: "away", message: "Analyzing routes" },
            { id: 3, name: "Dynamight", status: "ingame", message: "Ranked Match" },
            { id: 4, name: "Froppy", status: "offline", message: "Ribbit" },
            { id: 5, name: "RedRiot", status: "online", message: "Gym time!" },
        ]);
    }, []);

    return (
        <div className="w-[250px] border-l-2 border-plus-primary/20 bg-black/40 flex flex-col h-full backdrop-blur-sm">
            {/* Header */}
            <div className="p-4 border-b border-gray-700/50 flex justify-between items-center bg-plus-bg/30">
                <h3 className="font-bangers text-xl text-plus-secondary tracking-widest text-shadow-sm">ALLIES</h3>
                <span className="text-xs text-gray-400 font-bold">{friends.filter(f => f.status !== 'offline').length} / {friends.length}</span>
            </div>

            {/* List Container */}
            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-plus-secondary/20 scrollbar-track-transparent">
                {/* Online/Active Section could be separated, but flat list for now */}

                {friends.length === 0 ? (
                    <div className="text-center text-gray-600 mt-10 italic text-sm">No allies found...</div>
                ) : (
                    friends.map(friend => (
                        <FriendItem
                            key={friend.id}
                            name={friend.name}
                            status={friend.status}
                            message={friend.message}
                        />
                    ))
                )}
            </div>

            {/* Bottom Actions Mockup */}
            <div className="p-3 border-t border-gray-700/50 flex gap-2">
                <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-xs py-1 px-2 rounded border border-gray-600 text-gray-300">
                    Add Friend
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 p-1 rounded border border-gray-600 text-gray-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default SocialSidebar;
