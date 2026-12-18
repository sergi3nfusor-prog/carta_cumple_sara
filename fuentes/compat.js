var lost=false,eco=false,frames=0,millis=0;
function fail(){
 document.body.classList.add('fallback');$('party').classList.remove('hide');$('note').classList.remove('hide');
 if(typeof AU!=='undefined'&&AU)AU.ctx.suspend().catch(()=>{})
}
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();lost=true;fail()});
cv.addEventListener('webglcontextrestored',()=>location.reload());
function quality(ms){
 if(!started||ms>700||ms<=0||eco)return;
 millis+=ms;if(++frames<48)return;
 if(millis/frames>39){
 eco=true;DPR=Math.max(1,Math.min(1.15,DPR*.8));
 renderer.setPixelRatio(DPR);renderer.shadowMap.enabled=false;moonL.castShadow=false;resize()
 }
 frames=millis=0
}

