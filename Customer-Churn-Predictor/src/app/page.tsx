import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-200 font-sans p-4 md:p-8">
      
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-black text-white flex items-center gap-3">
               <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
               Churn<span className="text-rose-500 font-light">Predictor</span> AI
            </h1>
            <p className="text-neutral-400 mt-2">Identify at-risk customers before they cancel using ML classification.</p>
          </div>
          <div className="flex items-center gap-4 bg-neutral-800 p-2 rounded-xl border border-neutral-700">
             <button className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2 px-6 rounded-lg transition-colors text-sm">Run Batch Analysis</button>
             <button className="bg-neutral-700 hover:bg-neutral-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm flex items-center gap-2">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
               Export
             </button>
          </div>
        </header>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-2 h-full bg-rose-500"></div>
             <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">High Risk</p>
             <p className="text-3xl font-black text-white">124</p>
             <p className="text-xs font-bold text-rose-400 mt-2 flex items-center gap-1">
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
               +12 this week
             </p>
           </div>
           <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-2 h-full bg-orange-500"></div>
             <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Medium Risk</p>
             <p className="text-3xl font-black text-white">342</p>
             <p className="text-xs font-bold text-emerald-400 mt-2 flex items-center gap-1">
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>
               -5 this week
             </p>
           </div>
           <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-2 h-full bg-blue-500"></div>
             <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Retention Rate</p>
             <p className="text-3xl font-black text-white">94.2%</p>
             <p className="text-xs font-bold text-neutral-500 mt-2">Target: 95.0%</p>
           </div>
           <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500"></div>
             <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Model Accuracy</p>
             <p className="text-3xl font-black text-white">89.7%</p>
             <p className="text-xs font-bold text-neutral-500 mt-2">XGBoost Classifier</p>
           </div>
        </div>

        {/* Main Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Left: Customer List */}
           <div className="lg:col-span-2 flex flex-col gap-4">
             <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6">
               <div className="flex justify-between items-center mb-6">
                 <h2 className="font-bold text-white">At-Risk Customers</h2>
                 <div className="relative">
                   <svg className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                   <input type="text" placeholder="Search customer ID..." className="bg-neutral-900 border border-neutral-700 rounded-lg py-2 pl-9 pr-4 text-sm outline-none focus:border-rose-500 transition-colors text-white" />
                 </div>
               </div>

               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm">
                   <thead className="text-xs uppercase tracking-wider text-neutral-500 border-b border-neutral-700">
                     <tr>
                       <th className="pb-3 font-bold">Customer ID</th>
                       <th className="pb-3 font-bold">Plan</th>
                       <th className="pb-3 font-bold">Usage Drop</th>
                       <th className="pb-3 font-bold">Tickets</th>
                       <th className="pb-3 font-bold text-right">Churn Prob.</th>
                       <th className="pb-3"></th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-neutral-800">
                     {[
                       { id: "CUS-8942", plan: "Enterprise", usage: "-45%", tickets: 3, prob: 94, color: "text-rose-400" },
                       { id: "CUS-1029", plan: "Pro", usage: "-22%", tickets: 1, prob: 88, color: "text-rose-400" },
                       { id: "CUS-5511", plan: "Pro", usage: "-15%", tickets: 0, prob: 76, color: "text-orange-400" },
                       { id: "CUS-9920", plan: "Basic", usage: "-50%", tickets: 5, prob: 71, color: "text-orange-400" },
                       { id: "CUS-3401", plan: "Enterprise", usage: "-5%", tickets: 2, prob: 65, color: "text-orange-400" }
                     ].map((c, i) => (
                       <tr key={i} className="hover:bg-neutral-700/50 transition-colors">
                         <td className="py-4 font-mono font-bold text-white">{c.id}</td>
                         <td className="py-4 text-neutral-300">{c.plan}</td>
                         <td className="py-4 text-neutral-300">{c.usage}</td>
                         <td className="py-4 text-neutral-300">{c.tickets}</td>
                         <td className={`py-4 text-right font-black ${c.color}`}>{c.prob}%</td>
                         <td className="py-4 text-right">
                           <button className="text-neutral-400 hover:text-white transition-colors bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-xs font-bold">View</button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             </div>
           </div>

           {/* Right: Feature Importance */}
           <div className="flex flex-col gap-4">
             <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 flex-1">
               <h2 className="font-bold text-white mb-6">Key Churn Factors (SHAP)</h2>
               
               <div className="space-y-6">
                 {[
                   { feature: "Support Ticket Frequency", val: 85 },
                   { feature: "Login Frequency Drop", val: 72 },
                   { feature: "Days Since Last Purchase", val: 64 },
                   { feature: "NPS Score", val: 51 },
                   { feature: "Plan Type (Basic)", val: 38 }
                 ].map((f, i) => (
                   <div key={i}>
                     <div className="flex justify-between text-xs font-bold text-neutral-400 mb-2">
                       <span>{f.feature}</span>
                       <span className="text-white">{f.val}% Impact</span>
                     </div>
                     <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full" style={{ width: `${f.val}%` }}></div>
                     </div>
                   </div>
                 ))}
               </div>

               <div className="mt-8 pt-6 border-t border-neutral-700">
                 <button className="w-full bg-neutral-700 hover:bg-neutral-600 text-white font-bold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                   Retrain Model
                 </button>
               </div>
             </div>
           </div>

        </div>
      </div>
    </div>
  );
}
