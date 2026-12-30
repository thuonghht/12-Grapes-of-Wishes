const song=$('#song'),prefs={look:0,tone:0,grape:0,volume:36}
try{let data=JSON.parse(localStorage.getItem('nho-style'));for(const k in prefs)if(Number.isInteger(data?.[k])&&data[k]>=0&&data[k]<={look:2,tone:4,grape:1,volume:100}[k])prefs[k]=data[k]}catch{}
function remember(){try{localStorage.setItem('nho-style',JSON.stringify(prefs))}catch{}}
const colors=['#8144b7','#ba376c','#107861','#3261b8','#b34b23']
const choices={look:['Cổ tích','Sổ tay','Đêm sao'],tone:['Tím','Hồng','Ngọc','Lam','Cam'],grape:['Nho tím','Nho xanh']}
$('#sound').title='Bật / tắt tiếng chuông'
$('#sound').insertAdjacentHTML('beforebegin',`<button id="play" title="Phát hoặc tạm dừng nhạc nền">♫ Nhạc</button><button id="styleBtn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 0 20c5 0-2-7 5-7C26 15 22 2 12 2Z"/><circle cx="7" cy="12" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="17" cy="9" r="1"/></svg>Giao diện</button>`)
document.body.insertAdjacentHTML('beforeend',`<dialog id="custom" aria-label="Tùy chỉnh giao diện"><h2>Góc của bạn</h2>${Object.keys(choices).map((k,i)=>'<h3>'+['Kiểu giao diện','Màu chủ đạo','Loại nho'][i]+'</h3><div class="opt '+k+'">'+choices[k].map((name,j)=>'<button data-key="'+k+'" data-i="'+j+'"><i style="--swatch:'+(k==='tone'?colors[j]:j?'#8fbe26':'#8742bc')+'">'+(k==='look'?['✧','✎','☾'][j]:'')+'</i>'+name+'</button>').join('')+'</div>').join('')}<h3>Nhạc nền · Giao thừa cùng Thỏ</h3><div class="opt"><button id="toggle">Phát</button><input type="range" aria-label="Âm lượng nhạc" min="0" max="100" value="${prefs.volume}"><output></output></div><button class="primary" id="ok">Xong</button></dialog>`)
function selectedArt(){return prefs.grape?"green.webp":"tho.webp"}
function apply(){
if(document.getElementById("keepsake")) renderKeepsake()
if($(".art img"))$(".art img").src=selectedArt()
document.body.dataset.look=prefs.look;document.body.dataset.grape=prefs.grape
document.body.style.setProperty('--accent',colors[prefs.tone])
document.querySelectorAll('[data-key]').forEach(el=>el.setAttribute('aria-pressed',prefs[el.dataset.key]===+el.dataset.i))
remember()
}
document.querySelectorAll('[data-key]').forEach(el=>el.onclick=()=>{prefs[el.dataset.key]=+el.dataset.i;apply()})
$('#styleBtn').onclick=()=>$('#custom').showModal()
$('#ok').onclick=()=>$('#custom').close()
function volume(){
prefs.volume=+$('#custom input').value
try{song.volume=prefs.volume/100}catch{}
if(gainNode)gainNode.gain.value=prefs.volume/100
$('output').textContent=prefs.volume+'%';remember()
}
let gainNode,musicCtx
$('#custom input').oninput=volume
function status(){const on=!song.paused;$('#play').textContent=on?'Ⅱ Nhạc':'♫ Nhạc';$('#play').setAttribute('aria-pressed',on);$('#toggle').textContent=on?'Dừng':'Phát'}
song.onplay=song.onpause=status
$('#play').onclick=$('#toggle').onclick=async()=>{
if(!song.paused){song.pause();return}
if(!prefs.volume){$('#custom input').value=36;volume()}
if(!gainNode&&song.volume===1&&prefs.volume!==100){try{musicCtx=new (window.AudioContext||window.webkitAudioContext)();gainNode=musicCtx.createGain();musicCtx.createMediaElementSource(song).connect(gainNode).connect(musicCtx.destination);volume()}catch{}}
musicCtx?.resume()
try{await song.play()}catch{$('#play').textContent='Thử lại'}
}
volume();apply();status()
