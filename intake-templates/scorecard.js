'use strict';
const form=document.querySelector('#scorecard');
const result=document.querySelector('#score-result');
const metrics=[['missing','missing facts'],['messages','clarification messages'],['minutes','review minutes']];
function difference(before,after,label){
 const delta=after-before;
 return delta===0?label+': unchanged ('+before+').':label+': '+before+' → '+after+' ('+Math.abs(delta)+(delta<0?' fewer':' more')+').';
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.checkValidity())return;
 result.textContent=metrics.map(([id,label])=>difference(document.getElementById('old-'+id).valueAsNumber,document.getElementById('new-'+id).valueAsNumber,label)).join(' ')+' These are your fictional practice results only.';
});
form.addEventListener('input',()=>{result.textContent='';});
form.addEventListener('reset',()=>{result.textContent='';});
