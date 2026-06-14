import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-900 to-slate-50 -z-10"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-fuchsia-500/20 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute top-40 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-5xl w-full">
        
        <header className="text-center mb-12">
          <h1 className="text-4xl font-black text-white mb-4 tracking-tight drop-shadow-sm">Stegano<span className="text-indigo-400">Craft</span></h1>
          <p className="text-indigo-100 font-medium max-w-lg mx-auto">Hide secret messages securely within image files using LSB (Least Significant Bit) steganography.</p>
        </header>

        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 md:p-8">
           
           {/* Tabs */}
           <div className="flex justify-center mb-8">
             <div className="bg-slate-100 p-1 rounded-xl inline-flex">
               <button className="px-8 py-2.5 rounded-lg bg-white shadow-sm text-indigo-600 font-bold text-sm">Encode (Hide)</button>
               <button className="px-8 py-2.5 rounded-lg text-slate-500 font-bold text-sm hover:text-slate-700 transition-colors">Decode (Reveal)</button>
             </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             
             {/* Left: Image Upload */}
             <div className="flex flex-col gap-4">
               <h2 className="font-bold text-slate-800">1. Select Cover Image</h2>
               <div className="border-2 border-dashed border-slate-300 rounded-2xl h-72 flex flex-col items-center justify-center bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 transition-all cursor-pointer group">
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-slate-400 group-hover:text-indigo-500 group-hover:scale-110 transition-all">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  <p className="font-bold text-slate-700 mb-1">Click or drag image here</p>
                  <p className="text-xs text-slate-500 font-medium">PNG or JPG up to 5MB</p>
               </div>
               <div className="flex justify-between text-xs font-bold text-slate-400">
                 <span>Max capacity: ~250 KB</span>
                 <span>0 KB selected</span>
               </div>
             </div>

             {/* Right: Message & Password */}
             <div className="flex flex-col gap-4">
               <h2 className="font-bold text-slate-800">2. Secret Data</h2>
               
               <div className="flex-1 flex flex-col gap-4">
                 <textarea className="w-full flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none shadow-inner" placeholder="Enter the secret message you want to hide within the image..."></textarea>
                 
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                     <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                   </div>
                   <input type="password" placeholder="Encryption Password (Optional)" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-700 outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner" />
                 </div>
                 
                 <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl mt-2 transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 group">
                   <svg className="w-5 h-5 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                   Encode & Download
                 </button>
               </div>
             </div>

           </div>
        </div>

      </div>
    </div>
  );
}
