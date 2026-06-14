import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#f2f2f2] font-sans p-4 md:p-8 overflow-hidden relative">
      
      {/* Abstract Background */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-6 h-[calc(100vh-4rem)]">
        
        {/* Header */}
        <header className="flex justify-between items-end shrink-0">
          <div>
             <h1 className="text-4xl font-black text-white tracking-tighter mb-1 flex items-center gap-2">
                <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                Trend<span className="text-emerald-500 font-light">Cast</span> AI
             </h1>
             <p className="text-[#888] text-sm font-medium">LSTM Neural Network for Time-Series Forecasting.</p>
          </div>
          <div className="flex gap-2">
             <button className="bg-[#111] hover:bg-[#222] text-[#f2f2f2] border border-[#333] font-bold px-4 py-2 rounded-lg text-sm transition-colors">Compare</button>
             <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
               New Model
             </button>
          </div>
        </header>

        {/* Top Tickers */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 shrink-0">
           {[
             { sym: "AAPL", price: "189.42", diff: "+1.2%", up: true },
             { sym: "MSFT", price: "374.20", diff: "+0.8%", up: true },
             { sym: "TSLA", price: "214.65", diff: "-2.4%", up: false },
             { sym: "NVDA", price: "482.10", diff: "+3.5%", up: true },
             { sym: "AMZN", price: "145.12", diff: "-0.5%", up: false }
           ].map((t, i) => (
             <div key={i} className="bg-[#111] border border-[#222] rounded-xl p-4 hover:border-[#444] transition-colors cursor-pointer group">
               <p className="text-xs font-bold text-[#888] mb-1 group-hover:text-white transition-colors">{t.sym}</p>
               <div className="flex justify-between items-end">
                 <p className="text-lg font-black text-white">${t.price}</p>
                 <p className={`text-xs font-bold ${t.up ? 'text-emerald-500' : 'text-red-500'}`}>{t.diff}</p>
               </div>
             </div>
           ))}
        </div>

        {/* Main Chart Area */}
        <div className="flex-1 flex gap-6 min-h-0">
           
           <div className="flex-1 bg-[#111] border border-[#222] rounded-3xl p-6 flex flex-col relative overflow-hidden">
              <div className="flex justify-between items-center mb-8 shrink-0">
                 <div>
                   <h2 className="text-2xl font-black text-white flex items-center gap-3">
                     AAPL <span className="text-[#555] text-sm font-bold bg-[#222] px-2 py-1 rounded">Apple Inc.</span>
                   </h2>
                 </div>
                 <div className="flex gap-2 bg-[#050505] p-1 rounded-lg border border-[#222]">
                   <button className="px-3 py-1 text-xs font-bold text-[#888] hover:text-white rounded transition-colors">1D</button>
                   <button className="px-3 py-1 text-xs font-bold text-[#888] hover:text-white rounded transition-colors">1W</button>
                   <button className="px-3 py-1 text-xs font-bold bg-[#222] text-white rounded shadow-sm">1M</button>
                   <button className="px-3 py-1 text-xs font-bold text-[#888] hover:text-white rounded transition-colors">1Y</button>
                 </div>
              </div>

              {/* Decorative Chart Area */}
              <div className="flex-1 relative flex items-end w-full">
                 
                 {/* Y Axis */}
                 <div className="absolute left-0 top-0 bottom-8 w-12 flex flex-col justify-between text-[10px] font-bold text-[#555]">
                   <span>$200</span>
                   <span>$190</span>
                   <span>$180</span>
                   <span>$170</span>
                 </div>
                 
                 {/* Grid */}
                 <div className="absolute left-12 right-0 top-0 bottom-8 border-t border-b border-[#222] flex flex-col justify-between">
                   <div className="border-t border-[#222] w-full h-0"></div>
                   <div className="border-t border-[#222] w-full h-0"></div>
                 </div>

                 {/* Simulated Graph Lines */}
                 <div className="absolute left-12 right-0 top-0 bottom-8">
                   {/* Historical */}
                   <svg className="w-2/3 h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                     <path d="M0 80 Q 20 60, 40 70 T 80 40 L 100 20" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round" />
                     {/* Glow under line */}
                     <path d="M0 100 L 0 80 Q 20 60, 40 70 T 80 40 L 100 20 L 100 100 Z" fill="url(#grad1)" opacity="0.3" />
                     <defs>
                       <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                         <stop offset="0%" stopColor="#444" />
                         <stop offset="100%" stopColor="#000" stopOpacity="0" />
                       </linearGradient>
                     </defs>
                   </svg>
                   
                   {/* Prediction */}
                   <svg className="absolute top-0 right-0 w-1/3 h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                     <path d="M0 20 Q 50 10, 100 5" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" className="animate-[dash_1s_linear_infinite]" />
                     <path d="M0 100 L 0 20 Q 50 10, 100 5 L 100 100 Z" fill="url(#grad2)" opacity="0.2" />
                     <defs>
                       <linearGradient id="grad2" x1="0%" y1="0%" x2="0%" y2="100%">
                         <stop offset="0%" stopColor="#10B981" />
                         <stop offset="100%" stopColor="#000" stopOpacity="0" />
                       </linearGradient>
                     </defs>
                   </svg>
                 </div>

                 {/* X Axis */}
                 <div className="absolute left-12 right-0 bottom-0 h-8 flex justify-between items-end text-[10px] font-bold text-[#555] px-4">
                   <span>Oct 1</span>
                   <span>Oct 15</span>
                   <span className="text-white">Today</span>
                   <span className="text-emerald-500">Nov 15 (Predicted)</span>
                 </div>

              </div>

           </div>

           {/* AI Insight Sidebar */}
           <div className="w-80 shrink-0 flex flex-col gap-6">
              <div className="bg-[#111] border border-[#222] rounded-3xl p-6 flex-1">
                 <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                   <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                   AI Analysis
                 </h3>
                 
                 <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 mb-6">
                   <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Forecast</p>
                   <p className="text-2xl font-black text-white">Bullish</p>
                   <p className="text-xs text-[#888] mt-2 leading-relaxed">LSTM predicts a 4.2% upside over the next 30 days based on moving average convergence.</p>
                 </div>

                 <div className="space-y-4">
                   <div>
                     <p className="text-xs font-bold text-[#888] uppercase tracking-widest mb-1">RSI (14)</p>
                     <p className="text-lg font-bold text-white">58.4 <span className="text-xs font-normal text-[#555] ml-1">Neutral</span></p>
                   </div>
                   <div>
                     <p className="text-xs font-bold text-[#888] uppercase tracking-widest mb-1">MACD</p>
                     <p className="text-lg font-bold text-emerald-500">+1.24 <span className="text-xs font-normal text-[#555] ml-1">Crossover Detected</span></p>
                   </div>
                   <div>
                     <p className="text-xs font-bold text-[#888] uppercase tracking-widest mb-1">Model Confidence</p>
                     <div className="flex items-center gap-3">
                       <div className="h-2 flex-1 bg-[#222] rounded-full overflow-hidden">
                         <div className="h-full bg-blue-500 w-[82%] rounded-full"></div>
                       </div>
                       <span className="text-sm font-bold text-white">82%</span>
                     </div>
                   </div>
                 </div>

                 <button className="w-full mt-8 bg-white hover:bg-[#e0e0e0] text-black font-black py-3 rounded-xl transition-colors text-sm shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                   View Full Report
                 </button>
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}
