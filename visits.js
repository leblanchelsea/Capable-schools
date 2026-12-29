/* Visit counting with GoatCounter. Sends page names and button names only, never what a visitor types. */
(function(){
var page=function(){return location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/')||'/'};
window.goatcounter={path:page};
var send=function(name,title){try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:name,title:title,event:true})}catch(e){}};
var FORMS={'263606188503055':'Coverage Kit','263606245542052':'Discipline Kit','263515953887069':'Winter Break Packet','263426742889068':'Treat-Yourself Box','263613785007055':'Math Rx vote','263613871717059':'Coaching Cycle','263613937716061':'Lesson Review','263614507864059':'Handling Tough Situations'};
var $=function(i){return document.getElementById(i)},slug=function(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')};
var wrong=function(){var p=$('prob'),a=$('ans');if(p&&a&&p.value.trim()&&a.value.trim())send('tool-wrong-answer','Used: Show Me the Wrong Answer')};
document.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('a[href],button');if(!t)return;
 if(t.tagName=='BUTTON'){
  if($('prob')&&(t.id=='go'||t.closest('#chips')))setTimeout(wrong,0);
  else if(t.id=='tpBuild')send('tool-prompt-builder','Used: Teacher\'s Pet Prompts');
  else if($('role')&&$('s3')&&t.hasAttribute('data-k'))setTimeout(function(){if(!$('s3').hidden)send('tool-workload-check','Used: Workload check')},0);
  else if(t.getAttribute('data-act')=='mail'&&$('em'))send('tool-schedule-request','Tapped: Email my schedule answers');
  return}
 var u;try{u=new URL(t.href)}catch(x){return}
 if(u.protocol=='mailto:')return send('click-email','Clicked: Email Chelsea');
 if(u.host==location.host){if(/\.pdf$/.test(u.pathname))send('download-'+slug(u.pathname.split('/').pop()),'Opened a free PDF');return}
 var id=(u.pathname.match(/\d{8,}/)||[''])[0],last=decodeURIComponent(u.pathname.split('/').filter(Boolean).pop()||'shop').replace(/-/g,' ').slice(0,70);
 if(/etsy\.com$/.test(u.host)&&/^\/(shop\/CapableSchools|listing)/i.test(u.pathname))send('click-etsy-'+(id||'shop'),'Clicked to Etsy: '+last);
 else if(/teacherspayteachers\.com$/.test(u.host))send('click-tpt-'+(id||slug(last)),'Clicked to TPT: '+last);
 else if(/calendly\.com$/.test(u.host))send('click-book-a-call','Clicked: Book a free call');
 else if(/jotform\.com$/.test(u.host)){var n=FORMS[id]||'Form '+id;send('form-'+slug(n),'Opened form: '+n)}
 else if(/docs\.google\.com$|forms\.gle$/.test(u.host))send('form-kind-words','Opened form: Kind Words');
 else send('click-'+slug(u.host.replace(/^www\./,'')),'Clicked to '+u.host.replace(/^www\./,''));
},true);
document.addEventListener('keydown',function(e){if(e.key=='Enter'&&e.target&&(e.target.id=='prob'||e.target.id=='ans'))setTimeout(wrong,0)},true);
})();
