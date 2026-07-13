'use client'

export function InboundPOFlowchart() {
  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl p-4">
      {/* Legend */}
      <div className="flex items-center gap-5 mb-4 text-[10px] text-gray-500 flex-wrap">
        <span className="text-gray-700 font-semibold text-xs">Legend</span>
        <div className="flex items-center gap-1.5"><div className="w-6 h-3 rounded-full bg-[#207868]" /><span>SD Action</span></div>
        <div className="flex items-center gap-1.5"><div className="w-6 h-3 rounded bg-white border border-gray-400" /><span>Manual Action</span></div>
        <div className="flex items-center gap-1.5"><div className="w-3.5 h-3.5 rotate-45 bg-white border border-yellow-400" /><span>Decision</span></div>
        <div className="flex items-center gap-1.5"><div className="w-6 h-3 bg-[#207868]" style={{clipPath:'polygon(8% 0%,100% 0%,92% 100%,0% 100%)'}} /><span>System Process</span></div>
        <div className="flex items-center gap-1.5"><div className="w-6 h-3 rounded-full bg-[#2C88D9]" /><span>Start / End</span></div>
      </div>

      {/* SVG Flowchart - Full diagram fit in one view */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 1100 920"
          width="100%"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fontFamily: 'system-ui, sans-serif' }}
        >
          {/* ─── ARROWS / CONNECTORS ─── */}
          {/* INBOUND → PO Creation */}
          <line x1="550" y1="38" x2="550" y2="56" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* PO Creation → Incoming PO */}
          <line x1="550" y1="82" x2="550" y2="100" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Incoming PO → split horizontal line */}
          <line x1="550" y1="120" x2="550" y2="132" stroke="#888" strokeWidth="1.5"/>
          {/* horizontal spine */}
          <line x1="160" y1="132" x2="940" y2="132" stroke="#888" strokeWidth="1.5"/>
          {/* → FMCG diamond */}
          <line x1="220" y1="132" x2="220" y2="150" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* → HardCopy */}
          <line x1="550" y1="132" x2="550" y2="150" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* → FRESH diamond */}
          <line x1="880" y1="132" x2="880" y2="150" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* FMCG → Regular + Dropship */}
          <line x1="220" y1="192" x2="220" y2="204" stroke="#888" strokeWidth="1.5"/>
          <line x1="100" y1="204" x2="340" y2="204" stroke="#888" strokeWidth="1.5"/>
          <line x1="100" y1="204" x2="100" y2="216" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="340" y1="204" x2="340" y2="216" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* FMCG Regular → Qty Check */}
          <line x1="100" y1="242" x2="100" y2="260" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Qty Check → Good/Bad diamond */}
          <line x1="100" y1="282" x2="100" y2="300" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Good/Bad → Good + Bad */}
          <line x1="100" y1="342" x2="100" y2="354" stroke="#888" strokeWidth="1.5"/>
          <line x1="40" y1="354" x2="160" y2="354" stroke="#888" strokeWidth="1.5"/>
          <line x1="40" y1="354" x2="40" y2="366" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="160" y1="354" x2="160" y2="366" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Good → Receive PO */}
          <line x1="40" y1="386" x2="40" y2="404" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Receive PO → Packaging Issue diamond */}
          <line x1="40" y1="428" x2="40" y2="446" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Packaging Issue → Leaks + OK */}
          <line x1="40" y1="488" x2="40" y2="500" stroke="#888" strokeWidth="1.5"/>
          <line x1="14" y1="500" x2="66" y2="500" stroke="#888" strokeWidth="1.5"/>
          <line x1="14" y1="500" x2="14" y2="512" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="66" y1="500" x2="66" y2="512" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Leaks → Deduct */}
          <line x1="14" y1="532" x2="14" y2="550" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Deduct → Create BA */}
          <line x1="14" y1="574" x2="14" y2="592" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Create BA → Back to Supplier */}
          <line x1="14" y1="616" x2="14" y2="634" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Bad → Revisi PO */}
          <line x1="160" y1="386" x2="160" y2="404" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* FMCG Dropship → Info HO → Receive PO */}
          <line x1="340" y1="242" x2="340" y2="260" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="340" y1="290" x2="340" y2="308" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* FRESH → Regular + Dropship */}
          <line x1="880" y1="192" x2="880" y2="204" stroke="#888" strokeWidth="1.5"/>
          <line x1="760" y1="204" x2="1000" y2="204" stroke="#888" strokeWidth="1.5"/>
          <line x1="760" y1="204" x2="760" y2="216" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="1000" y1="204" x2="1000" y2="216" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* FRESH Regular → Qty Check */}
          <line x1="760" y1="242" x2="760" y2="260" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Qty Check → Regular + Weight */}
          <line x1="760" y1="282" x2="760" y2="294" stroke="#888" strokeWidth="1.5"/>
          <line x1="700" y1="294" x2="820" y2="294" stroke="#888" strokeWidth="1.5"/>
          <line x1="700" y1="294" x2="700" y2="306" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="820" y1="294" x2="820" y2="306" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Regular → Good/Bad */}
          <line x1="700" y1="328" x2="700" y2="346" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Good/Bad → Good + Bad */}
          <line x1="700" y1="388" x2="700" y2="400" stroke="#888" strokeWidth="1.5"/>
          <line x1="640" y1="400" x2="760" y2="400" stroke="#888" strokeWidth="1.5"/>
          <line x1="640" y1="400" x2="640" y2="412" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="760" y1="400" x2="760" y2="412" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Good → Receive PO */}
          <line x1="640" y1="432" x2="640" y2="450" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Receive PO → Quality Product */}
          <line x1="640" y1="474" x2="640" y2="492" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Quality Product → Good + Damage */}
          <line x1="640" y1="534" x2="640" y2="546" stroke="#888" strokeWidth="1.5"/>
          <line x1="590" y1="546" x2="690" y2="546" stroke="#888" strokeWidth="1.5"/>
          <line x1="590" y1="546" x2="590" y2="558" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="690" y1="546" x2="690" y2="558" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Damage → Create BA */}
          <line x1="690" y1="578" x2="690" y2="596" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Create BA → Back Supplier */}
          <line x1="690" y1="620" x2="690" y2="638" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          {/* Bad → Revisi */}
          <line x1="760" y1="432" x2="760" y2="450" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* FRESH Dropship */}
          <line x1="1000" y1="242" x2="1000" y2="260" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="1000" y1="290" x2="1000" y2="308" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* ── EOD Phase divider line connector ── */}
          <line x1="550" y1="700" x2="550" y2="718" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="550" y1="742" x2="550" y2="760" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="550" y1="784" x2="550" y2="802" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>
          <line x1="550" y1="832" x2="550" y2="850" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* convergence lines to EOD phase - from all branches */}
          <line x1="14" y1="660" x2="14" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="14" y1="680" x2="550" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="340" y1="334" x2="340" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="590" y1="580" x2="550" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2" style={{display:'none'}}/>
          <line x1="690" y1="662" x2="690" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="690" y1="680" x2="550" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="1000" y1="334" x2="1000" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="1000" y1="680" x2="550" y2="680" stroke="#888" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="550" y1="680" x2="550" y2="698" stroke="#888" strokeWidth="1.5" markerEnd="url(#arr)"/>

          {/* Arrow marker */}
          <defs>
            <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0.5 L0,5.5 L5,3 z" fill="#888"/>
            </marker>
          </defs>

          {/* ─── NODES ─── */}

          {/* INBOUND */}
          <rect x="490" y="10" width="120" height="28" rx="14" fill="#2C88D9"/>
          <text x="550" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="white">INBOUND</text>

          {/* PO Creation */}
          <rect x="490" y="56" width="120" height="26" rx="3" fill="#1a6ba8"/>
          <text x="550" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fill="white">PO CREATION</text>

          {/* PO Submitted label */}
          <text x="550" y="94" textAnchor="middle" fontSize="8" fill="#666">PO CONFIRMED</text>

          {/* Incoming PO */}
          <rect x="490" y="100" width="120" height="22" rx="3" fill="white" stroke="#c0c0c0" strokeWidth="1"/>
          <text x="550" y="114" textAnchor="middle" fontSize="10" fill="#333">Incoming PO</text>

          {/* ── FMCG Diamond ── */}
          <rect x="194" y="150" width="52" height="42" rx="3" transform="rotate(0)" fill="white" stroke="#aaa" strokeWidth="1.5"/>
          <polygon points="220,150 246,171 220,192 194,171" fill="white" stroke="#aaa" strokeWidth="1.5"/>
          <text x="220" y="168" textAnchor="middle" fontSize="9" fontWeight="700" fill="#333">FMCG</text>

          {/* ── Hard Copy Handover (center) ── */}
          <rect x="490" y="150" width="120" height="38" rx="3" fill="#BD34D1"/>
          <text x="550" y="164" textAnchor="middle" fontSize="9" fontWeight="600" fill="white">Hard Copy</text>
          <text x="550" y="178" textAnchor="middle" fontSize="9" fontWeight="600" fill="white">Handover</text>
          <rect x="490" y="195" width="120" height="28" rx="3" fill="#fce7a8" stroke="#e5c85c" strokeWidth="1"/>
          <text x="550" y="209" textAnchor="middle" fontSize="8" fill="#7a6000">Revisi before</text>
          <text x="550" y="220" textAnchor="middle" fontSize="8" fill="#7a6000">settlement</text>

          {/* ── FRESH Diamond ── */}
          <polygon points="880,150 910,171 880,192 850,171" fill="white" stroke="#aaa" strokeWidth="1.5"/>
          <text x="880" y="166" textAnchor="middle" fontSize="8" fontWeight="700" fill="#333">FRESH/</text>
          <text x="880" y="177" textAnchor="middle" fontSize="8" fontWeight="700" fill="#333">FROZEN</text>

          {/* ── FMCG Branches ── */}
          {/* Regular pill */}
          <rect x="62" y="216" width="76" height="26" rx="13" fill="#f2f5f7" stroke="#c3cfd9" strokeWidth="1" strokeDasharray="4,3"/>
          <text x="100" y="232" textAnchor="middle" fontSize="10" fill="#333">Regular</text>
          {/* Dropship pill */}
          <rect x="302" y="216" width="76" height="26" rx="13" fill="#f2f5f7" stroke="#c3cfd9" strokeWidth="1" strokeDasharray="4,3"/>
          <text x="340" y="232" textAnchor="middle" fontSize="10" fill="#333">Dropship</text>

          {/* FMCG Qty Check */}
          <polygon points="100,260 134,271 100,282 66,271" fill="#207868"/>
          <text x="100" y="274" textAnchor="middle" fontSize="8" fontWeight="600" fill="white">Quantity</text>
          <text x="100" y="283" textAnchor="middle" fontSize="8" fontWeight="600" fill="white" style={{display:'none'}}>Check</text>
          <rect x="66" y="260" width="68" height="22" rx="0" fill="#207868"/>
          <text x="100" y="274" textAnchor="middle" fontSize="8" fontWeight="600" fill="white">Quantity Check</text>

          {/* FMCG Good/Bad */}
          <polygon points="100,300 130,321 100,342 70,321" fill="#d2e4e1" stroke="#207868" strokeWidth="1"/>
          <text x="100" y="318" textAnchor="middle" fontSize="8" fill="#333">Good /</text>
          <text x="100" y="329" textAnchor="middle" fontSize="8" fill="#333">Bad?</text>

          {/* Good label */}
          <text x="38" y="362" textAnchor="middle" fontSize="8" fill="#555">Good</text>
          {/* Bad label */}
          <text x="162" y="362" textAnchor="middle" fontSize="8" fill="#555">Bad</text>

          {/* Receive PO - FMCG Good */}
          <rect x="10" y="366" width="60" height="20" rx="0" fill="#207868" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)' }}/>
          <text x="40" y="379" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Receive PO</text>
          <text x="40" y="390" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white" style={{display:'none'}}>On SD</text>
          <rect x="10" y="366" width="60" height="28" fill="#207868" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="40" y="377" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Receive PO</text>
          <text x="40" y="389" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">On SD</text>

          {/* Packaging Issue diamond */}
          <polygon points="40,446 66,467 40,488 14,467" fill="#d2e4e1" stroke="#207868" strokeWidth="1"/>
          <text x="40" y="464" textAnchor="middle" fontSize="7" fill="#333">Pkg</text>
          <text x="40" y="475" textAnchor="middle" fontSize="7" fill="#333">Issue?</text>

          {/* OK label */}
          <text x="68" y="508" textAnchor="middle" fontSize="8" fill="#555">OK</text>
          {/* Leaks label */}
          <text x="12" y="508" textAnchor="middle" fontSize="8" fill="#555">Leaks</text>

          {/* Stock live on supplier */}
          <rect x="44" y="512" width="44" height="28" rx="4" fill="white" stroke="#aaa" strokeWidth="1"/>
          <text x="66" y="524" textAnchor="middle" fontSize="6.5" fill="#555">Stock on</text>
          <text x="66" y="534" textAnchor="middle" fontSize="6.5" fill="#555">supplier</text>

          {/* Deduct dashboard */}
          <rect x="-16" y="512" width="60" height="20" rx="2" fill="#d2e4e1" stroke="#207868" strokeWidth="1" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="14" y="526" textAnchor="middle" fontSize="6.5" fill="#333">Deduct dash</text>

          {/* Create BA - FMCG */}
          <rect x="-16" y="550" width="60" height="22" rx="2" fill="#d2e4e1" stroke="#207868" strokeWidth="1" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="14" y="564" textAnchor="middle" fontSize="6.5" fill="#333">Create BA</text>

          {/* Back to Supplier - FMCG */}
          <rect x="-16" y="592" width="60" height="22" rx="11" fill="#fce0e5" stroke="#c0505a" strokeWidth="1"/>
          <text x="14" y="606" textAnchor="middle" fontSize="6.5" fill="#a03" >Back to</text>
          <text x="14" y="616" textAnchor="middle" fontSize="6.5" fill="#a03">Supplier</text>

          {/* Revisi PO - FMCG Bad */}
          <rect x="130" y="366" width="62" height="36" rx="3" fill="#d0cabf"/>
          <text x="161" y="380" textAnchor="middle" fontSize="7.5" fill="#333">Revisi PO</text>
          <text x="161" y="392" textAnchor="middle" fontSize="7.5" fill="#333">after rv</text>

          {/* ── FMCG Dropship ── */}
          {/* Info HO */}
          <polygon points="340,260 370,275 340,290 310,275" fill="#2C88D9"/>
          <text x="340" y="272" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Information</text>
          <text x="340" y="283" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">HO for receive</text>

          {/* Receive PO Dropship */}
          <rect x="306" y="308" width="68" height="26" fill="#207868" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="340" y="319" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Receive PO</text>
          <text x="340" y="330" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">On SD</text>

          {/* ── FRESH Branches ── */}
          {/* Regular pill */}
          <rect x="722" y="216" width="76" height="26" rx="13" fill="#e1e5ec" stroke="#9eadba" strokeWidth="1" strokeDasharray="4,3"/>
          <text x="760" y="232" textAnchor="middle" fontSize="10" fill="#333">Regular</text>
          {/* Dropship pill */}
          <rect x="962" y="216" width="76" height="26" rx="13" fill="#e1e5ec" stroke="#9eadba" strokeWidth="1" strokeDasharray="4,3"/>
          <text x="1000" y="232" textAnchor="middle" fontSize="10" fill="#333">Dropship</text>

          {/* FRESH Qty Check */}
          <rect x="726" y="260" width="68" height="22" rx="0" fill="#207868"/>
          <text x="760" y="274" textAnchor="middle" fontSize="8" fontWeight="600" fill="white">Quantity Check</text>

          {/* Regular / Weight split */}
          <rect x="672" y="306" width="56" height="22" rx="3" fill="#d2e4e1" stroke="#207868" strokeWidth="1" strokeDasharray="4,3"/>
          <text x="700" y="320" textAnchor="middle" fontSize="8" fill="#333">Regular</text>
          <rect x="792" y="306" width="56" height="22" rx="3" fill="#d2e4e1" stroke="#207868" strokeWidth="1" strokeDasharray="4,3"/>
          <text x="820" y="320" textAnchor="middle" fontSize="8" fill="#333">Weight</text>

          {/* Weight note */}
          <rect x="790" y="334" width="58" height="44" rx="2" fill="#d0cabf"/>
          <text x="819" y="349" textAnchor="middle" fontSize="6.5" fill="#333">Wajib thermo,</text>
          <text x="819" y="361" textAnchor="middle" fontSize="6.5" fill="#333">confirm ke</text>
          <text x="819" y="373" textAnchor="middle" fontSize="6.5" fill="#333">ISCM</text>

          {/* FRESH Regular Good/Bad */}
          <polygon points="700,346 726,367 700,388 674,367" fill="#d2e4e1" stroke="#207868" strokeWidth="1"/>
          <text x="700" y="364" textAnchor="middle" fontSize="8" fill="#333">Good /</text>
          <text x="700" y="375" textAnchor="middle" fontSize="8" fill="#333">Bad?</text>

          {/* Good / Bad labels */}
          <text x="638" y="408" textAnchor="middle" fontSize="8" fill="#555">Good</text>
          <text x="762" y="408" textAnchor="middle" fontSize="8" fill="#555">Bad</text>

          {/* Receive PO - FRESH Good */}
          <rect x="606" y="412" width="68" height="22" fill="#207868" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="640" y="421" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Receive PO</text>
          <text x="640" y="432" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">On SD</text>

          {/* Quality Product diamond */}
          <polygon points="640,492 668,513 640,534 612,513" fill="#d2e4e1" stroke="#207868" strokeWidth="1"/>
          <text x="640" y="510" textAnchor="middle" fontSize="7" fill="#333">Quality</text>
          <text x="640" y="521" textAnchor="middle" fontSize="7" fill="#333">Product?</text>

          {/* Good / Damage labels */}
          <text x="588" y="554" textAnchor="middle" fontSize="8" fill="#555">Good</text>
          <text x="692" y="554" textAnchor="middle" fontSize="8" fill="#555">Damage</text>

          {/* Stock live on supplier - FRESH */}
          <rect x="560" y="558" width="56" height="30" rx="4" fill="white" stroke="#aaa" strokeWidth="1"/>
          <text x="588" y="571" textAnchor="middle" fontSize="6.5" fill="#555">Stock on</text>
          <text x="588" y="582" textAnchor="middle" fontSize="6.5" fill="#555">supplier dash</text>

          {/* Create BA - FRESH */}
          <rect x="660" y="558" width="60" height="22" rx="2" fill="#d2e4e1" stroke="#207868" strokeWidth="1" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="690" y="572" textAnchor="middle" fontSize="7" fill="#333">Create BA</text>

          {/* Back to Supplier - FRESH */}
          <rect x="658" y="596" width="64" height="24" rx="12" fill="#fce0e5" stroke="#c0505a" strokeWidth="1"/>
          <text x="690" y="608" textAnchor="middle" fontSize="6.5" fill="#a03">Back to</text>
          <text x="690" y="619" textAnchor="middle" fontSize="6.5" fill="#a03">Supplier</text>

          {/* Revisi PO - FRESH Bad */}
          <rect x="728" y="412" width="64" height="36" rx="3" fill="#d0cabf"/>
          <text x="760" y="428" textAnchor="middle" fontSize="7.5" fill="#333">Revisi PO</text>
          <text x="760" y="440" textAnchor="middle" fontSize="7.5" fill="#333">after rv</text>

          {/* ── FRESH Dropship ── */}
          {/* Info HO */}
          <polygon points="1000,260 1030,275 1000,290 970,275" fill="#2C88D9"/>
          <text x="1000" y="272" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Information HO</text>
          <text x="1000" y="283" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">for receive</text>

          {/* Receive PO Dropship - Fresh */}
          <rect x="966" y="308" width="68" height="26" fill="#207868" style={{clipPath:'polygon(6% 0%,100% 0%,94% 100%,0% 100%)'}}/>
          <text x="1000" y="319" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">Receive PO</text>
          <text x="1000" y="330" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="white">On SD</text>

          {/* ── EOD PHASE DIVIDER ── */}
          <line x1="20" y1="690" x2="1080" y2="690" stroke="#F7C325" strokeWidth="2.5" strokeDasharray="0"/>
          <text x="540" y="710" textAnchor="middle" fontSize="9" fill="#a07800" fontWeight="600">──── EOD / Reporting Phase ────</text>

          {/* Report in Warehouse Control */}
          <rect x="476" y="718" width="148" height="24" fill="#207868" style={{clipPath:'polygon(4% 0%,100% 0%,96% 100%,0% 100%)'}}/>
          <text x="550" y="733" textAnchor="middle" fontSize="9" fontWeight="600" fill="white">Report in Warehouse Control</text>

          {/* Report email daily */}
          <rect x="476" y="760" width="148" height="24" fill="#207868" style={{clipPath:'polygon(4% 0%,100% 0%,96% 100%,0% 100%)'}}/>
          <text x="550" y="775" textAnchor="middle" fontSize="9" fontWeight="600" fill="white">Report email daily</text>

          {/* Hardcopy Handover */}
          <rect x="476" y="802" width="148" height="30" rx="3" fill="#BD34D1"/>
          <text x="550" y="820" textAnchor="middle" fontSize="9" fontWeight="600" fill="white">Hardcopy Handover</text>

          {/* END */}
          <rect x="490" y="850" width="120" height="28" rx="14" fill="#D3455B"/>
          <text x="550" y="868" textAnchor="middle" fontSize="11" fontWeight="600" fill="white">END</text>

        </svg>
      </div>

      <p className="text-center text-[9px] text-gray-400 mt-2">
        Supply Chain · Inbound PO Workflow — sesuai diagram Whimsical
      </p>
    </div>
  )
}