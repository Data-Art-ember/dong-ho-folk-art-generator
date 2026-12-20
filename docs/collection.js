{
 const track=document.querySelector('.plates')
 const strip=document.querySelector('.strip')
 const buttons=Array.from(strip.children)
 let current=-1
 function mark(i){
  if(i===current)return
  buttons[current]?.removeAttribute('aria-current')
  current=i
  const button=buttons[i]
  button.setAttribute('aria-current','true')
  document.getElementById('number').textContent=String(i+1).padStart(2,'0')+' / '+buttons.length
  const rect=button.getBoundingClientRect(),bounds=strip.getBoundingClientRect()
  if(rect.left<bounds.left || rect.right>bounds.right)
   strip.scrollBy({left:rect.left-bounds.left+(rect.width-bounds.width)/2})
 }
 function go(i){
  const target=(i+buttons.length)%buttons.length
  track.scrollTo({left:target*track.clientWidth})
 }
 buttons.forEach((b,i)=>b.onclick=()=>go(i))
 document.getElementById('back').onclick=()=>go(current-1)
 document.getElementById('forward').onclick=()=>go(current+1)
 track.onkeydown=e=>{
  const dest={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:buttons.length-1}[e.key]
  if(dest!==undefined){e.preventDefault();go(dest)}
 }
 track.onscroll=()=>mark(Math.max(0,Math.min(buttons.length-1,Math.round(track.scrollLeft/track.clientWidth))))
 mark(0)
}
