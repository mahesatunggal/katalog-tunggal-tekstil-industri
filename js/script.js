(function(){
var c=document.getElementById("cari");
if(c){c.addEventListener("input",function(){var q=c.value.toLowerCase().trim(),n=0;document.querySelectorAll(".card").forEach(function(k){var ok=k.dataset.nama.indexOf(q)>-1;k.style.display=ok?"":"none";if(ok)n++});document.getElementById("kosong").hidden=n>0})}
if(typeof FOTO_SUMBER!=="undefined"){document.querySelectorAll("figcaption[data-slug]").forEach(function(f){var s=FOTO_SUMBER[f.dataset.slug];if(s&&s.sumber){f.innerHTML=(s.url?'Sumber foto: <a href="'+s.url+'" target="_blank" rel="noopener">'+s.sumber+'</a>':'Sumber foto: '+s.sumber)+'. Foto ilustrasi dari internet, bukan foto mesin di PT Tunggal Tekstil Industri.'}})}
var q=document.querySelectorAll(".qr");
if(q.length){var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";s.onload=function(){var base=location.href.replace(/[^\/]*$/,"").split("#")[0];q.forEach(function(e){new QRCode(e,{text:base+e.dataset.slug+".html",width:120,height:120})})};document.body.appendChild(s)}
})();
/* ===== Peningkatan tampilan (HP-friendly) ===== */
(function(){
var d=document,p=location.pathname.split("/").pop()||"index.html";
var mesin=["blow-room.html","carding.html","drawing.html","roving.html","ring-spinning.html","winding.html"];

/* tinggi header untuk elemen sticky */
var hd=d.querySelector(".top");
function setHH(){if(hd)d.documentElement.style.setProperty("--hh",hd.offsetHeight+"px")}
setHH();addEventListener("resize",setHH);

/* nav atas: tandai halaman aktif */
d.querySelectorAll(".top nav a").forEach(function(a){
  var h=a.getAttribute("href");
  if(h===p||(p==="index.html"&&h==="index.html")||(h==="index.html#mesin"&&mesin.indexOf(p)>-1))a.classList.add("on");
});

/* bottom nav ala aplikasi */
var ic={
 home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
 mesin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
 k3:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
};
var items=[["index.html","Beranda",ic.home,p==="index.html"],
 ["index.html#mesin","Mesin",ic.mesin,mesin.indexOf(p)>-1],
 ["k3.html","K3",ic.k3,p==="k3.html"],
 ["tentang.html","Tentang",ic.info,p==="tentang.html"]];
var nav=d.createElement("nav");nav.className="bnav";nav.setAttribute("aria-label","Menu utama");
nav.innerHTML=items.map(function(i){return '<a href="'+i[0]+'"'+(i[3]?' class="on" aria-current="page"':'')+'>'+i[2]+'<span>'+i[1]+'</span></a>'}).join("");
d.body.appendChild(nav);

/* progress baca */
var pr=d.createElement("div");pr.id="progres";d.body.appendChild(pr);
function prog(){var h=d.documentElement.scrollHeight-innerHeight;pr.style.width=(h>0?Math.min(100,scrollY/h*100):0)+"%"}
addEventListener("scroll",prog,{passive:true});prog();

/* daftar isi otomatis pada halaman detail */
var main=d.querySelector("main.detail");
if(main){
  var hs=[].slice.call(main.querySelectorAll("h2"));
  if(hs.length>=4){
    var toc=d.createElement("div");toc.className="toc";toc.setAttribute("aria-label","Loncat ke bagian");
    hs.forEach(function(h,i){
      var id="b"+(i+1);h.id=h.id||id;
      var a=d.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.replace(/\s*Terverifikasi/,"");toc.appendChild(a);
    });
    var first=main.querySelector(".foto")||hs[0];
    first.parentNode.insertBefore(toc,first);
    toc.style.top="var(--hh,56px)";
    var links=[].slice.call(toc.querySelectorAll("a"));
    if("IntersectionObserver" in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){
          links.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")==="#"+e.target.id)});
          var on=toc.querySelector(".on");if(on){toc.scrollTo({left:on.offsetLeft-16,behavior:"smooth"})}
        }});
      },{rootMargin:"-20% 0px -70% 0px"});
      hs.forEach(function(h){io.observe(h)});
    }
  }
}

/* animasi muncul saat di-scroll */
if("IntersectionObserver" in window){
  var tg=d.querySelectorAll(".card,.fitur-item,.alur-besar a,.tbl,.warn,.band-k3,.ceklis li");
  var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{threshold:.08});
  tg.forEach(function(e){e.classList.add("rv");ro.observe(e)});
}
})();
