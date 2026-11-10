function ProjectArtwork({ id, language }: { id: string; language: "fa" | "en" }) {
  const en = language === "en";
  if (id === "hoora") return <svg className="project-art art-brand" viewBox="0 0 600 460" role="img" aria-label={en ? "Brand architecture schematic" : "طرح شماتیک معماری برند"}>
    <defs><linearGradient id="brassLine" x1="0" x2="1"><stop stopColor="#C5A46D" stopOpacity=".2"/><stop offset=".55" stopColor="#C5A46D"/><stop offset="1" stopColor="#F3F0E9" stopOpacity=".25"/></linearGradient></defs>
    <circle className="art-ring art-ring-main" cx="300" cy="230" r="154" fill="none" stroke="url(#brassLine)" strokeWidth="1"/><circle className="art-ring art-ring-dash" cx="300" cy="230" r="112" fill="none" stroke="#F3F0E9" strokeOpacity=".18" strokeDasharray="2 10"/>
    <ellipse className="art-orbit art-orbit-gold" cx="300" cy="230" rx="205" ry="75" transform="rotate(-36 300 230)" fill="none" stroke="#C5A46D" strokeOpacity=".5"/>
    <ellipse className="art-orbit art-orbit-silver" cx="300" cy="230" rx="205" ry="75" transform="rotate(36 300 230)" fill="none" stroke="#F3F0E9" strokeOpacity=".18"/>
    <path d="M300 76V384M146 230H454M191 121L409 339M409 121L191 339" stroke="#F3F0E9" strokeOpacity=".12"/>
    <circle className="art-core" cx="300" cy="230" r="43" fill="#C5A46D"/><circle className="art-core-inner" cx="300" cy="230" r="29" fill="#090A0C"/><circle className="art-core-light" cx="300" cy="230" r="8" fill="#F3F0E9"/>
    {[ [300,76],[454,230],[300,384],[146,230],[191,121],[409,339],[409,121],[191,339] ].map(([x,y],i)=><circle className="art-node" key={i} style={{"--node-index":i} as React.CSSProperties} cx={x} cy={y} r={i%2?5:3} fill="#C5A46D"/>)}
    <text x="24" y="34" fill="#A5A6A5" fontSize="10" letterSpacing="3">BRAND SYSTEM / CONCEPTUAL</text><text x="576" y="436" fill="#A5A6A5" fontSize="10" textAnchor="end">IDENTITY · STORY · DIGITAL</text>
  </svg>;
  if (id === "ehsas") return <svg className="project-art art-seo" viewBox="0 0 600 460" role="img" aria-label={en ? "Illustrative search structure, not performance data" : "ساختار نمایشی جست‌وجو، بدون داده عملکرد"}>
    <text x="24" y="34" fill="#A5A6A5" fontSize="10" letterSpacing="3">SEARCH STRUCTURE / SCHEMATIC</text>
    <g className="seo-branches" stroke="#C5A46D" strokeOpacity=".4" fill="none">{Array.from({length:5},(_,i)=><path className="art-branch" key={i} d={`M300 230L${105+i*98} ${95+(i%2)*270}`} />)}{Array.from({length:5},(_,i)=><path className="art-branch" key={i} d={`M300 230L${120+i*90} ${385-(i%2)*270}`} strokeOpacity=".2"/> )}</g>
    <circle className="seo-core" cx="300" cy="230" r="95" fill="#111317" stroke="#C5A46D" strokeWidth="1.5"/><circle className="seo-pulse" cx="300" cy="230" r="72" fill="none" stroke="#C5A46D" strokeOpacity=".25" strokeDasharray="3 8"/><text x="300" y="225" textAnchor="middle" fill="#F3F0E9" fontSize="18">SEO</text><text x="300" y="248" textAnchor="middle" fill="#A5A6A5" fontSize="10">STRUCTURE</text>
    {Array.from({length:10},(_,i)=><g className="seo-node" style={{"--node-index":i} as React.CSSProperties} key={i}><circle cx={100+(i%5)*100} cy={i<5?100:360} r={i%3===0?12:7} fill={i%3===0?"#C5A46D":"#191B20"} stroke="#C5A46D" strokeOpacity=".65"/><circle cx={100+(i%5)*100} cy={i<5?100:360} r="2" fill="#F3F0E9"/></g>)}
    <text x="576" y="436" fill="#A5A6A5" fontSize="10" textAnchor="end">CONTENT · TECHNICAL · DISCOVERY</text>
  </svg>;
  return <svg className="project-art art-funnel" viewBox="0 0 600 460" role="img" aria-label={en ? "Campaign and communication flow schematic" : "شماتیک مسیر کمپین و ارتباطات"}>
    <text x="24" y="34" fill="#A5A6A5" fontSize="10" letterSpacing="3">CAMPAIGN FLOW / SCHEMATIC</text>
    <g className="campaign-wires" fill="none" stroke="#C5A46D" strokeWidth="1.2">{[0,1,2,3].map(i=><path className="art-wire" key={i} d={`M${92+i*106} 115H${180+i*106}V${210+i*32}H${92+i*106}`} strokeOpacity={.7-i*.12}/>)}<path className="art-wire" d="M110 325H490M300 325V390" strokeOpacity=".35"/></g>
    {["RESEARCH","MESSAGE","CAMPAIGN","NETWORK","CONTENT"].map((label,i)=><g className="campaign-node" style={{"--node-index":i} as React.CSSProperties} key={label}><rect x={50+i*105} y={155+(i%2)*30} width="92" height="70" fill="#191B20" stroke="#C5A46D" strokeOpacity=".65"/><text x={96+i*105} y={194+(i%2)*30} textAnchor="middle" fill="#F3F0E9" fontSize="10">{label}</text></g>)}
    <path className="campaign-arrow" d="M300 390l-8-12h16z" fill="#C5A46D"/><text x="300" y="428" textAnchor="middle" fill="#A5A6A5" fontSize="10">COORDINATION · DELIVERY · FEEDBACK</text>
  </svg>;
}

export default ProjectArtwork;
