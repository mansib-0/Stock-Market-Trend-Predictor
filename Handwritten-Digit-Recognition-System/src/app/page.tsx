import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-300 font-sans p-6 lg:p-12">
      
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Model Active
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-2">Neural<span className="text-blue-500">Draw</span></h1>
            <p className="text-slate-500 text-sm md:text-base max-w-xl">Advanced Convolutional Neural Network (CNN) interface for real-time handwritten digit recognition trained on the MNIST dataset.</p>
          </div>
          
          <div className="flex gap-4">
             <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center min-w-[120px]">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Accuracy</p>
               <p className="text-2xl font-black text-emerald-400">99.2%</p>
             </div>
             <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center min-w-[120px]">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Latency</p>
               <p className="text-2xl font-black text-blue-400">12ms</p>
             </div>
          </div>
        </header>

        {/* Main Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Canvas Area (Left) */}
           <div className="lg:col-span-7 flex flex-col gap-6">
             <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative shadow-2xl flex flex-col items-center">
               <div className="absolute top-4 right-4 flex gap-2">
                 <button className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center transition-colors tooltip relative group">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                   <span className="absolute -top-10 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Clear Canvas</span>
                 </button>
               </div>
               
               <h2 className="text-lg font-bold text-white w-full text-center mb-6">Draw a digit (0-9)</h2>
               
               <div className="w-[320px] h-[320px] bg-black rounded-2xl border-2 border-slate-700 overflow-hidden cursor-crosshair relative touch-none shadow-inner">
                 {/* Simulated drawn path for visual effect */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 320">
                   <path d="M 120 80 Q 180 50, 200 120 T 160 220 T 130 260" fill="none" stroke="white" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" className="opacity-90" />
                 </svg>
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
               </div>
               
               <p className="text-slate-500 text-sm mt-6 text-center max-w-sm">
                 The canvas data is converted to a 28x28 grayscale matrix and fed directly into the neural network.
               </p>
             </div>
           </div>

           {/* Prediction Area (Right) */}
           <div className="lg:col-span-5 flex flex-col gap-6">
             <div className="bg-gradient-to-b from-blue-900/40 to-slate-900 border border-blue-500/30 rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>
               
               <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2 relative z-10">AI Prediction</h3>
               
               <div className="w-40 h-40 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center shadow-inner relative z-10 mb-6">
                 <span className="text-8xl font-black text-white">2</span>
               </div>
               
               <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 relative z-10">
                 <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Confidence Distribution</h4>
                 
                 <div className="space-y-3">
                   {[
                     { digit: "2", prob: 98.4, color: "bg-emerald-500" },
                     { digit: "7", prob: 1.2, color: "bg-blue-500" },
                     { digit: "3", prob: 0.3, color: "bg-slate-600" }
                   ].map((item, i) => (
                     <div key={i}>
                       <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
                         <span>Digit {item.digit}</span>
                         <span className={i === 0 ? "text-emerald-400" : ""}>{item.prob}%</span>
                       </div>
                       <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                         <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.prob}%` }}></div>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
               
             </div>
             
             {/* Model Specs */}
             <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex-1">
               <h4 className="text-sm font-bold text-slate-300 mb-4">Network Architecture</h4>
               <div className="font-mono text-xs text-slate-500 space-y-2">
                 <div className="flex justify-between border-b border-slate-800 pb-2">
                   <span>Input Layer</span>
                   <span className="text-slate-400">Conv2D (28x28x1)</span>
                 </div>
                 <div className="flex justify-between border-b border-slate-800 pb-2">
                   <span>Hidden 1</span>
                   <span className="text-slate-400">MaxPooling2D + Dropout</span>
                 </div>
                 <div className="flex justify-between border-b border-slate-800 pb-2">
                   <span>Hidden 2</span>
                   <span className="text-slate-400">Dense (128 units, ReLU)</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Output Layer</span>
                   <span className="text-slate-400">Dense (10 units, Softmax)</span>
                 </div>
               </div>
             </div>
           </div>

        </div>
      </div>
      
    </div>
  );
}
