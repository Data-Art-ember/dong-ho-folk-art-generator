const $=id=>document.getElementById(id)
let en=new URLSearchParams(location.search).get('lang')==='en'||(!location.search&&location.protocol!=='file:'&&!navigator.language.startsWith('vi'))
function render(){
 document.documentElement.lang=en?'en':'vi'
 $('vi').setAttribute('aria-pressed',!en)
 $('en').setAttribute('aria-pressed',en)
 $('prompt').textContent='$dong-ho-folk-art-generator '+(en?'Under the trees, a scholar rests beside a stream, fan in hand. A little white fox rolls a ball to his feet and looks up, waiting for him to play.':'Dưới bóng cây bên suối, một thư sinh ngồi nghỉ, tay vẫn cầm quạt. Một chú hồ ly trắng lăn quả bóng đến bên chân chàng, ngẩng đầu chờ chàng chơi cùng.')
}
$('vi').onclick=()=>{en=false;render()}
$('en').onclick=()=>{en=true;render()}
function copyText(b,id){
 b.onclick=async()=>{
 try{await navigator.clipboard.writeText($(id).textContent)}
 catch{const r=document.createRange();r.selectNodeContents($(id));const s=getSelection();s.removeAllRanges();s.addRange(r);if(!document.execCommand('copy'))return}
 const old=b.innerHTML
 b.disabled=true;b.textContent=en?'Copied':'Đã chép'
 setTimeout(()=>{b.innerHTML=old;b.disabled=false},1600)
 }
}
copyText($('copy'),'prompt')
copyText($('copy-command'),'command')
render()
document.querySelectorAll('video').forEach(player=>{
 player.addEventListener('play',()=>{
  document.querySelectorAll('video').forEach(other=>{if(other!==player)other.pause()})
 })
})
