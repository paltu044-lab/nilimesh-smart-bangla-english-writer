const editor=document.getElementById('editor');
const statusEl=document.getElementById('saveStatus');
const titleEl=document.getElementById('docTitle');
const STORAGE_KEY='nilimesh-writer-document-v1';
let saveTimer;
function updateCount(){const text=editor.innerText.trim();const count=text?text.split(/\s+/).length:0;document.getElementById('wordCount').textContent='শব্দ: '+count;}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify({title:titleEl.value,html:editor.innerHTML}));statusEl.textContent='সংরক্ষিত ✓';updateCount();}
function scheduleSave(){statusEl.textContent='সংরক্ষণ হচ্ছে…';clearTimeout(saveTimer);saveTimer=setTimeout(save,450);}
try{const old=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');if(old){titleEl.value=old.title||titleEl.value;editor.innerHTML=old.html||editor.innerHTML;}}catch(e){}
editor.addEventListener('input',scheduleSave);titleEl.addEventListener('input',scheduleSave);updateCount();

function command(cmd,value=null){editor.focus();document.execCommand(cmd,false,value);scheduleSave();}
document.querySelectorAll('[data-cmd]').forEach(b=>b.addEventListener('click',()=>command(b.dataset.cmd)));
document.getElementById('fontFamily').addEventListener('change',e=>command('fontName',e.target.value.split(',')[0]));
document.getElementById('fontSize').addEventListener('change',e=>command('fontSize',e.target.value));
document.getElementById('textColor').addEventListener('input',e=>command('foreColor',e.target.value));
document.getElementById('highlightColor').addEventListener('input',e=>command('hiliteColor',e.target.value));

document.getElementById('fontUpload').addEventListener('change',e=>{
 const file=e.target.files[0];if(!file)return;
 const reader=new FileReader();reader.onload=()=>{const family='UserFont'+Date.now();const style=document.createElement('style');style.textContent=`@font-face{font-family:"${family}";src:url("${reader.result}")}`;document.head.appendChild(style);
 const opt=new Option(file.name,family+', sans-serif');document.getElementById('fontFamily').add(opt);document.getElementById('fontFamily').value=family+', sans-serif';command('fontName',family);document.getElementById('voiceHint').textContent='ফন্টটি এই সেশনে যুক্ত হয়েছে।';};reader.readAsDataURL(file);
});
document.getElementById('tableBtn').addEventListener('click',()=>{
 const r=Math.min(12,Math.max(1,parseInt(prompt('কতটি সারি?','3'))||3));
 const c=Math.min(8,Math.max(1,parseInt(prompt('কতটি কলাম?','3'))||3));
 let html='<table><tbody>';for(let i=0;i<r;i++){html+='<tr>';for(let j=0;j<c;j++)html+='<td><br></td>';html+='</tr>';}html+='</tbody></table><p><br></p>';
 editor.focus();document.execCommand('insertHTML',false,html);scheduleSave();
});
document.getElementById('printBtn').addEventListener('click',()=>window.print());
document.getElementById('downloadBtn').addEventListener('click',()=>{
 const full='<!doctype html><html lang="bn"><meta charset="utf-8"><title>'+escapeHtml(titleEl.value)+'</title><body>'+editor.innerHTML+'</body></html>';
 const blob=new Blob([full],{type:'text/html;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(titleEl.value||'document')+'.html';a.click();URL.revokeObjectURL(a.href);
});
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

let recognition=null;
const micBtn=document.getElementById('micBtn'),stopBtn=document.getElementById('stopMicBtn'),voiceHint=document.getElementById('voiceHint');
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SpeechRecognition){
 recognition=new SpeechRecognition();recognition.continuous=true;recognition.interimResults=true;recognition.lang='bn-BD';
 recognition.onresult=e=>{let finalText='';for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)finalText+=e.results[i][0].transcript+' ';}if(finalText){editor.focus();document.execCommand('insertText',false,finalText);scheduleSave();}};
 recognition.onerror=e=>{voiceHint.textContent='ভয়েস টাইপিং সমস্যা: '+e.error+'. মাইক্রোফোন অনুমতি ও ইন্টারনেট সংযোগ পরীক্ষা করুন।';stopListening();};
 recognition.onend=()=>stopListening();
}else{micBtn.disabled=true;voiceHint.textContent='এই ব্রাউজারে Speech Recognition সমর্থিত নয়। সমর্থিত Chrome সংস্করণে চেষ্টা করুন।';}
function stopListening(){micBtn.classList.remove('listening');micBtn.textContent='🎙 ভয়েস টাইপিং';stopBtn.disabled=true;}
micBtn.addEventListener('click',()=>{if(!recognition)return;try{recognition.lang='bn-BD';recognition.start();micBtn.classList.add('listening');micBtn.textContent='● শুনছে…';stopBtn.disabled=false;voiceHint.textContent='এখন বাংলায় বলুন। English বলার জন্য পরে ভাষা নির্বাচন যুক্ত করা হবে।';}catch(e){voiceHint.textContent='মাইক্রোফোন চালু করা যায়নি।';}});
stopBtn.addEventListener('click',()=>recognition&&recognition.stop());

let deferredPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;const btn=document.getElementById('installBtn');btn.hidden=false;btn.onclick=async()=>{deferredPrompt.prompt();deferredPrompt=null;btn.hidden=true;};});
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
