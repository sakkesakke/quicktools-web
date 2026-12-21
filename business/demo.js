const $=s=>document.querySelector(s);
const examples={photo:{name:'Photography brief',questions:['What kind of shoot?','Preferred date or period?','Where will it take place?','Anything practical to agree?'],answers:['Team portraits','Early January','Our studio','Six people, plain background']},event:{name:'Event preparation',questions:['What kind of event?','Preferred date or period?','Where will it take place?','What should we discuss?'],answers:['Team celebration','A weekday in January','Our meeting room','20 guests, music and a short welcome']},product:{name:'Product photography brief',questions:['What types and approximate quantity of products?','Where will the images be used?','What format or number of images?','Target completion period?'],answers:['12 ceramic mugs','Online catalogue and printed brochure','Two high-resolution images per item','Mid January']},workshop:{name:'Adult workshop brief',questions:['Which creative activity?','Approximately how many adults?','Preferred date or period?','Studio or external venue?'],answers:['Pottery class','12 adults','Next Friday','At your studio']}};
let current='photo';
const announce=text=>{$('#demo-status').textContent=text;};
for(const button of document.querySelectorAll('[data-demo]'))button.addEventListener('click',()=>{
 current=button.dataset.demo;
 for(const item of document.querySelectorAll('[data-demo]')){const active=item===button;item.setAttribute('aria-pressed',String(active));item.classList.toggle('active',active);}
 const voucher=current==='voucher';$('#intake-demo').hidden=voucher;$('#voucher-demo').hidden=!voucher;$('#example-summary').hidden=true;
 if(!voucher){const data=examples[current];$('#demo-kicker').textContent='Example / '+data.name;data.questions.forEach((q,i)=>{$('#question-'+(i+1)).textContent=q;$('#answer-'+(i+1)).value=data.answers[i];});}
 announce(voucher?'Voucher example selected. No monetary value.':examples[current].name+' example selected. Nothing is sent or saved.');
});
$('#example-form').addEventListener('submit',event=>{
 event.preventDefault();const list=$('#summary-answers');list.replaceChildren();
 examples[current].questions.forEach((q,i)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=q;dd.textContent=$('#answer-'+(i+1)).value;list.append(dt,dd);});
 $('#example-summary').hidden=false;announce('Example summary displayed below the form. Nothing was sent or saved.');
});
$('#redeem-example').addEventListener('click',()=>{$('#voucher-status').textContent='Used';$('#redeem-example').disabled=true;announce('The local example is marked used. No real voucher was changed.');});
$('#reset-example').addEventListener('click',()=>{$('#voucher-status').textContent='Open';$('#redeem-example').disabled=false;announce('Local voucher example reset to open.');});
// Keep the default photography illustration; only open recognised examples.
const requested=new URLSearchParams(window.location.search).get('example');
if(['voucher','workshop','product'].includes(requested))$('[data-demo="'+requested+'"]').click();
