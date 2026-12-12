(function(){
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
fetch("parameter_help.json").then(r=>r.json()).then(data=>{
 let timer;
 function install(){
     for(const [id,h] of Object.entries(data)){
    if(id.startsWith("help_")){
     const outputs={help_DensityScatter:"QCDSPlot",help_TSSPlot:"QCTssPlot",help_FragmentPlot:"QCFragmentPlot",help_QCVlnPlot:"QCVlnPlot",help_QCVlnPlots:"QCVlnPlots",help_DepthCorPlot:"DepthCorPlot",help_ClusterDimPlot:"ClusterDimPlot",help_OneVsRestResults:"FindAllMarkers_data",help_OneVsOneResults:"CompareMarkers_data",help_FM_VinPlot:"FM_VinPlot",help_FM_FeaturePlot:"FM_FeaturePlot",help_GenomicRegionsPlot:"GenomicRegionsPlot",help_GO_Results:"GO_Plot1",help_MotifResults1:"Motif_data1",help_MotifResults2:"Motif_data2",help_FootPrintingPlot:"FootPrintingPlot",help_FeaturePlot:"featurePlot",help_AnnotationPlot:"DimPlot"};
     const titles={help_FeaturePlot:"Feature Plot",help_AnnotationPlot:"Annotation Plot"};
     const heading=titles[id]&&Array.from(document.querySelectorAll(".box-title,h3,h4,h5")).find(e=>e.textContent.trim().toLowerCase()===titles[id].toLowerCase());
     const target=heading||document.getElementById(outputs[id]||"");
     if(!target||document.getElementById("help-"+id))continue;
     const b=document.createElement("button");b.type="button";b.id="help-"+id;b.className="parameter-help";b.textContent="?";b.style.margin="0 0 6px 8px";b.setAttribute("aria-label","Help for "+(titles[id]||id.slice(5)));
     target.insertAdjacentElement(heading?"afterend":"beforebegin",b);
     const content="<div class='parameter-help-content' style='white-space:pre-line'>"+esc(h.description)+"</div>";
     $(b).popover({html:true,trigger:"focus",placement:"auto",container:"body",content:content});
     continue;
    }
   const input=document.getElementById(id);if(!input)continue;
   const label=document.querySelector('label[for="'+id+'"]')||input.closest(".form-group")?.querySelector("label");
   if(document.getElementById("help-"+id))continue;
   const b=document.createElement("button");b.type="button";b.id="help-"+id;b.className="parameter-help";b.textContent="?";b.setAttribute("aria-label","Help for "+(label?label.textContent.trim():id));(label||input).insertAdjacentElement("afterend",b);
   const content="<div class='parameter-help-content' style='white-space:pre-line'>"+esc(h.description)+""+(h.reference?"<a href='"+esc(h.reference)+"' target='_blank' rel='noopener'>Official reference</a>":"")+"</div>";
   $(b).popover({html:true,trigger:"focus",placement:"auto",container:"body",content:content});
  }
 }
 install();$(document).on("shiny:bound",()=>{clearTimeout(timer);timer=setTimeout(install,100)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")$(".parameter-help").popover("hide")});
}).catch(e=>console.warn("Parameter help unavailable",e));
})();