import { useState, useEffect } from "react"

export default function Navbar() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // Check localStorage first, then system preference
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark)

    setDark(isDark)
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleTheme = () => {
    setDark((prevDark) => {
      const newDark = !prevDark
      if (newDark) {
        document.documentElement.classList.add("dark")
        localStorage.setItem('theme', 'dark')
      } else {
        document.documentElement.classList.remove("dark")
        localStorage.setItem('theme', 'light')
      }
      return newDark
    })
  }

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200/50 dark:border-white/10 shadow-lg shadow-black/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
            ASMR<span className="font-extrabold">Code</span>
          </h1>
        </div>

        {/* Theme Toggle */}
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 hidden sm:block">
            {dark ? "Dark Mode" : "Light Mode"}
          </span>
          <button
            onClick={toggleTheme}
            className={`relative w-[72px] h-9 flex items-center rounded-full p-1 cursor-pointer transition-all duration-700 ease-in-out group
              ${dark
                ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70'
                : 'bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 shadow-lg shadow-amber-400/50 hover:shadow-amber-400/70'
              }
              hover:scale-105 active:scale-95
            `}
            aria-label="Toggle theme"
          >
            {/* Background Glow Effect */}
            <div className={`absolute inset-0 rounded-full blur-md opacity-50 transition-opacity duration-700
              ${dark
                ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                : 'bg-gradient-to-r from-amber-300 to-yellow-300'
              }
            `} />

            {/* Toggle Ball with Icon */}
            <div
              className={`relative z-10 w-7 h-7 rounded-full backdrop-blur-sm transform transition-all duration-700 ease-out flex items-center justify-center
                ${dark
                  ? "translate-x-[36px] bg-gradient-to-br from-slate-800 to-gray-900 shadow-xl shadow-black/40"
                  : "translate-x-0 bg-gradient-to-br from-white to-gray-50 shadow-xl shadow-black/20"
                }
              `}
            >
              {/* Animated Sun Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className={`w-4 h-4 text-amber-500 absolute transition-all duration-700 ${dark ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>

              {/* Animated Moon Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className={`w-4 h-4 text-indigo-200 absolute transition-all duration-700 ${dark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-0'}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            </div>

            {/* Floating Stars (Dark Mode) */}
            <div className={`absolute inset-0 transition-opacity duration-700 ${dark ? 'opacity-100' : 'opacity-0'}`}>
              <div className="absolute top-2 left-3 w-1 h-1 bg-white rounded-full animate-pulse" />
              <div className="absolute top-3 left-5 w-0.5 h-0.5 bg-white rounded-full animate-pulse delay-75" />
              <div className="absolute bottom-3 left-4 w-0.5 h-0.5 bg-white rounded-full animate-pulse delay-150" />
            </div>

            {/* Sun Rays (Light Mode) */}
            <div className={`absolute inset-0 transition-opacity duration-700 ${dark ? 'opacity-0' : 'opacity-60'}`}>
              <div className="absolute top-1/2 right-4 w-1.5 h-0.5 bg-white rounded-full transform -translate-y-1/2" />
              <div className="absolute top-1/2 right-5 w-1 h-0.5 bg-white rounded-full transform -translate-y-1/2 rotate-45" />
              <div className="absolute top-1/2 right-5 w-1 h-0.5 bg-white rounded-full transform -translate-y-1/2 -rotate-45" />
            </div>
          </button>
        </div>
      </div>
    </nav>
  )
}
