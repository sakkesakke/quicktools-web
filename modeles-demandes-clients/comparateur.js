'use strict';
const form=document.querySelector('#scorecard');
const result=document.querySelector('#score-result');
const metrics=[['missing','Informations manquantes'],['messages','Messages de clarification'],['minutes','Minutes de traitement']];
function difference(before,after,label){
 const delta=after-before;
 return delta===0?label+' : inchangé ('+before+').':label+' : '+before+' → '+after+' ('+Math.abs(delta)+(delta<0?' de moins':' de plus')+').';
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.checkValidity())return;
 result.textContent=metrics.map(([id,label])=>difference(document.getElementById('old-'+id).valueAsNumber,document.getElementById('new-'+id).valueAsNumber,label)).join(' ')+' Résultats de vos essais fictifs uniquement.';
});
form.addEventListener('input',()=>{result.textContent='';});
form.addEventListener('reset',()=>{result.textContent='';});
