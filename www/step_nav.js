(function(){
const map={load:"strat",qc:"one",filter_cell:"ones",NDR:"two",geneactivity:"two",findAllmaker:"threeone",findIdentsmaker:"threetwo",annotation:"twos",calling_peak:"four",GO_plot:"five",motifs_analysis:"sixone",motifs_ident_analysis:"sixtwo",footprint:"seven"};
let current="load",pending=null; function sendInput(name,value){let shiny=window.Shiny;if(!shiny)return false;let send=shiny.setInputValue||shiny.onInputChange;if(typeof send!=="function")return false;send.call(shiny,name,value,{priority:"event"});return true}
function step(el){let m=/^vbox_(.+)_tab[0-9]+$/.exec(el.id);return m&&map[m[1]]?m[1]:null}
function cards(){return Array.from(document.querySelectorAll('[id^="vbox_"]')).filter(x=>step(x))}
function highlight(k){current=k;cards().forEach(el=>el.classList.toggle("step-nav-active",step(el)===k))}
function prepare(){cards().forEach(el=>{el.setAttribute("role","button");el.setAttribute("tabindex","0");el.setAttribute("aria-label","Go to "+step(el))});highlight(current)}
function go(el){let k=step(el);if(!k||!sendInput("step_navigation",k))return;pending=k;highlight(k);if(k==="geneactivity")setTimeout(()=>document.getElementById("gene-activity-anchor")?.scrollIntoView({behavior:"smooth",block:"start"}),300)}
document.addEventListener("click",e=>{let el=e.target.closest('[id^="vbox_"]');if(el)go(el)});
document.addEventListener("keydown",e=>{let el=e.target.closest('[id^="vbox_"]');if(el&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go(el)}});
function width(){sendInput("feature_plot_page_width",document.querySelector(".content-wrapper")?.clientWidth||window.innerWidth)}
window.addEventListener("resize",width);
$(document).on("shiny:inputchanged",function(e){if(e.name==="inTabset"){if(pending&&map[pending]===e.value){highlight(pending);pending=null}else{let k=Object.keys(map).find(x=>map[x]===e.value);if(k)highlight(k)}}});
$(function(){prepare();width();setTimeout(prepare,600)});
})();