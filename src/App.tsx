
import { useState } from 'react';
import LeetCodePatterns from './components/LeetCodePatterns';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-zinc-200">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side - Menu button and logo */}
            <div className="flex items-center">
              <button
                type="button"
                className="text-zinc-600 hover:text-zinc-800 hover:bg-zinc-100 p-2 rounded-full transition-all duration-200 lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="flex items-center ml-4 lg:ml-0">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 bg-gradient-to-br from-stone-600 to-neutral-700 rounded-xl shadow-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">LC</span>
                  </div>
                </div>
                <h1 className="ml-3 text-xl font-semibold text-neutral-800">LeetCode Patterns</h1>
              </div>
            </div>

            {/* Right side - Search and user */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden sm:block">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search patterns..."
                    className="block w-full pl-10 pr-3 py-2.5 border border-zinc-300 rounded-xl leading-5 bg-white placeholder-zinc-500 focus:outline-none focus:placeholder-zinc-400 focus:ring-2 focus:ring-stone-500 focus:border-stone-500 sm:text-sm transition-all duration-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* User menu */}
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 bg-gradient-to-br from-zinc-400 to-neutral-500 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white font-medium text-sm">U</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:flex-shrink-0`}>
          <div className="flex flex-col w-64 bg-white shadow-xl border-r border-zinc-200">
            <div className="flex-1 flex flex-col pt-6 pb-4 overflow-y-auto">
              <nav className="mt-6 flex-1 px-3 space-y-2">
                <a href="#" className="bg-gradient-to-r from-stone-500 to-neutral-600 text-white group flex items-center px-4 py-3 text-sm font-medium rounded-xl shadow-lg">
                  <svg className="mr-3 flex-shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Dashboard
                </a>
                <a href="#" className="text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800 group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200">
                  <svg className="text-zinc-500 group-hover:text-zinc-600 mr-3 flex-shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Study Guide
                </a>
                <a href="#" className="text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800 group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200">
                  <svg className="text-zinc-500 group-hover:text-zinc-600 mr-3 flex-shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Progress
                </a>
                <a href="#" className="text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800 group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200">
                  <svg className="text-zinc-500 group-hover:text-zinc-600 mr-3 flex-shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Performance
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1">
          <main className="flex-1">
            {/* Page header */}
            <div className="bg-white shadow-lg border-b border-zinc-200">
              <div className="px-6 sm:px-8 lg:px-10 py-8">
                <div className="md:flex md:items-center md:justify-between">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-3xl font-bold leading-8 text-neutral-800 sm:text-4xl sm:truncate">
                      Algorithm Patterns
                    </h2>
                    <p className="mt-2 text-base text-zinc-600">
                      Master common algorithmic patterns and problem-solving strategies
                    </p>
                  </div>
                  <div className="mt-6 flex md:mt-0 md:ml-6">
                    <button
                      type="button"
                      className="inline-flex items-center px-6 py-3 border border-transparent rounded-xl shadow-lg text-sm font-medium text-white bg-gradient-to-r from-stone-600 to-neutral-700 hover:from-stone-700 hover:to-neutral-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500 transition-all duration-200 transform hover:scale-105"
                    >
                      <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add Pattern
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content area */}
            <div className="px-6 sm:px-8 lg:px-10 py-8">
              <LeetCodePatterns />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
