import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TitleBar from './components/TitleBar'
import PlayButton from './components/PlayButton'
import ProfileCard from './components/ProfileCard'
import SocialSidebar from './components/SocialSidebar'
import { UserProvider } from './context/UserContext'
import signalRService from './services/signalr'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // T4.1: Helper to verify SignalR Service
    signalRService.startConnection();
  }, []);

  return (
    <UserProvider>
      <div className="h-screen w-screen overflow-hidden bg-plus-bg flex flex-col text-white font-noto">
        {/* T2.2: TitleBar */}
        <div className="flex-none z-50">
          <TitleBar />
        </div>

        {/* T2.5: App Shell Grid */}
        <div className="flex-1 flex overflow-hidden pt-[32px]"> {/* pt-[32px] to offset fixed TitleBar if needed, or just flex column */}
          {/* Actually TitleBar is fixed in my previous code? Let's check. 
              My TitleBar code had 'fixed top-0 left-0'. 
              So I should use pt-[32px] on the container or just let flex handle it if I remove fixed.
              Let's stick to flex layout for better flow, removing 'fixed' from TitleBar in next step if necessary, 
              but for now let's assume flex-none in App.jsx handles it if TitleBar wasn't fixed.
              Wait, I wrote TitleBar with 'fixed top-0 left-0'.
              So the content below needs a top margin or padding.
           */}

          {/* Navigation (Left or Top? T2.5 says Top: 60px) */}
          {/* Re-reading T2.5: Top: 60px (Nav), Right: 250px (Social), Center: 1fr */}

          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Nav */}
            <div className="h-[60px] border-b-2 border-plus-primary/20 bg-black/20 flex items-center px-6 justify-between">
              <PlayButton />
              <ProfileCard />
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 overflow-y-auto relative">
              <h1 className="font-bangers text-4xl text-plus-primary mb-4 tracking-wider">Plus Ultra Hub</h1>

              <div className="p-6 border-[3px] border-ink-black bg-plus-bg/50 skew-mha max-w-md">
                <div className="skew-x-[7deg]">
                  <h2 className="text-xl font-bold mb-2">Welcome, Hero!</h2>
                  <div className="card">
                    <button
                      onClick={() => setCount((count) => count + 1)}
                      className="bg-plus-secondary text-ink-black font-bold py-2 px-4 rounded-none hover:brightness-110 transition-all clip-path-polygon"
                    >
                      Smash Count is {count}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Panel (Right) */}
          <SocialSidebar />

        </div>
      </div>
    </UserProvider>
  )
}

export default App
