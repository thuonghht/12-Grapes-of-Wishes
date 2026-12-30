const $=s=>document.querySelector(s),main=$('main'),icons={
user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
heart:'M12 21C-9 7 6 -1 12 7C18 -1 33 7 12 21Z',
date:'M4 5H20V21H4ZM8 3V7M16 3V7M4 10H20M9 15H10M14 15H15',
pin:'M12 22Q-3 8 8 3Q12 1 16 3Q27 8 12 22ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
lock:'M5 10H19V21H5ZM8 10V7a4 4 0 1 1 8 0V10M12 15V17',
down:'M6 9L12 15L18 9',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3Q12 13 12 14M12 17H12.1',
off:'M3 9H7L12 5V19L7 15H3ZM16 10L21 15M16 15L21 10',on:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18'}
function icon(k,w=20){return '<svg aria-hidden="true" class="'+k+'" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
$('#info').insertAdjacentHTML('afterbegin',icon('info',18))
$('footer').innerHTML='<span>'+icon('lock',16)+'Thông tin và điều ước chỉ giữ trong tab này.</span>'
for(let i=0;i<32;i++)document.body.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="star" style="top:'+i*3.1+'%;left:'+((i*37+5)%99)+'%;font-size:'+(12+i%4*7)+'px;color:'+(i%3?'#cfb0ee':'#efbc57')+'">✦</span>')
let sound=false,ctx,profile={},wishes=Array(12).fill(''),n=0,busy=false
function bell(){if(!sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();for(const f of [523,1047,1560]){let a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=f;g.gain.value=32/f;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+1.6);a.connect(g).connect(ctx.destination);a.start();a.stop(ctx.currentTime+1.7)}}catch{}}
$('#sound').innerHTML=icon('off')
$('#sound').onclick=function(){sound=!sound;this.innerHTML=icon(sound?'on':'off');this.ariaLabel=sound?'Tắt tiếng chuông':'Bật tiếng chuông';bell()}
const pad=i=>String(i).padStart(2,'0'),go=()=>window.scrollTo(0,0)
function home(){
main.className=''
main.innerHTML=`<div class="art"><img src="${typeof selectedArt==="function"?selectedArt():"tho.webp"}" alt="Thỏ ôm lá thư và đĩa nho dưới bàn đêm giao thừa"></div><section><div class="steps"><b>✦</b> Giao thừa 2027 <i></i><b>✦</b></div>
<h1>12 trái nho, <br><em>12 điều ước</em></h1><p>Cùng Thỏ trốn dưới gầm bàn, ăn nho và gửi gắm những điều bạn mong chờ trong năm mới.</p>
<form><label>Tên của bạn<span class="box">${icon('user')}<input name="ten" required maxlength="42" placeholder="Tên hoặc biệt danh"></span></label>
<div class="pair"><label>Giới tính<span class="box">${icon('heart')}<select required name="gt"><option value="">Chọn</option><option>Nữ</option><option>Nam</option><option>Khác</option><option>Giữ riêng</option></select>${icon('down')}</span></label>
<label>Ngày sinh<span class="box">${icon('date')}<input type="date" name="dob" min="1900-01-01" max="${new Date().toLocaleDateString('sv-SE')}" required></span></label></div>
<label>Quê quán<span class="box">${icon('pin')}<input name="que" placeholder="Tỉnh / Thành phố" maxlength="60" required></span></label>
<button class="primary"><span>✦</span> Viết điều ước <span>✦</span></button></form></section>`
const form=$('form');for(let k in profile)form.elements[k].value=profile[k]
form.onsubmit=e=>{e.preventDefault();if(valid(form)){profile=Object.fromEntries(new FormData(form));letter()}};go()}
function valid(form){for(let el of form.querySelectorAll('input,textarea'))if(!el.value.trim()){el.setCustomValidity('Bạn hãy nhập nội dung nhé.');el.reportValidity();el.oninput=()=>el.setCustomValidity('');return false}return true}
function letter(done=false){if(done)return showKeepsake();
main.className='wide'
main.innerHTML=`<section class="paper"><div class="steps"><b>✦</b> Năm 2027 <small></small></div><h2>${'Lá thư gửi năm mới'}</h2><p></p><form><div class="wishes"></div><div class="actions"><button class="back" type="button">Quay lại</button><button class="primary">Xuống gầm bàn</button></div></form></section>`
$('.paper p').textContent=profile.ten.trim()+' ơi, hãy viết một điều ước cho mỗi tháng nhé!'
function count(){$('small').textContent=wishes.filter(x=>x.trim()).length+' / 12 điều ước'}
wishes.forEach((w,i)=>{let row=document.createElement('div');row.className='line';row.innerHTML='<b>'+pad(i+1)+'</b>';let t=document.createElement('textarea');{t.required=true;t.maxLength=140;t.rows=2;t.placeholder='Tháng '+(i+1)+', mình ước…';t.ariaLabel='Điều ước tháng '+(i+1);t.value=w;t.oninput=()=>{wishes[i]=t.value;count()}}row.append(t);$('.wishes').append(row)})
count();$('.back').onclick=()=>{home()}
$('form').onsubmit=e=>{e.preventDefault();if(valid(e.target)){n=0;game()}};go()}
home()
function game(){
main.className='wide game'
main.innerHTML=`<svg viewBox="0 0 600 430" role="img" aria-label="Thỏ ngồi dưới bàn cầm lá thư 12 điều ước"><defs>
<radialGradient id="g" cx=".32" cy=".22" r=".83"><stop stop-color="#eaa5ff"/><stop offset=".5" stop-color="#a457cd"/><stop offset="1" stop-color="#613098"/></radialGradient>
<radialGradient id="bg"><stop stop-color="#ad689f"/><stop offset="1" stop-color="#382257"/></radialGradient>
<pattern id="cloth" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#b697dc"/><path d="M10 0V40M0 10H40" stroke="white" stroke-opacity=".32" stroke-width="20"/></pattern>
<g id="fruit"><circle r="19" fill="url(#g)" stroke="#492456" stroke-width="2"/><ellipse cx="-6" cy="-8" rx="4" ry="3" fill="#fff9"/></g></defs>
<path fill="url(#bg)" d="M0 0H600V430H0Z"/><path d="M0 324H600V430H0" fill="#966185"/>
<ellipse cx="300" cy="371" rx="295" ry="58" fill="#e0b0d3" stroke="#f3c8e0" stroke-width="8"/>
<path stroke="#8c4a47" stroke-width="43" d="M63 35L34 367M537 35L566 367"/><path stroke="#c78059" stroke-width="26" d="M59 35L30 367M533 35L562 367"/>
<path fill="url(#cloth)" stroke="#ffe3dc" stroke-width="5" d="M0 -6H600V48${'q-30 44 -60 0'.repeat(10)}Z"/>
${Array.from({length:10},(_,i)=>'<text x="'+(15+60*i)+'" y="62" fill="#ffdf70" font-size="34">✦</text>').join('')}
<g fill="#ffe184" font-size="24"><text x="95" y="173">✧</text><text x="464" y="225">✦</text><text x="146" y="246">✦</text><text x="490" y="125">✧</text></g>
<g fill="#fff3e3" stroke="#723f54" stroke-width="3">
<ellipse cx="300" cy="303" rx="88" ry="72"/>
<ellipse cx="214" cy="347" rx="45" ry="37"/><ellipse cx="386" cy="347" rx="45" ry="37"/>
<path d="M239 240Q300 266 361 240L362 266Q300 297 238 265Z" fill="#ef7994"/>
<g id="head">
<ellipse cx="236" cy="141" rx="31" ry="77" transform="rotate(-46 236 141)"/><ellipse cx="364" cy="141" rx="31" ry="77" transform="rotate(46 364 141)"/>
<path stroke="#ffbcb5" stroke-linecap="round" stroke-width="23" d="M197 104l45 45M403 104l-45 45"/>
<ellipse cx="300" cy="193" rx="100" ry="72"/>
<path d="M232 221h15M353 221h15" stroke="#ffb3ac" stroke-linecap="round" stroke-width="17"/>
<g fill="#46263f"><ellipse cx="255" cy="198" rx="5" ry="7"/><ellipse cx="345" cy="198" rx="5" ry="7"/></g>
<path d="M294 207l6 5 6-5Z" fill="#e68884"/><path d="M287 216Q300 247 313 216Z" fill="#b45162"/></g>
<g transform="rotate(10 386 294)"><rect x="337" y="234" width="106" height="124" rx="4" fill="#fff5cb"/><text x="390" y="255" fill="#b45373" stroke="none" font-size="16" text-anchor="middle">♥ 2027 ♥</text>
${wishes.map((x,i)=>'<path stroke="#d6a7ac" stroke-width="2" d="M350 '+(264+i*7)+'h'+(42+x.length%37)+'"/>').join('')}</g>
<ellipse cx="428" cy="295" rx="23" ry="29"/>
<g id="paw"><use id="held" href="#fruit" x="208" y="313" visibility="hidden"/><ellipse cx="224" cy="331" rx="26" ry="27"/></g></g>
<ellipse cx="302" cy="394" rx="144" ry="27" fill="#fff6ea" stroke="#855196" stroke-width="5"/>
<g id="tray"></g></svg><h2 aria-live="polite"></h2><p></p><button class="primary"></button><div><button class="back">Xem lại lá thư</button></div>`
$('.back').onclick=()=>letter();$('.game .primary').onclick=()=>eat();draw();go()}
function draw(){
$('.game h2').textContent=n===12?'Đủ 12 trái nho rồi!':'Tháng '+pad(n+1)+' • Điều ước thứ '+(n+1)
$('.game p').textContent=n===12?'Cả 12 điều ước của bạn đã được gửi đến năm 2027.':wishes[n]
$('.game .primary').textContent=n===12?'Mở thư năm mới':'Ăn trái nho thứ '+(n+1)+' / 12'
$('#tray').innerHTML=''
for(let i=0;i<12-n;i++){let x=i<6?196+i*42:i<10?237+(i-6)*42:279+(i-10)*42,y=i<6?386:i<10?355:324
$('#tray').insertAdjacentHTML('beforeend','<use style="cursor:pointer" href="#fruit" x="'+x+'" y="'+y+'"/>')}
$('#tray').onclick=e=>{if(e.target.tagName==='use')eat(e.target)}
}
function eat(f){
if(busy)return
if(n===12){letter(true);return}
busy=true;bell();$('.back').disabled=true;$('.primary').disabled=true
;(f||$('#tray').lastChild).remove()
$('#held').setAttribute('visibility','visible');$('#paw').classList.add('bite');$('#head').classList.add('chew')
setTimeout(()=>$('#held').setAttribute('visibility','hidden'),440)
setTimeout(()=>{n++;$('#paw').classList.remove('bite');$('#head').classList.remove('chew');busy=false;$('.back').disabled=false;$('.primary').disabled=false;draw()
if(n===12){$('.back').parentElement.remove();for(let i=0;i<65;i++){let a=document.createElement('span');a.className='pop';a.textContent=i%2?'✦':'♥';a.style.cssText='left:'+Math.random()*97+'%;color:'+['#9a57d9','#f299af','#fbc438'][i%3]+';animation-delay:'+Math.random()+'s';document.body.append(a);setTimeout(()=>a.remove(),4200)}}},980)}
