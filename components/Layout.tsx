
import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-stone-100 flex flex-col font-sans">
      <header className="bg-emerald-700 text-white shadow-lg py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-white rounded-full p-1">
            <svg className="w-8 h-8 text-emerald-700" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
            </svg>
          </div>
          <h1 className="text-xl font-black tracking-tight uppercase">Sasquatch Scout</h1>
        </div>
        <nav className="hidden md:flex gap-6 font-bold uppercase text-sm">
          <a href="#" className="hover:text-emerald-200 transition">Progress</a>
          <a href="#" className="hover:text-emerald-200 transition">Map</a>
          <a href="#" className="hover:text-emerald-200 transition">Guide</a>
        </nav>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {children}
      </main>
      <footer className="bg-stone-800 text-stone-400 py-6 text-center text-sm">
        <p>© 2024 Sneaky Sasquatch Companion • "Sshh... Don't let the Ranger see!"</p>
      </footer>
    </div>
  );
};

export default Layout;
