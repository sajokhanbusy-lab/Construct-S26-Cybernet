(()=>{
'use strict';
const $=id=>document.getElementById(id);
const stop=new Set(('the a an and or but if then than of to in on at for from with by as is are was were be been being it its this that these those you your we our they their he she his her i me my do does did can could should would will just very really about into over under after before because what when where which who why how all any some more most much many not no yes so too also only own same such than there here have has had having want wants wanted feel feels feeling make makes made get gets got look looks like think thinks thought know knows knew people person things thing life mind self real really maybe perhaps every each another again still never always'.split(' '));
const patterns={
 love:[
  ['WHY DO YOU PULL AWAY?','contradiction'],
  ['WHO TAUGHT YOU TO HIDE?','hidden'],
  ['YOU WANT IT. SO WHY RUN?','identity']
 ],
 ai:[
  ['WHO IS REALLY IN CONTROL?','contradiction'],
  ['WHY DOES IT FEEL REAL?','hidden'],
  ['WHAT IS IT LEARNING FROM YOU?','identity']
 ],
 avoid:[
  ['WHY PUSH AWAY WHAT YOU WANT?','contradiction'],
  ['WHAT ARE YOU PROTECTING?','hidden'],
  ['WHO GETS CLOSE ENOUGH?','identity']
 ],
 mind:[
  ['WHO IS REALLY CHOOSING?','contradiction'],
  ['WHAT IS YOUR MIND HIDING?','hidden'],
  ['WHICH SELF IS IN CHARGE?','identity']
 ],
 generic:[
  ['WHAT ARE YOU NOT SEEING?','contradiction'],
  ['THE REAL REASON IS HIDDEN','hidden'],
  ['WHAT DOES THIS SAY ABOUT YOU?','identity']
 ]
};
function getTopic(){
 const t=(($('title')?.value||'')+' '+($('tx')?.value||'')).toLowerCase();
 if(/artificial intelligence|\bai\b|chatbot|algorithm|machine|girlfriend/.test(t))return 'ai';
 if(/love|relationship|attachment|intimacy|avoidant|pufferfish|push away|pull away/.test(t))return 'love';
 if(/avoid|withdraw|distance|reject|fear of closeness|vulnerab/.test(t))return 'avoid';
 if(/mind|unconscious|identity|ego|personality|psycholog|self|control|behavio/.test(t))return 'mind';
 return 'generic';
}
function keyPhrases(){
 const raw=(($('title')?.value||'')+' '+($('tx')?.value||'')).toLowerCase().match(/[a-z][a-z'-]{3,}/g)||[];
 const freq={};raw.forEach(w=>{if(!stop.has(w))freq[w]=(freq[w]||0)+1});
 return Object.keys(freq).sort((a,b)=>freq[b]-freq[a]).slice(0,6);
}
function chooseHooks(){
 const p=patterns[getTopic()];
 const words=keyPhrases();
 const hooks=p.map(x=>x[0]);
 if(words.length&&getTopic()==='generic'){
  hooks[1]='WHAT IS '+words[0].toUpperCase()+' HIDING?';
  hooks[2]='IS THIS REALLY YOU?';
 }
 return hooks;
}
function fitText(ctx,text,x,y,maxW,maxH){
 const words=text.split(' '),lines=[];let line='';
 ctx.font='900 94px Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';
 for(const w of words){const test=line?line+' '+w:w;if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w}else line=test}
 if(line)lines.push(line);
 while(lines.length>3){lines[lines.length-2]+=' '+lines.pop()}
 const lineH=Math.min(112,maxH/lines.length);
 lines.forEach((s,i)=>{
  const parts=s.split(' ');let colorIndex=parts.length-1;
  const isQuestion=/\?/.test(s);
  ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.font='900 '+Math.floor(lineH*.83)+'px Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';
  ctx.lineWidth=9;ctx.strokeStyle='#020403';ctx.lineJoin='round';
  const yy=y+(i-(lines.length-1)/2)*lineH;
  ctx.strokeText(s,x,yy,maxW);
  let cursor=x;
  parts.forEach((word,j)=>{
   const token=word+(j<parts.length-1?' ':'');
   const c=(j===colorIndex||(/\?$/.test(word)))?'#a5ff35':(i===1?'#ff334e':'#f2f5f0');
   ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=12;
   ctx.fillText(token,cursor,yy,maxW-(cursor-x));
   cursor+=ctx.measureText(token).width;
  });
 });
}
function drawTexture(ctx,seed){
 let s=seed+1;const rand=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
 ctx.save();
 for(let i=0;i<2100;i++){const x=rand()*1280,y=rand()*720,a=rand()*.18;ctx.fillStyle='rgba(180,255,210,'+a+')';ctx.fillRect(x,y,rand()*2+0.4,rand()*2+0.4)}
 for(let y=0;y<720;y+=5){ctx.fillStyle='rgba(0,0,0,.17)';ctx.fillRect(0,y,1280,1)}
 ctx.restore();
}
function drawMotif(ctx,kind,seed){
 const cx=610,cy=360;ctx.save();ctx.lineWidth=3;
 if(kind==='contradiction'){
  ctx.strokeStyle='#ff2548';ctx.shadowColor='#ff2548';ctx.shadowBlur=24;
  ctx.beginPath();ctx.arc(cx,cy,118,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-85,cy-85);ctx.lineTo(cx+85,cy+85);ctx.moveTo(cx+85,cy-85);ctx.lineTo(cx-85,cy+85);ctx.stroke();
  ctx.fillStyle='#ff2548';ctx.font='bold 100px monospace';ctx.fillText('?',cx-28,cy+34);
 }else if(kind==='hidden'){
  ctx.strokeStyle='#39ff7a';ctx.shadowColor='#39ff7a';ctx.shadowBlur=20;
  for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(cx,cy,30+i*25,Math.PI*.15,Math.PI*1.85);ctx.stroke()}
  ctx.fillStyle='#39ff7a';ctx.font='bold 30px monospace';ctx.fillText('SIGNAL',cx-53,cy+10);
  ctx.fillRect(cx-4,cy-145,8,70);
 }else{
  ctx.strokeStyle='#f2f5f0';ctx.shadowColor='#f2f5f0';ctx.shadowBlur=18;
  ctx.beginPath();ctx.moveTo(cx,cy-145);ctx.lineTo(cx+115,cy);ctx.lineTo(cx,cy+145);ctx.lineTo(cx-115,cy);ctx.closePath();ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,45,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#ff2548';ctx.font='bold 34px monospace';ctx.fillText('YOU?',cx-43,cy+12);
 }
 ctx.restore();
}
async function loadMascot(){
 const f=$('thumbMascot')?.files?.[0];
 if(f){const url=URL.createObjectURL(f);const im=new Image();im.src=url;await im.decode();return {im,url}}
 const own=$('pics')?.files?.[0];
 if(own){const url=URL.createObjectURL(own);const im=new Image();im.src=url;await im.decode();return {im,url}}
 return null;
}
function drawMascot(ctx,mascot,variant){
 const x=0,y=0,w=590,h=720;
 if(mascot){
  const im=mascot.im,scale=Math.max(w/im.width,h/im.height),sw=w/scale,sh=h/scale;
  const sx=(im.width-sw)*.5,sy=(im.height-sh)*.5;
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.filter='contrast(1.14) saturate(.86)';
  ctx.drawImage(im,sx,sy,sw,sh,x,y,w,h);ctx.filter='none';
  ctx.restore();
 }else{
  const g=ctx.createRadialGradient(280,280,30,280,360,460);g.addColorStop(0,'#163c2a');g.addColorStop(1,'#020705');
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#aaffc1';ctx.font='bold 28px monospace';ctx.textAlign='center';
  ctx.fillText('UPLOAD EZRA',295,335);ctx.fillText('MASCOT',295,375);
 }
 const g=ctx.createLinearGradient(410,0,690,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(1,'#030705');
 ctx.fillStyle=g;ctx.fillRect(350,0,340,720);
 ctx.fillStyle='rgba(57,255,122,.10)';ctx.fillRect(0,0,8,720);
 ctx.fillStyle='rgba(255,36,64,.65)';ctx.fillRect(576,0,3,720);
}
function makeCard(hook,index,mascot){
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;
 const c=canvas.getContext('2d');
 const bg=c.createLinearGradient(0,0,1280,720);bg.addColorStop(0,'#020604');bg.addColorStop(.55,'#07110b');bg.addColorStop(1,'#020403');c.fillStyle=bg;c.fillRect(0,0,1280,720);
 drawMotif(c,['contradiction','hidden','identity'][index],index);
 drawMascot(c,mascot,index);
 c.fillStyle='rgba(0,0,0,.55)';c.fillRect(660,0,620,720);
 const glow=c.createRadialGradient(950,350,5,950,350,520);glow.addColorStop(0,index===1?'rgba(57,255,122,.16)':'rgba(255,35,66,.13)');glow.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=glow;c.fillRect(590,0,690,720);
 c.strokeStyle=index===1?'#39ff7a':'#ff2548';c.lineWidth=2;c.globalAlpha=.75;c.beginPath();c.moveTo(680,70);c.lineTo(680,650);c.stroke();c.globalAlpha=1;
 c.textAlign='left';c.fillStyle='#9affb7';c.font='bold 18px monospace';c.fillText('CONSTRUCT  /  '+['THE CONTRADICTION','THE HIDDEN MECHANISM','THE IDENTITY TEST'][index],730,118);
 fitText(c,hook,730,370,500,420);
 c.fillStyle='rgba(255,255,255,.5)';c.font='14px monospace';c.fillText('ORIGINAL CONCEPT  /  '+String(index+1).padStart(2,'0'),730,660);
 drawTexture(c,index*71+3);
 return canvas;
}
function saveCanvas(canvas,name){
 const a=document.createElement('a');a.download=name;a.href=canvas.toDataURL('image/png');a.click();
}
async function generate(){
 const btn=$('thumbGenerate'),status=$('thumbStatus'),out=$('thumbResults');
 btn.disabled=true;status.textContent='Reading your script and building curiosity angles…';out.innerHTML='';
 try{
  const mascot=await loadMascot(),hooks=chooseHooks();
  hooks.forEach((hook,i)=>{
   const card=document.createElement('div');card.style.cssText='background:#030906;border:1px solid #245b37;padding:8px;min-width:0';
   const canvas=makeCard(hook,i,mascot);canvas.style.cssText='width:100%;height:auto;display:block;border:1px solid #183c27';
   const label=document.createElement('div');label.textContent=['Contradiction','Hidden mechanism','Identity challenge'][i]+' — '+hook;label.style.cssText='font-size:13px;color:#d9ffe3;margin:9px 0;line-height:1.5';
   const dl=document.createElement('button');dl.textContent='Download 1280 × 720 PNG';dl.style.width='100%';dl.onclick=()=>saveCanvas(canvas,'construct-curiosity-'+(i+1)+'.png');
   card.append(canvas,label,dl);out.append(card);
  });
  status.textContent='3 concepts generated. The script informs the hooks; your uploaded mascot is preserved.';
  if(mascot?.url)URL.revokeObjectURL(mascot.url);
 }catch(e){status.textContent='Could not generate: '+e.message}
 finally{btn.disabled=false}
}
$('thumbGenerate')?.addEventListener('click',generate);
})();