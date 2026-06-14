import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#D4D4D4] font-mono flex flex-col h-screen overflow-hidden">
      
      {/* Top Controls */}
      <header className="h-16 border-b border-[#1A1A1A] bg-[#0A0A0A] flex items-center justify-between px-6 shrink-0">
         <div className="flex items-center gap-4">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/30 rounded flex items-center justify-center">
               <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
             </div>
             <span className="font-bold tracking-widest text-white text-sm">WIRESHARK<span className="text-blue-500">_WEB</span></span>
           </div>
           
           <div className="h-6 w-px bg-[#222] mx-2"></div>
           
           <div className="flex items-center gap-2">
             <button className="bg-red-500/10 text-red-500 hover:bg-red-500/20 px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 transition-colors border border-red-500/20">
               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
               Stop Capture
             </button>
             <button className="bg-[#111] hover:bg-[#222] px-3 py-1.5 rounded text-xs font-bold border border-[#333] transition-colors">Restart</button>
             <button className="bg-[#111] hover:bg-[#222] px-3 py-1.5 rounded text-xs font-bold border border-[#333] transition-colors">Save PCAP</button>
           </div>
         </div>

         <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              <input type="text" className="w-full bg-[#111] border border-emerald-500/30 focus:border-emerald-500 rounded px-9 py-1.5 text-xs text-emerald-400 outline-none font-bold" defaultValue="tcp.port == 443 || tls" />
            </div>
         </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0">
        
        {/* Packet List */}
        <div className="flex-1 overflow-auto border-b border-[#1A1A1A]">
          <table className="w-full text-left text-xs whitespace-nowrap">
            <thead className="sticky top-0 bg-[#0A0A0A] border-b border-[#1A1A1A] z-10">
              <tr className="text-[#888]">
                <th className="p-2 font-normal w-16 text-right">No.</th>
                <th className="p-2 font-normal w-32">Time</th>
                <th className="p-2 font-normal w-48">Source</th>
                <th className="p-2 font-normal w-48">Destination</th>
                <th className="p-2 font-normal w-24">Protocol</th>
                <th className="p-2 font-normal w-24">Length</th>
                <th className="p-2 font-normal">Info</th>
              </tr>
            </thead>
            <tbody>
              {[
                { no: "1042", time: "0.000000", src: "192.168.1.105", dst: "104.18.32.7", proto: "TCP", len: "66", info: "54321 → 443 [SYN] Seq=0 Win=64240 Len=0 MSS=1460 WS=256 SACK_PERM", color: "text-[#D4D4D4]" },
                { no: "1043", time: "0.012450", src: "104.18.32.7", dst: "192.168.1.105", proto: "TCP", len: "66", info: "443 → 54321 [SYN, ACK] Seq=0 Ack=1 Win=65535 Len=0 MSS=1460", color: "text-[#D4D4D4]" },
                { no: "1044", time: "0.012501", src: "192.168.1.105", dst: "104.18.32.7", proto: "TCP", len: "54", info: "54321 → 443 [ACK] Seq=1 Ack=1 Win=131328 Len=0", color: "text-[#D4D4D4]" },
                { no: "1045", time: "0.015233", src: "192.168.1.105", dst: "104.18.32.7", proto: "TLSv1.3", len: "571", info: "Client Hello", color: "text-emerald-400 bg-emerald-500/10" },
                { no: "1046", time: "0.045112", src: "104.18.32.7", dst: "192.168.1.105", proto: "TLSv1.3", len: "1420", info: "Server Hello, Change Cipher Spec, Application Data", color: "text-emerald-400 bg-emerald-500/10" },
                { no: "1047", time: "0.045210", src: "192.168.1.105", dst: "104.18.32.7", proto: "TCP", len: "54", info: "54321 → 443 [ACK] Seq=518 Ack=1367 Win=131328 Len=0", color: "text-[#D4D4D4]" },
                { no: "1048", time: "0.089122", src: "192.168.1.105", dst: "8.8.8.8", proto: "DNS", len: "81", info: "Standard query 0x1a2b A github.com", color: "text-blue-400 bg-blue-500/10" },
                { no: "1049", time: "0.102344", src: "8.8.8.8", dst: "192.168.1.105", proto: "DNS", len: "97", info: "Standard query response 0x1a2b A 140.82.113.3", color: "text-blue-400 bg-blue-500/10" }
              ].map((p, i) => (
                <tr key={i} className={`border-b border-[#1A1A1A] hover:bg-[#111] cursor-pointer ${p.color || ''} ${i === 3 ? 'bg-[#222] border-[#444]' : ''}`}>
                  <td className="p-1 px-2 text-right text-[#888]">{p.no}</td>
                  <td className="p-1 px-2">{p.time}</td>
                  <td className="p-1 px-2">{p.src}</td>
                  <td className="p-1 px-2">{p.dst}</td>
                  <td className="p-1 px-2 font-bold">{p.proto}</td>
                  <td className="p-1 px-2">{p.len}</td>
                  <td className="p-1 px-2 font-mono truncate max-w-xl">{p.info}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Packet Details & Hex View */}
        <div className="h-72 shrink-0 flex flex-col md:flex-row min-h-0 bg-[#0A0A0A]">
          
          {/* Tree View */}
          <div className="flex-1 overflow-auto border-r border-[#1A1A1A] p-2">
            <div className="font-mono text-xs text-[#D4D4D4] leading-relaxed">
              <div className="flex items-center gap-1 cursor-pointer hover:bg-[#1A1A1A] py-0.5">
                <span className="text-[#888]">▶</span> Frame 1045: 571 bytes on wire (4568 bits), 571 bytes captured (4568 bits)
              </div>
              <div className="flex items-center gap-1 cursor-pointer hover:bg-[#1A1A1A] py-0.5">
                <span className="text-[#888]">▶</span> Ethernet II, Src: Apple_12:34:56 (a1:b2:c3:d4:e5:f6), Dst: Router_98:76:54 (98:76:54:32:10:fe)
              </div>
              <div className="flex items-center gap-1 cursor-pointer hover:bg-[#1A1A1A] py-0.5">
                <span className="text-[#888]">▶</span> Internet Protocol Version 4, Src: 192.168.1.105, Dst: 104.18.32.7
              </div>
              <div className="flex items-center gap-1 cursor-pointer hover:bg-[#1A1A1A] py-0.5">
                <span className="text-[#888]">▶</span> Transmission Control Protocol, Src Port: 54321, Dst Port: 443, Seq: 1, Ack: 1, Len: 517
              </div>
              <div className="pl-4 cursor-pointer hover:bg-[#1A1A1A] py-0.5">
                <span className="text-[#888] ml-[-12px]">▼</span> Transport Layer Security
              </div>
              <div className="pl-8 text-emerald-400 py-0.5 bg-[#1A1A1A]">
                TLSv1.3 Record Layer: Handshake Protocol: Client Hello
              </div>
              <div className="pl-12 text-[#888] py-0.5">
                Content Type: Handshake (22)
              </div>
              <div className="pl-12 text-[#888] py-0.5">
                Version: TLS 1.0 (0x0301)
              </div>
              <div className="pl-12 text-[#888] py-0.5">
                Length: 512
              </div>
            </div>
          </div>

          {/* Hex Dump */}
          <div className="w-full md:w-1/2 overflow-auto p-4 text-[11px] leading-relaxed text-[#888] font-mono bg-[#050505]">
             <div className="flex hover:bg-[#1A1A1A]">
               <span className="w-12 text-[#555]">0000</span>
               <span className="flex-1 tracking-widest text-[#D4D4D4]">98 76 54 32 10 fe a1 b2 c3 d4 e5 f6 08 00 45 00</span>
               <span className="w-32 tracking-[0.2em] text-[#A3A3A3]">.vT2..........E.</span>
             </div>
             <div className="flex hover:bg-[#1A1A1A]">
               <span className="w-12 text-[#555]">0010</span>
               <span className="flex-1 tracking-widest text-[#D4D4D4]">02 2b c1 a2 40 00 40 06 91 1a c0 a8 01 69 68 12</span>
               <span className="w-32 tracking-[0.2em] text-[#A3A3A3]">.+..@.@......ih.</span>
             </div>
             <div className="flex hover:bg-[#1A1A1A]">
               <span className="w-12 text-[#555]">0020</span>
               <span className="flex-1 tracking-widest text-[#D4D4D4]">20 07 d4 31 01 bb 4a 1f 2b 3c 9a 12 b4 8f 50 18</span>
               <span className="w-32 tracking-[0.2em] text-[#A3A3A3]"> ..1..J.+<....P.</span>
             </div>
             <div className="flex bg-[#222]">
               <span className="w-12 text-[#555]">0030</span>
               <span className="flex-1 tracking-widest text-emerald-400">02 01 12 34 00 00 <span className="bg-emerald-500/20 text-emerald-300">16 03 01 02 00 01 00 01 fc 03</span></span>
               <span className="w-32 tracking-[0.2em] text-[#A3A3A3]">...4..<span className="text-emerald-300">..........</span></span>
             </div>
             <div className="flex hover:bg-[#1A1A1A]">
               <span className="w-12 text-[#555]">0040</span>
               <span className="flex-1 tracking-widest text-[#D4D4D4]">03 ba c1 23 98 12 34 a1 b2 c3 d4 e5 f6 77 88 99</span>
               <span className="w-32 tracking-[0.2em] text-[#A3A3A3]">...#..4......w..</span>
             </div>
          </div>
        </div>

      </main>
      
      {/* Footer Status */}
      <footer className="h-6 bg-blue-600 text-white text-[10px] font-bold px-4 flex items-center justify-between shrink-0">
        <div className="flex gap-4">
          <span>Packets: 14,392</span>
          <span>Displayed: 1,049 (7.3%)</span>
          <span>Profile: Default</span>
        </div>
        <div>Ready</div>
      </footer>
    </div>
  );
}
