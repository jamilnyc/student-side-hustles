const $=s=>document.querySelector(s);
const grid=$("#grid"),empty=$("#empty"),count=$("#count");
let season="all";

function card(g){
  const li=document.createElement("article");li.className="card";li.id=g.id;
  const seasons=g.season.includes("all")?"Year-round":g.season.map(s=>s[0].toUpperCase()+s.slice(1)).join(", ");
  li.innerHTML=`
  <button class="head" aria-expanded="false" aria-controls="b-${g.id}">
    <span class="emoji" aria-hidden="true">${g.e}</span>
    <span style="flex:1;min-width:0">
      <span class="title">${g.name}</span>
      <span class="meta"><span class="tag cost">${g.costTxt}</span><span class="tag">${g.pay}</span><span class="tag">${seasons}</span></span>
    </span>
    <svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
  </button>
  <div class="body" id="b-${g.id}">
    <h4>Why it works</h4><p>${g.why}</p>
    <h4>How to start</h4><ul>${g.start.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h4>Watch out for</h4><ul>${g.watch.map(x=>`<li>${x}</li>`).join("")}</ul>
    ${g.links.length?`<div class="links">${g.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join("")}</div>`:""}
    <p class="est" style="margin-top:10px">Pay marked “est.” is a rough estimate.</p>
  </div>`;
  const btn=li.querySelector(".head");
  btn.addEventListener("click",()=>{
    const open=li.classList.toggle("open");
    btn.setAttribute("aria-expanded",open);
    if(open) history.replaceState(null,"","#"+g.id);
  });
  return li;
}
const cards=GIGS.map(card);

function render(){
  const q=$("#q").value.trim().toLowerCase();
  const max=+$("#budget").value;
  const sort=$("#sort").value;
  let list=GIGS.filter(g=>{
    const okS=season==="all"||g.season.includes("all")||g.season.includes(season);
    const okB=g.costMin<=max;
    const okQ=!q||(g.name+" "+g.why+" "+g.start.join(" ")).toLowerCase().includes(q);
    return okS&&okB&&okQ;
  });
  list.sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):(a.costMax-b.costMax)||a.name.localeCompare(b.name));
  grid.replaceChildren(...list.map(g=>cards[GIGS.indexOf(g)]));
  count.textContent=list.length+" of "+GIGS.length+" gigs";
  empty.style.display=list.length?"none":"block";
}

document.querySelectorAll("#seasons .chip").forEach(c=>c.addEventListener("click",()=>{
  season=c.dataset.s;
  document.querySelectorAll("#seasons .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));
  render();
}));
$("#q").addEventListener("input",render);
$("#sort").addEventListener("change",render);
$("#budget").addEventListener("input",e=>{$("#budgetVal").textContent="$"+e.target.value;render();});

function calc(){
  const r=+$("#rate").value,h=+$("#hours").value;
  $("#rateVal").textContent="$"+r;$("#hoursVal").textContent=h;
  $("#wk").textContent="$"+(r*h).toLocaleString();
  $("#mo").textContent="$"+Math.round(r*h*4.33).toLocaleString();
}
$("#rate").addEventListener("input",calc);$("#hours").addEventListener("input",calc);

$("#share").addEventListener("click",async()=>{
  const data={title:document.title,text:"Low-cost gigs for NYC high schoolers",url:location.href.split("#")[0]};
  try{
    if(navigator.share){await navigator.share(data);}
    else{await navigator.clipboard.writeText(data.url);$("#share").textContent="Link copied ✓";setTimeout(()=>$("#share").textContent="Share this page",2000);}
  }catch(e){}
});

render();calc();
const h=location.hash.slice(1);
if(h){const el=document.getElementById(h);if(el&&el.classList){el.classList.add("open");el.querySelector(".head").setAttribute("aria-expanded","true");el.scrollIntoView();}}
