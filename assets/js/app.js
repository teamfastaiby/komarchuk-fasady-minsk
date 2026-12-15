(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление при скролле */
  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    rv.forEach(function(e){io.observe(e)});
  } else { rv.forEach(function(e){e.classList.add("in")}); }

  /* мобильное меню */
  var bg=$(".bg"), mnav=$(".mnav");
  if(bg&&mnav){
    bg.addEventListener("click",function(){
      var on=mnav.classList.toggle("on");
      bg.setAttribute("aria-expanded",on?"true":"false");
      document.body.style.overflow=on?"hidden":"";
    });
    $$("a",mnav).forEach(function(a){a.addEventListener("click",function(){
      mnav.classList.remove("on");document.body.style.overflow="";
    })});
  }

  /* подсветка активного пункта */
  var here=location.pathname.split("/").pop()||"index.html";
  $$(".nav a").forEach(function(a){ if(a.getAttribute("href")===here) a.classList.add("on"); });

  /* сравнение материалов: клик по карточке */
  $$(".mat__c").forEach(function(c){
    c.addEventListener("click",function(){
      $$(".mat__c").forEach(function(x){x.classList.remove("on")});
      c.classList.add("on");
    });
  });

  /* подстановка площади фасада в форму */
  var fa=$("#facadeArea");
  if(fa){
    var upd=function(){
      var v=+fa.value;
      var out=$("#facadeOut");
      if(out) out.textContent=v+" м²";
      var f=$("#leadForm");
      if(f){ var i=$("[name=area]",f); if(i) i.value=v; }
    };
    fa.addEventListener("input",upd); upd();
  }
  var go=$("#areaGo");
  if(go){
    go.addEventListener("click",function(e){
      e.preventDefault();
      var fa=$("#facadeArea");
      var f=$("#leadForm");
      if(fa&&f){ var i=$("[name=area]",f); if(i) i.value=fa.value; }
      var t=$("#lead"); if(t) t.scrollIntoView({behavior:"smooth",block:"start"});
      if(f){ var n=$("[name=name]",f); if(n) setTimeout(function(){n.focus({preventScroll:true})},600); }
    });
  }

  /* форма -> WhatsApp */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var d=new FormData(f), lines=[];
      var head=f.getAttribute("data-head")||"Заявка с сайта";
      lines.push(head);
      d.forEach(function(v,k){
        if(!v) return;
        var lab=f.querySelector('[name="'+k+'"]');
        var t=lab&&lab.getAttribute("data-label")||k;
        lines.push(t+": "+v);
      });
      var url="https://wa.me/"+f.getAttribute("data-wa")+"?text="+encodeURIComponent(lines.join("\n"));
      window.open(url,"_blank","noopener");
      var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
    });
  });

  /* год */
  $$("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear()});
})();
