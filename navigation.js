const nav=document.querySelector('#nav'),menu=document.querySelector('#menu'),lang=document.querySelector('#lang')
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>setMenu(!nav.classList.contains('open'))
document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})
lang.onclick=()=>{
 const zh=document.documentElement.lang==='en'
 document.documentElement.lang=zh?'zh-CN':'en'
 for(const link of document.querySelectorAll('a[href*=".html"]')){
   const url=link.getAttribute('href').replace('?lang=zh','')
   link.setAttribute('href',zh?url.replace('.html','.html?lang=zh'):url)
 }
 lang.textContent=zh?'EN':'中文'
 for(let el of document.querySelectorAll('[data-cn]')){
  el.dataset.en??=el.textContent
  el.textContent=zh?el.dataset.cn:el.dataset.en
  if(el.dataset.zhHref){el.dataset.enHref??=el.href;el.href=zh?el.dataset.zhHref:el.dataset.enHref}
 }
}
const search=document.querySelector('#pubSearch')
if(search){
 const year=document.querySelector('#pubYear')
 function filterPapers(){
  const terms=search.value.trim().toLowerCase().split(/\s+/)
  let total=0
  for(const group of document.querySelectorAll('.pubGroup')){
   let hits=0
   for(const item of group.querySelectorAll('li')){
    const text=item.textContent.toLowerCase()
    item.hidden=!!(year.value&&year.value!==group.dataset.year)||!terms.every(term=>text.includes(term))
    if(!item.hidden)hits++
   }
   group.hidden=hits===0
   total+=hits
  }
  document.querySelector('#pubCount').textContent=total
  document.querySelector('#pubEmpty').hidden=total!==0
 }
 search.oninput=year.onchange=filterPapers
 document.querySelector('#pubClear').onclick=()=>{search.value=year.value='';filterPapers();search.focus()}
}
if(new URLSearchParams(location.search).get('lang')==='zh')lang.onclick()
