let snapshotId=0,cardDate
function showKeepsake(){
cardDate=new Date()
main.className='wide finish'
main.innerHTML=`<img id="keepsake" alt="Lá thư 12 điều ước năm 2027"><aside><h2>Thư của bạn đã sẵn sàng!</h2><p></p><button class="primary" id="saveCard" disabled>Lưu ảnh về máy</button><small role="status"></small><button class="back" id="downloadPNG" disabled>Tải xuống tệp PNG</button><button class="back" id="again">Chơi lại</button></aside>`
$('.finish p').textContent=profile.ten.trim()+' ơi, mong 12 tháng tới đều có những ngày khiến bạn mỉm cười.'
$('#again').onclick=()=>{profile={};wishes.fill('');home()}
go();renderKeepsake()
}
function saveFile(blob,name){
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function renderKeepsake(){
const id=++snapshotId,btn=$('#saveCard'),note=$('.finish small'),img=$('#keepsake'),grape=prefs.grape,tint=colors[prefs.tone]
const download=$('#downloadPNG')
btn.disabled=download.disabled=true
btn.textContent='Lưu ảnh về máy'
note.textContent='Đang viết lá thư…'
try{
const bg=new Image();bg.src=cardArt[grape]
await Promise.all([bg.decode(),document.fonts.load('italic 36px Letter').catch(()=>[])])
if(id!==snapshotId||!img.isConnected)return
const c=document.createElement('canvas');c.width=1080;c.height=1920
const g=c.getContext('2d');g.drawImage(bg,0,0,1080,1920)
const font=s=>g.font='italic '+s+'px Letter, Georgia, serif'
const ink='#572039',accent=prefs.tone?tint:'#94346b'
g.textAlign='center';g.fillStyle=ink;font(44)
g.fillText('12 điều ước của '+profile.ten.trim(),540,1060,896)
const split=(text,w)=>{
let lines=[],line=''
for(const word of text.trim().normalize('NFC').split(/\s+/u)){
let next=line?line+' '+word:word
if(g.measureText(next).width<=w){line=next;continue}
if(line)lines.push(line)
line=''
for(const ch of word){if(line&&g.measureText(line+ch).width>w){lines.push(line);line=''}line+=ch}
}
if(line)lines.push(line)
return lines}
let size=36,rows,total
for(;size>=10;size--){
font(size);rows=wishes.map((w,i)=>split(w,i===11?690:790));total=rows.reduce((s,r)=>s+r.length,0)
if(total*1.22*size+12*5<=592)break
}
const gap=(592-total*1.22*size)/12
let y=1082
g.textAlign='left';g.setLineDash([3,5]);g.lineWidth=1.6;g.strokeStyle=accent+'74'
rows.forEach((lines,i)=>{
const base=y+gap/2+size*.92
g.fillStyle=accent;g.fillText(pad(i+1),102,base)
g.fillStyle=ink;lines.forEach((line,j)=>g.fillText(line,180,base+j*size*1.22,810))
y+=lines.length*size*1.22+gap;g.beginPath();g.moveTo(168,y);g.lineTo(y>1650?862:977,y);g.stroke()
})
g.textAlign='center';font(35);g.fillStyle=accent
g.fillText('♡  '+[pad(cardDate.getDate()),pad(cardDate.getMonth()+1),cardDate.getFullYear()].join('.'),491,1819)
const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'))
if(!blob)throw Error()
if(id!==snapshotId||!img.isConnected)return
const name='Nho-Uoc-Nguyen-2027-'+(grape?'xanh':'tim')+'.png'
img.src=c.toDataURL('image/png')
setupSaving(blob,name,btn,download,note)
}catch(e){
if(id!==snapshotId||!img.isConnected)return
note.textContent='Chưa tạo được ảnh. Hãy thử lại để giữ đủ 12 điều ước.'
btn.disabled=false;btn.textContent='Thử lại';btn.onclick=renderKeepsake
}
}
function setupSaving(blob,name,btn,download,note){
const fallback='Nếu ảnh chưa được lưu, hãy nhấn giữ ảnh phía trên và chọn lưu ảnh.'
let files
try{
 if(navigator.share && navigator.canShare && window.File){
  const file=new File([blob],name,{type:'image/png'})
  if(navigator.canShare({files:[file]}))files=[file]
 }
}catch{}
const hint='Cất điều ước thật kỹ, cuối năm mở ra “nghiệm thu” với vũ trụ nha 🍀'
note.textContent=hint
btn.disabled=download.disabled=false
download.onclick=()=>{
 note.textContent=hint
 saveFile(blob,name)
}
btn.onclick=async()=>{
 if(!files){download.click();return}
 try{await navigator.share({files});note.textContent=hint}
 catch(e){note.textContent=e.name==='AbortError'?hint:'Không mở được bảng chia sẻ. '+fallback}
}
}
