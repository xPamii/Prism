import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 flex flex-col items-center text-center gap-8 py-20">

        {/* Hero Section */}
        <div className="space-y-4 animate-float">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
            <span className="text-gradient">Prism</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-[600px] mx-auto">
            The premium video downloader for the modern web.
            <br />
            Fast. Beautiful. Universal.
          </p>
        </div>

        {/* Input Placeholder */}
        <div className="w-full max-w-2xl mt-10">
          <div className="glass-panel p-2 rounded-2xl flex items-center gap-2">
            <input
              type="text"
              placeholder="Paste video URL here..."
              className="flex-1 bg-transparent border-none outline-none text-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50"
            />
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-primary/25">
              Download
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
