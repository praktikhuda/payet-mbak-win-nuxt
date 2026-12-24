// Bungkus figur anatomy untuk dipasang di Nuxt statis: font proyek, latar transparan, noindex,
// dan pemetaan --anatomy-* ke token tema induk (same-origin). Bagian bergerak (lit) = primary.
// Pakai: node wrap-embed.mjs <figur-light.html> <public/figures/nama.html>
import { readFileSync, writeFileSync } from "node:fs";

const [, , input, output] = process.argv;
if (!input || !output) { console.error("pakai: node wrap-embed.mjs <in.html> <out.html>"); process.exit(1); }

const INJECT = `<style>
@font-face{font-family:"PlusJakartaFig";src:url("/figures/plus-jakarta-sans.woff2") format("woff2");font-weight:200 800;font-style:normal;font-display:swap}
body.iso{--anatomy-mono:"PlusJakartaFig",ui-sans-serif,system-ui,sans-serif}
html,body{background:transparent!important}
.iso-page{margin:0 auto!important;width:100%!important}
.iso-figure{margin:0!important}
</style>
<script>
/* Petakan --anatomy-* ke token tema induk (same-origin). Bagian bergerak (lit) = primary. */
(function(){
  var P=null;try{P=window.parent!==window?window.parent.document:null}catch(e){}
  var D=P||document;
  function apply(){
    var root=D.documentElement,cs=getComputedStyle(root);
    var t=function(n,f){return (cs.getPropertyValue(n)||'').trim()||f};
    var b1=t('--color-base-100','#ffffff'),b2=t('--color-base-200','#faf7f2'),fg=t('--color-base-content','#2c2a29'),pr=t('--color-primary','#6b0f2d');
    var mix=function(c,p,base){return 'color-mix(in srgb,'+c+' '+p+'%,'+base+')'};
    var v={page:b2,card:b1,paper:b1,face:b1,top:b1,text:mix(fg,70,b1),strong:fg,muted:mix(fg,55,b1),
      hi:mix(fg,85,b1),mid:mix(fg,50,b1),lo:mix(fg,30,b1),faint:mix(fg,16,b1),
      lit:pr,dot:fg,halo:fg,'lit-top':b1,'lit-shade':mix(pr,8,b1)};
    for(var i=0;i<4;i++)v['shade-'+i]=mix(fg,[14,10,6,3][i],b1);
    var tg=document.body||document.documentElement;
    Object.keys(v).forEach(function(k){tg.style.setProperty('--anatomy-'+k,v[k])});
    tg.style.setProperty('--anatomy-halo-opacity','.32');
    document.documentElement.style.colorScheme='light';
  }
  document.addEventListener('DOMContentLoaded',apply);
  if(P&&typeof MutationObserver!=='undefined')new MutationObserver(apply).observe(P.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
</script>`;

let html = readFileSync(input, "utf8");
if (!html.includes("</style></head>")) { console.error("wrap-embed: '</style></head>' tidak ditemukan"); process.exit(1); }
html = html.replace("</style></head>", "</style>" + INJECT + "</head>");
html = html.replace("<title>", '<meta name="robots" content="noindex"><title>');
writeFileSync(output, html);
console.log("wrote", output, html.length, "byte");
