'use strict';
const form=document.querySelector('#scorecard');
const result=document.querySelector('#score-result');
const report=document.querySelector('#score-report');
const note=document.querySelector('#score-note');
const metrics=[['missing','missing facts'],['messages','clarification messages'],['minutes','review minutes']];
function difference(before,after,label){
 const delta=after-before;
 return delta===0?label+': unchanged ('+before+').':label+': '+before+' → '+after+' ('+Math.abs(delta)+(delta<0?' fewer':' more')+').';
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.checkValidity())return;
 const comparisons=metrics.map(([id,label])=>difference(document.getElementById('old-'+id).valueAsNumber,document.getElementById('new-'+id).valueAsNumber,label));
 result.textContent=comparisons.join(' ')+' These are your fictional practice results only.';
 note.value=['QuickTools — five fictional enquiries: practice note','Current process → four-question brief',...comparisons,'','Also compare customer effort, ongoing maintenance and suitability.','Decision: keep the current process / try a fictional plugin form / ask for a free fit discussion.','Fictional practice only; not measured customer outcomes, a savings estimate, quote or order.'].join('\n');
 report.hidden=false;
});
function clearResult(){
 result.textContent='';
 note.value='';
 report.hidden=true;
}
form.addEventListener('input',clearResult);
form.addEventListener('reset',clearResult);
