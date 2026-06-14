import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans p-4 md:p-8">
      
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
           <div className="w-16 h-16 bg-emerald-500 rounded-full mx-auto flex items-center justify-center mb-4 shadow-xl shadow-emerald-500/30">
             <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"></path></svg>
           </div>
           <h1 className="text-4xl font-black text-stone-900 mb-2">Flora<span className="text-emerald-600">Scan</span> AI</h1>
           <p className="text-stone-500 font-medium max-w-lg mx-auto">Identify plant diseases instantly using computer vision. Upload a photo of an affected leaf to get a diagnosis and treatment plan.</p>
        </header>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-stone-200/50 overflow-hidden border border-stone-100 flex flex-col md:flex-row">
          
          {/* Upload Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 border-b md:border-b-0 md:border-r border-stone-100 flex flex-col items-center justify-center bg-stone-50/50">
            
            <div className="w-full h-80 border-2 border-dashed border-emerald-300 rounded-3xl bg-emerald-50/50 hover:bg-emerald-50 transition-colors flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden">
               {/* Decorative floating leaves */}
               <svg className="absolute top-4 left-4 w-6 h-6 text-emerald-200 -rotate-12" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 3.586a4 4 0 014 4v5.586a1 1 0 01-1.707.707L11 10.586V16a1 1 0 11-2 0v-5.414l-3.293 3.293a1 1 0 01-1.414-1.414l5-5a4 4 0 012.707-1.293z" clipRule="evenodd"></path></svg>
               <svg className="absolute bottom-6 right-6 w-8 h-8 text-emerald-200 rotate-45" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 3.586a4 4 0 014 4v5.586a1 1 0 01-1.707.707L11 10.586V16a1 1 0 11-2 0v-5.414l-3.293 3.293a1 1 0 01-1.414-1.414l5-5a4 4 0 012.707-1.293z" clipRule="evenodd"></path></svg>

               <div className="w-20 h-20 bg-white rounded-full shadow-md flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                 <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
               </div>
               <h3 className="text-xl font-bold text-stone-800 mb-2">Upload Leaf Image</h3>
               <p className="text-sm text-stone-500 font-medium px-8 text-center">Drag and drop an image or click to browse. Ensure the leaf is well-lit and in focus.</p>
            </div>

            <button className="w-full mt-6 bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-2xl shadow-xl transition-all">
              Analyze Image
            </button>
          </div>

          {/* Results Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-red-100 text-red-700 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">Disease Detected</span>
                <span className="text-stone-400 text-sm font-bold">• 94% Confidence</span>
              </div>
              <h2 className="text-3xl font-black text-stone-900 mb-2">Apple Scab</h2>
              <p className="text-stone-500 italic">Venturia inaequalis</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="flex items-center gap-2 font-bold text-stone-800 mb-2">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Symptoms
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100">
                  Olive-green to black, sooty spots on leaves, fruit, and twigs. Severely affected leaves may turn yellow and drop prematurely.
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 font-bold text-stone-800 mb-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                  Treatment Plan
                </h3>
                <ul className="text-sm text-stone-600 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100 space-y-2 list-disc list-inside">
                  <li>Rake and destroy fallen leaves to reduce spores.</li>
                  <li>Prune trees to allow better air circulation.</li>
                  <li>Apply a fungicide like captan or myclobutanil at bud break.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 flex justify-between items-center">
              <button className="text-emerald-600 font-bold text-sm hover:text-emerald-700 transition-colors flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                Save Report
              </button>
              <button className="text-stone-500 font-bold text-sm hover:text-stone-700 transition-colors">Not accurate?</button>
            </div>

          </div>

        </div>
      </div>
      
    </div>
  );
}
