// ==UserScript==
// @name         أدوات الأستاذ خليل — نور والبوابة
// @namespace    khalil-tools-noor
// @version      1.3.7
// @description  ناقل الدرجات ومنظّم التصدير بتكامل كامل: ملف تصدير نور الخام والمنظّم وExcel العادي في نور والبوابة بتوحيد دلالي للمستمر والنهائي والمجموع وورقة «للبوابة»، وكاشف شذوذ الدرجات والبحث الموحد وبطاقات تقدم الطالب بتحليل غني متنوع بخرائط مهارات كل مواد التعليم الأساسي والصفوف 10-12 بحسب المادة والدرجات وتحضير ياسمين ومهام نور ومساعد نور (تسليمات ونتائج بإرفاق ملف تصدير نور ببنيتيه المؤكدتين وبطاقات لم يسلّموا لكل شعبة وتعليقات ورسائل، ولوحاتها بشريط عنوان ثابت وتصغير واستعادة وإغلاق من أي موضع تمرير) داخل نور وبوابة وزارة التعليم بزر عائم «أدوات خليل»؛ معالجة محلية وحفظ يدوي وتحديث تلقائي عبر GitHub.
// @author       الأستاذ خليل البلوشي
// @match        *://lms.moe.gov.om/*
// @match        *://moe.gov.om/*
// @match        *://*.moe.gov.om/*
// @updateURL    https://raw.githubusercontent.com/omk811/khalil-tools/main/khalil-tools.user.js
// @downloadURL  https://raw.githubusercontent.com/omk811/khalil-tools/main/khalil-tools.user.js
// @grant        none
// @run-at       document-end
// ==/UserScript==

/* أدوات الأستاذ خليل للوحي والهاتف (Firefox + Tampermonkey)،
   الإصدار 1.3.7. يضم الأدوات الخمس بنواها نفسها المستخدمة في
   أزرار المفضلة، ولوحاتها بشريط عنوان ثابت أعلى اللوحة فيه
   زرّا تصغير «—» وإغلاق «×» لا يختفيان بالتمرير، والتصغير
   يطوي اللوحة لشريط أسفل الشاشة و«استعادة» تعيدها بحالتها.
   الأدوات: ناقل الدرجات (تكامل كامل مع تصدير نور الخام والمنظّم والبوابة، وفي معاينته تنبيهات شذوذ)،
   منظّم التصدير (وفيه كاشف الشذوذ والبحث الموحد وبطاقات تقدم
   الطالب بخرائط مهارات كل مواد التعليم الأساسي والصفوف 10-12:
   قراءة أداء ونمط ونقاط قوة وتحسين بمهارات من صلب كل مادة
   وخطوات عملية وأهداف قريبة)، تحضير ياسمين،
   مهام نور، مساعد نور (تسليمات المهام
   وبطاقات لم يسلّموا لكل شعبة
   وبنك التعليقات وتحليل النتائج ورسائل نور الجاهزة).
   لا يفتح أي لوحة تلقائيًا؛ يظهر زر عائم «أدوات خليل» داخل نور
   والبوابة فقط، ويعيد إلحاق نفسه إن حذفته الصفحة أو بدّلت
   محتواها. كل المعالجة محلية على الجهاز، ولا شبكة إلا للتحقق
   من التحديثات من GitHub، ولا تتبع ولا بيانات مضمّنة،
   والتعبئة بعد معاينة وتأكيد، والحفظ يدوي دائمًا. */
(function(){
"use strict";
try{
(function tabletLauncher(runTransfer,runOrganizer,runYasmin,runTasks,runAssistant,embeddedUpdateUrl){
'use strict';
var VERSION='1.3.7';
try{console.info('[أدوات الأستاذ خليل] الإصدار '+VERSION+
 ' يعمل على '+location.hostname+
 (window.top!==window.self?' (داخل إطار)':'')+'.');}catch(e){}
var hidden=false,adopted=false,failShown=false,menuOpen=false;
var ctxTimer=null,ctxKey='';
var host=null,menu=null,row=null,mainBtn=null,minBtn=null,dotBtn=null;
function css(el,map){
 for(var k in map){
  if(Object.prototype.hasOwnProperty.call(map,k)){
   try{el.style.setProperty(k,map[k],'important');}catch(e){}
  }
 }
}
function el(tag,text){
 var e=document.createElement(tag);
 if(text!=null)e.textContent=text;
 return e;
}
function btnStyle(b,extra){
 css(b,{'font-family':'Tahoma,Arial,sans-serif','cursor':'pointer',
  'border-radius':'999px','border':'2px solid #b98a2f',
  'background':'#0b4f4a','color':'#faf6ec','min-height':'52px',
  'padding':'10px 18px','font-size':'16px','font-weight':'bold',
  'box-shadow':'0 8px 24px rgba(11,79,74,.35)','margin':'0',
  'width':'auto','height':'auto','line-height':'1.4',
  'text-align':'center','opacity':'1','visibility':'visible',
  'pointer-events':'auto','float':'none','position':'static'});
 if(extra)css(b,extra);
}
function hostStyle(){
 if(!host)return;
 css(host,{'position':'fixed','left':'14px','right':'auto',
  'bottom':'calc(14px + env(safe-area-inset-bottom, 0px))',
  'top':'auto','z-index':'2147483647','direction':'rtl',
  'display':'block','visibility':'visible','opacity':'1',
  'pointer-events':'auto','margin':'0','padding':'0',
  'width':'auto','height':'auto','max-width':'94vw',
  'transform':'none','float':'none','clear':'both',
  'font-family':'Tahoma,Arial,sans-serif'});
}
function setMenu(open){
 menuOpen=open;
 if(!open&&ctxTimer){clearInterval(ctxTimer);ctxTimer=null;}
 if(menu)css(menu,{'display':open?'block':'none'});
 if(mainBtn)mainBtn.setAttribute('aria-expanded',open?'true':'false');
}
function joinedText(list){
 var parts=[];
 for(var i=0;i<list.length;i++)
  parts.push(list[i].textContent||'');
 return parts.join(' | ');
}
/* كشف سياق الصفحة بإشارات ناقل الدرجات نفسه لا بنص عام:
   البوابة: حقول درجات id ينتهي بـ _tbMark، أو قائمة اختيار
   تقييم فيها «التقويم المستمر» و«امتحان/اختبار نهاية الفصل».
   نور: جدول فيه عمود «اسم الطالب» وعناوين أدوات بدرجتها
   القصوى (Max/الدرجة القصوى...) وحقول إدخال في خلاياه، أو
   عنوانا أداتين فأكثر من أدوات التقويم المعروفة.
   ويُعاد التقييم عند كل فتح للقائمة (buildMenu) وأثناء بقائها
   مفتوحة، لأن كشف نور SPA قد يتحمّل بعد حقن السكريبت بثوانٍ؛
   فلا يُحسم السياق مرة واحدة عند التحميل. النصوص المفحوصة
   عناوين الصفحة والجداول والقوائم فقط، لا أول 30 ألف حرف من
   نص الجسم الذي قد تسبقه قوائم مخفية ضخمة فيضيع الكشف. */
function pageContext(){
 var h=location.hostname,path=location.pathname||'';
 var tasks=h==='lms.moe.gov.om'&&
  (path.indexOf('/teacher/questions/add_bulk_questions/')>=0||
   (document.querySelectorAll('input[id^="mark_"]').length>=1&&
    /إنشاء المفردات|نص المفردة|متعدد الاختيارات|مفردة متعددة/.test(
     document.body?document.body.textContent.slice(0,30000):'')));
 if(tasks)return {prep:false,sheet:false,tasks:true,noor:true};
 var prep=h==='lms.moe.gov.om'&&
  (path.indexOf('/teacher/courses/add_preparation')===0||
   (document.getElementById('taxonomies')&&
    document.getElementById('strategies')));
 if(prep)return {prep:true,sheet:false,tasks:false,noor:true};
 var marks=document.querySelectorAll(
  'input[id$="_tbMark"]').length;
 var selects=document.querySelectorAll('select');
 var assess=false,optionsText='';
 for(var i=0;i<selects.length;i++){
  var opts=joinedText(selects[i].options||[]);
  optionsText+=' | '+opts;
  if(/التقويم\s+المستمر/.test(opts)&&
   /(?:امتحان|اختبار)\s+(?:نهاية|النهائي|منتصف)/.test(opts))
   assess=true;
 }
 var heads=(document.title||'')+' | '+
  joinedText(document.querySelectorAll('h1,h2,h3'));
 var thList=document.querySelectorAll('th');
 var ths=joinedText(thList);
 var labels=joinedText(document.querySelectorAll('label'));
 var tableInputs=document.querySelectorAll(
  'table input[type="text"],table input[type="number"],'+
  'table input[type="tel"],table input:not([type])').length;
 var inputs=document.querySelectorAll(
  'input[type="text"],input[type="number"],'+
  'input[type="tel"],input:not([type])').length;
 var maxHeads=0,toolHeads=0;
 for(var j=0;j<thList.length;j++){
  var th=thList[j].textContent||'';
  if(/(?:\bMax\b|الدرجة\s*(?:القصوى|العظمى|النهائية)|الحد\s*الأعلى)\s*[:：]?\s*\d/.test(th))
   maxHeads++;
  if(/الواجبات\s+المنزلية|العرض\s+الشفوي|الملاحظة|التسميع|الاختبار\s+القصير|التعبير\s+الكتابي|الاختبار\s+النهائي|التقويم\s+المستمر|Continuous\s+Assessment|Semester\s+Test/i.test(th))
   toolHeads++;
 }
 var nameHead=/اسم\s*الطالب/.test(ths);
 var entryText=/(?:إدخال|ادخال|رصد)\s+(?:ال)?درجات|كشف\s+الدرجات|درجات\s+الطلبة/
  .test(heads+' | '+labels);
 var gradeWords=/درجات|التقويم\s+المستمر|الاختبار\s+النهائي|الامتحان\s+النهائي|رصد/
  .test(heads+' | '+ths+' | '+labels+' | '+optionsText);
 var sheet=marks>=1||assess||
  (maxHeads>=1&&nameHead&&tableInputs>=3)||
  (toolHeads>=2&&tableInputs>=3)||
  (entryText&&inputs>=3)||
  (nameHead&&tableInputs>=5&&gradeWords)||
  (inputs>=5&&gradeWords);
 return {prep:false,sheet:!!sheet,tasks:false,noor:h==='lms.moe.gov.om'};
}
function launcherSettings(){
 var defaults={orgOrientation:'portrait',orgThreshold:50,teacherName:'',
  updateUrl:'https://raw.githubusercontent.com/omk811/khalil-tools/main/khalil-tools.user.js',shortcuts:true};
 try{
  var raw=JSON.parse(localStorage.getItem('khalil-tools-settings:v1')||'null');
  if(raw&&typeof raw==='object'){
   if(raw.orgOrientation==='landscape'||raw.orgOrientation==='portrait')
    defaults.orgOrientation=raw.orgOrientation;
   var th=Number(raw.orgThreshold);
   if(Number.isFinite(th))defaults.orgThreshold=Math.max(0,Math.min(100,th));
   if(typeof raw.teacherName==='string')defaults.teacherName=raw.teacherName.slice(0,120);
   if(typeof raw.updateUrl==='string'&&/^https:\/\/[^\s]+$/i.test(raw.updateUrl))
    defaults.updateUrl=raw.updateUrl.slice(0,500);
   if(typeof raw.shortcuts==='boolean')defaults.shortcuts=raw.shortcuts;
  }
 }catch(e){}
 return defaults;
}
function saveLauncherSettings(next){
 try{localStorage.setItem('khalil-tools-settings:v1',JSON.stringify(next));}
 catch(e){}
}
function copyLauncherText(text,done){
 function fallback(){
  var ta=el('textarea');ta.value=text;
  ta.style.cssText='position:fixed;opacity:0';
  document.documentElement.appendChild(ta);
  ta.focus();ta.select();
  var ok=false;try{ok=document.execCommand('copy');}catch(e){}
  ta.remove();done(ok);
 }
 if(navigator.clipboard&&navigator.clipboard.writeText)
  navigator.clipboard.writeText(text).then(function(){done(true);},fallback);
 else fallback();
}
function showGuide(guide,text){
 guide.textContent=text;
 css(guide,{'display':'block'});
 try{guide.scrollIntoView({block:'nearest'});}catch(e){}
}
function diagnosticText(ctx){
 var settings=launcherSettings();
 return ['تقرير تشخيص آمن — أدوات خليل '+VERSION,
  'الوقت: '+new Date().toLocaleString('ar-OM'),
  'النطاق: '+location.hostname,
  'مسار الصفحة دون معلمات: '+location.pathname.replace(/\d{4,}/g,'[رقم]'),
  'سياق الصفحة: '+(ctx.tasks?'مهام نور':ctx.prep?'تحضير الدرس':
   ctx.sheet?'كشف درجات':'صفحة عامة'),
  'جداول: '+document.querySelectorAll('table').length,
  'حقول إدخال: '+document.querySelectorAll('input').length,
  'قوائم: '+document.querySelectorAll('select').length,
  'صفوف أسئلة: '+document.querySelectorAll('input[id^="mark_"]').length,
  'محررات CKEditor ظاهرة: '+
   document.querySelectorAll('iframe.cke_wysiwyg_frame').length,
  'أبعاد النافذة: '+window.innerWidth+'×'+window.innerHeight,
  'رابط تحديث مهيأ: '+((embeddedUpdateUrl||settings.updateUrl)?'نعم — GitHub (omk811/khalil-tools)':'لا'),
  'المتصفح: '+String(navigator.userAgent||'').slice(0,160),
  'لا يحتوي هذا التقرير على أسماء أو درجات أو نصوص تحضير أو أسئلة.'].join('\n');
}
function compareVersions(a,b){
 var pa=String(a).split('.').map(Number),pb=String(b).split('.').map(Number);
 for(var i=0;i<Math.max(pa.length,pb.length);i++){
  var d=(pa[i]||0)-(pb[i]||0);
  if(d)return d;
 }
 return 0;
}
function checkForUpdates(guide){
 var settings=launcherSettings();
 var url=embeddedUpdateUrl||settings.updateUrl||'https://raw.githubusercontent.com/omk811/khalil-tools/main/khalil-tools.user.js';
 if(!/^https:\/\/[^\s]+$/i.test(url)){
  showGuide(guide,'تعذّر تحديد رابط التحديث في هذا السكريبت. '+
   'نزّل ملف TXT الجديد من صفحة الأدوات واستورده من Tampermonkey ← Dashboard ← Utilities مرة أخيرة، '+
   'فمن إصدار 1.1.1 التحديث التلقائي مفعّل عبر GitHub بـ @updateURL و@downloadURL.');
  return;
 }
 showGuide(guide,'جارٍ التحقق من التحديثات من مستودع GitHub (omk811/khalil-tools)…');
 fetch(url,{cache:'no-store',credentials:'omit'})
  .then(function(response){
   if(!response.ok)throw Error('HTTP '+response.status);
   return response.text();
  })
  .then(function(text){
   var match=text.match(/@version\s+([0-9]+(?:\.[0-9]+){1,3})/);
   if(!match)throw Error('لم أجد @version في ملف التحديث');
   var latest=match[1];
   if(compareVersions(latest,VERSION)>0){
    showGuide(guide,'يوجد إصدار أحدث: '+latest+' (عندك '+VERSION+'). '+
     'التحديث التلقائي مفعّل عبر GitHub؛ فتحت لك رابط التحديث في تبويب جديد فوافق على التثبيت في Tampermonkey إن عرضه، '+
     'أو انتظر تحديث Tampermonkey التلقائي: '+url);
    try{window.open(url,'_blank','noopener');}catch(e){}
   }else{
    showGuide(guide,'أنت على أحدث إصدار متاح من GitHub: '+VERSION+'. التحديث التلقائي مفعّل، وسيصلك أي إصدار أحدث دون استيراد TXT.');
   }
  })
  .catch(function(error){
   showGuide(guide,'تعذّر التحقق من التحديثات: '+(error&&error.message?error.message:error)+
    '. قد تمنع الشبكة القراءة من نور (CORS)؛ التحديث التلقائي عبر @updateURL في Tampermonkey ما زال يعمل من إعداداته، أو افتح الرابط الثابت مباشرة: '+url);
  });
}
function exportSettings(guide){
 var style=null;
 try{style=JSON.parse(localStorage.getItem('yasmin-prep-style:v1')||'null');}
 catch(e){}
 var payload=JSON.stringify({kind:'khalil-tools-settings',version:1,
  exportedAt:new Date().toISOString(),settings:launcherSettings(),
  yasminStyle:style},null,2);
 var a=el('a');
 a.href=URL.createObjectURL(new Blob([payload],
  {type:'application/json;charset=utf-8'}));
 a.download='إعدادات-أدوات-خليل.json';
 document.documentElement.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
 showGuide(guide,'نُزّلت الإعدادات JSON دون أي بيانات طلبة أو درجات أو نصوص تحضير أو أسئلة.');
}
function importSettingsFile(file,guide){
 if(!file)return;
 if(file.size>1024*1024){
  showGuide(guide,'ملف الإعدادات أكبر من 1 ميغابايت؛ لم يُستورد شيء.');return;
 }
 file.text().then(function(text){
  var data=JSON.parse(text);
  var incoming=data&&data.settings?data.settings:data;
  if(!incoming||typeof incoming!=='object')throw Error('shape');
  var next=launcherSettings();
  if(incoming.orgOrientation==='landscape'||incoming.orgOrientation==='portrait')
   next.orgOrientation=incoming.orgOrientation;
  var th=Number(incoming.orgThreshold);
  if(Number.isFinite(th))next.orgThreshold=Math.max(0,Math.min(100,th));
  if(typeof incoming.teacherName==='string')
   next.teacherName=incoming.teacherName.slice(0,120);
  if(typeof incoming.updateUrl==='string'){
   if(incoming.updateUrl&&!/^https:\/\/[^\s]+$/i.test(incoming.updateUrl))
    throw Error('updateUrl');
   next.updateUrl=incoming.updateUrl.slice(0,500);
  }
  if(typeof incoming.shortcuts==='boolean')next.shortcuts=incoming.shortcuts;
  saveLauncherSettings(next);
  if(data&&data.yasminStyle&&typeof data.yasminStyle==='object'){
   try{localStorage.setItem('yasmin-prep-style:v1',
    JSON.stringify(data.yasminStyle));}catch(e){}
  }
  showGuide(guide,'استُوردت الإعدادات على هذا الجهاز. أعد فتح الأداة التي تستخدمها لتطبيقها.');
 }).catch(function(){
  showGuide(guide,'تعذّر استيراد الإعدادات؛ تأكد أن الملف JSON صدّرته من أدوات خليل وأن رابط التحديث إن وُجد يبدأ بـ https://.');
 });
}
function buildMenu(){
 var ctx=pageContext();
 ctxKey=(ctx.tasks?'tasks':ctx.prep?'prep':ctx.sheet?'sheet':'general');
 /* إن تحمّل الكشف (SPA) والقائمة مفتوحة، أعد بناءها بالسياق
    الجديد بدل إبقاء «صفحة عامة» قديمة؛ ويتوقف الفحص عند الإغلاق. */
 if(ctxTimer){clearInterval(ctxTimer);ctxTimer=null;}
 try{ctxTimer=setInterval(function(){
  if(!menuOpen){clearInterval(ctxTimer);ctxTimer=null;return;}
  var now=pageContext();
  var key=(now.tasks?'tasks':now.prep?'prep':now.sheet?'sheet':'general');
  if(key!==ctxKey)buildMenu();
 },800);}catch(e){}
 while(menu.firstChild)menu.removeChild(menu.firstChild);
 var title=el('h2','أدوات خليل');
 css(title,{'font-size':'17px','margin':'0 0 4px','color':'#0b4f4a',
  'font-family':'Tahoma,Arial,sans-serif','font-weight':'bold',
  'line-height':'1.4'});
 menu.appendChild(title);
 var ctxP=el('p',
  ctx.tasks?'أنت في صفحة إنشاء مفردات المهمة في نور.':
  ctx.prep?'أنت في صفحة إضافة تحضير الدرس في نور.':
  ctx.sheet?'يبدو أنك في كشف درجات؛ الأدوات المناسبة أولًا.':
  'أنت في صفحة عامة داخل نور أو البوابة؛ منظّم التصدير يعمل هنا، وبقية الأدوات تحتاج صفحاتها.');
 css(ctxP,{'margin':'0 0 10px','color':'#5a6b68','font-size':'14.5px',
  'line-height':'1.65'});
 menu.appendChild(ctxP);
 var guide=el('div');
 guide.setAttribute('aria-live','polite');
 css(guide,{'display':'none','background':'#fdf3d8','color':'#8a5a00',
  'border':'1px solid #b98a2f','border-radius':'10px',
  'padding':'10px 12px','margin':'10px 0','font-size':'14.5px',
  'line-height':'1.65'});
 var tools=[
  {name:'ناقل الدرجات',run:runTransfer,suitable:ctx.sheet,
   desc:'تعبئة كشف نور أو البوابة من ملف Excel بعد معاينة وتأكيد.',
   hint:'«ناقل الدرجات» يحتاج كشف درجات مفتوحًا تظهر فيه أسماء الطلبة وأعمدة الأدوات. افتح الكشف أولًا ثم اضغط الزر من جديد، أو اضغط الأداة مرة أخرى لفتحها هنا على أي حال.'},
  {name:'منظّم التصدير',run:runOrganizer,suitable:true,
   desc:'تنظيم ملف تصدير نور وتحليلاته وكاشف شذوذ الدرجات والبحث الموحد وبطاقات تقدم الطالب.',
   hint:''},
  {name:'تحضير ياسمين',run:runYasmin,suitable:ctx.prep,
   desc:'تعبئة تحضير الدرس في نور من نص منقول من الذكاء الاصطناعي.',
   hint:'«تحضير ياسمين» يحتاج صفحة إضافة تحضير الدرس في نور بعد اختيار الدرس من شجرة المنهج. افتحها أولًا ثم اضغط الزر من جديد، أو اضغط الأداة مرة أخرى لفتحها هنا على أي حال (يمكنك منها نسخ أمر توليد التحضير وبنك التحضير).'},
  {name:'مهام نور',run:runTasks,suitable:ctx.tasks,
   desc:'استيراد أسئلة المهمة وتدقيقها وتعبئة صفوفها ونصوصها بعد تأكيد.',
   hint:'«مهام نور» يحتاج صفحة إنشاء المفردات الجماعي في نور. افتحها أولًا ثم اضغط الزر من جديد، أو اضغط الأداة مرة أخرى لفتحها هنا لمعاينة الأسئلة وتدقيق مصدرها فقط دون تعبئة.'},
  {name:'مساعد نور',run:runAssistant,suitable:!!ctx.noor,
   desc:'تسليمات المهام وبنك التعليقات وتحليل النتائج ورسائل نور الجاهزة.',
   hint:'«مساعد نور» يعمل داخل صفحات نور: صفحة المهمة وتسليماتها وتصحيحها ورسائلها. افتح إحداها أولًا ثم اضغط الزر من جديد، أو اضغط الأداة مرة أخرى لفتحها هنا للصق والقوالب والملفات.'}
 ];
 var order=ctx.tasks?[tools[3],tools[4],tools[1],tools[0],tools[2]]:
  ctx.prep?[tools[2],tools[4],tools[3],tools[1],tools[0]]:
  ctx.sheet?[tools[0],tools[1],tools[4],tools[3],tools[2]]:
  ctx.noor?[tools[4],tools[1],tools[3],tools[0],tools[2]]:
  [tools[1],tools[4],tools[3],tools[0],tools[2]];
 order.forEach(function(tool){
  var b=el('button');
  b.type='button';
  b.setAttribute('role','menuitem');
  btnStyle(b,{'display':'block','width':'100%','text-align':'right',
   'border-radius':'12px','border':'1.5px solid #0e6b62',
   'background':'#e3efec','color':'#0b4f4a','padding':'10px 14px',
   'margin':'8px 0','min-height':'56px','box-shadow':'none'});
  var name=el('b',tool.name);
  css(name,{'display':'block','font-size':'16px','font-weight':'bold'});
  var desc=el('span',tool.desc);
  css(desc,{'display':'block','font-size':'13px','font-weight':'normal',
   'color':'#3d4f4c','line-height':'1.6'});
  var badge=el('span',
   tool.suitable?'مناسبة لهذه الصفحة':'غير مناسبة لهذه الصفحة الآن');
  css(badge,{'display':'inline-block','margin-top':'4px',
   'padding':'1px 9px','border-radius':'999px',
   'background':tool.suitable?'#14663f':'#f4e8cd',
   'color':tool.suitable?'#ffffff':'#8a5a00','font-size':'12px',
   'font-weight':'bold','line-height':'1.6'});
  b.appendChild(name);b.appendChild(desc);b.appendChild(badge);
  var armed=false;
  b.addEventListener('click',function(){
   if(!tool.suitable&&!armed){
    armed=true;
    guide.textContent=tool.hint;
    css(guide,{'display':'block'});
    try{guide.scrollIntoView({block:'nearest'});}catch(e){}
    return;
   }
   setMenu(false);
   try{tool.run();}
   catch(err){
    buildMenu();
    setMenu(true);
    var g=menu.querySelector('[data-kt-guide]');
    if(g){g.textContent='تعذّر فتح «'+tool.name+'»: '+
     (err&&err.message?err.message:err)+
     ' حدّث الصفحة وحاول مرة أخرى.';
     css(g,{'display':'block'});}
   }
  });
  menu.appendChild(b);
 });
 guide.setAttribute('data-kt-guide','1');
 menu.appendChild(guide);
 var utilTitle=el('p','الإصدار '+VERSION+' · اختصارات: Alt+Shift+K للقائمة، '+
  'Alt+Shift+1 ناقل الدرجات، 2 المنظّم، 3 تحضير ياسمين، 4 مهام نور، 5 مساعد نور، Esc للإغلاق.');
 css(utilTitle,{'margin':'12px 0 6px','color':'#5a6b68','font-size':'12.5px',
  'line-height':'1.65'});
 menu.appendChild(utilTitle);
 var utilRow=el('div');
 css(utilRow,{'display':'flex','flex-wrap':'wrap','gap':'6px','margin':'6px 0'});
 function utilBtn(label,fn){
  var b=el('button',label);b.type='button';
  btnStyle(b,{'background':'transparent','color':'#0b4f4a',
   'border':'1.5px solid #0e6b62','box-shadow':'none','font-size':'13px',
   'min-height':'44px','padding':'8px 11px','border-radius':'10px'});
  b.addEventListener('click',fn);
  utilRow.appendChild(b);return b;
 }
 utilBtn('تحقق من التحديثات',function(){checkForUpdates(guide);});
 utilBtn('نسخ تقرير تشخيص آمن',function(){
  copyLauncherText(diagnosticText(ctx),function(ok){
   showGuide(guide,ok?'نُسخ تقرير التشخيص الآمن؛ لا أسماء ولا درجات ولا نصوص فيه.':
    'تعذّر النسخ التلقائي لتقرير التشخيص.');
  });
 });
 utilBtn('تصدير الإعدادات',function(){exportSettings(guide);});
 var settingsFile=el('input');settingsFile.type='file';
 settingsFile.accept='.json,application/json';
 css(settingsFile,{'display':'none'});
 settingsFile.addEventListener('change',function(){
  importSettingsFile(settingsFile.files&&settingsFile.files[0],guide);
  settingsFile.value='';
 });
 menu.appendChild(settingsFile);
 utilBtn('استيراد الإعدادات',function(){settingsFile.click();});
 menu.appendChild(utilRow);
 var hideBtn=el('button','إخفاء الزر حتى إعادة تحميل الصفحة');
 hideBtn.type='button';
 btnStyle(hideBtn,{'display':'block','width':'100%',
  'background':'transparent','color':'#5a6b68',
  'border':'1px solid #ddd3ba','box-shadow':'none',
  'font-size':'13.5px','font-weight':'normal','min-height':'46px',
  'margin-top':'10px','border-radius':'12px'});
 hideBtn.addEventListener('click',function(){
  hidden=true;
  setMenu(false);
  if(host&&host.parentNode)host.parentNode.removeChild(host);
 });
 menu.appendChild(hideBtn);
}
function build(){
 host=el('div');
 host.id='khalil-tools-host';
 host.setAttribute('data-khalil-tools-version',VERSION);
 menu=el('div');
 menu.setAttribute('role','menu');
 menu.setAttribute('aria-label','أدوات خليل');
 css(menu,{'display':'none','background':'#fffdf7','color':'#1c2b2a',
  'border':'2px solid #b98a2f','border-radius':'16px',
  'padding':'14px','margin':'0 0 10px','width':'min(330px,92vw)',
  'max-height':'76dvh','overflow':'auto',
  'box-shadow':'0 14px 36px rgba(11,79,74,.30)','font-size':'14.5px',
  'line-height':'1.65','direction':'rtl',
  'font-family':'Tahoma,Arial,sans-serif','box-sizing':'border-box'});
 row=el('div');
 css(row,{'display':'flex','gap':'6px','align-items':'stretch',
  'direction':'rtl','margin':'0','padding':'0'});
 mainBtn=el('button','ض  أدوات خليل');
 mainBtn.type='button';
 mainBtn.setAttribute('aria-haspopup','true');
 mainBtn.setAttribute('aria-expanded','false');
 btnStyle(mainBtn);
 minBtn=el('button','–');
 minBtn.type='button';
 minBtn.setAttribute('aria-label','تصغير زر أدوات خليل');
 minBtn.title='تصغير';
 btnStyle(minBtn,{'width':'52px','padding':'10px 0','font-size':'20px',
  'line-height':'1'});
 row.appendChild(mainBtn);row.appendChild(minBtn);
 dotBtn=el('button','ض');
 dotBtn.type='button';
 dotBtn.setAttribute('aria-label','إظهار أدوات خليل');
 dotBtn.title='أدوات خليل';
 btnStyle(dotBtn,{'display':'none','width':'52px','height':'52px',
  'padding':'0','font-size':'22px','font-family':'Georgia,serif'});
 host.appendChild(menu);host.appendChild(row);host.appendChild(dotBtn);
 mainBtn.addEventListener('click',function(){
  if(!menuOpen){
   buildMenu();
   setMenu(true);
   var first=menu.querySelector('button');
   if(first)try{first.focus();}catch(e){}
  }else setMenu(false);
 });
 minBtn.addEventListener('click',function(){
  setMenu(false);
  css(row,{'display':'none'});
  css(dotBtn,{'display':'block'});
  try{dotBtn.focus();}catch(e){}
 });
 dotBtn.addEventListener('click',function(){
  css(dotBtn,{'display':'none'});
  css(row,{'display':'flex'});
  try{mainBtn.focus();}catch(e){}
 });
 host.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&menuOpen){
   setMenu(false);
   try{mainBtn.focus();}catch(err){}
  }
 });
 document.addEventListener('click',function(e){
  if(!menuOpen||!host)return;
  var t=e.target;
  if(t&&host.contains&&!host.contains(t))setMenu(false);
 },true);
 hostStyle();
}
function showFail(err){
 try{console.error('[أدوات الأستاذ خليل] تعذّر إنشاء الزر العائم:',err);}
 catch(e){}
 if(failShown)return;
 failShown=true;
 try{
  var d=el('div','أدوات خليل: تعذّر إنشاء الزر العائم ('+
   (err&&err.message?err.message:err)+
   '). أعد تحميل الصفحة أو أعد تثبيت السكريبت. (اضغط للإغلاق)');
  d.id='khalil-tools-fail';
  css(d,{'position':'fixed','left':'14px','top':'14px','right':'auto',
   'z-index':'2147483647','direction':'rtl','background':'#fbeae7',
   'color':'#9c2b1e','border':'2px solid #9c2b1e',
   'border-radius':'12px','padding':'10px 14px','font-size':'14px',
   'font-family':'Tahoma,Arial,sans-serif','max-width':'92vw',
   'cursor':'pointer','display':'block','visibility':'visible',
   'opacity':'1'});
  d.addEventListener('click',function(){
   if(d.parentNode)d.parentNode.removeChild(d);
  });
  var rootEl=document.documentElement||document.body;
  if(rootEl)rootEl.appendChild(d);
 }catch(e){}
}
function ensure(){
 if(hidden||adopted)return;
 try{
  var existing=document.getElementById('khalil-tools-host');
  if(existing&&existing!==host){
   if(existing.getAttribute('data-khalil-tools-version')===VERSION){
    adopted=true;return;
   }
   if(existing.parentNode)existing.parentNode.removeChild(existing);
  }
  if(!host)build();
  hostStyle();
  var rootEl=document.documentElement||document.body;
  if(!rootEl)return;
  if(host.parentNode!==rootEl)rootEl.appendChild(host);
 }catch(err){showFail(err);}
}
try{
 if(!window.__khalilToolsShortcuts110){
  window.__khalilToolsShortcuts110=true;
  document.addEventListener('keydown',function(e){
   if(!launcherSettings().shortcuts)return;
   var target=e.target;
   var typing=target&&(target.isContentEditable||
    /INPUT|TEXTAREA|SELECT/.test(target.tagName||''));
   if(e.key==='Escape'&&menuOpen){
    setMenu(false);
    if(mainBtn)try{mainBtn.focus();}catch(err){}
    return;
   }
   if(typing||!e.altKey||!e.shiftKey||e.ctrlKey||e.metaKey)return;
   var key=/^Digit[1-5]$/.test(e.code||'')?e.code.slice(5):String(e.key||'').toLowerCase();
   var runners={'1':runTransfer,'2':runOrganizer,'3':runYasmin,'4':runTasks,'5':runAssistant};
   if(key==='k'){
    e.preventDefault();
    if(hidden)return;
    ensure();
    if(menuOpen)setMenu(false);
    else{buildMenu();setMenu(true);}
   }else if(runners[key]){
    e.preventDefault();
    setMenu(false);
    try{runners[key]();}catch(err){showFail(err);}
   }
  },true);
 }
}catch(e){}
ensure();
try{
 var mo=new MutationObserver(function(){ensure();});
 if(document.documentElement)
  mo.observe(document.documentElement,{childList:true});
}catch(e){}
try{setInterval(ensure,2000);}catch(e){}
[300,1000,2500,5000].forEach(function(t){
 try{setTimeout(ensure,t);}catch(e){}
});
try{document.addEventListener('DOMContentLoaded',ensure);}catch(e){}
try{window.addEventListener('load',ensure);}catch(e){}
})(
function(){ktCoreTransfer();},
function(){ktCoreOrganizer();},
function(){ktCoreYasmin();},
function(){ktCoreTasks();},
function(){ktCoreAssistant();},"https://raw.githubusercontent.com/omk811/khalil-tools/main/khalil-tools.user.js");
}catch(err){
try{console.error("[أدوات الأستاذ خليل] تعذّر إنشاء الزر العائم:",err);}catch(e){}
try{var d=document.createElement("div");d.textContent="أدوات خليل: تعذّر إنشاء الزر العائم ("+(err&&err.message?err.message:err)+"). أعد تحميل الصفحة أو أعد تثبيت السكريبت. (اضغط للإغلاق)";d.style.setProperty("position","fixed","important");d.style.setProperty("left","14px","important");d.style.setProperty("top","14px","important");d.style.setProperty("z-index","2147483647","important");d.style.setProperty("direction","rtl","important");d.style.setProperty("background","#fbeae7","important");d.style.setProperty("color","#9c2b1e","important");d.style.setProperty("border","2px solid #9c2b1e","important");d.style.setProperty("border-radius","12px","important");d.style.setProperty("padding","10px 14px","important");d.style.setProperty("font-size","14px","important");d.style.setProperty("font-family","Tahoma,Arial,sans-serif","important");d.style.setProperty("max-width","92vw","important");d.style.setProperty("cursor","pointer","important");d.addEventListener("click",function(){if(d.parentNode)d.parentNode.removeChild(d);});var r=document.documentElement||document.body;if(r)r.appendChild(d);}catch(e){}
}
function ktCoreTransfer(){
(function gradeTransfer(){var CSS='*{box-sizing:border-box}.p{font-family:Tahoma;direction:rtl;background:#fff;color:#1c2b2a;width:min(580px,94vw);max-height:92dvh;overflow:auto;border:2px solid #b98a2f;border-radius:16px;padding:14px;font-size:13.5px}h2{font-size:19px;margin:0;color:#0b4f4a}.top{display:flex;justify-content:space-between}button{background:#0e6b62;color:#fff;border:0;border-radius:9px;padding:11px 16px;font:inherit;font-weight:bold;min-height:46px}button.s{background:#e3efec;color:#0b4f4a}button:disabled{background:#b9c4c0}.bad,.ok,.info{border-radius:10px;padding:11px;margin:10px 0;white-space:pre-line}.bad{background:#fbeae7;color:#9c2b1e}.ok{background:#e6f4ea;color:#14663f}.info{background:#e3efec}.tw{max-height:300px;overflow:auto;border:1px solid #ddd3ba;border-radius:10px;margin:10px 0}table{width:100%;border-collapse:collapse;font-size:12.5px}th,td{border-bottom:1px solid #e7dfca;padding:6px 8px}th{background:#e3efec;color:#0b4f4a}.ack{display:flex;gap:9px;margin:12px 0}.ack input{width:22px;height:22px;flex:none}.act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}input[type=file],select{width:100%;min-height:46px;font:inherit;margin:6px 0;border:1.5px dashed #0e6b62;border-radius:10px;padding:9px}select{border-style:solid}';function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=String(text);if(cls)e.className=cls;return e;}var oldHost=document.getElementById('khalil-grade-transfer-host');if(oldHost)oldHost.remove();var host=el('div');host.id='khalil-grade-transfer-host';host.style.cssText='position:fixed;top:8px;left:8px;z-index:2147483647;direction:rtl;';var shadow=host.attachShadow({mode:'open'});var styleEl=el('style');styleEl.textContent=CSS;shadow.append(styleEl);var panel=el('div',null,'p');shadow.append(panel);var top=el('div',null,'top'),titleBox=el('div');var titleEl=el('h2','ناقل الدرجات');titleBox.append(titleEl,el('p','معاينة أولًا، وحفظ يدوي.'));var closeBtn=el('button','إغلاق','s');closeBtn.type='button';closeBtn.addEventListener('click',function(){host.remove();});top.append(titleBox,closeBtn);panel.append(top);var headBox=el('div'),fileBox=el('div'),bodyBox=el('div');panel.append(headBox,fileBox,bodyBox);document.documentElement.append(host);function actions(list){var row=el('div',null,'act');list.forEach(function(item){var b=el('button',item[0],item[2]?'s':null);b.type='button';if(item[3])b.disabled=true;b.addEventListener('click',item[1]);row.append(b);});return row;}function stop(message){bodyBox.replaceChildren(el('div','توقف: '+message+' لم تُعدَّل أي درجة.','bad'));}function ignoredText(list){return list&&list.length?'\nأعمدة لن تُنقل كدرجة: '+list.join('، '):'';}function done(message,note){bodyBox.replaceChildren(el('div',message,'ok'),el('div',note,'info'),actions([['إغلاق',function(){host.remove();}]]));}function fillFail(err){bodyBox.replaceChildren(el('div','فشلت التعبئة؛ راجع قبل الحفظ. السبب: '+err.message,'bad'));}function preview(message,headers,rows,ackLabel,onFill,extra){bodyBox.replaceChildren(el('div',message,'ok'));var wrap=el('div',null,'tw'),table=el('table'),headRow=el('tr');headers.forEach(function(h){headRow.append(el('th',h));});table.append(headRow);rows.forEach(function(r){var tr=el('tr');r.forEach(function(c){tr.append(el('td',c));});table.append(tr);});wrap.append(table);bodyBox.append(wrap);if(extra){var extraLabel=el('label',null,'ack'),extraBox=el('input');extraBox.type='checkbox';extraBox.checked=!!extra.checked;extraLabel.append(extraBox,el('span',extra.label));extraBox.addEventListener('change',function(){extra.onChange(extraBox.checked);});bodyBox.append(extraLabel);}var ack=el('label',null,'ack'),box=el('input');box.type='checkbox';ack.append(box,el('span',ackLabel));bodyBox.append(ack);var row=actions([['تعبئة الآن',function(){if(box.checked)onFill();},false,true],['إلغاء',function(){host.remove();},true]]);box.addEventListener('change',function(){row.children[0].disabled=!box.checked;});bodyBox.append(row);}function normDigits(v){return String(v==null?'':v).replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));}).replace(/[۰-۹]/g,function(d){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));}).replace(/٫/g,'.').replace(/[\u064B-\u065F\u0670]/g,'').replace(/\s+/g,' ').trim();}function trimCell(v){return String(v==null?'':v).replace(/\uFEFF/g,'').replace(/\u00a0/g,' ').trim();}function visibleText(e){return normDigits(e?e.innerText||e.textContent||'':'').replace(/\s+/g,' ');}function isVisible(e,strict){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>(strict?15:0)&&r.height>(strict?9:0)&&s.visibility!=='hidden'&&s.display!=='none';}function cleanTitle(v){return normDigits(v).replace(/(?:\bMax|الدرجة\s*(?:القصوى|العظمى|النهائية)|الحد\s*الأعلى)\s*[:：]?\s*\d+(?:\.\d+)?/gi,'').replace(/(?:أضف|اضف|إضافة|اضافة)\s*(?:للكل|الكل)|(?:مسح|حذف)\s*(?:للكل|الكل)/g,'').replace(/[\s‎‏ـ:|،؛()（）\[\]—–-]+/g,' ').trim();}function cleanStudentName(v){return normDigits(String(v||'').split(/\r?\n/)[0]).replace(/[‎‏ـ]/g,'').replace(/\s*[---]\s*[0-9]{6,}(?:\s+(?:اختبار|الاختبار|امتحان|الامتحان|النهائي|النهائية|التقويم|المستمر|درجة|الدرجة))*\s*$/,'').replace(/\s*\b\d{5,}\b\s*$/,'').replace(/\s+/g,' ').trim();}function nameKey(v){return cleanStudentName(String(v||'').normalize('NFKC')).replace(/[  -‏‪- ⁠-⁤﻿]/g,' ').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim().toLowerCase().split(' ').filter(function(w){return w&&w!=='بن'&&w!=='ابن';}).join(' ');}function titleKey(v){return cleanTitle(v).replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim().toLowerCase();}function setFieldValue(field,value,withKeys){var setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;setter.call(field,String(value));field.dispatchEvent(new Event('input',{bubbles:true}));if(withKeys)field.dispatchEvent(new KeyboardEvent('keyup',{bubbles:true,key:'0'}));field.dispatchEvent(new Event('change',{bubbles:true}));if(withKeys)field.dispatchEvent(new FocusEvent('blur',{bubbles:false}));}function parseHeaderMax(header){var text=normDigits(header),patterns=[/(?:\bMax|الدرجة\s*(?:القصوى|العظمى)|الحد\s*الأعلى)\s*[:：]?\s*(\d+(?:\.\d+)?)/i,/\(\s*(?:من\s*)?(\d+(?:\.\d+)?)\s*\)\s*$/,/\/\s*(\d+(?:\.\d+)?)\s*$/,/من\s*(\d+(?:\.\d+)?)\s*$/,/(\d+(?:\.\d+)?)\s*درجة\s*$/],max=null,rest=text;for(var i=0;i<patterns.length;i++){var m=text.match(patterns[i]);if(m){max=Number(m[1]);rest=text.replace(m[0],' ');break;}}return{name:cleanTitle(rest),max:max>0&&max<=1000?max:null};}function semanticKind(header){var parsed=parseHeaderMax(header),key=nameKey(parsed.name);if(key.indexOf('التقويم المستمر')>=0||key.indexOf('التقييم المستمر')>=0||key.indexOf('continuous assessment')>=0||key==='المستمر'||key==='continuous')return'cont';if(key.indexOf('الامتحان النهائي')>=0||key.indexOf('الاختبار النهائي')>=0||key.indexOf('نهايه الفصل')>=0||key.indexOf('semester test')>=0||key.indexOf('final exam')>=0||key.indexOf('final test')>=0||key.indexOf('final assessment')>=0||key==='النهائي')return'final';if(key==='المجموع'||key==='المجموع الكلي'||key==='المجموع العام'||key==='الاجمالي'||key==='الدرجه الكليه'||key==='الدرجه النهائيه'||key==='total'||key==='grand total'||key.indexOf('المجموع الكلي')>=0||key.indexOf('المجموع العام')>=0)return'total';return null;}function isMetaHeader(header){var parsed=parseHeaderMax(header),key=nameKey(parsed.name);if(cleanTitle(header)==='#')return true;return(/^(الرقم|الرقم المدني|رقم الهويه|الهويه|م|التسلسل|الشعبه|القسم|الصف|ملاحظات|درجه الفصل|درجه الفصل الدراسي|المستوي|التقدير|المستوي التقدير|التقدير المستوي|civil id|national id|id|section|class|level|notes|note|remark|remarks)$/.test(key));}function isCivilHeader(header){var key=nameKey(parseHeaderMax(header).name);return(/^(الرقم المدني|رقم الهويه|الهويه|civil id|national id)$/.test(key));}function isNameHeader(header){var key=nameKey(parseHeaderMax(header).name);return key.indexOf('اسم الطالب')>=0||key.indexOf('اسم الطالبه')>=0||key==='الاسم الكامل'||key==='الاسم'||key==='اسم'||key==='student name'||key==='student'||key==='name';}function kindLabel(kind){return kind==='cont'?'التقويم المستمر':kind==='final'?'الامتحان النهائي':'المجموع الكلي';}function readWorkbookFile(file){var MAX_SIZE=6291456,MAX_ROWS=2500,MAX_COLS=100;function fail(msg){throw Error(msg);}function parseXml(xml){var doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.getElementsByTagName('parsererror').length)fail('تعذر تحليل بنية ملف Excel.');return doc;}function byLocal(root,name){return Array.prototype.slice.call(root.getElementsByTagName('*')).filter(function(n){return n.localName===name;});}function colIndexOf(ref){var m=/^([A-Z]{1,4})[0-9]+$/i.exec(ref||'');if(!m)return-1;var n=0;for(var i=0;i<m[1].length;i++)n=n*26+m[1].toUpperCase().charCodeAt(i)-64;return n-1;}function parseDelimited(text){var clean=text.replace(/^\uFEFF/,'');var firstLine=clean.split(/\r?\n/).find(function(l){return l.trim();})||'';var delim=['\t',',',';'].sort(function(a,b){return firstLine.split(b).length-firstLine.split(a).length;})[0];if(firstLine.split(delim).length===1)fail('لا أعمدة واضحة في الملف النصي.');var rows=[],row=[],cell='',quoted=false;for(var i=0;i<clean.length;i++){var ch=clean[i];if(ch==='"'){if(quoted&&clean[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(!quoted&&ch===delim){row.push(cell);cell='';}else if(!quoted&&(ch==='\r'||ch==='\n')){if(ch==='\r'&&clean[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';}else cell+=ch;if(rows.length>MAX_ROWS)fail('عدد صفوف الملف كبير جدًا.');}if(quoted)fail('علامة اقتباس غير مغلقة في CSV.');row.push(cell);rows.push(row);while(rows.length&&rows[rows.length-1].every(function(c){return!trimCell(c);}))rows.pop();if(rows.some(function(r){return r.length>MAX_COLS;}))fail('عدد أعمدة الملف كبير جدًا.');return{sheets:[{name:'البيانات',rows:rows}]};}function evaluateFormulas(sheets){function refParts(ref){var m=/^\$?([A-Za-z]{1,4})\$?([0-9]+)$/.exec(ref||'');if(!m)return null;return{col:colIndexOf(m[1]+m[2]),row:Number(m[2])-1};}function sheetByName(name){for(var i=0;i<sheets.length;i++)if(sheets[i].name===name)return sheets[i];var key=trimCell(name).toLowerCase();for(var j=0;j<sheets.length;j++)if(trimCell(sheets[j].name).toLowerCase()===key)return sheets[j];return null;}function rawCell(sheet,ref,seen){var p=refParts(ref);if(!sheet||!p||p.col<0||p.row<0)return null;var row=sheet.rows[p.row]||[],value=row[p.col];var formula=sheet.formulas&&sheet.formulas[ref.toUpperCase()];if((value===''||value==null)&&formula){var id=sheet.name+'!'+ref.toUpperCase();if(seen[id])return null;seen[id]=true;try{value=evalFormula(formula,sheet,seen);}catch(e){value='';}delete seen[id];row[p.col]=value==null?'':value;}if(value===''||value==null)return null;var text=normDigits(value);if(/^-?\d+(?:\.\d+)?$/.test(text))return Number(text);return String(value);}function rangeValues(sheet,from,to,seen){var a=refParts(from),b=refParts(to),out=[];if(!a||!b)return out;var r1=Math.min(a.row,b.row),r2=Math.max(a.row,b.row);var c1=Math.min(a.col,b.col),c2=Math.max(a.col,b.col);if((r2-r1+1)*(c2-c1+1)>20000)throw Error('range');for(var r=r1;r<=r2;r++)for(var c=c1;c<=c2;c++){var ref='',n=c+1;while(n>0){var mod=(n-1)%26;ref=String.fromCharCode(65+mod)+ref;n=(n-mod-1)/26;}out.push(rawCell(sheet,ref+(r+1),seen));}return out;}function tokenize(src){var tokens=[],i=0;while(i<src.length){var ch=src[i];if(/\s/.test(ch)){i++;continue;}if(ch==='"'){var str='';i++;while(i<src.length){if(src[i]==='"'&&src[i+1]==='"'){str+='"';i+=2;}else if(src[i]==='"'){i++;break;}else{str+=src[i];i++;}}tokens.push({t:'str',v:str});continue;}if(ch==="'"){var quoted='';i++;while(i<src.length){if(src[i]==="'"&&src[i+1]==="'"){quoted+="'";i+=2;}else if(src[i]==="'"){i++;break;}else{quoted+=src[i];i++;}}tokens.push({t:'sheet',v:quoted});continue;}if(/[0-9]/.test(ch)||(ch==='.'&&/[0-9]/.test(src[i+1]||''))){var num='';while(i<src.length&&/[0-9.]/.test(src[i])){num+=src[i];i++;}tokens.push({t:'num',v:Number(num)});continue;}if(src.substr(i,2)==='<='||src.substr(i,2)==='>='||src.substr(i,2)==='<>'){tokens.push({t:'op',v:src.substr(i,2)});i+=2;continue;}if('(),:+-*/=<>&!%'.indexOf(ch)>=0){tokens.push({t:'op',v:ch});i++;continue;}var word='';while(i<src.length&&!/\s/.test(src[i])&&'(),:+-*/=<>&!%"\''.indexOf(src[i])<0){word+=src[i];i++;}if(!word)throw Error('token');tokens.push({t:'word',v:word});}return tokens;}function parseFormula(src){var tokens=tokenize(String(src).replace(/^=/,'')),pos=0;function peek(){return tokens[pos];}function next(){return tokens[pos++];}function expectOp(v){var tok=next();if(!tok||tok.t!=='op'||tok.v!==v)throw Error('syntax');}function parseExpr(){return parseCompare();}function parseCompare(){var left=parseConcat();while(peek()&&peek().t==='op'&&['=','<>','<=','>=','<','>'].indexOf(peek().v)>=0){var op=next().v,right=parseConcat();left={k:'cmp',op:op,a:left,b:right};}return left;}function parseConcat(){var left=parseAdd();while(peek()&&peek().t==='op'&&peek().v==='&'){next();left={k:'cat',a:left,b:parseAdd()};}return left;}function parseAdd(){var left=parseMul();while(peek()&&peek().t==='op'&&(peek().v==='+'||peek().v==='-')){var op=next().v;left={k:'bin',op:op,a:left,b:parseMul()};}return left;}function parseMul(){var left=parseUnary();while(peek()&&peek().t==='op'&&(peek().v==='*'||peek().v==='/')){var op=next().v;left={k:'bin',op:op,a:left,b:parseUnary()};}return left;}function parseUnary(){if(peek()&&peek().t==='op'&&(peek().v==='-'||peek().v==='+')){var op=next().v;return{k:'un',op:op,a:parseUnary()};}return parsePrimary();}function parsePrimary(){var tok=next();if(!tok)throw Error('eof');if(tok.t==='num'||tok.t==='str')return{k:'lit',v:tok.v};if(tok.t==='op'&&tok.v==='('){var inner=parseExpr();expectOp(')');return inner;}var sheetName=null,word=null;if(tok.t==='sheet'){sheetName=tok.v;expectOp('!');var refTok=next();if(!refTok||refTok.t!=='word')throw Error('sheetref');word=refTok.v;}else if(tok.t==='word'){word=tok.v;if(peek()&&peek().t==='op'&&peek().v==='!'){next();sheetName=word;var refTok2=next();if(!refTok2||refTok2.t!=='word')throw Error('sheetref');word=refTok2.v;}}else throw Error('primary');if(peek()&&peek().t==='op'&&peek().v==='('){next();var args=[];if(!(peek()&&peek().t==='op'&&peek().v===')')){args.push(parseExpr());while(peek()&&peek().t==='op'&&peek().v===','){next();args.push(parseExpr());}}expectOp(')');return{k:'call',name:word.toUpperCase(),args:args};}if(peek()&&peek().t==='op'&&peek().v===':'){next();var endTok=next(),endSheet=sheetName;if(endTok&&endTok.t==='sheet'){endSheet=endTok.v;expectOp('!');endTok=next();}else if(endTok&&endTok.t==='word'&&peek()&&peek().t==='op'&&peek().v==='!'){next();endSheet=endTok.v;endTok=next();}if(!endTok||endTok.t!=='word')throw Error('range');return{k:'range',sheet:endSheet||sheetName,from:word,to:endTok.v};}if(/^true$/i.test(word))return{k:'lit',v:true};if(/^false$/i.test(word))return{k:'lit',v:false};if(refParts(word))return{k:'cell',sheet:sheetName,ref:word};throw Error('word '+word);}var ast=parseExpr();if(pos<tokens.length)throw Error('trailing');return ast;}function toNumber(v){if(v==null||v==='')return 0;if(typeof v==='boolean')return v?1:0;if(typeof v==='number')return v;var text=normDigits(v);if(/^-?\d+(?:\.\d+)?$/.test(text))return Number(text);throw Error('notnum');}function truthy(v){if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v==null||v==='')return false;if(/^true$/i.test(String(v)))return true;if(/^false$/i.test(String(v)))return false;return toNumber(v)!==0;}function flatten(values){var out=[];values.forEach(function(v){if(Array.isArray(v))out=out.concat(v);else out.push(v);});return out;}function evalNode(node,sheet,seen){if(node.k==='lit')return node.v;if(node.k==='cell'){var target=node.sheet?sheetByName(node.sheet):sheet;return rawCell(target,node.ref,seen);}if(node.k==='range'){var target2=node.sheet?sheetByName(node.sheet):sheet;return rangeValues(target2,node.from,node.to,seen);}if(node.k==='un'){var uv=toNumber(evalNode(node.a,sheet,seen));return node.op==='-'?-uv:uv;}if(node.k==='bin'){var a=toNumber(evalNode(node.a,sheet,seen));var b=toNumber(evalNode(node.b,sheet,seen));if(node.op==='+')return a+b;if(node.op==='-')return a-b;if(node.op==='*')return a*b;if(b===0)throw Error('div0');return a/b;}if(node.k==='cat'){var ca=evalNode(node.a,sheet,seen),cb=evalNode(node.b,sheet,seen);return(ca==null?'':String(ca))+(cb==null?'':String(cb));}if(node.k==='cmp'){var x=evalNode(node.a,sheet,seen),y=evalNode(node.b,sheet,seen);var xNum=typeof x==='number'||(typeof x==='string'&&/^-?\d+(?:\.\d+)?$/.test(normDigits(x)));var yNum=typeof y==='number'||(typeof y==='string'&&/^-?\d+(?:\.\d+)?$/.test(normDigits(y)));var xv,yv;if(x==null&&typeof y==='string'){xv='';yv=y;}else if(y==null&&typeof x==='string'){xv=x;yv='';}else if(xNum||yNum||x==null||y==null){xv=toNumber(x);yv=toNumber(y);}else{xv=String(x);yv=String(y);}if(node.op==='=')return xv===yv;if(node.op==='<>')return xv!==yv;if(node.op==='<')return xv<yv;if(node.op==='>')return xv>yv;if(node.op==='<=')return xv<=yv;return xv>=yv;}if(node.k==='call'){var name=node.name;if(name==='IF'){return truthy(evalNode(node.args[0],sheet,seen))?evalNode(node.args[1],sheet,seen):(node.args[2]?evalNode(node.args[2],sheet,seen):false);}if(name==='OR')return node.args.some(function(arg){return truthy(evalNode(arg,sheet,seen));});if(name==='AND')return node.args.every(function(arg){return truthy(evalNode(arg,sheet,seen));});if(name==='NOT')return!truthy(evalNode(node.args[0],sheet,seen));var values=flatten(node.args.map(function(arg){return evalNode(arg,sheet,seen);}));var nums=values.filter(function(v){return typeof v==='number';});if(name==='SUM')return nums.reduce(function(s,v){return s+v;},0);if(name==='COUNT')return nums.length;if(name==='COUNTA')return values.filter(function(v){return v!==null&&v!==undefined;}).length;if(name==='AVERAGE'){if(!nums.length)throw Error('avg0');return nums.reduce(function(s,v){return s+v;},0)/nums.length;}if(name==='MAX')return nums.length?Math.max.apply(null,nums):0;if(name==='MIN')return nums.length?Math.min.apply(null,nums):0;if(name==='ROUND'){var rv=toNumber(evalNode(node.args[0],sheet,seen));var places=node.args[1]?toNumber(evalNode(node.args[1],sheet,seen)):0;var factor=Math.pow(10,places);return Math.round(rv*factor)/factor;}if(name==='ABS')return Math.abs(toNumber(evalNode(node.args[0],sheet,seen)));throw Error('fn '+name);}throw Error('node');}function evalFormula(formula,sheet,seen){return evalNode(parseFormula(formula),sheet,seen);}sheets.forEach(function(sheet){if(!sheet.formulas)return;Object.keys(sheet.formulas).forEach(function(ref){rawCell(sheet,ref,{});});delete sheet.formulas;});}async function parseXlsx(buffer){var bytes=new Uint8Array(buffer),copy=new Uint8Array(bytes.length);for(var i=0;i<bytes.length;i++)copy[i]=bytes[i];var view=new DataView(copy.buffer,copy.byteOffset,copy.byteLength);var size=copy.length,eocd=-1;for(var p=size-22;p>=Math.max(0,size-65557);p--){if(view.getUint32(p,true)===101010256){eocd=p;break;}}if(eocd<0)fail('ملف XLSX ليس حزمة ZIP صالحة.');var count=view.getUint16(eocd+10,true),cdStart=view.getUint32(eocd+16,true);if(count>1200||cdStart>=size)fail('ملف XLSX كبير أو غير مدعوم.');var decoder=new TextDecoder('utf-8'),entries=new Map(),pos=cdStart,totalRaw=0;function slice(from,to){if(from<0||to<from||to>size)fail('بيانات Excel غير مكتملة.');var out=new Uint8Array(to-from);for(var j=from;j<to;j++)out[j-from]=copy[j];return out;}for(var e=0;e<count;e++){if(pos+46>size||view.getUint32(pos,true)!==33639248)fail('فهرس Excel غير سليم.');var method=view.getUint16(pos+10,true);var compSize=view.getUint32(pos+20,true),rawSize=view.getUint32(pos+24,true);var nameLen=view.getUint16(pos+28,true),extraLen=view.getUint16(pos+30,true);var commentLen=view.getUint16(pos+32,true),local=view.getUint32(pos+42,true);var entryName=decoder.decode(slice(pos+46,pos+46+nameLen));pos+=46+nameLen+extraLen+commentLen;if(rawSize>25165824)fail('مكوّن Excel كبير جدًا.');totalRaw+=rawSize;if(totalRaw>41943040)fail('بيانات Excel كبيرة جدًا بعد الفك.');if(!entryName||entryName.indexOf('..')>=0||entryName[0]==='/')fail('مسار داخلي غير مسموح.');entries.set(entryName,{method:method,comp:compSize,raw:rawSize,local:local});}async function readEntry(name,required){var entry=entries.get(name);if(!entry){if(required)fail('يفتقد ملف Excel المكوّن '+name);return'';}var localPos=entry.local;if(localPos+30>size||view.getUint32(localPos,true)!==67324752)fail('مكوّن Excel تالف.');var dataStart=localPos+30+view.getUint16(localPos+26,true)+view.getUint16(localPos+28,true);if(dataStart+entry.comp>size)fail('مكوّن Excel غير مكتمل.');var packed=slice(dataStart,dataStart+entry.comp),unpacked;if(entry.method===0)unpacked=packed;else if(entry.method===8){if(typeof DecompressionStream!=='function')fail('المتصفح لا يفك XLSX محليًا؛ استخدم CSV.');try{var stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));unpacked=new Uint8Array(await new Response(stream).arrayBuffer());}catch(err){fail('تعذر فك XLSX؛ استخدم CSV.');}}else fail('صيغة ضغط Excel غير مدعومة.');if(unpacked.length!==entry.raw)fail('التحقق / حجم مكوّن Excel فشل.');return decoder.decode(unpacked);}var workbook=parseXml(await readEntry('xl/workbook.xml',true));var relsDoc=parseXml(await readEntry('xl/_rels/workbook.xml.rels',true));var relMap=new Map(byLocal(relsDoc,'Relationship').map(function(r){return[r.getAttribute('Id'),r.getAttribute('Target')];}));var shared=[];if(entries.has('xl/sharedStrings.xml')){var sharedDoc=parseXml(await readEntry('xl/sharedStrings.xml',true));shared=byLocal(sharedDoc,'si').map(function(si){return byLocal(si,'t').map(function(t){return t.textContent;}).join('');});}var sheetEls=byLocal(workbook,'sheet');if(!sheetEls.length||sheetEls.length>50)fail('عدد أوراق العمل غير مدعوم.');var sheets=[];for(var s=0;s<sheetEls.length;s++){var sheetEl=sheetEls[s];var relId=sheetEl.getAttribute('r:id')||sheetEl.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');var target=relMap.get(relId);if(!target)continue;var path;if(target[0]==='/')path=target.replace(/^\/+/,'');else{var parts=('xl/'+target).split('/'),cleanParts=[];for(var q=0;q<parts.length;q++){var seg=parts[q];if(!seg||seg==='.')continue;if(seg==='..'){if(!cleanParts.length)fail('مسار ورقة العمل غير آمن.');cleanParts.pop();}else cleanParts.push(seg);}path=cleanParts.join('/');}if(!(/^xl\/worksheets\//.test(path)))continue;var sheetDoc=parseXml(await readEntry(path,true));var rows=[],formulas={};byLocal(sheetDoc,'row').forEach(function(rowEl){var rowNum=Number(rowEl.getAttribute('r'))||rows.length+1;if(rowNum<1||rowNum>MAX_ROWS)fail('أرقام الصفوف تتجاوز الحد المدعوم.');var cells=[];Array.prototype.slice.call(rowEl.children).filter(function(c){return c.localName==='c';}).forEach(function(cellEl){var col=colIndexOf(cellEl.getAttribute('r'));if(col<0||col>=MAX_COLS)fail('عدد أعمدة الورقة كبير جدًا.');var type=cellEl.getAttribute('t');var valueEl=byLocal(cellEl,'v')[0];var rawValue=valueEl?valueEl.textContent:'';var formulaEl=byLocal(cellEl,'f')[0];if(formulaEl&&formulaEl.textContent)formulas[String(cellEl.getAttribute('r')).toUpperCase()]=formulaEl.textContent;if(type==='e')fail('خلية Excel '+cellEl.getAttribute('r')+' تحتوي خطأ حسابيًا.');var value=type==='s'?shared[Number(rawValue)]:type==='inlineStr'?byLocal(cellEl,'t').map(function(t){return t.textContent;}).join(''):rawValue;if(type==='b')value=rawValue==='1'?'1':'0';cells[col]=value==null?'':value;});rows[rowNum-1]=cells;});sheets.push({name:sheetEl.getAttribute('name')||'ورقة '+(sheets.length+1),rows:rows,formulas:formulas});}if(!sheets.length)fail('تعذّرت قراءة أوراق Excel.');evaluateFormulas(sheets);return{sheets:sheets};}if(!file)fail('لم تختر ملفًا.');if(file.size>MAX_SIZE)fail('الملف أكبر / 6 ميغابايت.');var lower=file.name.toLowerCase();if(lower.endsWith('.xlsx'))return file.arrayBuffer().then(parseXlsx);if(/\.(csv|tsv|txt)$/.test(lower))return file.text().then(parseDelimited);fail('ملف غير مدعوم: XLSX أو CSV أو TSV فقط.');}function parseSheet(sheet){var rows=sheet.rows||[],headerRow=-1,nameCol=-1;for(var r=0;r<rows.length&&headerRow<0;r++){var row=rows[r]||[];for(var c=0;c<row.length;c++){if(isNameHeader(row[c])){var others=row.filter(function(v,i){return i!==c&&trimCell(v);}).length;if(others>=1){headerRow=r;nameCol=c;break;}}}}if(headerRow<0)throw Error('لا «اسم الطالب» في ورقة '+sheet.name+'؛ اختر ورقة الكشف.');var headers=(rows[headerRow]||[]).map(trimCell);var dataStart=headerRow+1,maxRowValues=null;var nextRow=rows[dataStart]||[];if(!trimCell(nextRow[nameCol])){var numericCount=0,headerCount=0;headers.forEach(function(h,i){if(i===nameCol||!h)return;headerCount++;var v=normDigits(nextRow[i]);if(/^\d+(?:\.\d+)?$/.test(v)&&Number(v)>0&&Number(v)<=1000)numericCount++;});var hasText=nextRow.some(function(v,i){return i!==nameCol&&trimCell(v)&&!(/^\d+(?:\.\d+)?$/.test(normDigits(v)));});if(headerCount>=2&&numericCount>=Math.ceil(headerCount/2)&&!hasText){maxRowValues=nextRow;dataStart++;}}var semantic={cont:[],final:[],total:[]},tools=[],ignored=[],dup=[];var sectionCol=-1,gradeCol=-1,civilCols=[];headers.forEach(function(header,index){if(index===nameCol||!header)return;if(isNameHeader(header)){dup.push('اسم الطالب');return;}var parsed=parseHeaderMax(header);var max=parsed.max;if(max==null&&maxRowValues){var mv=normDigits(maxRowValues[index]);if(/^\d+(?:\.\d+)?$/.test(mv)&&Number(mv)>0)max=Number(mv);}var key=nameKey(parsed.name);if(key==='الشعبه'||key==='القسم'||key==='section')sectionCol=index;if(key==='الصف'||key==='grade level')gradeCol=index;if(isCivilHeader(header))civilCols.push(index);var kind=semanticKind(header);if(kind){semantic[kind].push({index:index,header:header,max:max});return;}if(isMetaHeader(header)){ignored.push(header);tools.push({index:index,header:header,name:parsed.name||header,max:max,selected:false,ign:1});return;}tools.push({index:index,header:header,name:parsed.name||'عمود بلا عنوان '+(index+1),max:max,selected:true,ign:0});});if(semantic.cont.length>1)dup.push('التقويم المستمر');if(semantic.final.length>1)dup.push('الامتحان النهائي');var students=[];for(var i=dataStart;i<rows.length;i++){var cells=rows[i]||[],rawName=trimCell(cells[nameCol]);if(!rawName)continue;var key=nameKey(rawName);if(key.indexOf('طالب مثال')===0||key.indexOf('طالبه مثال')===0)continue;if(isNameHeader(rawName))continue;if(/^(المتوسط|المجموع|المعلم|المشرف|الاداره)$/.test(key))continue;var footer=cells.some(function(v){return(/^(المعلم|المشرف|الإدارة|الادارة)\s*[:：]/.test(normDigits(v)));});if(footer)continue;students.push({name:cleanStudentName(rawName),cells:cells,section:sectionCol>=0?trimCell(cells[sectionCol]):'',grade:gradeCol>=0?trimCell(cells[gradeCol]):''});}function first(kind){return semantic[kind][0]||null;}return{sheetName:sheet.name,nameCol:nameCol,headerRow:headerRow,semantic:semantic,tools:tools,toolCols:tools,students:students,contCol:first('cont')?first('cont').index:-1,finalCol:first('final')?first('final').index:-1,totalCol:first('total')?first('total').index:-1,contMax:first('cont')?first('cont').max:null,finalMax:first('final')?first('final').max:null,totalMax:first('total')?first('total').max:null,dup:dup,ign:ignored,civilCols:civilCols,sectionCol:sectionCol,gradeCol:gradeCol};}function cellValue(raw){var text=normDigits(raw);if(text===''||(/^[-\u2013\u2014]$/.test(text)))return{blank:true,dash:text!==''};var normalized=/^\d+,\d+$/.test(text)?text.replace(',','.'):text;if(!(/^\d+(?:\.\d+)?$/.test(normalized)))return{error:true,raw:String(raw)};return{value:Number(normalized)};}function validateSheet(sheet,tools,mode,opts){opts=opts||{};var errors=[],warnings=[],pageNames=opts.names||null;var allStudents=sheet.students;if(!allStudents.length)errors.push('لا طلبة في الملف.');var relevant=allStudents,extraCount=0,missing=[];if(pageNames&&pageNames.length){var byKey=new Map();allStudents.forEach(function(st){var k=nameKey(st.name);if(!byKey.has(k))byKey.set(k,[]);byKey.get(k).push(st);});var wanted=new Set(pageNames.map(nameKey));relevant=allStudents.filter(function(st){return wanted.has(nameKey(st.name));});extraCount=allStudents.length-relevant.length;pageNames.forEach(function(nm){var found=byKey.get(nameKey(nm))||[];if(!found.length)missing.push(nm);else if(found.length>1)errors.push('اسم مكرر في الملف للطالب المطلوب «'+nm+'» ('+found.length+' مرات)؛ لا يمكن الحسم بالاسم وحده، احذف المكرر أو اختر ورقة الشعبة.');});if(missing.length)errors.push('في الكشف الظاهر وليس في الملف: '+missing.slice(0,8).join('، ')+(missing.length>8?' و'+(missing.length-8)+' آخرين':'')+'؛ صحّح الاسم أو اختر ورقة/ملف الشعبة الصحيح.');}else{var seen=new Map();allStudents.forEach(function(st){var k=nameKey(st.name);if(!k||k.split(' ').length<2)errors.push('اسم غير مكتمل: '+st.name+'.');else if(seen.has(k))errors.push('اسمان متطابقان: '+seen.get(k)+' و'+st.name+'.');else seen.set(k,st.name);});}relevant.forEach(function(st){var k=nameKey(st.name);if(!k||k.split(' ').length<2)errors.push('اسم غير مكتمل: '+st.name+'.');});if(sheet.dup.length)errors.push('أعمدة مكررة: '+Array.from(new Set(sheet.dup)).join('، ')+'. احذف الزائد.');function chooseTotal(targetMax){var candidates=sheet.semantic.total;if(!candidates.length)return null;if(targetMax!=null){var exact=candidates.find(function(c){return c.max===targetMax;});if(exact)return exact;}return candidates.slice().sort(function(a,b){return(b.max||0)-(a.max||0);})[0];}var hints=opts.hints||{};var portalKind=mode==='noor'?null:mode.kind;var portalMax=mode==='noor'?null:mode.max;var contSource=sheet.semantic.cont[0]||null;var finalSource=sheet.semantic.final[0]||null;var totalSource=chooseTotal(portalKind==='total'?portalMax:hints.totalMax);var contFromTotal=false,totalFromCont=false;if(portalKind==='cont'&&totalSource&&totalSource.max===portalMax&&(!contSource||(contSource.max!=null&&contSource.max!==portalMax))){contSource=totalSource;contFromTotal=true;}if(portalKind==='total'&&contSource&&contSource.max===portalMax&&(!totalSource||(totalSource.max!=null&&totalSource.max!==portalMax))){totalFromCont=true;}if(!contSource&&mode==='noor'&&hints.contMax!=null&&totalSource&&totalSource.max===hints.contMax&&sheet.semantic.total.length===1){contSource=totalSource;contFromTotal=true;}var toolsMaxSum=tools.length&&tools.every(function(t){return t.max!=null;})?tools.reduce(function(s,t){return s+t.max;},0):null;var dashBlocked=0,finalPlaceholders=0,derivedCont=0,derivedTotal=0;var data=relevant.map(function(st){var toolVals=tools.map(function(t){return cellValue(st.cells[t.index]);});var cont=contSource?cellValue(st.cells[contSource.index]):{blank:true};var final=finalSource?cellValue(st.cells[finalSource.index]):{blank:true};var total=totalFromCont?(contSource?cellValue(st.cells[contSource.index]):{blank:true}):totalSource&&!contFromTotal?cellValue(st.cells[totalSource.index]):{blank:true};if(final.value===0){final={blank:true,placeholder:true};finalPlaceholders++;}var contDerived=false,totalDerived=false,blocked=false;if(cont.blank&&tools.length){var numeric=toolVals.filter(function(v){return!v.blank&&!v.error;});var hasError=toolVals.some(function(v){return v.error;});var blanks=toolVals.filter(function(v){return v.blank;});var targetContMax=(contSource&&contSource.max)||hints.contMax||(portalKind==='cont'?portalMax:null);var weightedBlock=toolsMaxSum!=null&&targetContMax!=null&&Math.abs(toolsMaxSum-targetContMax)>0.001;if(!hasError&&numeric.length&&!weightedBlock){if(!blanks.length){cont={value:numeric.reduce(function(s,v){return s+v.value;},0)};contDerived=true;derivedCont++;}else if(opts.dashZero){cont={value:numeric.reduce(function(s,v){return s+v.value;},0)};contDerived=true;derivedCont++;}else{blocked=true;dashBlocked++;}}}if(total.blank&&!cont.blank&&!cont.error){if(!final.blank&&!final.error){total={value:cont.value+final.value};totalDerived=true;derivedTotal++;}else if(final.blank&&opts.dashZero&&(finalSource||portalKind==='total')){total={value:cont.value};totalDerived=true;derivedTotal++;}else if(final.blank&&(finalSource||portalKind==='total')&&portalKind==='total'){blocked=true;dashBlocked++;}}return{name:st.name,section:st.section,grade:st.grade,toolVals:toolVals,cont:cont,final:final,total:total,contDerived:contDerived,totalDerived:totalDerived,blocked:blocked};});var sources={cont:{header:contSource?contSource.header:null,max:contSource?contSource.max:toolsMaxSum,derived:derivedCont>0,fromTotal:contFromTotal},final:{header:finalSource?finalSource.header:null,max:finalSource?finalSource.max:null,derived:false},total:{header:totalFromCont?(contSource?contSource.header:null):totalSource&&!contFromTotal?totalSource.header:null,max:totalFromCont?portalMax:totalSource&&!contFromTotal?totalSource.max:((hints.contMax!=null&&hints.finalMax!=null)?hints.contMax+hints.finalMax:null),derived:derivedTotal>0}};if(extraCount)warnings.push('في الملف '+extraCount+' طالبًا خارج الكشف الظاهر (شعب أخرى غالبًا)؛ '+'سيُتجاهلون وتُعبأ أسماء الكشف الظاهر فقط بالمطابقة بالاسم.');if(finalPlaceholders)warnings.push('الامتحان النهائي صفر عند '+finalPlaceholders+' طالبًا في الملف، وهو في تصدير نور يعني «لم يُرصد بعد» فعومل فراغًا لا درجة صفر.');if(derivedCont)warnings.push('اشتُق التقويم المستمر بجمع الأدوات عند '+derivedCont+' طالبًا لغياب قيمته في الملف.');if(derivedTotal)warnings.push('اشتُق المجموع الكلي (مستمر + نهائي) عند '+derivedTotal+' طالبًا لغياب قيمته في الملف.');if(dashBlocked&&!opts.dashZero)warnings.push(dashBlocked+' قيمة مشتقة متوقفة لأن أداة/نهائيًا شرطة أو فراغ؛ '+'تبقى فارغة ولا تدخل الاشتقاق إلا بتصريحك في المعاينة.');if(mode==='noor'){var titles=tools.map(function(t){return titleKey(t.name);});if(new Set(titles).size!==titles.length)errors.push('أدوات مكررة.');var filled=0,blankTools=0;data.forEach(function(st){st.toolVals.forEach(function(v,i){var tool=tools[i];if(v.blank){blankTools++;return;}if(v.error){errors.push('درجة غير رقمية لـ'+st.name+' في '+tool.name+': '+v.raw+'.');return;}filled++;if(Math.abs(v.value*2-Math.round(v.value*2))>0.00000001)errors.push(st.name+'، '+tool.name+': '+v.value+' ليست صحيحة أو نصفًا.');if(tool.max!=null&&v.value>tool.max)errors.push(st.name+'، '+tool.name+': '+v.value+' تتجاوز العظمى ('+tool.max+').');});});if(tools.length&&data.length&&!filled)errors.push('خلايا الأدوات فارغة.');if(blankTools)warnings.push(blankTools+' خلية أداة فارغة/شرطة تبقى دون تغيير.');['cont','final','total'].forEach(function(kind){if(data.some(function(st){return st[kind].error;}))warnings.push('قيم '+kindLabel(kind)+' غير رقمية في الملف.');});}else{var kind=portalKind,label=kindLabel(kind),source=sources[kind];if(source.max!=null&&source.max!==portalMax)errors.push('عظمى '+label+' في عنوان الملف '+source.max+' بينما في البوابة '+portalMax+'. صحّح العنوان أو القيم وأعد الإرفاق.');if(kind==='final'&&!finalSource)errors.push('لا عمود امتحان نهائي في الملف بأي صيغة معروفة '+'(الامتحان النهائي/الاختبار النهائي/Semester Test).');if(kind==='cont'&&!contSource&&!tools.length)errors.push('لا عمود تقويم مستمر في الملف بأي صيغة معروفة '+'(مجموع درجات التقويم المستمر/التقويم المستمر/Continuous Assessment) ولا أدوات لاشتقاقه.');if(kind==='total'&&!totalSource&&!(contSource||tools.length))errors.push('لا عمود مجموع كلي في الملف ولا مستمر ونهائي لاشتقاقه.');var blanks=data.filter(function(st){return st[kind].blank;});var blockedBlanks=blanks.filter(function(st){return st.blocked;});var hardBlanks=blanks.filter(function(st){return!st.blocked;});if(hardBlanks.length&&hardBlanks.length===data.length&&data.length){errors.push(label+' لم يُرصد بعد في الملف عند كل طلبة الكشف ('+data.length+' طالبًا: شرطة/صفر/فراغ)؛ لا تعبئة حتى يُرصد في نور ويُصدَّر من جديد.');}else{hardBlanks.forEach(function(st){errors.push('درجة '+label+' فارغة لـ'+st.name+' — البوابة تشترط درجة لكل طالب.');});}if(blockedBlanks.length)warnings.push(blockedBlanks.length+' قيمة '+label+' تنتظر تصريح احتساب الشرطة/الفراغ صفرًا في الاشتقاق داخل المعاينة.');var fractional=0;data.forEach(function(st){var v=st[kind];if(v.blank)return;if(v.error){errors.push('درجة '+label+' غير رقمية لـ'+st.name+': '+v.raw+'.');return;}if(v.value<0||v.value>portalMax)errors.push('درجة '+label+' لـ'+st.name+' هي '+v.value+' خارج 0-'+portalMax+'.');if(v.value%1!==0)fractional++;});if(fractional)warnings.push(fractional+' كسرية ستُقرَّب.');if(kind==='total'&&data.length&&data.every(function(st){return!st.total.blank&&!st.cont.blank&&st.final.blank&&Math.abs(st.total.value-st.cont.value)<0.001;}))warnings.push('تنبيه: المجموع الكلي في الملف يساوي المستمر لأن النهائي لم يُرصد بعد؛ '+'راجع أن خانة البوابة المفتوحة هي المجموع فعلًا قبل التأكيد.');}var sections=Array.from(new Set(data.map(function(st){return[st.grade,st.section].filter(Boolean).join(' / ');}).filter(Boolean)));return{errors:errors,warnings:warnings,data:data,meta:{extraCount:extraCount,totalInFile:allStudents.length,sections:sections,sources:sources,dashBlocked:dashBlocked,missing:missing}};}function filePanel(mode,callback,ctx){ctx=ctx||{};fileBox.replaceChildren();var label=el('label','ملف Excel (محليًا فقط)');label.style.fontWeight='bold';fileBox.append(label);var info=el('div'),input=el('input'),select=el('select');var workbook=null,parsed=null,saved=null,dashZero=false;var STORAGE_KEY='khalil-grade-transfer:v1',EXPIRY=604800000;var NOTE='يُحفظ محليًا 7 أيام للتنقل دون إعادة إرفاق؛ احذفه بعد الرصد.';info.append(el('div',NOTE,'info'));fileBox.append(info);input.type='file';input.accept='.xlsx,.csv,.tsv,.txt';fileBox.append(input,select);function dateText(t){return new Date(t).toLocaleString();}function removeSaved(){try{localStorage.removeItem(STORAGE_KEY);}catch(e){}}function placeholderSelect(){select.replaceChildren(el('option','أرفق ملفًا أولًا'));select.disabled=true;}placeholderSelect();function fillSelect(){select.replaceChildren();workbook.sheets.forEach(function(sheet,i){var option=el('option',sheet.name);option.value=String(i);select.append(option);});select.disabled=false;}function showSaved(){info.replaceChildren(el('div','محفوظ محليًا: '+saved.name+'\nحُفظ '+dateText(saved.t)+'، ينتهي '+dateText(saved.t+EXPIRY)+' (تلقائيًا). جهازك ونطاق الموقع فقط؛ نور≠البوابة. '+'الرقم المدني محذوف من النسخة المحفوظة. احذفه بعد الرصد خصوصًا بجهاز مشترك.','info'),actions([['إرفاق ملف جديد',function(){input.style.display='';input.value='';input.click();}],['حذف الملف المحفوظ',deleteSaved,true]]));}function deleteSaved(){removeSaved();saved=workbook=parsed=null;input.style.display='';input.value='';placeholderSelect();info.replaceChildren(el('div',NOTE,'info'));bodyBox.replaceChildren(el('div','حُذف المحفوظ؛ أرفق ملفًا للمتابعة.','info'));}function saveFailed(){saved=null;removeSaved();info.replaceChildren(el('div','تعذّر الحفظ المحلي؛ التنقل يتطلب إرفاقًا جديدًا.','bad'));}function sanitizedSheets(){return workbook.sheets.map(function(sheet){var rows=Array.from(sheet.rows||[],function(row){var cells=Array.from(row||[],function(v){return v==null?'':v;});while(cells.length&&!trimCell(cells[cells.length-1]))cells.pop();return cells;});while(rows.length&&!rows[rows.length-1].length)rows.pop();var civilCols=new Set();rows.forEach(function(row){(row||[]).forEach(function(v,i){if(v&&isCivilHeader(v))civilCols.add(i);});});civilCols.forEach(function(col){rows.forEach(function(row){if(row&&col<row.length)row[col]='';});});return{name:sheet.name,rows:rows};});}function saveWorkbook(name){var obj={v:1,name:name,t:Date.now(),sheet:Number(select.value),sheets:sanitizedSheets()};try{var json=JSON.stringify(obj);if(json.length>4500000)throw Error('big');localStorage.setItem(STORAGE_KEY,json);saved=obj;showSaved();input.style.display='none';}catch(e){saveFailed();}}function updateSavedSheet(){if(!saved)return;saved.sheet=Number(select.value);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(saved));}catch(e){saveFailed();}}function validSaved(x){return x&&x.v===1&&typeof x.name==='string'&&x.name&&x.t===+x.t&&x.t>0&&x.t<=Date.now()+86400000&&Array.isArray(x.sheets)&&x.sheets.length&&x.sheets.length<51&&Number.isInteger(x.sheet)&&x.sheet>=0&&x.sheet<x.sheets.length&&x.sheets.every(function(sheet){return sheet&&typeof sheet.name==='string'&&Array.isArray(sheet.rows)&&sheet.rows.length<2501&&sheet.rows.every(function(row){return Array.isArray(row)&&row.length<101&&row.every(function(c){return c==null||typeof c!=='object';});});});}function sheetScore(index){var sheet;try{sheet=parseSheet(workbook.sheets[index]);}catch(e){return-1;}var overlap=0;if(ctx.names&&ctx.names.length){var keys=new Set(sheet.students.map(function(st){return nameKey(st.name);}));overlap=ctx.names.filter(function(nm){return keys.has(nameKey(nm));}).length;}var score=overlap*1000;if(mode==='noor')score+=Math.min(sheet.tools.filter(function(t){return t.selected;}).length,20)*10;else{if(sheet.semantic.cont.length)score+=30;if(sheet.semantic.final.length)score+=30;if(sheet.semantic.total.length)score+=30;if(trimCell(sheet.sheetName)==='للبوابة')score+=50;}return score;}function chooseBestSheet(){var best=0,bestScore=-2;workbook.sheets.forEach(function(sheet,i){var score=sheetScore(i);if(score>bestScore){bestScore=score;best=i;}});return best;}function runValidation(){if(!parsed)return;var tools=parsed.toolCols.filter(function(t){return t.selected;});var result=validateSheet(parsed,tools,mode,{names:ctx.names,hints:ctx.hints,dashZero:dashZero});var summary='ورقة '+parsed.sheetName+': '+result.data.length+' طالبًا من الكشف الظاهر'+(result.meta.extraCount?' (+'+result.meta.extraCount+' خارج الكشف يُتجاهلون)':'')+'، أدوات: '+(tools.length?tools.map(function(t){return t.name;}).join('، '):'لا شيء')+'، مستمر: '+(result.meta.sources.cont.header||(result.meta.sources.cont.derived?'مشتق من الأدوات':'لا'))+'، نهائي: '+(result.meta.sources.final.header||'لا')+'، مجموع كلي: '+(result.meta.sources.total.header||(result.meta.sources.total.derived?'مشتق':'لا'))+(result.meta.sections.length?'\nالصف/الشعبة في الملف للمطابَقين: '+result.meta.sections.join('، '):'');if(result.errors.length){bodyBox.replaceChildren(el('div',summary,'info'));var bad=el('div',null,'bad');bad.append(el('b','توقف الفحص؛ صحّح وأعد الإرفاق:'));var list=el('ul');result.errors.slice(0,12).forEach(function(msg){list.append(el('li',msg));});if(result.errors.length>12)list.append(el('li','...و'+(result.errors.length-12)+' مشكلة أخرى.'));result.warnings.forEach(function(msg){list.append(el('li',msg));});bad.append(list);bodyBox.append(bad);return;}var extra=result.meta.dashBlocked||dashZero?{label:'أصرّح باحتساب الشرطة/الفراغ صفرًا في الاشتقاق فقط '+'(المستمر من الأدوات أو المجموع من المستمر والنهائي)، وتُعاد المعاينة فورًا.',checked:dashZero,onChange:function(value){dashZero=value;runValidation();}}:null;try{callback(parsed,tools,result,extra);}catch(err){stop(err.message);}}function parseSelected(){try{parsed=parseSheet(workbook.sheets[Number(select.value)]);updateSavedSheet();runValidation();}catch(err){parsed=null;stop(err.message);}}function loadSaved(){var raw;try{raw=localStorage.getItem(STORAGE_KEY);}catch(e){return;}if(!raw)return;var obj;try{obj=JSON.parse(raw);}catch(e){obj=null;}if(!validSaved(obj)||Date.now()-obj.t>=EXPIRY){removeSaved();info.replaceChildren(el('div','حُذف محفوظ منتهٍ/تالف؛ أرفق.','info'));return;}saved=obj;workbook={sheets:obj.sheets};fillSelect();var best=chooseBestSheet();select.value=String(sheetScore(best)>sheetScore(obj.sheet)?best:obj.sheet);input.style.display='none';showSaved();parseSelected();}select.addEventListener('change',parseSelected);input.addEventListener('change',function(){var file=input.files&&input.files[0];if(!file)return;dashZero=false;bodyBox.replaceChildren(el('div','قراءة '+file.name+'…','info'));Promise.resolve().then(function(){return readWorkbookFile(file);}).then(function(result){workbook=result;fillSelect();select.value=String(chooseBestSheet());saved=null;parseSelected();saveWorkbook(file.name);}).catch(function(err){stop(err.message);});});loadSaved();}function readNoorSheet(){function parseHeaderCell(cell){var clone=cell.cloneNode(true);clone.querySelectorAll('button,[role="button"],input[type="button"],input[type="submit"]').forEach(function(n){n.remove();});var text=visibleText(clone);var maxMatches=Array.from(text.matchAll(/(?:Max|الدرجة\s*(?:القصوى|العظمى|النهائية)|الحد\s*الأعلى)\s*[:：]?\s*(\d+(?:\.\d+)?)/gi));var max=null,name=null;if(maxMatches.length===1){max=Number(maxMatches[0][1]);name=cleanTitle(text.replace(maxMatches[0][0],''));}else if(maxMatches.length===0){var trailing=text.match(/\(\s*(?:من\s*)?(\d+(?:\.\d+)?)\s*\)\s*$/);if(trailing){max=Number(trailing[1]);name=cleanTitle(text.replace(trailing[0],''));}}if(max==null||!Number.isFinite(max)||max<=0||max>1000)return null;if(!name||name.length<2||name.length>120)return null;return{name:name,max:max};}var columns=[];document.querySelectorAll('table').forEach(function(table){Array.prototype.slice.call(table.querySelectorAll('thead th')).forEach(function(th){var parsed=parseHeaderCell(th);if(!parsed)return;var headerRow=th.closest('tr');if(!headerRow)return;var colIndex=Array.prototype.slice.call(headerRow.children).indexOf(th);var colCount=headerRow.children.length;if(Array.prototype.slice.call(headerRow.children).some(function(c){return c.colSpan!==1||c.rowSpan!==1;}))return;var bodyRows=Array.prototype.slice.call(table.querySelectorAll('tbody tr')).filter(function(r){return isVisible(r,true);});if(!bodyRows.length||bodyRows.some(function(r){return r.children.length!==colCount;}))return;var fields=bodyRows.map(function(r){return Array.prototype.slice.call(r.children[colIndex].querySelectorAll('input[type="number"],input[type="text"],input:not([type])')).filter(function(input){return isVisible(input,true);});});if(fields.some(function(f){return f.length!==1;}))return;var inputs=fields.map(function(f){return f[0];});if(new Set(inputs).size!==inputs.length)return;columns.push({name:parsed.name,max:parsed.max,fields:inputs,table:table,header:th});});});if(!columns.length)return{error:'لا جدول نور ظاهر؛ افتح الكشف ثم الزر.'};var table=columns[0].table;if(columns.some(function(c){return c.table!==table;}))return{error:'جداول متعددة؛ افتح كشفًا واحدًا.'};columns=columns.filter(function(c){return c.table===table;}).sort(function(a,b){return a.header.cellIndex-b.header.cellIndex;});var headerCells=Array.prototype.slice.call(table.querySelectorAll('thead th'));var nameIndex=headerCells.findIndex(function(th){return isNameHeader(visibleText(th));});if(nameIndex<0)return{error:'لا عمود اسم طالب واضح في نور.'};if(columns.some(function(c){return c.header.cellIndex<=nameIndex;}))return{error:'ترتيب أعمدة غير متوقع.'};var rows=columns[0].fields.map(function(f){return f.closest('tr');});if(!rows.length||rows.some(function(row,i){return!row||!isVisible(row,true)||columns.some(function(c){return c.fields[i].closest('tr')!==row;});}))return{error:'صفوف غير متطابقة بين الأعمدة.'};var names=rows.map(function(row){var cell=row.children[nameIndex];return cleanStudentName(cell?cell.innerText||cell.textContent||'':'');});if(names.some(function(n){return!n||n.length<5;}))return{error:'تعذّرت قراءة أسماء نور.'};if(new Set(names.map(nameKey)).size!==names.length)return{error:'أسماء نور مكررة.'};if(columns.some(function(c){return c.fields.length!==rows.length;}))return{error:'صفوف مختلفة بين الأعمدة.'};return{columns:columns,names:names,table:table};}function startNoor(){titleEl.textContent='النقل إلى نور';var page=readNoorSheet();if(page.error){headBox.append(el('div','توقف: '+page.error+' لم تُعدَّل أي درجة.','bad'));return;}headBox.append(el('div','نور: '+page.names.length+' طالبًا، '+page.columns.length+' أعمدة:\n'+page.columns.map(function(c,i){return(i+1)+'. '+c.name+' ('+c.max+')';}).join('\n')+'\nالمطابقة بالاسم مهما اختلف الترتيب، والملف الخام من نور أو المنظم أو Excel العادي كلها مقبولة.','info'));var hints={};page.columns.forEach(function(c){var kind=semanticKind(c.name);if(kind)hints[kind+'Max']=c.max;});filePanel('noor',function(sheet,tools,result,extra){var fileData={tools:tools.map(function(t){return{name:t.name,header:t.header,max:t.max};}),sources:result.meta.sources,ign:sheet.ign,meta:result.meta,students:result.data.map(function(st){function valueOf(v){return v.blank?null:v.error?String(v.raw):v.value;}return{name:st.name,grades:st.toolVals.map(function(v){return v.blank?null:v.value;}),cont:valueOf(st.cont),final:valueOf(st.final),total:valueOf(st.total),contDerived:st.contDerived,totalDerived:st.totalDerived};})};fillNoor(page,fileData,result.warnings,extra);},{names:page.names,hints:hints});}function fillNoor(page,fileData,warnings,extra){function mappingError(message){var pageList=page.columns.map(function(c,i){return(i+1)+'. '+c.name+' ('+c.max+')';}).join('\n');var toolList=fileData.tools.map(function(t,i){return(i+1)+'. '+t.name+(t.max!==null?' ('+t.max+')':'');}).join('\n');return Error(message+'\n\nأعمدة نور الظاهرة ('+page.columns.length+'):\n'+pageList+'\n\nأدوات الملف ('+fileData.tools.length+'):\n'+(toolList||'لا أدوات')+'\n\nالعنوان هو المفتاح لا الترتيب، وصيغ المستمر والنهائي والمجموع تُفهم دلاليًا.');}var mapping=page.columns.map(function(){return null;});var usedTools=new Set();page.columns.forEach(function(column,colIndex){var exact=fileData.tools.map(function(tool,i){return titleKey(tool.name)===titleKey(column.name)?i:-1;}).filter(function(i){return i>=0;});if(exact.length>1)throw mappingError('«'+column.name+'» يقابل '+exact.length+' أعمدة في الملف؛ احذف المكرر.');if(exact.length===1){var tool=fileData.tools[exact[0]];if(tool.max!==null&&Number(tool.max)!==column.max)throw mappingError('عظمى '+tool.name+' في الملف '+tool.max+' بينما في نور '+column.max+'.');mapping[colIndex]={type:'tool',toolIndex:exact[0],source:tool.header||tool.name};usedTools.add(exact[0]);return;}var kind=semanticKind(column.name);if(kind&&(kind==='total'||kind==='cont')){var kindSource=fileData.sources[kind];var altKind=kind==='total'?'cont':'total';var altSource=fileData.sources[altKind];if(kindSource.max!=null&&kindSource.max!==column.max&&altSource.max===column.max&&(altSource.header||altSource.derived))kind=altKind;}if(!kind)throw mappingError('عمود نور «'+column.name+'» لا يقابله عمود في الملف؛ أضفه باسمه (فارغ=دون تعديل).');var source=fileData.sources[kind];var hasValues=fileData.students.some(function(st){return st[kind]!==null;});if(!source.header&&!source.derived)throw mappingError('عمود نور «'+column.name+'» ('+kindLabel(kind)+') لا مصدر له في الملف؛ أضف عمود '+kindLabel(kind)+' بأي صيغة معروفة أو أدواته لاشتقاقه.');if(source.max!=null&&source.max!==column.max)throw mappingError('عظمى '+kindLabel(kind)+' في الملف '+source.max+' بينما عمود نور '+column.name+' عظماه '+column.max+'.');if(!hasValues&&kind==='cont')throw mappingError('عمود مجموع زائد في نور ('+column.name+', '+column.max+') لكن التقويم المستمر في الملف فارغ/غير مشتق؛ أضف القيم أو صرّح باشتقاق الشرطة في المعاينة.');mapping[colIndex]={type:kind,source:source.header||(kind==='cont'?'مشتق بجمع الأدوات':'مشتق: مستمر + نهائي')};});var unmapped=fileData.tools.filter(function(tool,i){return!usedTools.has(i);});if(unmapped.length)throw mappingError('في الملف أدوات لا يقابلها عمود نور: '+unmapped.map(function(t){return'«'+t.name+'»';}).join('، ')+'؛ صحّح العنوان أو احذفها أو سمِّها «ملاحظات».');var mapText='خريطة الربط (عمود الملف ← خانة نور):\n'+mapping.map(function(m,i){return m.source+' ← '+page.columns[i].name+' ('+page.columns[i].max+')';}).join('\n')+ignoredText(fileData.ign)+(fileData.meta.extraCount?'\nطلبة خارج الكشف في الملف يُتجاهلون: '+fileData.meta.extraCount:'');var studentIndexByName=new Map();fileData.students.forEach(function(st,i){studentIndexByName.set(nameKey(st.name),i);});var order=page.names.map(function(nm){var idx=studentIndexByName.get(nameKey(nm));if(idx===undefined)throw Error(nm+' في نور وليس في الملف؛ صحّح الاسم وأعد الإرفاق.');return idx;});function sourceValue(studentPos,colIndex){var st=fileData.students[order[studentPos]],m=mapping[colIndex];if(m.type==='tool')return st.grades[m.toolIndex];return st[m.type];}var changes=[],added=0,replaced=0,same=0,blank=0,blankFinal=0,readOnlyExtra=0;var snapshot=page.columns.map(function(c){return c.fields.map(function(f){return f.value;});});for(var col=0;col<page.columns.length;col++){for(var row=0;row<page.names.length;row++){var field=page.columns[col].fields[row],value=sourceValue(row,col);if(mapping[col].type!=='tool'&&(field.disabled||field.readOnly)){readOnlyExtra++;continue;}if(value===null||value===undefined){blank++;if(mapping[col].type==='final')blankFinal++;continue;}if(typeof value!=='number'||!Number.isFinite(value))throw Error(page.names[row]+'، '+page.columns[col].name+': '+value+' غير رقمية.');if(value<0||value>page.columns[col].max)throw Error(page.names[row]+'، '+page.columns[col].name+': '+value+' خارج 0-'+page.columns[col].max+'.');if(Math.abs(value*2-Math.round(value*2))>0.00000001)throw Error(page.names[row]+'، '+page.columns[col].name+': الصحيحة أو الأنصاف فقط.');if(!field.isConnected||!isVisible(field,true)||field.disabled||field.readOnly)throw Error('حقل '+page.columns[col].name+' لـ'+page.names[row]+' غير قابل للتحرير.');var current=normDigits(field.value);if(current!==''&&!(/^\d+(?:\.\d+)?$/.test(current)))throw Error('الدرجة السابقة في '+page.columns[col].name+' لـ'+page.names[row]+' غير مفهومة: '+field.value+'. راجعها أولًا.');if(current!==''&&Number(current)===value){same++;continue;}changes.push({field:field,i:row,j:col,value:value,previous:field.value});if(current==='')added++;else replaced++;}}if(!changes.length){done('لا تغيير: '+same+' مطابقة و'+blank+' فارغة تبقى كما هي'+(blankFinal?' (منها '+blankFinal+' في الاختبار النهائي)':'')+(readOnlyExtra?'، و'+readOnlyExtra+' زائدة غير قابلة للتحرير':'')+'. لم يُعدَّل شيء.\n'+mapText,'راجع الكشف.');return;}var message='تم الفحص: '+page.names.length+' طالبًا، '+fileData.tools.length+' أداة\n'+mapText+'\nتُضاف '+added+'، تُستبدل '+replaced+'، تبقى '+same+' مطابقة و'+blank+' فارغة.';if(readOnlyExtra)message+=' و'+readOnlyExtra+' زائدة غير قابلة للتحرير.';try{var ratios={};changes.forEach(function(ch){if(!ratios[ch.i])ratios[ch.i]=[];ratios[ch.i].push(ch.value/page.columns[ch.j].max);});changes.forEach(function(ch){if(ch.value)return;var others=ratios[ch.i].filter(function(v){return v;});if(others.length&&others.reduce(function(s,v){return s+v;},0)/others.length>=0.8)warnings.push('صفر مفاجئ: '+page.names[ch.i]+' / '+page.columns[ch.j].name);});Object.keys(ratios).forEach(function(k){var vals=ratios[k];if(Math.max.apply(null,vals)-Math.min.apply(null,vals)>=0.6)warnings.push('فرق كبير: '+page.names[k]);});}catch(e){}if(warnings.length)message+='\nتنبيه: '+warnings.join(' ');message+='\nراجع ثم أكّد.';preview(message,['الطالب','الأداة','الحالية','الجديدة','الإجراء'],changes.map(function(ch){return[page.names[ch.i],page.columns[ch.j].name+(mapping[ch.j].type==='cont'?' (مستمر)':mapping[ch.j].type==='final'?' (نهائي)':mapping[ch.j].type==='total'?' (مجموع كلي)':''),ch.previous===''?'فارغة':ch.previous,String(ch.value),ch.previous===''?'إضافة':'استبدال'];}),'راجعت خريطة الربط والفروقات وأوافق على التعبئة دون حفظ.',function(){var fresh=readNoorSheet();var changed=fresh.error||fresh.table!==page.table||fresh.columns.some(function(c,j){return c.name!==page.columns[j].name||c.max!==page.columns[j].max||c.fields.some(function(f,i){return f!==page.columns[j].fields[i]||f.value!==snapshot[j][i]||!f.isConnected||!isVisible(f,true)||(mapping[j].type==='tool'&&(f.disabled||f.readOnly));});})||fresh.names.some(function(nm,i){return nameKey(nm)!==nameKey(page.names[i]);});if(changed){stop('تغيّرت نور منذ المعاينة. أغلق واضغط الزر.');return;}var applied=[];try{changes.forEach(function(ch){setFieldValue(ch.field,ch.value,false);applied.push(ch);if(Number(normDigits(ch.field.value))!==ch.value)throw Error('رفضت الصفحة درجة '+page.names[ch.i]+' في '+page.columns[ch.j].name+'.');});var verified=0;for(var c2=0;c2<page.columns.length;c2++){for(var r2=0;r2<page.names.length;r2++){var expected=sourceValue(r2,c2),field2=page.columns[c2].fields[r2];if(expected===null||expected===undefined||(mapping[c2].type!=='tool'&&(field2.disabled||field2.readOnly))){if(field2.value!==snapshot[c2][r2])throw Error('تغيّرت خلية فارغة المصدر عند '+page.names[r2]+'.');continue;}verified++;if(Number(normDigits(field2.value))!==expected)throw Error('عدم مطابقة بعد التعبئة عند '+page.names[r2]+' في '+page.columns[c2].name+'.');}}done('عُبئ وتُحقق من '+verified+' ('+applied.length+' تغيّرت). لم يتم الحفظ.','راجع ثم احفظ يدويًا في نور.');}catch(err){applied.slice().reverse().forEach(function(ch){try{setFieldValue(ch.field,ch.previous,false);}catch(e){}});fillFail(err);}},extra);}function readPortalAssessment(){var selects=Array.prototype.slice.call(document.querySelectorAll('select')).filter(function(s){return isVisible(s,false);});var candidates=selects.filter(function(select){var kinds=new Set(Array.prototype.slice.call(select.options).map(function(option){return semanticKind(option.textContent);}).filter(Boolean));return kinds.size>=2||(kinds.size>=1&&document.querySelectorAll('input[id$="_tbMark"]').length>0);});if(candidates.length!==1)throw Error('لا كشف ظاهر. اختر التقييم واضغط عرض.');var select=candidates[0];var selected=select.selectedOptions[0];var optionText=(selected?selected.textContent:'').replace(/\s+/g,' ').trim();var kind=semanticKind(optionText);if(!kind)throw Error('تقييم غير مدعوم: '+optionText+'. افتح المستمر أو النهائي أو المجموع.');var maxCandidates=new Set();Array.prototype.slice.call(document.querySelectorAll('td,th,span,label,div')).filter(function(node){var text=(node.textContent||'').trim();return node.children.length<=3&&text.length<70&&(/الدرجة\s+(?:العظمى|القصوى)/.test(text));}).forEach(function(node){var container=node.closest('tr')||node.parentElement;if(!container)return;var text=normDigits(container.innerText||container.textContent||'');var direct=text.match(/الدرجة\s+(?:العظمى|القصوى)\s*[:：]?\s*(\d+(?:\.\d+)?)/);if(direct){var value=Number(direct[1]);if(value>0&&value<=1000)maxCandidates.add(value);return;}var rest=text.replace(/الدرجة\s+(?:العظمى|القصوى)/g,' ');var numbers=(rest.match(/(?:^|\s)(\d+(?:\.\d+)?)(?=\s|$)/g)||[]).map(function(n){return Number(n.trim());}).filter(function(n){return n>0&&n<=1000;});if(numbers.length===1)maxCandidates.add(numbers[0]);});if(maxCandidates.size>1)throw Error('عظمى مختلفة؛ توقف النقل.');var max=Array.from(maxCandidates)[0];var optionMax=parseHeaderMax(optionText).max;if(optionMax!=null){if(max!==undefined&&max!==optionMax)throw Error('عظمى الصفحة '+max+' لا تطابق عظمى التقييم '+optionMax+'; توقف النقل.');max=optionMax;}if(max===undefined)throw Error('لم أقرأ العظمى؛ تأكد من ظهور الكشف.');return{kind:kind,max:max,name:optionText,select:select,selectedValue:select.value};}function readPortalRows(){function nameFor(field){var row=field.closest('tr');if(row){var cells=Array.prototype.slice.call(row.children).filter(function(c){return c.tagName==='TD'||c.tagName==='TH';});for(var i=0;i<cells.length;i++){var cell=cells[i];if(cell.contains(field)||cell.querySelector('input,select,textarea,button'))continue;var text=(cell.innerText||cell.textContent||'').replace(/[   ]/g,' ').replace(/\s+/g,' ').trim();if(text.length>=8&&text.length<=150&&(/[؁-ي]/.test(text))&&!(/التقويم المستمر|الاختبار النهائي|الامتحان النهائي|المجموع الكلي|الدرجة العظمى|الدرجة القصوى|أضف الكل|اسم الطالب/.test(text)))return cleanStudentName(text);var labeled=text.match(/^(?:اسم الطالب|اسم الطالبة)\s*[:：]?\s*(.+)$/);if(labeled&&labeled[1]&&labeled[1].length<=120)return cleanStudentName(labeled[1].replace(/\s*(?:التقويم|الاختبار|الامتحان|المجموع|الدرجة|أضف|مسح).*$/,'')).slice(0,120);}}var parent=field.parentElement;for(var depth=0;depth<6&&parent;depth++,parent=parent.parentElement){var parentText=(parent.innerText||'').replace(/[   ]/g,' ').replace(/\s+/g,' ').trim();if(parentText.length<8||parentText.length>310)continue;var match=parentText.match(/(?:اسم الطالب|اسم الطالبة)\s*[:：]?\s*(.+?)(?=\s*(?:التقويم المستمر|الاختبار النهائي|الامتحان النهائي|المجموع الكلي|الدرجة العظمى|الدرجة القصوى|أضف الكل|مسح الكل|$))/);if(match&&match[1])return cleanStudentName(match[1]).slice(0,120);}return'';}var all=Array.prototype.slice.call(document.querySelectorAll('input[id$="_tbMark"]'));var visible=all.filter(function(f){return isVisible(f,false);});if(!visible.length)throw Error('لا حقول درجات. اضغط عرض أولًا.');if(all.length!==visible.length)throw Error('حقول مخفية; أظهر الصفوف.');if(visible.some(function(f){return f.disabled||f.readOnly;}))throw Error('حقول غير قابلة للتحرير.');var records=visible.map(function(field,i){return{field:field,index:i+1,name:nameFor(field)};});var missing=records.findIndex(function(r){return!r.name;});if(missing>=0)throw Error('لا اسم في الصف '+(missing+1)+'.');return records;}function startPortal(){var assessment,records;try{assessment=readPortalAssessment();records=readPortalRows();}catch(err){titleEl.textContent='النقل إلى البوابة';headBox.append(el('div','توقف: '+err.message+' لم تُعدَّل أي درجة.','bad'));return;}titleEl.textContent='نقل '+kindLabel(assessment.kind)+' إلى البوابة';headBox.append(el('div','البوابة: '+assessment.name+' / '+assessment.max+'، و'+records.length+' طالبًا. سيُختار من الملف عمود '+kindLabel(assessment.kind)+' دلاليًا بأي صيغة (مجموع درجات التقويم المستمر/Continuous Assessment ونحوها) '+'وبالعظمى نفسها ('+assessment.max+')، مطابقة بالاسم، وتقريب الكسور. '+'الملف الخام من نور أو ورقة «للبوابة» المنظمة أو Excel العادي كلها مقبولة دون إعادة تسمية.','info'));var hints={};hints[assessment.kind+'Max']=assessment.max;filePanel({kind:assessment.kind,max:assessment.max},function(sheet,tools,result,extra){var source=result.meta.sources[assessment.kind];var fileData={kind:assessment.kind,label:kindLabel(assessment.kind),max:assessment.max,ign:sheet.ign,meta:result.meta,sourceHeader:source.header||(assessment.kind==='cont'?'مشتق بجمع الأدوات':'مشتق: مستمر + نهائي'),students:result.data.map(function(st){var value=st[assessment.kind];var original=value.blank?null:value.value;return{name:st.name,original:original,rounded:original==null?null:Math.floor(original+0.5),blocked:st.blocked};})};fillPortal(assessment,records,fileData,result.warnings,extra);},{names:records.map(function(r){return r.name;}),hints:hints});}function fillPortal(assessment,records,fileData,warnings,extra){function normalizeNumberText(v){return String(v||'').replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));}).replace(/[۰-۹]/g,function(d){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));}).replace('٫','.').replace(/\u00a0/g,' ').trim();}function canonical(v){return normalizeNumberText(v).replace(/\.0+$/,'').replace(/(\.\d*?)0+$/,'$1');}var byName=new Map();fileData.students.forEach(function(st){var key=nameKey(st.name);if(byName.has(key))throw Error('اسمان متطابقان في الملف: '+st.name+'.');byName.set(key,st);});var seen=new Set(),pairs=[];records.forEach(function(record){var key=nameKey(record.name);if(seen.has(key))throw Error('اسمان متطابقان في البوابة: '+record.name+'.');seen.add(key);var student=byName.get(key);if(!student)throw Error(record.name+' في البوابة وليس في الملف. صحّح الاسم وأعد الإرفاق.');pairs.push({record:record,student:student,previous:record.field.value});});var added=0,replaced=0,same=0,fractional=0,blocked=0;pairs.forEach(function(pair){var current=String(pair.previous).trim();if(current!==''&&!(/^\d+(?:\.\d+)?$/.test(normalizeNumberText(current))))throw Error('الدرجة الحالية لـ'+pair.record.name+' غير مفهومة: '+pair.previous+'. راجعها أولًا.');if(pair.student.original==null){blocked++;return;}if(pair.student.original%1!==0)fractional++;if(current==='')added++;else if(canonical(current)===canonical(pair.student.rounded))same++;else replaced++;});var mapText='خريطة الربط (عمود الملف ← خانة البوابة):\n'+fileData.sourceHeader+' ← '+assessment.name+' ('+assessment.max+')'+ignoredText(fileData.ign)+(fileData.meta.extraCount?'\nطلبة خارج الكشف في الملف يُتجاهلون: '+fileData.meta.extraCount:'');if(!added&&!replaced&&!blocked){done('الدرجات مطابقة أصلًا ('+same+'). لم يُعدَّل شيء.\n'+mapText,'راجع الصفحة.');return;}var message='تم الفحص: '+assessment.name+' / '+assessment.max+'، وتطابق '+records.length+' طالبًا بالاسم.\n'+mapText+'\nتُضاف '+added+'، تُستبدل '+replaced+'، تبقى '+same+' مطابقة'+(fractional?'، وتُقرَّب '+fractional+' كسرية':'')+(blocked?'، و'+blocked+' متوقفة على تصريح اشتقاق الشرطة/الفراغ':'')+'.';try{var values=pairs.filter(function(p){return p.student.rounded!=null;}).map(function(p){return p.student.rounded;});var average=values.reduce(function(s,v){return s+v;},0)/values.length;pairs.forEach(function(pair){if(pair.student.rounded===0&&average>=assessment.max*0.6)warnings.push('صفر مفاجئ: '+pair.record.name);});}catch(e){}if(warnings.length)message+='\nتنبيه: '+warnings.join(' ');message+='\nراجع ثم أكّد.';preview(message,['الطالب','الملف','ستُكتب','الحالية','الإجراء'],pairs.map(function(pair){var current=String(pair.previous).trim();return[pair.record.name,pair.student.original==null?'شرطة/فراغ':String(pair.student.original),pair.student.rounded==null?'— بانتظار التصريح':String(pair.student.rounded),current===''?'فارغة':pair.previous,pair.student.original==null?'متوقفة':current===''?'إضافة':canonical(current)===canonical(pair.student.rounded)?'مطابقة':'استبدال'];}),'راجعت خريطة الربط والفروقات وأوافق دون حفظ.',function(){if(blocked){var prior=bodyBox.querySelector('.blocked-msg');if(prior)prior.remove();var msg=el('div','توقف: '+blocked+' قيمة بلا درجة لأن الشرطة/الفراغ لا يدخل الاشتقاق إلا بتصريحك؛ '+'فعّل مربع التصريح في هذه المعاينة أو أكمل الدرجات في الملف. لم تُعدَّل أي درجة.','bad blocked-msg');bodyBox.prepend(msg);msg.scrollIntoView({block:'nearest'});return;}try{var freshAssessment=readPortalAssessment();if(freshAssessment.kind!==assessment.kind||freshAssessment.max!==assessment.max||freshAssessment.select!==assessment.select||freshAssessment.selectedValue!==assessment.selectedValue)throw Error('تغيّر التقييم المفتوح منذ المعاينة.');var freshRecords=readPortalRows();if(freshRecords.length!==records.length||freshRecords.some(function(r,i){return r.field!==records[i].field||r.field.id!==records[i].field.id||r.name!==records[i].name||r.field.value!==pairs[i].previous;}))throw Error('تغيّرت البوابة منذ المعاينة.');}catch(err){stop(err.message+' أغلق واضغط الزر من جديد.');return;}var applied=[];try{pairs.forEach(function(pair){var field=pair.record.field,value=String(pair.student.rounded);if(String(field.value).trim()!==''&&canonical(field.value)===canonical(value))return;setFieldValue(field,value,true);applied.push(pair);if(canonical(field.value)!==canonical(value))throw Error('لم تحتفظ البوابة بقيمة '+pair.record.name+'.');});pairs.forEach(function(pair){if(canonical(pair.record.field.value)!==canonical(pair.student.rounded))throw Error('تغيّرت قيمة '+pair.record.name+' بعد التحقق.');});done('عُبئ وتُحقق من '+pairs.length+' ('+applied.length+' تغيّرت'+(fractional?'، بعد تقريب '+fractional+' كسرية':'')+'). لم يتم الحفظ.','راجع ثم احفظ يدويًا في البوابة.');}catch(err){applied.slice().reverse().forEach(function(pair){try{setFieldValue(pair.record.field,pair.previous,true);}catch(e){}});fillFail(err);}},extra);}var hostname=location.hostname;if(hostname==='lms.moe.gov.om')startNoor();else if(hostname==='moe.gov.om'||hostname.endsWith('.moe.gov.om'))startPortal();else headBox.append(el('div','يعمل فقط داخل نور أو البوابة؛ أنت على '+hostname+'. افتح الكشف ثم الزر.','bad'));})();(function khalilPanelChrome(id,title,noFile){var d=document,h=d.getElementById(id);if(!h||!h.shadowRoot)return;var r=h.shadowRoot,p=r.querySelector('.p'),top=r.querySelector('.top');if(!p||!top||top.dataset.ktChrome)return;top.dataset.ktChrome='1';function el(t,c,s){var e=d.createElement(t);if(c)e.className=c;if(s)e.style.cssText=s;return e;}p.style.maxHeight='92dvh';p.style.maxWidth='calc(100vw - 16px)';h.style.top=h.style.left='8px';var cs=getComputedStyle(p),pt=parseFloat(cs.paddingTop)+'px',ps=parseFloat(cs.paddingLeft)+'px';top.style.cssText='position:sticky;top:-'+pt+';margin:-'+pt+' -'+ps+' 10px;'+'padding:10px '+ps+';background:'+cs.backgroundColor+';z-index:30;display:flex;'+'justify-content:space-between;gap:10px;align-items:flex-start;'+'border-bottom:2px solid #b98a2f;border-radius:14px 14px 0 0';var old=top.querySelector('button');if(old)old.remove();function btn(txt,label,fn,style){var b=el('button','s',style||'min-width:48px;min-height:48px;padding:6px 12px;font-size:22px;line-height:1;flex:none');b.type='button';b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;}var init=new Map(),SEL='textarea,input[type=text],input[type=number],input[type=datetime-local]';function snap(scope){scope.querySelectorAll(SEL).forEach(function(f){if(!init.has(f))init.set(f,f.value);});}snap(p);if(window.MutationObserver)new window.MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(SEL)&&!init.has(n))init.set(n,n.value);if(n.querySelectorAll)snap(n);});});}).observe(p,{childList:true,subtree:true});function dirty(){if(!noFile){var files=p.querySelectorAll('input[type=file]');for(var i=0;i<files.length;i++)if(files[i].files&&files[i].files.length)return true;}if(p.querySelector('.ack input'))return true;var bad=false;p.querySelectorAll(SEL).forEach(function(f){if(f.id==='bulk'||f.classList.contains('student-search'))return;if(init.has(f)?f.value!==init.get(f):!!(f.value&&f.value.trim()))bad=true;});return bad;}var bar=el('div',null,'display:none;align-items:center;gap:10px;background:#0b4f4a;'+'color:#faf6ec;border:2px solid #b98a2f;border-radius:999px;padding:6px 8px 6px 16px;'+'font:700 15px Tahoma,Arial,sans-serif;box-shadow:0 12px 34px rgba(11,79,74,.35);direction:rtl');var name=el('span',null,'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap');name.textContent=title;bar.appendChild(name);var scroll=0,hostCss='';function minimize(){scroll=p.scrollTop;hostCss=h.style.cssText;p.style.display='none';bar.style.display='flex';h.style.cssText='position:fixed;left:10px;'+'bottom:calc(10px + env(safe-area-inset-bottom,0px));'+'z-index:2147483647;direction:rtl;max-width:calc(100vw - 20px)';}function restore(){h.style.cssText=hostCss;bar.style.display='none';p.style.display='';p.scrollTop=scroll;}var ov=el('div',null,'position:fixed;inset:0;z-index:2147483647;'+'background:rgba(11,79,74,.45);display:none;align-items:center;'+'justify-content:center;padding:16px;direction:rtl');ov.setAttribute('role','alertdialog');ov.setAttribute('aria-label','تأكيد إغلاق '+title);var card=el('div',null,'background:#fffdf7;color:#1c2b2a;border:2px solid #b98a2f;'+'border-radius:16px;padding:18px;max-width:min(430px,94vw);'+'font:15px/1.8 Tahoma,Arial,sans-serif;box-shadow:0 18px 50px rgba(11,79,74,.4)');var msg=el('p',null,'margin:0 0 14px');msg.textContent='عندك عمل داخل «'+title+'» قد يضيع بإغلاقها الآن: '+'ملف مرفق أو معاينة لم تُنفَّذ أو نص لم يُحفظ. صغّرها بـ«—» إن أردت إبقاءه.';var act=el('div',null,'display:flex;gap:8px;flex-wrap:wrap');var keep=btn('إبقاء اللوحة','إبقاء اللوحة',function(){ov.style.display='none';},'min-height:48px;padding:10px 16px');var yes=btn('إغلاق رغم ذلك','إغلاق رغم ذلك',function(){h.remove();},'min-height:48px;padding:10px 16px;background:#9c2b1e;color:#fff');act.append(keep,yes);card.append(msg,act);ov.appendChild(card);ov.addEventListener('click',function(e){if(e.target===ov)ov.style.display='none';});ov.addEventListener('keydown',function(e){if(e.key==='Escape')ov.style.display='none';});function close(){if(!dirty()){h.remove();return;}if(bar.style.display==='flex')restore();ov.style.display='flex';keep.focus();}var box=el('div',null,'display:flex;gap:8px;flex:none');box.append(btn('—','تصغير '+title,minimize),btn('×','إغلاق '+title,close));top.appendChild(box);bar.append(btn('استعادة','استعادة '+title,restore,'min-height:44px;padding:8px 16px;background:#b98a2f;color:#fff;border-radius:999px'),btn('×','إغلاق '+title,close,'min-width:44px;min-height:44px;padding:6px 10px;font-size:20px;line-height:1;border-radius:999px'));r.append(bar,ov);})('khalil-grade-transfer-host','ناقل الدرجات',1);
}
function ktCoreOrganizer(){
(function(){function orgCore(){
'use strict';
const enc=new TextEncoder(),dec=new TextDecoder('utf-8');
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
.replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function unesc(s){return String(s).replace(/&#x([0-9a-fA-F]+);/g,(m,h)=>String.fromCodePoint(parseInt(h,16)))
.replace(/&#(\d+);/g,(m,d)=>String.fromCodePoint(+d))
.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'")
.replace(/&amp;/g,'&');}
function norm(s){return String(s==null?'':s)
.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
.replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();}
function cleanName(s){return String(s==null?'':s).replace(/\s+/g,' ').trim();}
/* شرطة نور (— أو – أو -) تعني درجة لم تُرصد بعد: فراغ لا خطأ */
function isDash(v){return v!=null&&/^[-\u2013\u2014]$/.test(norm(v));}
function toNum(v){
if(v==null)return null;
let s=norm(v).replace(/٫/g,'.');
if(s===''||/^[-\u2013\u2014]$/.test(s))return null;
if(/^-?\d+,\d+$/.test(s))s=s.replace(',','.');
const n=Number(s);
return Number.isFinite(n)?n:NaN;
}
function colLetter(i){let s='';i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=(i-m-1)/26;}return s;}
function colIndex(ref){const m=/^([A-Z]+)/i.exec(ref||'');if(!m)return -1;
let c=0;for(const ch of m[1].toUpperCase())c=c*26+ch.charCodeAt(0)-64;return c-1;}
/* ---------- قراءة XLSX ---------- */
async function unzip(buf){
const b=new Uint8Array(buf);
if(b.length<22)throw new Error('short');
const dv=new DataView(b.buffer,b.byteOffset,b.byteLength);
let eocd=-1;
for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--)
if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}
if(eocd<0)throw new Error('no-eocd');
const count=dv.getUint16(eocd+10,true),cd=dv.getUint32(eocd+16,true);
const entries=new Map();let p=cd;
for(let i=0;i<count;i++){
if(p+46>b.length||dv.getUint32(p,true)!==0x02014b50)throw new Error('bad-cd');
const method=dv.getUint16(p+10,true),comp=dv.getUint32(p+20,true),
nlen=dv.getUint16(p+28,true),elen=dv.getUint16(p+30,true),clen=dv.getUint16(p+32,true),
local=dv.getUint32(p+42,true),name=dec.decode(b.subarray(p+46,p+46+nlen));
entries.set(name,{method,comp,local});
p+=46+nlen+elen+clen;
}
async function read(name){
const e=entries.get(name);if(!e)return null;
const l=e.local;
if(l+30>b.length||dv.getUint32(l,true)!==0x04034b50)throw new Error('bad-local');
const start=l+30+dv.getUint16(l+26,true)+dv.getUint16(l+28,true);
const data=b.subarray(start,start+e.comp);
if(e.method===0)return data.slice();
if(e.method!==8||typeof DecompressionStream!=='function')throw new Error('bad-method');
const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
return new Uint8Array(await new Response(stream).arrayBuffer());
}
return{read};
}
function attrsOf(tag){
const o={},re=/([A-Za-z0-9_:\-]+)="([^"]*)"/g;let m;
while((m=re.exec(tag)))o[m[1]]=unesc(m[2]);
return o;
}
function textOf(xml){
let out='';const re=/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g;let m;
while((m=re.exec(xml)))out+=unesc(m[1]);
return out;
}
function parseSheetRows(xml,shared){
const rows=[];
const rowRe=/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g;let rm;
while((rm=rowRe.exec(xml))){
const ra=attrsOf(rm[1]),rNum=parseInt(ra.r,10)||rows.length+1;
const cells=[];
if(rm[2]){
const cRe=/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;let cm;
while((cm=cRe.exec(rm[2]))){
const ca=attrsOf(cm[1]),ci=colIndex(ca.r);
if(ci<0)continue;
let val='';
if(cm[2]!=null){
const vm=/<v>([\s\S]*?)<\/v>/.exec(cm[2]);
if(ca.t==='inlineStr')val=textOf(cm[2]);
else if(vm)val=ca.t==='s'?(shared[parseInt(vm[1],10)]||''):unesc(vm[1]);
}
cells[ci]=val;
}
}
rows[rNum-1]=cells;
}
return rows;
}
function findHeader(rows){
for(let r=0;r<rows.length;r++){
const row=rows[r]||[];
let name=-1,grade=-1,section=-1,cont=-1,final=-1,total=-1,contMax=null,finalMax=null,totalMax=null;
const tools=[];
for(let c=0;c<row.length;c++){
const raw=String(row[c]==null?'':row[c]),h=norm(raw);
if(!h)continue;
const maxM=/\(\s*max\s*:\s*(\d+(?:\.\d+)?)\s*\)/i.exec(raw);
if(/اسم الطالب/.test(h)){name=c;continue;}
if(h==='الصف'){grade=c;continue;}
if(h==='الشعبة'){section=c;continue;}
if(/الرقم المدني/.test(h))continue;
if(/التقويم المستمر|continuous\s*assessment/i.test(h)){cont=c;contMax=maxM?Number(maxM[1]):null;continue;}
if(/(الامتحان|الاختبار) النهائي|(امتحان|اختبار) نهاية الفصل|semester\s*test|final\s*(exam|test|assessment)/i.test(h)){final=c;finalMax=maxM?Number(maxM[1]):null;continue;}
if(/المجموع (الكلي|العام)|^total(\s|\(|$)/i.test(h)){total=c;totalMax=maxM?Number(maxM[1]):null;continue;}
if(maxM)tools.push({index:c,name:cleanName(raw.replace(maxM[0],'')),max:Number(maxM[1])});
}
if(name>=0&&section>=0&&tools.length)
return{row:r,name,grade,section,cont,final,total,contMax,finalMax,totalMax,tools};
}
return null;
}
function excelDate(v){
const s=cleanName(v);if(!s)return'';
const n=Number(s);
if(Number.isFinite(n)&&n>20000&&n<80000){
const d=new Date(Math.round((n-25569)*86400000));
return d.toISOString().slice(0,10);
}
return s;
}
function excelTime(v){
const s=cleanName(v);if(!s)return'';
const n=Number(s);
if(Number.isFinite(n)&&n>=0&&n<1){
const sec=Math.round(n*86400),p=x=>String(x).padStart(2,'0');
return p(Math.floor(sec/3600))+':'+p(Math.floor(sec%3600/60))+':'+p(sec%60);
}
return s;
}
/* تجميع الشعب والتحقق الآلي، مشترك بين مصدري Excel وPDF.
records: [{name,grade,section,toolVals,contExported,final,totalExported}] */
function finalizeExport(meta,tools,opts,records,extraWarnings){
let semester='';
const semM=/الفصل الدراسي\s+(\S+)(?:[^\d]*(\d{4}\s*\/\s*\d{4}))?/.exec(meta.formTitle||'');
if(semM)semester='الفصل الدراسي '+semM[1]+(semM[2]?' '+semM[2].replace(/\s/g,''):'');
meta.semester=semester;
meta.exportStamp=meta.exportDate?('\u200E'+meta.exportDate+(meta.exportTime?' '+meta.exportTime:'')+'\u200E'):'';
/* الأوزان مشتقة من عناوين التصدير لا مفترضة */
const toolsMaxSum=tools.reduce((a,t)=>a+t.max,0);
const r2=x=>Math.round(x*100)/100;
let contMax=opts.contMax,finalMax=opts.finalMax,totalMax=opts.totalMax;
const hasFinal=opts.hasFinal,hasCont=opts.hasCont;
if(contMax==null&&totalMax!=null&&finalMax!=null)contMax=r2(totalMax-finalMax);
if(contMax==null)contMax=toolsMaxSum;
if(finalMax==null&&totalMax!=null)finalMax=r2(totalMax-contMax);
if(totalMax==null&&hasFinal&&finalMax!=null)totalMax=r2(contMax+finalMax);
if(!hasFinal)totalMax=null;
const weighted=Math.abs(toolsMaxSum-contMax)>0.01;
const groupsMap=new Map(),errors=[];
let totalStudents=0,contMismatch=0,totalMismatch=0,dashCells=0;
for(const rec of records){
const name=rec.name;
dashCells+=rec.dash||0;
const toolVals=rec.toolVals.map((v,i)=>{
if(Number.isNaN(v))errors.push('درجة غير رقمية للطالب «'+name+'» في «'+tools[i].name+'».');
return Number.isNaN(v)?null:v;
});
const contExported=rec.contExported;
if(Number.isNaN(contExported))errors.push('مجموع التقويم المستمر غير رقمي للطالب «'+name+'».');
let final=hasFinal?rec.final:null;
if(Number.isNaN(final))errors.push('درجة الامتحان النهائي غير رقمية للطالب «'+name+'».');
if(final===0)final=null; /* صفر النهائي يعني لم يُرصد بعد */
const contCalc=toolVals.reduce((a,v)=>a+(v||0),0);
if(!weighted&&contExported!=null&&!Number.isNaN(contExported)&&Math.abs(contExported-contCalc)>0.01)contMismatch++;
/* بأوزان لا تجمع إلى عظمى المستمر تُبقى قيم التصدير كما هي دون إعادة حساب جمعًا،
وإن كانت كل الأدوات شرطة/فراغًا فالمستمر لم يُرصد بعد فيبقى فارغًا لا صفرًا */
const cont=weighted?(Number.isNaN(contExported)?null:contExported)
:(toolVals.every(v=>v==null)?null:contCalc);
const totalExported=rec.totalExported;
if(hasFinal&&final!=null&&cont!=null&&totalExported!=null&&!Number.isNaN(totalExported)&&
Math.abs(totalExported-(cont+final))>0.01)totalMismatch++;
const grade=rec.grade||'',section=rec.section||'غير محددة';
const key=grade+'|'+section;
if(!groupsMap.has(key))groupsMap.set(key,{grade,section,students:[]});
groupsMap.get(key).students.push({name,tools:toolVals,cont,final});
totalStudents++;
}
if(errors.length)
throw new Error('توقف التنظيم: '+errors.slice(0,3).join(' ')+(errors.length>3?' و'+(errors.length-3)+' مشكلة أخرى.':'')+' صحّح الملف أو صدّره من نور من جديد.');
if(!totalStudents)
throw new Error('لم أجد أي طالب في ملف التصدير. تأكد أن الكشف المصدّر من نور فيه درجات مرصودة.');
const groups=[...groupsMap.values()].sort((a,b)=>
(a.grade+' '+a.section).localeCompare(b.grade+' '+b.section,'ar',{numeric:true}));
for(const g of groups){
const conts=g.students.map(s=>s.cont).filter(v=>v!=null);
g.count=g.students.length;
g.avgCont=conts.length?conts.reduce((a,v)=>a+v,0)/conts.length:0;
g.maxCont=conts.length?Math.max(...conts):0;g.minCont=conts.length?Math.min(...conts):0;
g.finalRecorded=g.students.filter(s=>s.final!=null).length;
g.label=(g.grade?g.grade+' - ':'')+(/^شعبة/.test(g.section)?g.section:'شعبة '+g.section);
}
const warnings=[];
if(dashCells)warnings.push('ملحوظة: '+dashCells+' خلية لم تُرصد بعد ظهرت شرطة (—) في التصدير، فتُركت فارغة في الكشف المنظم ولم تدخل في المتوسطات؛ اكتب درجاتها لاحقًا متى رُصدت.');
if(weighted)warnings.push('تنبيه أوزان: مجموع عظمى الأدوات ('+toolsMaxSum+') لا يساوي عظمى التقويم المستمر ('+contMax+
')، فأُبقيت قيم التقويم المستمر في الكشف المنظم كما هي في التصدير دون إعادة حسابها جمعًا من الأدوات؛ عدّلها يدويًا إن غيّرت درجات الأدوات.');
if(!hasCont)warnings.push('تنبيه: لا عمود تقويم مستمر في التصدير؛ حُسب في الكشف المنظم مجموعًا من الأدوات.');
if(contMismatch)warnings.push('تنبيه تحقق: مجموع التقويم المستمر في التصدير يختلف عن مجموع الأدوات لدى '+contMismatch+
' طالبًا؛ الكشف المنظم يحسبه بمعادلة مجموع الأدوات. راجع هؤلاء الطلبة قبل الاعتماد، فملف Excel المصدّر من نور أدق إن كان المصدر PDF.');
if(totalMismatch)warnings.push('تنبيه تحقق: المجموع الكلي في التصدير يختلف عن المستمر + النهائي لدى '+totalMismatch+
' طالبًا؛ الكشف المنظم يحسبه بمعادلة. راجع هؤلاء الطلبة قبل الاعتماد.');
const metaTotal=toNum(meta.totalMeta);
if(metaTotal!=null&&metaTotal!==totalStudents)
warnings.push('تنبيه تحقق: «مجموع الطلبة» في بيانات التصدير ('+metaTotal+') يختلف عن عدد الصفوف المقروءة ('+totalStudents+
')؛ فقد يكون الملف منقطعًا أو ناقص الصفحات. لا تعتمد الكشف قبل التأكد.');
if(extraWarnings)warnings.push(...extraWarnings);
return{meta,tools,groups,totalStudents,warnings,dashCells,
contMax,finalMax,totalMax,hasFinal,weighted,toolsMaxSum,source:opts.source||'xlsx',
finalRecorded:groups.reduce((a,g)=>a+g.finalRecorded,0),
verification:{metaTotal,totalStudents,
countMatch:metaTotal==null?null:metaTotal===totalStudents,
contMismatch,totalMismatch,weighted,hasCont,hasFinal}};
}
async function parseExport(buf){
let zip;
try{zip=await unzip(buf);}
catch(_){throw new Error('الملف المرفق ليس ملف Excel (xlsx) صالحًا. أرفق ملف تصدير الدرجات من نور بصيغة xlsx كما نزّلته دون تعديل، أو ملف PDF مكتمل الأعمدة.');}
const wbBytes=await zip.read('xl/workbook.xml').catch(()=>null);
if(!wbBytes)throw new Error('الملف المرفق ليس ملف Excel (xlsx) صالحًا. أرفق ملف تصدير الدرجات من نور بصيغة xlsx كما نزّلته دون تعديل، أو ملف PDF مكتمل الأعمدة.');
const wbXml=dec.decode(wbBytes);
const relBytes=await zip.read('xl/_rels/workbook.xml.rels').catch(()=>null);
const rels=new Map();
if(relBytes){
const relXml=dec.decode(relBytes);let m;
const re=/<Relationship\b[^>]*\/>/g;
while((m=re.exec(relXml))){const a=attrsOf(m[0]);if(a.Id)rels.set(a.Id,a.Target||'');}
}
let shared=[];
const ssBytes=await zip.read('xl/sharedStrings.xml').catch(()=>null);
if(ssBytes){
const ssXml=dec.decode(ssBytes);let m;
const re=/<si>([\s\S]*?)<\/si>/g;
while((m=re.exec(ssXml)))shared.push(textOf(m[1]));
}
const sheetTags=[];let sm;
const sRe=/<sheet\b[^>]*\/>/g;
while((sm=sRe.exec(wbXml)))sheetTags.push(attrsOf(sm[0]));
let found=null;
for(const st of sheetTags){
let target=rels.get(st['r:id'])||'';
if(!target)continue;
target=target.replace(/^\//,'');
if(!target.startsWith('xl/'))target='xl/'+target.replace(/^\.\//,'');
const parts=[];
for(const seg of target.split('/')){
if(seg==='..')parts.pop();else if(seg&&seg!=='.')parts.push(seg);
}
const bytes=await zip.read(parts.join('/')).catch(()=>null);
if(!bytes)continue;
const rows=parseSheetRows(dec.decode(bytes),shared);
const header=findHeader(rows);
if(header){found={rows,header};break;}
}
if(!found)throw new Error('لم أجد بنية تصدير نور في هذا الملف: يلزم صف عناوين فيه «اسم الطالب» و«الشعبة» وأعمدة أدوات بصيغة (max: N). تأكد أنك أرفقت ملف تصدير الدرجات من نور كما هو، لا ملفًا آخر.');
const{rows,header}=found;
/* البيانات الوصفية فوق صف العناوين */
const meta={school:'',formTitle:'',subject:'',teacher:'',totalMeta:'',exportDate:'',exportTime:''};
for(let r=0;r<header.row;r++){
const row=rows[r]||[];
const cells=row.map(v=>cleanName(v)).filter(v=>v!=='');
if(cells.length<2)continue;
const label=norm(cells[0]),value=cells.slice(1).join(' ');
if(label==='المدرسة')meta.school=value;
else if(label==='المادة')meta.subject=value;
else if(label==='المعلم')meta.teacher=value;
else if(label==='مجموع الطلبة')meta.totalMeta=value;
else if(label==='تاريخ التصدير')meta.exportDate=excelDate(value);
else if(label==='وقت التصدير')meta.exportTime=excelTime(value);
else if(/grading book/i.test(label)||/استمارة/.test(value))meta.formTitle=value;
}
const records=[];
for(let r=header.row+1;r<rows.length;r++){
const row=rows[r]||[];
const name=cleanName(row[header.name]);
if(!name||/اسم الطالب/.test(norm(name)))continue;
const dashIdx=[...header.tools.map(t=>t.index),
...(header.cont>=0?[header.cont]:[]),...(header.final>=0?[header.final]:[]),
...(header.total>=0?[header.total]:[])];
records.push({name,
grade:header.grade>=0?cleanName(row[header.grade]):'',
section:cleanName(row[header.section])||'غير محددة',
dash:dashIdx.filter(i=>isDash(row[i])).length,
toolVals:header.tools.map(t=>toNum(row[t.index])),
contExported:header.cont>=0?toNum(row[header.cont]):null,
final:header.final>=0?toNum(row[header.final]):null,
totalExported:header.total>=0?toNum(row[header.total]):null});
}
return finalizeExport(meta,header.tools.map(t=>({name:t.name,max:t.max})),
{contMax:header.contMax,finalMax:header.finalMax,totalMax:header.totalMax,
hasFinal:header.final>=0,hasCont:header.cont>=0,source:'xlsx'},records);
}
/* ---------- قراءة PDF تصدير نور ----------
قارئ محلي مكتوب لهذه الصفحة دون مكتبة خارجية: يفك تيارات
FlateDecode، ويقرأ خرائط ToUnicode للخطوط، ويتتبع مصفوفات
التحويل (cm/Tm/Td) لاستخراج كل حرف بموضعه x/y، ثم يجمع
الصفوف والخلايا بالمواضع لا بترتيب النص الخام وحده. */
const PDF_GUIDANCE='أعد طباعة الكشف من نور باتجاه أفقي على A4 وبمقياس 65% وهوامش ضيقة حتى يظهر عمود «المجموع الكلي» كاملًا في أقصى اليسار، أو صدّر الكشف بصيغة Excel وهي الأدق، ثم أرفقه من جديد.';
function pdfLatin1(bytes){
let s='';
for(let i=0;i<bytes.length;i+=32768)
s+=String.fromCharCode.apply(null,bytes.subarray(i,i+32768));
return s;
}
async function pdfInflate(data){
if(typeof DecompressionStream!=='function')throw new Error('no-deflate');
const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate'));
return new Uint8Array(await new Response(stream).arrayBuffer());
}
function pdfObjects(text){
const objs=new Map();
const re=/(\d+)\s+(\d+)\s+obj\b([\s\S]*?)endobj/g;let m;
while((m=re.exec(text)))objs.set(+m[1],m[3]);
return objs;
}
async function pdfStreamData(objs,num){
const body=objs.get(num);if(body==null)return null;
const si=body.indexOf('stream');if(si<0)return null;
let start=si+6;
if(body.startsWith('\r\n',start))start+=2;
else if(body[start]==='\n'||body[start]==='\r')start+=1;
let end=body.lastIndexOf('endstream');
if(end<start)return null;
while(end>start&&(body[end-1]==='\n'||body[end-1]==='\r'))end--;
const raw=body.slice(start,end);
const bytes=new Uint8Array(raw.length);
for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)&0xFF;
if(/FlateDecode/.test(body.slice(0,si))){
try{return await pdfInflate(bytes);}catch(_){return null;}
}
return bytes;
}
function pdfToUnicodeMap(cmapText){
const map=new Map();
const decodeDst=h=>{
let out='';
for(let i=0;i+4<=h.length;i+=4)out+=String.fromCharCode(parseInt(h.slice(i,i+4),16));
return out;
};
let m;
const bfchar=/beginbfchar([\s\S]*?)endbfchar/g;
while((m=bfchar.exec(cmapText))){
const re=/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;let p;
while((p=re.exec(m[1])))map.set(parseInt(p[1],16),decodeDst(p[2]));
}
const bfrange=/beginbfrange([\s\S]*?)endbfrange/g;
while((m=bfrange.exec(cmapText))){
for(const line of m[1].split('\n')){
const lm=/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(\[[\s\S]*\]|<[0-9A-Fa-f]+>)/.exec(line);
if(!lm)continue;
const lo=parseInt(lm[1],16),hi=parseInt(lm[2],16);
if(lm[3][0]==='['){
const vals=[...lm[3].matchAll(/<([0-9A-Fa-f]+)>/g)];
vals.forEach((v,i)=>map.set(lo+i,decodeDst(v[1])));
}else{
const base=parseInt(lm[3].slice(1,-1),16);
for(let c=lo;c<=hi&&c-lo<70000;c++)map.set(c,String.fromCharCode(base+(c-lo)));
}
}
}
return map;
}
function pdfResources(objs,dictText,depth){
const fonts=new Map(),xobjects=new Map();
if(!dictText||depth>4)return{fonts,xobjects};
const resRef=/\/Resources\s+(\d+)\s+\d+\s+R/.exec(dictText);
if(resRef)return pdfResources(objs,objs.get(+resRef[1])||'',depth+1);
const fontDict=/\/Font\s*<<([\s\S]*?)>>/.exec(dictText);
if(fontDict){
const re=/\/([A-Za-z0-9_]+)\s+(\d+)\s+\d+\s+R/g;let m;
while((m=re.exec(fontDict[1])))fonts.set(m[1],+m[2]);
}
const xoDict=/\/XObject\s*<<([\s\S]*?)>>/.exec(dictText);
if(xoDict){
const re=/\/([A-Za-z0-9_]+)\s+(\d+)\s+\d+\s+R/g;let m;
while((m=re.exec(xoDict[1])))xobjects.set(m[1],+m[2]);
}
return{fonts,xobjects};
}
function matMul(m2,m1){ /* تطبيق m1 ثم m2 */
return[m2[0]*m1[0]+m2[2]*m1[1],m2[1]*m1[0]+m2[3]*m1[1],
m2[0]*m1[2]+m2[2]*m1[3],m2[1]*m1[2]+m2[3]*m1[3],
m2[0]*m1[4]+m2[2]*m1[5]+m2[4],m2[1]*m1[4]+m2[3]*m1[5]+m2[5]];
}
function matApply(m,x,y){return[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];}
function pdfLiteralText(tok){
let s=tok.slice(1,-1)
.replace(/\\n/g,'\n').replace(/\\r/g,'\r').replace(/\\t/g,'\t')
.replace(/\\([()\\])/g,'$1').replace(/\\[0-7]{1,3}/g,o=>String.fromCharCode(parseInt(o.slice(1),8)));
if(s.charCodeAt(0)===0xFE&&s.charCodeAt(1)===0xFF){
let out='';
for(let i=2;i+1<s.length;i+=2)out+=String.fromCharCode((s.charCodeAt(i)<<8)|s.charCodeAt(i+1));
return out;
}
return s;
}
async function pdfExtractItems(buf){
const bytes=new Uint8Array(buf);
if(bytes.length<100||pdfLatin1(bytes.subarray(0,5))!=='%PDF-')
throw new Error('الملف المرفق ليس PDF صالحًا. '+PDF_GUIDANCE);
const objs=pdfObjects(pdfLatin1(bytes));
if(!objs.size)throw new Error('تعذّرت قراءة بنية ملف PDF. '+PDF_GUIDANCE);
const fontMaps=new Map();
async function fontMap(objNum){
if(fontMaps.has(objNum))return fontMaps.get(objNum);
let map=new Map();
const body=objs.get(objNum)||'';
const tu=/\/ToUnicode\s+(\d+)\s+\d+\s+R/.exec(body);
if(tu){
const data=await pdfStreamData(objs,+tu[1]);
if(data)map=pdfToUnicodeMap(pdfLatin1(data));
}
fontMaps.set(objNum,map);
return map;
}
/* ترتيب الصفحات من شجرة /Pages إن وجدت */
let pageNums=[];
for(const[,body]of objs){
if(/\/Type\s*\/Pages\b/.test(body)){
const kids=/\/Kids\s*\[([^\]]+)\]/.exec(body);
if(kids)pageNums=[...kids[1].matchAll(/(\d+)\s+\d+\s+R/g)].map(m=>+m[1]);
}
}
const pageSet=new Set(pageNums.filter(n=>/\/Type\s*\/Page(?![s\w])/.test(objs.get(n)||'')));
if(!pageSet.size){
for(const[n,body]of objs)if(/\/Type\s*\/Page(?![s\w])/.test(body))pageSet.add(n);
pageNums=[...pageSet].sort((a,b)=>a-b);
}else pageNums=pageNums.filter(n=>pageSet.has(n));
if(!pageNums.length)throw new Error('لا صفحات قابلة للقراءة في ملف PDF. '+PDF_GUIDANCE);
const items=[];let seq=0;
const OPS=new Set(['q','Q','cm','BT','ET','Tf','Tm','Td','TD','Tj','TJ','Do','BDC','BMC','EMC',
'gs','re','W','n','f','S','s','m','l','c','v','y','h','RG','rg','G','g','CS','cs','SCN','scn',
'SC','sc','K','k','Tr','Tc','Tw','Tz','TL','Ts','d','J','j','M','w','ri','i','sh','BI','ID','EI',"'",'"']);
async function process(contentBytes,fonts,xobjects,ctm,page,height,depth){
if(!contentBytes||depth>3)return;
const s=pdfLatin1(contentBytes);
const tokenRe=/<<|>>|<([0-9A-Fa-f\s]*)>|\((?:\\.|[^()\\])*\)|\[[^\]]*\]|\/[^\s<>\[\]()\/%]+|-?(?:\d+\.\d*|\.\d+|\d+)|[A-Za-z'"]+|\S/g;
let stack=[],cur=ctm,font=null,fsize=0,tm=[1,0,0,1,0,0],lx=0,ly=0,operands=[],m;
const decodeHex=(hex,map)=>{
const clean=hex.replace(/\s/g,'');let out='';
if(map&&map.size&&clean.length%4===0){
for(let i=0;i<clean.length;i+=4){
const code=parseInt(clean.slice(i,i+4),16);
out+=map.has(code)?map.get(code):'';
}
}else if(clean.length%4===0&&clean.length>0){
for(let i=0;i<clean.length;i+=4){
const code=parseInt(clean.slice(i,i+4),16);
if(code>=32)out+=String.fromCharCode(code);
}
}else{
for(let i=0;i+2<=clean.length;i+=2)out+=String.fromCharCode(parseInt(clean.slice(i,i+2),16));
}
return out.normalize('NFKC');
};
while((m=tokenRe.exec(s))){
const tok=m[0];
if(!OPS.has(tok)){operands.push(tok);if(operands.length>14)operands.shift();continue;}
const ops=operands;operands=[];
if(tok==='q')stack.push(cur);
else if(tok==='Q'){if(stack.length)cur=stack.pop();}
else if(tok==='cm'&&ops.length>=6)
cur=matMul(cur,ops.slice(-6).map(Number));
else if(tok==='BT'){tm=[1,0,0,1,0,0];lx=0;ly=0;}
else if(tok==='Tf'&&ops.length>=2){font=ops[ops.length-2].slice(1);fsize=Number(ops[ops.length-1]);}
else if(tok==='Tm'&&ops.length>=6){tm=ops.slice(-6).map(Number);lx=0;ly=0;}
else if((tok==='Td'||tok==='TD')&&ops.length>=2){lx+=Number(ops[ops.length-2]);ly+=Number(ops[ops.length-1]);}
else if((tok==='Tj'||tok==='TJ')&&ops.length){
const map=font&&fonts.has(font)?await fontMap(fonts.get(font)):null;
const raw=ops[ops.length-1];let text='';
if(tok==='Tj'){
if(raw[0]==='<')text=decodeHex(raw.slice(1,-1),map);
else if(raw[0]==='(')text=pdfLiteralText(raw).normalize('NFKC');
}else{
for(const h of raw.matchAll(/<([0-9A-Fa-f\s]+)>/g))text+=decodeHex(h[1],map);
for(const lit of raw.matchAll(/\((?:\\.|[^()\\])*\)/g))text+=pdfLiteralText(lit[0]).normalize('NFKC');
}
if(text){
const[oX,oY]=matApply(tm,lx,ly);
const[x,y]=matApply(cur,oX,oY);
const det=Math.abs((cur[0]*cur[3]-cur[1]*cur[2])*(tm[0]*tm[3]-tm[1]*tm[2]));
items.push({page,x,ytop:height-y,text,seq:seq++,
eff:fsize*Math.sqrt(det)||10});
}
}
else if(tok==='Do'&&ops.length){
const name=ops[ops.length-1].slice(1);
if(xobjects.has(name)){
const objNum=xobjects.get(name),body=objs.get(objNum)||'';
const head=body.split('stream')[0];
if(/\/Subtype\s*\/Form\b/.test(head)){
const res=pdfResources(objs,head,0);
const mm=/\/Matrix\s*\[([^\]]+)\]/.exec(head);
const fm=mm?mm[1].trim().split(/\s+/).map(Number):[1,0,0,1,0,0];
const data=await pdfStreamData(objs,objNum);
await process(data,res.fonts,res.xobjects,matMul(cur,fm),page,height,depth+1);
}
}
}
}
}
const pageHeights=[];
for(let pi=0;pi<pageNums.length;pi++){
const body=objs.get(pageNums[pi])||'';
const mb=/\/MediaBox\s*\[([^\]]+)\]/.exec(body);
const box=mb?mb[1].trim().split(/\s+/).map(Number):[0,0,842,596];
const height=(box[3]-box[1])||596;
pageHeights.push(height);
const res=pdfResources(objs,body,0);
const cm=/\/Contents\s+(?:\[([^\]]+)\]|(\d+)\s+\d+\s+R)/.exec(body);
let contents=[];
if(cm)contents=cm[1]?[...cm[1].matchAll(/(\d+)\s+\d+\s+R/g)].map(x=>+x[1]):[+cm[2]];
for(const cn of contents){
const data=await pdfStreamData(objs,cn);
await process(data,res.fonts,res.xobjects,[1,0,0,1,0,0],pi,height,0);
}
}
return{items,pageCount:pageNums.length,pageHeights};
}
/* تجميع عناصر الصفحة صفوفًا ثم خلايا بفجوات x */
function pdfRows(items,page){
const rows=[];
const sorted=items.filter(it=>it.page===page&&!/^[\u064B-\u065F\u0670]+$/.test(it.text))
.sort((a,b)=>a.ytop-b.ytop||a.seq-b.seq);
for(const it of sorted){
const tol=Math.max(2.5,Math.min(5,it.eff*0.4));
const last=rows[rows.length-1];
if(last&&Math.abs(it.ytop-last.y)<=tol){last.items.push(it);}
else rows.push({y:it.ytop,items:[it]});
}
for(const row of rows){
const effs=row.items.map(i=>i.eff).sort((a,b)=>a-b);
const eff=effs[Math.floor(effs.length/2)]||10;
const gap=Math.max(9,eff*1.02);
const byX=[...row.items].sort((a,b)=>b.x-a.x);
row.cells=[];
for(const it of byX){
const cell=row.cells[row.cells.length-1];
if(cell&&cell.minX-it.x<=gap){cell.items.push(it);cell.minX=Math.min(cell.minX,it.x);cell.maxX=Math.max(cell.maxX,it.x);}
else row.cells.push({items:[it],minX:it.x,maxX:it.x});
}
for(const cell of row.cells){
cell.text=cleanName(cell.items.sort((a,b)=>a.seq-b.seq).map(i=>i.text).join(''));
cell.center=(cell.minX+cell.maxX)/2;
}
row.cells=row.cells.filter(c=>c.text!=='');
}
return rows.filter(r=>r.cells.length);
}
function fixPdfName(name){
let n=cleanName(String(name||'').replace(/\uFFFD/g,'').replace(/\u0640/g,''));
n=n.replace(/عبدهللا/g,'عبدالله').replace(/عبد هللا/g,'عبدالله')
.replace(/(^|\s)ادر يس(?=\s|$)/g,'$1إدريس')
.replace(/الر يسي/g,'الريسي').replace(/الر ئيسي/g,'الرئيسي');
return n;
}
async function parsePdfExport(buf){
const{items,pageCount}=await pdfExtractItems(buf);
if(items.length<20)
throw new Error('لا نص قابل للاستخراج في هذا الـ PDF (قد يكون صورة ممسوحة). '+PDF_GUIDANCE);
const pagesRows=[];
for(let p=0;p<pageCount;p++)pagesRows.push(pdfRows(items,p));
/* صف العناوين في كل صفحة: فيه «اسم الطالب» و«الشعبة» */
let headerInfo=null;const pageTables=[];
for(let p=0;p<pageCount;p++){
const rows=pagesRows[p];
const hi=rows.findIndex(r=>r.cells.some(c=>/اسم الطالب/.test(norm(c.text)))&&
r.cells.some(c=>norm(c.text)==='الشعبة'));
if(hi<0){pageTables.push(null);continue;}
const headerCells=rows[hi].cells;
/* صف «أعلى درجة» التالي إن وجد */
let maxRow=null,maxIdx=hi;
for(let r=hi+1;r<Math.min(rows.length,hi+3);r++){
if(rows[r].cells.some(c=>/أعلى درجة/.test(norm(c.text)))){maxRow=rows[r];maxIdx=r;break;}
}
const columns=headerCells.map(cell=>{
const h=norm(cell.text);
let kind='tool';
if(/الرقم المدني/.test(h))kind='civil';
else if(/اسم الطالب/.test(h))kind='name';
else if(h==='الصف')kind='grade';
else if(h==='الشعبة')kind='section';
else if(/التقويم المستمر|continuous\s*assessment/i.test(h))kind='cont';
else if(/(الامتحان|الاختبار) النهائي|(امتحان|اختبار) نهاية الفصل|semester\s*test|final\s*(exam|test|assessment)/i.test(h))kind='final';
else if(/المجموع (الكلي|العام)|^total(\s|\(|$)/i.test(h))kind='total';
let max=null;
if(maxRow){
let best=null,bestDist=1e9;
for(const mc of maxRow.cells){
const d=Math.abs(mc.center-cell.center);
if(d<bestDist){bestDist=d;best=mc;}
}
if(best&&bestDist<70){
const mm=/(\d+(?:\.\d+)?)\s*$/.exec(norm(best.text));
if(mm)max=Number(mm[1]);
}
}
return{kind,name:cleanName(cell.text).replace(/\)([^()]+)\(/,'($1)'),center:cell.center,max};
});
pageTables.push({headerIdx:hi,maxIdx,columns});
if(!headerInfo)headerInfo={page:p,columns};
}
if(!headerInfo)
throw new Error('لم أجد جدول درجات نور في هذا الـ PDF: لا صف عناوين فيه «اسم الطالب» و«الشعبة». تأكد أنك أرفقت كشف درجات نور المصدّر PDF كما هو. '+PDF_GUIDANCE);
const cols=headerInfo.columns;
const byKind=k=>cols.find(c=>c.kind===k);
const toolCols=cols.filter(c=>c.kind==='tool');
if(!byKind('name')||!byKind('section')||!toolCols.length)
throw new Error('جدول الـ PDF ناقص الأعمدة الأساسية (الاسم أو الشعبة أو أدوات التقويم). '+PDF_GUIDANCE);
if(!byKind('cont'))
throw new Error('ملف PDF منقطع الأعمدة: لا يظهر فيه عمود «مجموع درجات التقويم المستمر»، فالجدول أعرض من الصفحة وغابت أعمدته اليسارية (كالتعبير الكتابي والمجاميع). لن أخرج كشفًا ناقصًا. '+PDF_GUIDANCE);
if(toolCols.some(c=>c.max==null))
throw new Error('تعذّرت قراءة «أعلى درجة» لبعض أدوات التقويم في الـ PDF، فلا يمكن اشتقاق الأوزان بأمان. '+PDF_GUIDANCE);
/* البيانات الوصفية من الصفحة الأولى فوق صف العناوين */
const meta={school:'',formTitle:'',subject:'',teacher:'',totalMeta:'',exportDate:'',exportTime:''};
const firstTable=pageTables[0];
const metaRows=firstTable?pagesRows[0].slice(0,firstTable.headerIdx):pagesRows[0];
const metaCells=[];
metaRows.forEach((r,ri)=>r.cells.forEach(c=>metaCells.push({text:c.text,center:c.center,row:ri})));
for(const c of metaCells){
const t=norm(c.text);
if(/استمارة/.test(t)&&c.text.length>meta.formTitle.length)meta.formTitle=c.text.replace(/\)\s*([^()]+?)\s*\(/g,'($1)');
else if((/للبنين|للبنات/.test(t)||/^مدرسة/.test(t))&&!/https?:|Gradebook/.test(t)&&c.text.length>meta.school.length&&c.text.length<90)
meta.school=c.text.replace(/\)\s*([^()]+?)\s*\(/g,'($1)');
}
const subjM=/في مادة\s+(.+?)\s+للصفوف/.exec(meta.formTitle);
if(subjM)meta.subject=cleanName(subjM[1]);
const valueBelow=labelRe=>{
const label=metaCells.find(c=>labelRe.test(norm(c.text)));
if(!label)return'';
let best=null,bestScore=1e9;
for(const c of metaCells){
if(c.row<=label.row||c.row>label.row+2)continue;
const d=Math.abs(c.center-label.center);
if(d<110&&d+(c.row-label.row)*30<bestScore){bestScore=d+(c.row-label.row)*30;best=c;}
}
return best?best.text:'';
};
meta.teacher=cleanName(valueBelow(/^المعلم$/));
meta.totalMeta=valueBelow(/^مجموع الطلبة$/);
meta.exportDate=cleanName(valueBelow(/^تاريخ التصدير$/));
meta.exportTime=cleanName(valueBelow(/^وقت التصدير$/));
if(!meta.subject){
const subjCell=metaCells.find(c=>c.text.length>=3&&c.text.length<=40&&
!/استمارة|للبنين|للبنات|المعلم|مجموع|تاريخ|وقت|التصدير|https?/.test(norm(c.text))&&
c.row>0&&metaCells.some(o=>o.row<c.row&&/استمارة/.test(norm(o.text))));
if(subjCell)meta.subject=subjCell.text;
}
/* صفوف الطلبة عبر الصفحات، تُسند الخلايا لأقرب عمود بمركزه */
const records=[];
for(let p=0;p<pageCount;p++){
const table=pageTables[p];if(!table)continue;
const pcols=table.columns;
for(let r=table.maxIdx+1;r<pagesRows[p].length;r++){
const row=pagesRows[p][r];
if(row.cells.some(c=>/اسم الطالب/.test(norm(c.text))))continue;
const assigned=new Map();
for(const cell of row.cells){
let best=null,bestDist=1e9;
for(const col of pcols){
const d=Math.abs(cell.center-col.center);
if(d<bestDist){bestDist=d;best=col;}
}
if(!best||bestDist>85)continue;
if(assigned.has(best))assigned.get(best).text+=' '+cell.text;
else assigned.set(best,{text:cell.text});
}
const get=k=>{const col=pcols.find(c=>c.kind===k);
return col&&assigned.has(col)?assigned.get(col).text:'';};
const name=fixPdfName(get('name'));
if(!name||name.length<3)continue;
const section=cleanName(get('section'));
if(!section)continue;
records.push({name,grade:cleanName(get('grade')),section,
dash:pcols.filter(c=>['tool','cont','final','total'].includes(c.kind)&&
assigned.has(c)&&isDash(assigned.get(c).text)).length,
toolVals:pcols.filter(c=>c.kind==='tool').map(col=>
assigned.has(col)?toNum(assigned.get(col).text):null),
contExported:toNum(get('cont')),
final:byKind('final')?toNum(get('final')):null,
totalExported:byKind('total')?toNum(get('total')):null});
}
}
if(!records.length)
throw new Error('لم أجد صفوف طلبة تحت صف العناوين في الـ PDF. '+PDF_GUIDANCE);
const contCol=byKind('cont'),finalCol=byKind('final'),totalCol=byKind('total');
return finalizeExport(meta,toolCols.map(c=>({name:c.name,max:c.max})),
{contMax:contCol.max,finalMax:finalCol?finalCol.max:null,
totalMax:totalCol?totalCol.max:null,
hasFinal:!!finalCol,hasCont:true,source:'pdf'},records,
['تنبيه أسماء PDF: الأسماء مستخرجة من نص PDF وقد تحمل عيوب استخراج (مسافات داخل الكلمة أو همزات) رغم التطبيع الحذر؛ راجعها في الكشف المنظم، وملف Excel المصدّر من نور أدق للأسماء.']);
}
/* ---------- كتابة XLSX ---------- */
const STYLES='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
'<numFmts count="2"><numFmt numFmtId="164" formatCode="0.##"/><numFmt numFmtId="165" formatCode="0.00"/></numFmts>'+
'<fonts count="8">'+
'<font><sz val="11"/><name val="Calibri"/><color rgb="FF1C2B2A"/></font>'+
'<font><b/><sz val="16"/><name val="Calibri"/><color rgb="FF0B4F4A"/></font>'+
'<font><b/><sz val="12"/><name val="Calibri"/><color rgb="FF7A5C14"/></font>'+
'<font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font>'+
'<font><b/><sz val="11"/><name val="Calibri"/><color rgb="FF0B4F4A"/></font>'+
'<font><sz val="10.5"/><name val="Calibri"/><color rgb="FF33413E"/></font>'+
'<font><i/><sz val="10"/><name val="Calibri"/><color rgb="FF5A6B68"/></font>'+
'<font><b/><sz val="11"/><name val="Calibri"/><color rgb="FF1C2B2A"/></font>'+
'</fonts>'+
'<fills count="9">'+
'<fill><patternFill patternType="none"/></fill>'+
'<fill><patternFill patternType="gray125"/></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FF0B4F4A"/><bgColor rgb="FF0B4F4A"/></patternFill></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FFB98A2F"/><bgColor rgb="FFB98A2F"/></patternFill></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FFF4E8CD"/><bgColor rgb="FFF4E8CD"/></patternFill></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FFF5F0DF"/><bgColor rgb="FFF5F0DF"/></patternFill></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FFE3EFEC"/><bgColor rgb="FFE3EFEC"/></patternFill></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FFFDF3D8"/><bgColor rgb="FFFDF3D8"/></patternFill></fill>'+
'<fill><patternFill patternType="solid"><fgColor rgb="FFFAF6EC"/><bgColor rgb="FFFAF6EC"/></patternFill></fill>'+
'</fills>'+
'<borders count="3"><border/><border>'+
['left','right','top','bottom'].map(s=>'<'+s+' style="thin"><color rgb="FFD8CBA6"/></'+s+'>').join('')+
'</border><border>'+
['left','right','top','bottom'].map(s=>'<'+s+' style="thin"><color rgb="FFB98A2F"/></'+s+'>').join('')+
'</border></borders>'+
'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+
'<cellXfs count="27">'+
'<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'+ /*0 default*/
'<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*1 title*/
'<xf numFmtId="0" fontId="2" fillId="4" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*2 subtitle*/
'<xf numFmtId="0" fontId="5" fillId="8" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*3 meta line*/
'<xf numFmtId="0" fontId="3" fillId="2" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*4 header teal*/
'<xf numFmtId="0" fontId="3" fillId="3" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*5 header gold*/
'<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1" wrapText="1"/></xf>'+ /*6 name*/
'<xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" indent="1" wrapText="1"/></xf>'+ /*7 name alt*/
'<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*8 num*/
'<xf numFmtId="164" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*9 num alt*/
'<xf numFmtId="164" fontId="7" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*10 total*/
'<xf numFmtId="164" fontId="7" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*11 total alt*/
'<xf numFmtId="164" fontId="0" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*12 final entry*/
'<xf numFmtId="0" fontId="7" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*13 avg label*/
'<xf numFmtId="165" fontId="7" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*14 avg num*/
'<xf numFmtId="0" fontId="6" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>'+ /*15 note*/
'<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*16 center text*/
'<xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*17 center text alt*/
'<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*18 index*/
'<xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*19 index alt*/
'<xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*20 avg plain*/
'<xf numFmtId="165" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*21 avg plain alt*/
'<xf numFmtId="0" fontId="7" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+ /*22 avg text*/
'<xf numFmtId="0" fontId="4" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>'+ /*23 label*/
'<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>'+ /*24 value*/
'<xf numFmtId="164" fontId="7" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*25 avg total num*/
'<xf numFmtId="165" fontId="7" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'+ /*26 avg total avg*/
'</cellXfs>'+
'<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'+
'</styleSheet>';
function cStr(ref,style,text){
return '<c r="'+ref+'" s="'+style+'" t="inlineStr"><is><t xml:space="preserve">'+esc(text)+'</t></is></c>';
}
function cNum(ref,style,val){return '<c r="'+ref+'" s="'+style+'"><v>'+val+'</v></c>';}
function cBlank(ref,style){return '<c r="'+ref+'" s="'+style+'"/>';}
/* معادلة حية مع قيمتها المحسوبة مخزنة بجانبها، فيقرأها ناقل الدرجات
مباشرة دون فتح الملف في Excel أولًا، ويعيد Excel حسابها عند الفتح */
function cFormula(ref,style,f,cached){
if(typeof cached==='number'&&Number.isFinite(cached))
return '<c r="'+ref+'" s="'+style+'"><f>'+esc(f)+'</f><v>'+cached+'</v></c>';
if(typeof cached==='string')
return '<c r="'+ref+'" s="'+style+'" t="str"><f>'+esc(f)+'</f>'+
(cached?'<v>'+esc(cached)+'</v>':'')+'</c>';
return '<c r="'+ref+'" s="'+style+'"><f>'+esc(f)+'</f></c>';
}
function rowXml(r,height,cells){
return '<row r="'+r+'"'+(height?' ht="'+height+'" customHeight="1"':'')+'>'+cells.join('')+'</row>';
}
function mergedRow(r,height,style,text,ncols){
const cells=[cStr('A'+r,style,text)];
for(let c=1;c<ncols;c++)cells.push(cBlank(colLetter(c)+r,style));
return rowXml(r,height,cells);
}
function sheetXml(o){
const lastCol=colLetter(o.widths.length-1);
return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
'<sheetPr><tabColor rgb="FF'+o.tabColor+'"/><pageSetUpPr fitToPage="1"/></sheetPr>'+
'<dimension ref="A1:'+lastCol+o.lastRow+'"/>'+
'<sheetViews><sheetView workbookViewId="0" rightToLeft="1" showGridLines="0">'+
'<pane ySplit="'+o.freeze+'" topLeftCell="A'+(o.freeze+1)+'" activePane="bottomLeft" state="frozen"/>'+
'<selection pane="bottomLeft" activeCell="A'+(o.freeze+1)+'" sqref="A'+(o.freeze+1)+'"/>'+
'</sheetView></sheetViews>'+
'<sheetFormatPr defaultRowHeight="15"/>'+
'<cols>'+o.widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols>'+
'<sheetData>'+o.rows.join('')+'</sheetData>'+
(o.filter?'<autoFilter ref="'+o.filter+'"/>':'')+
(o.merges.length?'<mergeCells count="'+o.merges.length+'">'+
o.merges.map(m=>'<mergeCell ref="'+m+'"/>').join('')+'</mergeCells>':'')+
'<printOptions horizontalCentered="1"/>'+
(o.orientation==='landscape'
?'<pageMargins left="0.25" right="0.25" top="0.35" bottom="0.35" header="0.15" footer="0.15"/>'
:'<pageMargins left="0.2" right="0.2" top="0.3" bottom="0.3" header="0.12" footer="0.12"/>')+
'<pageSetup paperSize="9" orientation="'+(o.orientation==='landscape'?'landscape':'portrait')+
'" fitToWidth="1" fitToHeight="1"/>'+
'<headerFooter><oddFooter>'+esc('&C\u200F'+(o.footerLabel||'')+'\u200F — صفحة &P من &N')+'</oddFooter></headerFooter>'+
'</worksheet>';
}
function sheetNameFor(group,used){
let name=group.label.replace(/[\[\]:*?\/\\]/g,'-').slice(0,31).trim()||'شعبة';
let base=name,i=2;
while(used.has(name)){const suf=' ('+i+++')';name=base.slice(0,31-suf.length)+suf;}
used.add(name);return name;
}
function quoteSheet(name){return "'"+name.replace(/'/g,"''")+"'";}
function classSheet(data,group,orientation){
const tools=data.tools,nTools=tools.length,hasFinal=data.hasFinal;
const portrait=orientation!=='landscape';
const contCol=2+nTools,finalCol=contCol+1,totalCol=hasFinal?finalCol+1:contCol,ncols=totalCol+1;
const L=colLetter,lastCol=L(totalCol);
/* عمودي: اسم الطالب الأوسع، وأعمدة درجات ضيقة تلتف عناوينها،
فيتسع كل طلبة الشعبة لصفحة A4 واحدة دون اقتطاع أسماء أو أعمدة */
const widths=portrait
?[5,nTools<=6?32:30,...tools.map(()=>nTools<=6?10:nTools<=8?9:8),12.5,
...(hasFinal?[11.5,11.5]:[])]
:[6.5,32,...tools.map(t=>Math.min(19,Math.max(13,11+t.name.length*0.55))),16,
...(hasFinal?[15,15]:[])];
const rows=[],merges=['A1:'+lastCol+'1','A2:'+lastCol+'2','A3:'+lastCol+'3'];
const title=data.meta.formTitle||('كشف درجات '+(data.meta.subject||''));
rows.push(mergedRow(1,portrait?36:30,1,title,ncols));
const sub=['المادة: '+(data.meta.subject||'—')];
if(group.grade)sub.push('الصف: '+group.grade);
sub.push(/^شعبة/.test(group.section)?group.section:'الشعبة: '+group.section);
rows.push(mergedRow(2,portrait?28:24,2,sub.join('   |   '),ncols));
const metaParts=[];
if(data.meta.school)metaParts.push('المدرسة: '+data.meta.school);
if(data.meta.semester)metaParts.push(data.meta.semester);
metaParts.push('عدد الطلبة: '+group.count);
if(data.meta.exportStamp)metaParts.push('تاريخ التصدير: '+data.meta.exportStamp);
if(data.meta.teacher)metaParts.push('المعلم: '+data.meta.teacher);
rows.push(mergedRow(3,portrait?34:22,3,metaParts.join('   |   '),ncols));
const headers=['م','اسم الطالب',...tools.map(t=>t.name+' ('+t.max+')'),
'مجموع التقويم المستمر ('+data.contMax+')',
...(hasFinal?['الامتحان النهائي'+(data.finalMax!=null?' ('+data.finalMax+')':''),
'المجموع الكلي'+(data.totalMax!=null?' ('+data.totalMax+')':'')]:[])];
rows.push(rowXml(4,portrait?56:38,headers.map((h,c)=>cStr(L(c)+'4',c>=contCol?5:4,h))));
const first=5,last=first+group.count-1;
group.students.forEach((s,i)=>{
const r=first+i,alt=i%2===1,cells=[];
cells.push(cNum('A'+r,alt?19:18,i+1));
cells.push(cStr('B'+r,alt?7:6,s.name));
s.tools.forEach((v,t)=>{
cells.push(v==null?cBlank(L(2+t)+r,alt?9:8):cNum(L(2+t)+r,alt?9:8,v));
});
/* بأوزان تُكتب قيم المستمر كما في التصدير، وإلا معادلة مجموع الأدوات */
cells.push(data.weighted
?(s.cont==null?cBlank(L(contCol)+r,10):cNum(L(contCol)+r,10,s.cont))
:cFormula(L(contCol)+r,10,'IF(COUNT('+L(2)+r+':'+L(1+nTools)+r+')=0,"",SUM('+L(2)+r+':'+L(1+nTools)+r+'))',
s.cont==null?'':s.cont));
if(hasFinal){
cells.push(s.final==null?cBlank(L(finalCol)+r,12):cNum(L(finalCol)+r,12,s.final));
cells.push(cFormula(L(totalCol)+r,10,
'IF('+L(contCol)+r+'="","",'+L(contCol)+r+'+'+L(finalCol)+r+')',
s.cont==null?'':s.cont+(s.final||0)));
}
/* الاسم الطويل يلتف على سطرين بارتفاع أكبر بدل أن يُقتطع */
const nameLines=portrait?Math.ceil(s.name.length/(widths[1]*1.02)):1;
rows.push(rowXml(r,portrait?(nameLines>1?31:20):19.5,cells));
});
const avgRow=last+1;
const avgCells=[cStr('A'+avgRow,13,'المتوسط'),cBlank('B'+avgRow,13)];
merges.push('A'+avgRow+':B'+avgRow);
for(let c=2;c<=totalCol;c++){
const col=L(c);
const f='IF(COUNT('+col+first+':'+col+last+')=0,"—",AVERAGE('+col+first+':'+col+last+'))';
const vals=group.students.map(s=>c<contCol?s.tools[c-2]
:c===contCol?s.cont:c===finalCol?s.final
:(s.cont==null?null:s.cont+(s.final||0))).filter(v=>v!=null);
avgCells.push(cFormula(col+avgRow,14,f,
vals.length?vals.reduce((a,v)=>a+v,0)/vals.length:'—'));
}
rows.push(rowXml(avgRow,21,avgCells));
const noteRow=avgRow+1;
merges.push('A'+noteRow+':'+lastCol+noteRow);
let note='';
if(data.weighted)note+='ملحوظة أوزان: مجموع عظمى الأدوات ('+data.toolsMaxSum+') لا يساوي عظمى التقويم المستمر ('+
data.contMax+')، فأُبقيت قيم المستمر كما في تصدير نور دون إعادة حسابها جمعًا؛ عدّلها يدويًا إن غيّرت درجات الأدوات. ';
if(!hasFinal)note+='لا عمود امتحان نهائي في تصدير نور، فالكشف بمجموع التقويم المستمر فقط، ومتوسطاته معادلات حية تتحدث مع أي تعديل.';
else if(group.finalRecorded===0)note+='ملحوظة: عمود الامتحان النهائي تُرك فارغًا لأنه لم يُرصد بعد في تصدير نور؛ اكتب الدرجة فيه لاحقًا فيُحسب المجموع الكلي تلقائيًا. المجموع الكلي والمتوسطات معادلات حية تتحدث مع أي تعديل.';
else note+='المجموع الكلي والمتوسطات معادلات حية تتحدث مع أي تعديل في الدرجات'+
(group.finalRecorded<group.count?'، وخلايا الامتحان النهائي الفارغة لم تُرصد بعد.':'.');
rows.push(mergedRow(noteRow,portrait?46:30,15,note,ncols));
return{xml:sheetXml({widths,rows,merges,freeze:4,lastRow:noteRow,tabColor:'0B4F4A',
orientation,footerLabel:group.sheetName||group.label,filter:'A4:'+lastCol+last}),
printTitles:'$1:$4',first,last,contCol:L(contCol),finalCol:hasFinal?L(finalCol):null};
}
/* ورقة «للبوابة»: عناوين نظيفة بصف واحد وكل طلبة الشعب، بمعادلات حية
مرتبطة بأوراق الشعب وقيم مخزنة، ودون رقم مدني؛ يرفقها المعلم في
ناقل الدرجات داخل البوابة فتُعبأ خانة التقييم المفتوح مباشرة
بالمطابقة بالاسم، والمجموع الكلي يظهر بعد رصد النهائي */
function portalSheet(data,infos,orientation){
const hasFinal=data.hasFinal;
const widths=[34,18,20,20,20],ncols=widths.length,lastCol=colLetter(ncols-1);
const headers=['اسم الطالب','الشعبة',
'التقويم المستمر'+(data.contMax!=null?' ('+data.contMax+')':''),
'الامتحان النهائي'+(hasFinal&&data.finalMax!=null?' ('+data.finalMax+')':''),
'المجموع الكلي'+(hasFinal&&data.totalMax!=null?' ('+data.totalMax+')':'')];
const rows=[rowXml(1,38,headers.map((h,c)=>cStr(colLetter(c)+'1',c>=2?5:4,h)))];
let r=1;
for(const info of infos){
const q=quoteSheet(info.name);
info.group.students.forEach((s,i)=>{
r++;
const alt=i%2===1,src=info.first+i;
const contRef=q+'!'+info.contCol+src;
const finalRef=hasFinal?q+'!'+info.finalCol+src:null;
rows.push(rowXml(r,20,[
cFormula('A'+r,alt?7:6,q+'!B'+src,s.name),
cStr('B'+r,alt?9:8,info.group.label),
cFormula('C'+r,10,'IF('+contRef+'="","",'+contRef+')',s.cont==null?'':s.cont),
hasFinal?cFormula('D'+r,12,'IF('+finalRef+'="","",'+finalRef+')',
s.final==null?'':s.final):cBlank('D'+r,12),
cFormula('E'+r,10,'IF(OR(C'+r+'="",D'+r+'=""),"",C'+r+'+D'+r+')',
s.cont!=null&&s.final!=null?s.cont+s.final:'')
]));
});
}
return{xml:sheetXml({widths,rows,merges:[],freeze:1,lastRow:r,tabColor:'0E6B62',
orientation,footerLabel:'للبوابة',filter:'A1:'+lastCol+r}),
printTitles:'$1:$1'};
}
function summarySheet(data,infos,orientation){
const hasFinal=data.hasFinal,portrait=orientation!=='landscape';
const widths=portrait
?(hasFinal?[24,12,22,12,12,24]:[24,12,22,12,12])
:(hasFinal?[26,14,24,14,14,28]:[26,14,24,14,14]);
const ncols=widths.length,lastCol=colLetter(ncols-1);
const rows=[],merges=['A1:'+lastCol+'1','A2:'+lastCol+'2','A3:'+lastCol+'3'];
rows.push(mergedRow(1,portrait?36:30,1,'ملخص كشف درجات '+(data.meta.subject||'نور'),ncols));
const line2=[];
if(data.meta.school)line2.push('المدرسة: '+data.meta.school);
if(data.meta.subject)line2.push('المادة: '+data.meta.subject);
rows.push(mergedRow(2,24,2,line2.join('   |   ')||'كشف درجات نور المنظم',ncols));
const line3=[];
if(data.meta.semester)line3.push(data.meta.semester);
if(data.meta.exportStamp)line3.push('تاريخ التصدير: '+data.meta.exportStamp);
if(data.meta.teacher)line3.push('المعلم: '+data.meta.teacher);
line3.push('مجموع الطلبة: '+data.totalStudents);
rows.push(mergedRow(3,portrait?34:22,3,line3.join('   |   '),ncols));
rows.push(rowXml(4,8,[]));
const headers=['الصف / الشعبة','عدد الطلبة','متوسط التقويم المستمر ('+data.contMax+')',
'أعلى درجة ('+data.contMax+')','أدنى درجة ('+data.contMax+')',
...(hasFinal?['حالة الامتحان النهائي']:[])];
rows.push(rowXml(5,portrait?50:38,headers.map((h,c)=>cStr(colLetter(c)+'5',4,h))));
const first=6;
infos.forEach((info,i)=>{
const r=first+i,alt=i%2===1,q=quoteSheet(info.name);
const nameRange=q+'!$B$'+info.first+':$B$'+info.last;
const contRange=q+'!$'+info.contCol+'$'+info.first+':$'+info.contCol+'$'+info.last;
const conts=info.group.students.map(s=>s.cont).filter(v=>v!=null);
const cells=[
cStr('A'+r,alt?7:6,info.group.label),
cFormula('B'+r,alt?9:8,'COUNTA('+nameRange+')',info.group.count),
cFormula('C'+r,alt?21:20,'IF(COUNT('+contRange+')=0,"—",AVERAGE('+contRange+'))',
conts.length?conts.reduce((a,v)=>a+v,0)/conts.length:'—'),
cFormula('D'+r,alt?9:8,'IF(COUNT('+contRange+')=0,"—",MAX('+contRange+'))',
conts.length?Math.max(...conts):'—'),
cFormula('E'+r,alt?9:8,'IF(COUNT('+contRange+')=0,"—",MIN('+contRange+'))',
conts.length?Math.min(...conts):'—')
];
if(hasFinal){
const finalRange=q+'!$'+info.finalCol+'$'+info.first+':$'+info.finalCol+'$'+info.last;
const recorded=info.group.finalRecorded;
cells.push(cFormula('F'+r,alt?17:16,
'IF(COUNT('+finalRange+')=0,"لم يُرصد بعد",IF(COUNT('+finalRange+')<COUNTA('+nameRange+
'),"مُرصد جزئيًا ("&COUNT('+finalRange+')&" من "&COUNTA('+nameRange+')&")","مُرصد"))',
recorded===0?'لم يُرصد بعد':recorded<info.group.count
?'مُرصد جزئيًا ('+recorded+' من '+info.group.count+')':'مُرصد'));
}
rows.push(rowXml(r,21,cells));
});
const last=first+infos.length-1,totRow=last+1;
const contRanges=infos.map(info=>quoteSheet(info.name)+'!$'+info.contCol+'$'+info.first+':$'+info.contCol+'$'+info.last).join(',');
const allConts=infos.flatMap(info=>info.group.students.map(s=>s.cont)).filter(v=>v!=null);
const totCells=[
cStr('A'+totRow,13,'المجموع'),
cFormula('B'+totRow,25,'SUM(B'+first+':B'+last+')',data.totalStudents),
cFormula('C'+totRow,26,'IF(COUNT('+contRanges+')=0,"—",AVERAGE('+contRanges+'))',
allConts.length?allConts.reduce((a,v)=>a+v,0)/allConts.length:'—'),
cFormula('D'+totRow,25,'IF(COUNT('+contRanges+')=0,"—",MAX('+contRanges+'))',
allConts.length?Math.max(...allConts):'—'),
cFormula('E'+totRow,25,'IF(COUNT('+contRanges+')=0,"—",MIN('+contRanges+'))',
allConts.length?Math.min(...allConts):'—')
];
if(hasFinal){
const finalRanges=infos.map(info=>quoteSheet(info.name)+'!$'+info.finalCol+'$'+info.first+':$'+info.finalCol+'$'+info.last).join(',');
totCells.push(cFormula('F'+totRow,22,'IF(COUNT('+finalRanges+')=0,"لم يُرصد بعد",IF(COUNT('+finalRanges+
')<B'+totRow+',"مُرصد جزئيًا","مُرصد"))',
data.finalRecorded===0?'لم يُرصد بعد':
data.finalRecorded<data.totalStudents?'مُرصد جزئيًا':'مُرصد'));
}
rows.push(rowXml(totRow,22,totCells));
const noteRow=totRow+1;
merges.push('A'+noteRow+':'+lastCol+noteRow);
rows.push(mergedRow(noteRow,portrait?52:36,15,
'حُذف الرقم المدني وعمودا الصف والشعبة من كشوف الطلبة اختصارًا للمساحة وحماية للبيانات. '+
'ورقة «للبوابة» تجمع كل الطلبة بعناوين نظيفة (اسم الطالب | الشعبة | التقويم المستمر | الامتحان النهائي | المجموع الكلي) '+
'بمعادلات حية مرتبطة بأوراق الشعب ودون رقم مدني؛ أرفق هذا الملف في ناقل الدرجات داخل البوابة فيختارها ويعبئ خانة التقييم المفتوح بالمطابقة بالاسم، '+
'والمجموع الكلي فيها يظهر بعد رصد النهائي. '+
'كل ورقة شعبة مضبوطة للطباعة على صفحة A4 واحدة '+(portrait?'عمودية':'أفقية')+
' تضم كل طلبتها، والمجاميع والمتوسطات معادلات حية مرتبطة بأوراق الشعب.'+
(data.weighted?' قيم التقويم المستمر كما في التصدير دون إعادة حسابها جمعًا لاختلاف الأوزان.':''),ncols));
return{xml:sheetXml({widths,rows,merges,freeze:5,lastRow:noteRow,tabColor:'B98A2F',
orientation,footerLabel:'ملخص',filter:'A5:'+lastCol+last}),
printTitles:'$1:$5'};
}
/* ZIP دون ضغط مع CRC32 */
const CRC_TABLE=(()=>{const t=new Uint32Array(256);
for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}
return t;})();
function crc32(bytes){let c=0xFFFFFFFF;
for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);
return (c^0xFFFFFFFF)>>>0;}
function zipStore(files){
const chunks=[],central=[];let offset=0;
const now=new Date();
const dosTime=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((now.getSeconds()>>1)&31);
const dosDate=(((now.getFullYear()-1980)&127)<<9)|(((now.getMonth()+1)&15)<<5)|(now.getDate()&31);
for(const f of files){
const name=enc.encode(f.name),data=typeof f.data==='string'?enc.encode(f.data):f.data;
const crc=crc32(data);
const lh=new DataView(new ArrayBuffer(30));
lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);
lh.setUint16(8,0,true);lh.setUint16(10,dosTime,true);lh.setUint16(12,dosDate,true);
lh.setUint32(14,crc,true);lh.setUint32(18,data.length,true);lh.setUint32(22,data.length,true);
lh.setUint16(26,name.length,true);lh.setUint16(28,0,true);
chunks.push(new Uint8Array(lh.buffer),name,data);
const ch=new DataView(new ArrayBuffer(46));
ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);
ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);
ch.setUint16(12,dosTime,true);ch.setUint16(14,dosDate,true);
ch.setUint32(16,crc,true);ch.setUint32(20,data.length,true);ch.setUint32(24,data.length,true);
ch.setUint16(28,name.length,true);ch.setUint32(42,offset,true);
central.push(new Uint8Array(ch.buffer),name);
offset+=30+name.length+data.length;
}
const cdSize=central.reduce((a,c)=>a+c.length,0);
const eo=new DataView(new ArrayBuffer(22));
eo.setUint32(0,0x06054b50,true);
eo.setUint16(8,files.length,true);eo.setUint16(10,files.length,true);
eo.setUint32(12,cdSize,true);eo.setUint32(16,offset,true);
const all=[...chunks,...central,new Uint8Array(eo.buffer)];
const out=new Uint8Array(all.reduce((a,c)=>a+c.length,0));
let p=0;for(const c of all){out.set(c,p);p+=c.length;}
return out;
}
function buildWorkbook(data,orientation){
const orient=orientation==='landscape'?'landscape':'portrait';
const used=new Set(['ملخص','للبوابة']);
const infos=data.groups.map(group=>{
const name=sheetNameFor(group,used);
group.sheetName=name;
const sheet=classSheet(data,group,orient);
return{name,group,...sheet};
});
const summary={name:'ملخص',...summarySheet(data,infos,orient)};
const portal={name:'للبوابة',...portalSheet(data,infos,orient)};
const sheets=[summary,portal,...infos];
const nowIso=new Date().toISOString().replace(/\.\d+Z$/,'Z');
const contentTypes='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
'<Default Extension="xml" ContentType="application/xml"/>'+
'<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+
sheets.map((s,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+
'<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+
'<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'+
'</Types>';
const rootRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'+
'<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'+
'</Relationships>';
const workbook='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '+
'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'+
'<workbookPr/><bookViews><workbookView xWindow="0" yWindow="0"/></bookViews>'+
'<sheets>'+sheets.map((s,i)=>'<sheet name="'+esc(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets>'+
'<definedNames>'+sheets.map((s,i)=>
'<definedName name="_xlnm.Print_Titles" localSheetId="'+i+'">'+
esc(quoteSheet(s.name)+'!'+s.printTitles)+'</definedName>').join('')+'</definedNames>'+
'<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>';
const wbRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
sheets.map((s,i)=>'<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+
'<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'+
'</Relationships>';
const core='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
'<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '+
'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" '+
'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'+
'<dc:title>كشف درجات نور المنظم</dc:title><dc:creator>'+esc(data.meta.teacher||'منظّم تصدير نور')+'</dc:creator>'+
'<cp:lastModifiedBy>'+esc(data.meta.teacher||'منظّم تصدير نور')+'</cp:lastModifiedBy>'+
'<dcterms:created xsi:type="dcterms:W3CDTF">'+nowIso+'</dcterms:created>'+
'<dcterms:modified xsi:type="dcterms:W3CDTF">'+nowIso+'</dcterms:modified></cp:coreProperties>';
const files=[
{name:'[Content_Types].xml',data:contentTypes},
{name:'_rels/.rels',data:rootRels},
{name:'docProps/core.xml',data:core},
{name:'xl/workbook.xml',data:workbook},
{name:'xl/_rels/workbook.xml.rels',data:wbRels},
{name:'xl/styles.xml',data:STYLES},
...sheets.map((s,i)=>({name:'xl/worksheets/sheet'+(i+1)+'.xml',data:s.xml}))
];
return zipStore(files);
}
/* ---------- توليد الكشف المنظم PDF ----------
تُرسم كل صفحة على Canvas بدقة طباعة (A4 نحو 300dpi، عمودية
افتراضيًا أو أفقية باختيار المعلم) فيتشكل النص العربي سليمًا
بخطوط النظام، ثم تُضمّن الصفحات صور JPEG داخل PDF حقيقي
يُبنى محليًا دون أي مكتبة. */
function fmtNum(v){return v==null?'':String(Math.round(v*100)/100);}
function drawPdfPage(page,pageNo,pageCount,orientation){
const portrait=orientation!=='landscape';
const W=portrait?2480:3508,H=portrait?3508:2480; /* A4 عند 300dpi */
const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
const ctx=canvas.getContext('2d');
const TEAL='#0b4f4a',TEAL2='#0e6b62',GOLD='#b98a2f',CREAM='#faf6ec',
GOLD_SOFT='#f4e8cd',ALT='#f5f0df',LINE='#d8cba6',INK='#1c2b2a';
const FONT='Tahoma,"Segoe UI",Arial,sans-serif';
ctx.fillStyle=CREAM;ctx.fillRect(0,0,W,H);
/* شريط العنوان */
ctx.fillStyle=TEAL;ctx.fillRect(0,0,W,300);
ctx.fillStyle=GOLD;ctx.fillRect(0,300,W,14);
ctx.save();ctx.globalAlpha=0.16;ctx.fillStyle=GOLD;
ctx.font='bold 340px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';
ctx.fillText('ض',W-230,165);ctx.restore();
ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
let titleSize=76;
ctx.font='bold '+titleSize+'px '+FONT;
while(ctx.measureText(page.title).width>W-560&&titleSize>40){
titleSize-=4;ctx.font='bold '+titleSize+'px '+FONT;
}
ctx.fillStyle='#ffffff';
ctx.fillText(page.title,W/2,118);
let subSize=52;
ctx.font='bold '+subSize+'px '+FONT;
while(ctx.measureText(page.subtitle).width>W-320&&subSize>30){
subSize-=2;ctx.font='bold '+subSize+'px '+FONT;
}
ctx.fillStyle='#f4e8cd';
ctx.fillText(page.subtitle,W/2,222,W-240);
let metaSize=44;
ctx.font=metaSize+'px '+FONT;
while(ctx.measureText(page.metaLine).width>W-220&&metaSize>28){
metaSize-=2;ctx.font=metaSize+'px '+FONT;
}
ctx.fillStyle='#33413e';
ctx.fillText(page.metaLine,W/2,378,W-180);
/* الجدول: الأعمدة من اليمين */
const margin=portrait?90:110,tableW=W-margin*2,top=440;
const totalWeight=page.columns.reduce((a,c)=>a+c.weight,0);
const colX=[];let xCursor=W-margin;
for(const col of page.columns){
const w=tableW*col.weight/totalWeight;
xCursor-=w;colX.push({x:xCursor,w});
}
const headerH=portrait?196:118;
const availH=H-top-headerH-(portrait?270:250);
const rowH=Math.min(portrait?84:80,availH/Math.max(1,page.rows.length+(page.avgRow?1:0)));
const fontSize=Math.max(26,Math.min(portrait?46:44,rowH*(portrait?0.55:0.54)));
const drawCell=(ci,y,h,text,opts)=>{
const{x,w}=colX[ci];
ctx.fillStyle=opts.fill;ctx.fillRect(x,y,w,h);
ctx.strokeStyle=LINE;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
if(text===''||text==null)return;
ctx.fillStyle=opts.color||INK;
let size=opts.size||fontSize;
ctx.font=(opts.bold?'bold ':'')+size+'px '+FONT;
while(ctx.measureText(String(text)).width>w-36&&size>24){
size-=2;ctx.font=(opts.bold?'bold ':'')+size+'px '+FONT;
}
ctx.direction=opts.ltr?'ltr':'rtl';
if(opts.align==='right'){ctx.textAlign='right';ctx.fillText(text,x+w-26,y+h/2+2,w-44);}
else{ctx.textAlign='center';ctx.fillText(text,x+w/2,y+h/2+2,w-24);}
};
const wrapLines=(text,maxW,size,bold)=>{
ctx.font=(bold?'bold ':'')+size+'px '+FONT;
const words=String(text).split(' '),lines=[];let line='';
for(const word of words){
const trial=line?line+' '+word:word;
if(ctx.measureText(trial).width>maxW&&line){lines.push(line);line=word;}
else line=trial;
}
if(line)lines.push(line);
return lines;
};
page.columns.forEach((col,ci)=>{
const gold=col.gold;
const parts=col.label.split(' (');
if(portrait){
/* عناوين ملفوفة على أسطر بدل تصغيرها أو ضغطها أفقيًا */
drawCell(ci,top,headerH,'',{fill:gold?GOLD:TEAL2});
const{x,w}=colX[ci];
const maxPart=parts.length>1?'('+parts.slice(1).join(' ('):'';
let hs=42,lines=wrapLines(parts[0],w-30,hs,true);
while((lines.length+(maxPart?1:0)>4||
lines.some(l=>{ctx.font='bold '+hs+'px '+FONT;
return ctx.measureText(l).width>w-26;}))&&hs>26){
hs-=2;lines=wrapLines(parts[0],w-30,hs,true);
}
const lineH=hs*1.28,totalLines=lines.length+(maxPart?1:0);
let ly=top+headerH/2-(totalLines-1)*lineH/2;
ctx.fillStyle='#ffffff';ctx.textAlign='center';
for(const line of lines){
ctx.direction='rtl';ctx.font='bold '+hs+'px '+FONT;
ctx.fillText(line,x+w/2,ly,w-20);ly+=lineH;
}
if(maxPart){
ctx.direction='ltr';ctx.font='bold '+Math.max(30,hs-2)+'px '+FONT;
ctx.fillText(maxPart,x+w/2,ly,w-20);
}
}else if(parts.length>1){
drawCell(ci,top,headerH,'',{fill:gold?GOLD:TEAL2});
const{x,w}=colX[ci];
ctx.fillStyle='#ffffff';ctx.direction='rtl';ctx.textAlign='center';
let hs=42;ctx.font='bold '+hs+'px '+FONT;
while(ctx.measureText(parts[0]).width>w-28&&hs>24){hs-=2;ctx.font='bold '+hs+'px '+FONT;}
ctx.fillText(parts[0],x+w/2,top+40,w-24);
ctx.font='bold 38px '+FONT;ctx.direction='ltr';
ctx.fillText('('+parts.slice(1).join(' ('),x+w/2,top+88,w-24);
}else{
drawCell(ci,top,headerH,col.label,{fill:gold?GOLD:TEAL2,color:'#ffffff',bold:true,size:42});
}
});
page.rows.forEach((row,ri)=>{
const y=top+headerH+ri*rowH,fill=ri%2?ALT:'#ffffff';
row.forEach((text,ci)=>{
const col=page.columns[ci];
drawCell(ci,y,rowH,text,{fill:col.gold?'#e3efec':fill,
align:col.align,bold:!!col.gold,ltr:/^[\d.\s]+$/.test(String(text))});
});
});
let tableBottom=top+headerH+page.rows.length*rowH;
if(page.avgRow){
const y=tableBottom;
page.avgRow.forEach((text,ci)=>{
drawCell(ci,y,rowH,text,{fill:GOLD_SOFT,bold:true,
align:page.columns[ci].align,ltr:/^[\d.\s—]+$/.test(String(text))});
});
tableBottom+=rowH;
}
/* ملحوظة وتذييل */
ctx.direction='rtl';ctx.textAlign='center';ctx.fillStyle='#5a6b68';
ctx.font='36px '+FONT;
const words=page.note.split(' ');let line='',lineY=tableBottom+58;
for(const word of words){
const trial=line?line+' '+word:word;
if(ctx.measureText(trial).width>tableW-80&&line){
ctx.fillText(line,W/2,lineY);line=word;lineY+=50;
}else line=trial;
}
if(line)ctx.fillText(line,W/2,lineY);
ctx.font='36px '+FONT;ctx.fillStyle='#7a5c14';
ctx.fillText(page.footerLabel+' — صفحة '+pageNo+' من '+pageCount,W/2,H-62);
return canvas;
}
function canvasJpeg(canvas){
return new Promise((resolve,reject)=>{
if(canvas.toBlob){
canvas.toBlob(blob=>{
if(!blob){reject(new Error('jpeg'));return;}
blob.arrayBuffer().then(b=>resolve(new Uint8Array(b)),reject);
},'image/jpeg',0.92);
}else{
try{
const b64=canvas.toDataURL('image/jpeg',0.92).split(',')[1];
const bin=atob(b64),out=new Uint8Array(bin.length);
for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);
resolve(out);
}catch(e){reject(e);}
}
});
}
async function buildPdf(data,orientation){
const orient=orientation==='landscape'?'landscape':'portrait';
const portrait=orient==='portrait';
const hasFinal=data.hasFinal;
const metaParts=[];
if(data.meta.school)metaParts.push('المدرسة: '+data.meta.school);
if(data.meta.semester)metaParts.push(data.meta.semester);
if(data.meta.exportStamp)metaParts.push('تاريخ التصدير: '+data.meta.exportStamp);
if(data.meta.teacher)metaParts.push('المعلم: '+data.meta.teacher);
const pages=[];
/* صفحة الملخص */
const summaryCols=portrait?[
{label:'الصف / الشعبة',weight:3,align:'right'},
{label:'عدد الطلبة',weight:1.3},
{label:'متوسط التقويم المستمر ('+data.contMax+')',weight:2.4},
{label:'أعلى درجة ('+data.contMax+')',weight:1.5},
{label:'أدنى درجة ('+data.contMax+')',weight:1.5},
...(hasFinal?[{label:'حالة الامتحان النهائي',weight:2.2}]:[])]:[
{label:'الصف / الشعبة',weight:3,align:'right'},
{label:'عدد الطلبة',weight:1.4},
{label:'متوسط التقويم المستمر ('+data.contMax+')',weight:2.6},
{label:'أعلى درجة ('+data.contMax+')',weight:1.7},
{label:'أدنى درجة ('+data.contMax+')',weight:1.7},
...(hasFinal?[{label:'حالة الامتحان النهائي',weight:2.4}]:[])];
const finalStatus=g=>g.finalRecorded===0?'لم يُرصد بعد':
g.finalRecorded<g.count?'مُرصد جزئيًا ('+g.finalRecorded+' من '+g.count+')':'مُرصد';
const allConts=data.groups.flatMap(g=>g.students.map(s=>s.cont)).filter(v=>v!=null);
pages.push({
title:'ملخص كشف درجات '+(data.meta.subject||'نور'),
subtitle:[data.meta.school&&('المدرسة: '+data.meta.school),
data.meta.subject&&('المادة: '+data.meta.subject)].filter(Boolean).join('   |   ')||'كشف درجات نور المنظم',
metaLine:[...metaParts,'مجموع الطلبة: '+data.totalStudents].join('   |   '),
columns:summaryCols,
rows:data.groups.map(g=>[g.label,String(g.count),g.avgCont.toFixed(2),
fmtNum(g.maxCont),fmtNum(g.minCont),...(hasFinal?[finalStatus(g)]:[])]),
avgRow:['المجموع',String(data.totalStudents),
allConts.length?(allConts.reduce((a,v)=>a+v,0)/allConts.length).toFixed(2):'—',
allConts.length?fmtNum(Math.max(...allConts)):'—',
allConts.length?fmtNum(Math.min(...allConts)):'—',
...(hasFinal?[data.finalRecorded===0?'لم يُرصد بعد':
data.finalRecorded<data.totalStudents?'مُرصد جزئيًا':'مُرصد']:[])],
note:'حُذف الرقم المدني وعمودا الصف والشعبة من كشوف الطلبة اختصارًا للمساحة وحماية للبيانات. كل صفحة شعبة على A4 واحدة '+(portrait?'عمودية':'أفقية')+' تضم كل طلبتها.'+
(data.weighted?' قيم التقويم المستمر كما في التصدير دون إعادة حسابها جمعًا لاختلاف الأوزان.':''),
footerLabel:'ملخص'});
/* صفحة لكل شعبة */
for(const group of data.groups){
/* عمودي: اسم الطالب الأوسع وأعمدة أدوات أضيق بعناوين ملفوفة */
const columns=portrait?[
{label:'م',weight:0.5},
{label:'اسم الطالب',weight:data.tools.length<=6?4:3.8,align:'right'},
...data.tools.map(t=>({label:t.name+' ('+t.max+')',
weight:data.tools.length<=6?0.95:data.tools.length<=8?0.9:0.82})),
{label:'مجموع التقويم المستمر ('+data.contMax+')',weight:1.4,gold:true},
...(hasFinal?[
{label:'الامتحان النهائي'+(data.finalMax!=null?' ('+data.finalMax+')':''),weight:1.25,gold:true},
{label:'المجموع الكلي'+(data.totalMax!=null?' ('+data.totalMax+')':''),weight:1.25,gold:true}]:[])]:[
{label:'م',weight:0.55},
{label:'اسم الطالب',weight:3.2,align:'right'},
...data.tools.map(t=>({label:t.name+' ('+t.max+')',weight:1.3})),
{label:'مجموع التقويم المستمر ('+data.contMax+')',weight:1.7,gold:true},
...(hasFinal?[
{label:'الامتحان النهائي'+(data.finalMax!=null?' ('+data.finalMax+')':''),weight:1.5,gold:true},
{label:'المجموع الكلي'+(data.totalMax!=null?' ('+data.totalMax+')':''),weight:1.5,gold:true}]:[])];
const avgOf=vals=>{
const nums=vals.filter(v=>v!=null);
return nums.length?(nums.reduce((a,v)=>a+v,0)/nums.length).toFixed(2):'—';
};
const avgRow=['المتوسط','',
...data.tools.map((t,ti)=>avgOf(group.students.map(s=>s.tools[ti]))),
avgOf(group.students.map(s=>s.cont)),
...(hasFinal?[avgOf(group.students.map(s=>s.final)),
avgOf(group.students.map(s=>s.final!=null&&s.cont!=null?s.cont+s.final:null))]:[])];
let note='';
if(data.weighted)note+='ملحوظة أوزان: مجموع عظمى الأدوات ('+data.toolsMaxSum+') لا يساوي عظمى التقويم المستمر ('+
data.contMax+')، فأُبقيت قيم المستمر كما في تصدير نور دون إعادة حسابها جمعًا. ';
if(!hasFinal)note+='لا عمود امتحان نهائي في تصدير نور، فالكشف بمجموع التقويم المستمر فقط.';
else if(group.finalRecorded===0)note+='عمود الامتحان النهائي فارغ لأنه لم يُرصد بعد في تصدير نور.';
else if(group.finalRecorded<group.count)note+='خلايا الامتحان النهائي الفارغة لم تُرصد بعد.';
pages.push({
title:data.meta.formTitle||('كشف درجات '+(data.meta.subject||'')),
subtitle:['المادة: '+(data.meta.subject||'—'),
group.grade&&('الصف: '+group.grade),
/^شعبة/.test(group.section)?group.section:'الشعبة: '+group.section].filter(Boolean).join('   |   '),
metaLine:[...metaParts,'عدد الطلبة: '+group.count].join('   |   '),
columns,
rows:group.students.map((s,i)=>[String(i+1),s.name,
...s.tools.map(fmtNum),fmtNum(s.cont),
...(hasFinal?[fmtNum(s.final),
s.final!=null&&s.cont!=null?fmtNum(s.cont+s.final):'']:[])]),
avgRow,note,footerLabel:group.label});
}
return pdfFromPages(pages,orient);
}
async function pdfFromPages(pages,orientation){
const orient=orientation==='landscape'?'landscape':'portrait';
const images=[];
for(let i=0;i<pages.length;i++)
images.push(await canvasJpeg(drawPdfPage(pages[i],i+1,pages.length,orient)));
return pdfFromImages(images,orient);
}
/* تجميع PDF من صور JPEG صفحات A4: كتالوج وصفحات وصور، يستخدمه
الكشف المنظم وتقرير التحليلات وبطاقات تقدم الطالب معًا. */
async function pdfFromImages(images,orientation){
const orient=orientation==='landscape'?'landscape':'portrait';
const portrait=orient==='portrait';
const PW=portrait?595.28:841.89,PH=portrait?841.89:595.28;
const objects=[]; /* {body:Uint8Array} بترتيب أرقام الكائنات من 1 */
const encS=s=>enc.encode(s);
const pageObjNums=images.map((_,i)=>3+i*3);
objects[0]=encS('<< /Type /Catalog /Pages 2 0 R >>');
objects[1]=encS('<< /Type /Pages /Count '+images.length+' /Kids ['+
pageObjNums.map(n=>n+' 0 R').join(' ')+'] >>');
images.forEach((_,i)=>{
const pageNum=3+i*3,contentNum=pageNum+1,imageNum=pageNum+2;
objects[pageNum-1]=encS('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] '+
'/Resources << /XObject << /Im0 '+imageNum+' 0 R >> >> /Contents '+contentNum+' 0 R >>');
const content='q '+PW+' 0 0 '+PH+' 0 0 cm /Im0 Do Q';
objects[contentNum-1]=encS('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
const head=encS('<< /Type /XObject /Subtype /Image /Width '+(portrait?2480:3508)+
' /Height '+(portrait?3508:2480)+' '+
'/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+
images[i].length+' >>\nstream\n');
const tail=encS('\nendstream');
const body=new Uint8Array(head.length+images[i].length+tail.length);
body.set(head,0);body.set(images[i],head.length);body.set(tail,head.length+images[i].length);
objects[imageNum-1]=body;
});
const chunks=[encS('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')];
let offset=chunks[0].length;
const offsets=[];
objects.forEach((body,i)=>{
offsets[i]=offset;
const head=encS((i+1)+' 0 obj\n'),tail=encS('\nendobj\n');
chunks.push(head,body,tail);
offset+=head.length+body.length+tail.length;
});
let xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
for(const off of offsets)xref+=String(off).padStart(10,'0')+' 00000 n \n';
xref+='trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+offset+'\n%%EOF\n';
chunks.push(encS(xref));
const out=new Uint8Array(chunks.reduce((a,c)=>a+c.length,0));
let p=0;for(const c of chunks){out.set(c,p);p+=c.length;}
return out;
}
/* تحليلات الدرجات من بيانات التصدير نفسها، دون رقم مدني ودون أي
استنتاج تحسّن من لقطة واحدة. النسبة للمتعثرين من التقويم المستمر،
أو من المجموع الكلي متى رُصد النهائي للطالب واكتملت عظماه. */
function analyzeGrades(data,thresholdPct){
let threshold=Number(thresholdPct);
if(!Number.isFinite(threshold))threshold=50;
threshold=Math.max(0,Math.min(100,threshold));
const avg=vals=>{
const nums=vals.filter(v=>v!=null&&Number.isFinite(v));
return nums.length?nums.reduce((a,v)=>a+v,0)/nums.length:null;
};
const pct=(v,max)=>v==null||!max?null:v/max*100;
const allStudents=[];
data.groups.forEach(g=>g.students.forEach(st=>allStudents.push({group:g,student:st})));
const toolStats=data.tools.map((tool,ti)=>{
const vals=allStudents.map(x=>x.student.tools[ti]);
const recorded=vals.filter(v=>v!=null).length;
const average=avg(vals);
return {name:tool.name,max:tool.max,average,pct:pct(average,tool.max),
recorded,missing:vals.length-recorded,
byGroup:data.groups.map(g=>{
const gv=g.students.map(st=>st.tools[ti]);
const ga=avg(gv);
return {label:g.label,average:ga,pct:pct(ga,tool.max),
recorded:gv.filter(v=>v!=null).length,
missing:gv.filter(v=>v==null).length};
})};
});
const groupStats=data.groups.map(g=>{
const contAvg=avg(g.students.map(st=>st.cont));
const finalAvg=data.hasFinal?avg(g.students.map(st=>st.final)):null;
const totalAvg=data.hasFinal?avg(g.students.map(st=>
st.cont!=null&&st.final!=null?st.cont+st.final:null)):null;
return {label:g.label,count:g.count,contAvg,contPct:pct(contAvg,data.contMax),
finalAvg,finalPct:pct(finalAvg,data.finalMax),
totalAvg,totalPct:pct(totalAvg,data.totalMax),
finalRecorded:g.finalRecorded};
});
const overallContAvg=avg(allStudents.map(x=>x.student.cont));
const struggling=[],missing=[];
allStudents.forEach(({group,student})=>{
const useTotal=data.hasFinal&&student.final!=null&&student.cont!=null&&data.totalMax;
const score=useTotal?student.cont+student.final:student.cont;
const max=useTotal?data.totalMax:data.contMax;
const scorePct=pct(score,max);
const missingTools=data.tools.filter((tool,ti)=>student.tools[ti]==null)
.map(tool=>tool.name);
const finalMissing=data.hasFinal&&group.finalRecorded>0&&student.final==null;
if(scorePct!=null&&scorePct<threshold)
struggling.push({name:student.name,group:group.label,score,max,pct:scorePct,
basis:useTotal?'المجموع الكلي':'التقويم المستمر',
missing:missingTools.length+(finalMissing?1:0)});
const missingParts=missingTools.slice();
if(student.cont==null)missingParts.push('التقويم المستمر');
if(finalMissing)missingParts.push('الامتحان النهائي');
if(missingParts.length)
missing.push({name:student.name,group:group.label,parts:missingParts});
});
struggling.sort((a,b)=>a.pct-b.pct||a.name.localeCompare(b.name,'ar'));
missing.sort((a,b)=>a.group.localeCompare(b.group,'ar',{numeric:true})||
a.name.localeCompare(b.name,'ar'));
return {threshold,toolStats,groupStats,struggling,missing,
overallContAvg,overallContPct:pct(overallContAvg,data.contMax),
totalStudents:data.totalStudents,groups:data.groups.length};
}
/* كاشف شذوذ الدرجات: تنبيهات ملوّنة قبل اعتماد الكشف لا بعده.
الأحمر خطأ قطعي (فوق العظمى أو سالب) ويمنع التنزيل حتى يُعلَّم
«راجعتها»؛ البرتقالي والأصفر للمراجعة ولا يمنعان شيئًا. */
function detectAnomalies(data){
const out=[];
const f=v=>String(Math.round(v*100)/100);
data.groups.forEach(g=>g.students.forEach(st=>{
const pcts=[];
data.tools.forEach((tool,ti)=>{
const v=st.tools[ti];
if(v==null)return;
if(v<0||v>tool.max)out.push({level:'red',key:'over|'+g.label+'|'+st.name+'|'+tool.name,
text:st.name+' ('+g.label+'): '+tool.name+' = '+f(v)+' خارج 0–'+f(tool.max)+'.'});
else if(tool.max)pcts.push({name:tool.name,pct:v/tool.max*100,value:v});
});
if(st.cont!=null&&(st.cont<0||st.cont>data.contMax))
out.push({level:'red',key:'cont|'+g.label+'|'+st.name,
text:st.name+' ('+g.label+'): التقويم المستمر = '+f(st.cont)+
' خارج 0–'+f(data.contMax)+'.'});
if(data.hasFinal&&st.final!=null&&data.finalMax&&
(st.final<0||st.final>data.finalMax))
out.push({level:'red',key:'final|'+g.label+'|'+st.name,
text:st.name+' ('+g.label+'): الامتحان النهائي = '+f(st.final)+
' خارج 0–'+f(data.finalMax)+'.'});
const zeros=pcts.filter(x=>x.value===0);
const others=pcts.filter(x=>x.value>0);
if(zeros.length&&others.length){
const avg=others.reduce((a,x)=>a+x.pct,0)/others.length;
if(avg>=80)zeros.forEach(z=>out.push({level:'orange',
key:'zero|'+g.label+'|'+st.name+'|'+z.name,
text:st.name+' ('+g.label+'): صفر مفاجئ في '+z.name+
' ومتوسط بقية أدواته '+Math.round(avg)+'%.'}));
}
if(pcts.length>1){
const lo=Math.min.apply(null,pcts.map(x=>x.pct));
const hi=Math.max.apply(null,pcts.map(x=>x.pct));
if(hi-lo>=60)out.push({level:'orange',key:'gap|'+g.label+'|'+st.name,
text:st.name+' ('+g.label+'): فرق كبير بين أدواته ('+
Math.round(lo)+'%–'+Math.round(hi)+'%).'});
}
const recorded=data.tools.filter((t,ti)=>st.tools[ti]!=null);
if(st.cont!=null&&recorded.length===data.tools.length&&data.tools.length){
const sum=st.tools.reduce((a,v)=>a+v,0);
if(Math.abs(sum-st.cont)>0.51)out.push({level:'orange',
key:'sum|'+g.label+'|'+st.name,
text:st.name+' ('+g.label+'): مجموع الأدوات '+f(sum)+
' لا يطابق التقويم المستمر '+f(st.cont)+'.'});
}
const missing=data.tools.filter((t,ti)=>st.tools[ti]==null).map(t=>t.name);
if(missing.length)out.push({level:'yellow',key:'miss|'+g.label+'|'+st.name,
text:st.name+' ('+g.label+'): فراغ/شرطة في '+missing.join('، ')+
' — تأكد أنها لم تُرصد بعد قصدًا.'});
}));
const rank={red:0,orange:1,yellow:2};
out.sort((a,b)=>rank[a.level]-rank[b.level]||a.text.localeCompare(b.text,'ar'));
return out;
}
async function buildAnalyticsPdf(data,thresholdPct,orientation){
const orient=orientation==='landscape'?'landscape':'portrait';
const portrait=orient==='portrait';
const a=analyzeGrades(data,thresholdPct);
const f2=v=>v==null?'—':(Math.round(v*100)/100).toFixed(2);
const fp=v=>v==null?'—':(Math.round(v*10)/10).toFixed(1)+'%';
const metaParts=[];
if(data.meta.school)metaParts.push('المدرسة: '+data.meta.school);
if(data.meta.semester)metaParts.push(data.meta.semester);
if(data.meta.exportStamp)metaParts.push('تاريخ التصدير: '+data.meta.exportStamp);
if(data.meta.teacher)metaParts.push('المعلم: '+data.meta.teacher);
metaParts.push('عتبة التعثر: أقل من '+a.threshold+'%');
const subtitle=['المادة: '+(data.meta.subject||'—'),
'الطلبة: '+data.totalStudents,'الشعب: '+data.groups.length].join('   |   ');
const pages=[];
const chunk=(rows,size)=>{const out=[];for(let i=0;i<rows.length;i+=size)out.push(rows.slice(i,i+size));return out.length?out:[[]];};
const perPage=portrait?36:26;
pages.push({
title:'تقرير تحليلات درجات '+(data.meta.subject||'نور'),
subtitle,metaLine:metaParts.join('   |   '),
columns:[
{label:'أداة التقويم',weight:3,align:'right'},
{label:'الدرجة العظمى',weight:1.3},
{label:'المتوسط',weight:1.3},
{label:'متوسط النسبة',weight:1.5},
{label:'مرصودة',weight:1.1},
{label:'غير مرصودة',weight:1.3}],
rows:a.toolStats.map(t=>[t.name,fmtNum(t.max),f2(t.average),fp(t.pct),
String(t.recorded),String(t.missing)]),
avgRow:['التقويم المستمر',fmtNum(data.contMax),f2(a.overallContAvg),
fp(a.overallContPct),'',''],
note:'المتوسطات من الدرجات المرصودة فقط؛ الشرطة والفراغ لا يدخلان في المتوسط. لا يتضمن التقرير الرقم المدني.',
footerLabel:'متوسطات الأدوات'});
const groupToolRows=[];
a.toolStats.forEach(t=>t.byGroup.forEach(g=>groupToolRows.push([
t.name,g.label,f2(g.average),fp(g.pct),String(g.recorded),String(g.missing)])));
chunk(groupToolRows,perPage).forEach((rows,i,all)=>pages.push({
title:'متوسط كل أداة في كل شعبة'+(all.length>1?' ('+(i+1)+' من '+all.length+')':''),
subtitle,metaLine:metaParts.join('   |   '),
columns:[
{label:'أداة التقويم',weight:2.7,align:'right'},
{label:'الصف / الشعبة',weight:2.4,align:'right'},
{label:'المتوسط',weight:1.2},
{label:'النسبة',weight:1.2},
{label:'مرصودة',weight:1},
{label:'غير مرصودة',weight:1.2}],
rows:rows.length?rows:[['لا أدوات','','','','','']],
note:'تُحسب النسبة من الدرجة العظمى للأداة، والمتوسط من القيم المرصودة فقط.',
footerLabel:'الأدوات والشعب'}));
pages.push({
title:'متوسطات الشعب',
subtitle,metaLine:metaParts.join('   |   '),
columns:[
{label:'الصف / الشعبة',weight:3,align:'right'},
{label:'عدد الطلبة',weight:1.2},
{label:'متوسط المستمر',weight:1.6},
{label:'نسبة المستمر',weight:1.5},
...(data.hasFinal?[
{label:'متوسط النهائي',weight:1.5},
{label:'متوسط المجموع',weight:1.5}]:[])],
rows:a.groupStats.map(g=>[g.label,String(g.count),f2(g.contAvg),fp(g.contPct),
...(data.hasFinal?[f2(g.finalAvg),f2(g.totalAvg)]:[])]),
note:data.hasFinal?'متوسط النهائي والمجموع من الطلبة المرصودة درجاتهم فقط.':
'لا امتحان نهائي في هذا التصدير.',
footerLabel:'متوسطات الشعب'});
chunk(a.struggling,perPage).forEach((rows,i,all)=>pages.push({
title:'الطلبة دون عتبة '+a.threshold+'%'+(all.length>1?' ('+(i+1)+' من '+all.length+')':''),
subtitle,metaLine:metaParts.join('   |   '),
columns:[
{label:'اسم الطالب',weight:3.4,align:'right'},
{label:'الصف / الشعبة',weight:2.2,align:'right'},
{label:'الدرجة',weight:1.3},
{label:'النسبة',weight:1.2},
{label:'أساس الحساب',weight:1.8},
{label:'نواقص',weight:1}],
rows:rows.length?rows.map(x=>[x.name,x.group,fmtNum(x.score)+' / '+fmtNum(x.max),
fp(x.pct),x.basis,String(x.missing)]):[['لا طالب دون العتبة','','','','','']],
note:'الأساس هو المجموع الكلي متى رُصد النهائي للطالب، وإلا التقويم المستمر. راجع النواقص قبل الحكم النهائي على التعثر.',
footerLabel:'المتعثرون'}));
chunk(a.missing,perPage).forEach((rows,i,all)=>pages.push({
title:'طلبة تنقصهم درجات'+(all.length>1?' ('+(i+1)+' من '+all.length+')':''),
subtitle,metaLine:metaParts.join('   |   '),
columns:[
{label:'اسم الطالب',weight:3.2,align:'right'},
{label:'الصف / الشعبة',weight:2.2,align:'right'},
{label:'الدرجات الناقصة',weight:4.6,align:'right'}],
rows:rows.length?rows.map(x=>[x.name,x.group,x.parts.join('، ')]):
[['لا درجات ناقصة في الأدوات والمستمر','','']],
note:'لا يُعد الامتحان النهائي ناقصًا لطالب إلا إذا بدأ رصده في شعبته؛ فالصفر قبل الرصد يعني لم يُرصد بعد.',
footerLabel:'الدرجات الناقصة'}));
return pdfFromPages(pages,orient);
}
/* بطاقات تقدم الطالب: نموذج واحد من بيانات التصدير نفسها يغذّي
المعاينة في الصفحة واللوحة ورسم البطاقة PDF وPNG، دون رقم مدني
أبدًا. الشرطة والفراغ «لم تُرصد بعد» ولا يدخلان نقاط القوة أو
ما يحتاج إلى تحسين، فلا يُحكم على الطالب بدرجة غير مرصودة. */
function cardPct(v,max){
return v==null||!max?null:Math.max(0,Math.min(100,v/max*100));
}
/* محرك تحليل بطاقة تقدم الطالب (1.3.6): وصف وتحليل محلي بالقواعد
مبني على المادة وكل أداة ودرجتها ونسبتها وفجوتها عن العظمى، حتى
لا تتكرر عبارات نقاط القوة والتحسين عند أغلب الطلبة رغم اختلاف
درجاتهم. خرائط المهارات تغطي مواد التعليم الأساسي ومواد الصفوف
10-12 (فيزياء وكيمياء وأحياء وبيئة ورياضيات أساسية ومتقدمة وتاريخ
وجغرافيا وتقنياتها وهذا وطني واقتصاد وإدارة أعمال ولغات أجنبية
وغيرها)، فلكل أداة مهارة من صلب مادتها بحسب نوع الأداة كما وردت
في ملف التصدير دون افتراض أدوات أو أوزان ثابتة، ولكل مادة معروفة
مهارة افتراضية إن جاء اسم الأداة غامضًا، وبديل عام يشتق المهارة
والخطوة من اسم الأداة نفسها لأي مادة أو أداة مجهولة. ولكل نطاق
نسبة صياغات متعددة تُختار
حتميًا ببذرة من اسم الطالب والأداة والنسبة، فيحصل طالبان بدرجات
مختلفة على نصين مختلفين غالبًا، ويبقى نص الطالب نفسه ثابتًا عند
إعادة توليد بطاقته. الشرطة والفراغ «لم تُرصد بعد» لا يدخلان
التحليل أبدًا. */
function cardKey(s){
return norm(s).toLowerCase()
.replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
.replace(/ؤ/g,'و').replace(/ئ/g,'ي');
}
function cardHash(s){
let h=2166136261;
const str=String(s);
for(let i=0;i<str.length;i++){
h^=str.charCodeAt(i);
h=Math.imul(h,16777619);
}
return h>>>0;
}
function cardPick(list,seed){
return list[cardHash(seed)%list.length];
}
function cardFill(tpl,map){
return String(tpl).replace(/\{(\w+)\}/g,(m,k)=>
map[k]!=null?String(map[k]):m);
}
/* بنك المهارات: [النوع، المهارة، سبب محتمل حذر الصياغة، خطوة عملية
محددة، تحدٍّ إثرائي لمن أبدع] */
const CARD_SKILL_BOOK={
ar_homework:['homework','الالتزام بالمتابعة اليومية وإنجاز الواجب في وقته',
'قد يعود ذلك إلى تأجيل الواجب إلى آخر اليوم أو نسيان تدوينه',
'تخصيص وقت ثابت قصير للواجب بعد المدرسة ومراجعة دفتر الواجبات قبل النوم',
'واجب إثرائي أسبوعي: كتابة فقرة قصيرة من إنشائه حول درس الأسبوع'],
ar_oral:['oral','التحدث والإلقاء بثقة أمام الزملاء',
'قد يعود ذلك إلى التردد أو قلة التدرب على الإلقاء بصوت مرتفع',
'قراءة فقرة بصوت مرتفع دقيقتين يوميًا ثم إعادة سردها بأسلوبه الخاص',
'تقديم عرض قصير أمام الصف أو تسجيل مقطع صوتي لقراءة معبّرة'],
ar_memorize:['memorize','الحفظ والاستظهار الدقيق للنصوص',
'قد يعود ذلك إلى محاولة حفظ النص دفعة واحدة دون تقسيم أو مراجعة متباعدة',
'تقسيم النص إلى أجزاء صغيرة وتسميع كل جزء في يومه ثم مراجعته بعد يومين',
'حفظ نص إضافي قصير وتسميعه بطلاقة أمام الصف'],
ar_test:['test','الفهم والاستيعاب وتطبيق القواعد في الاختبار',
'قد يعود ذلك إلى التسرع في قراءة السؤال أو تأجيل المراجعة إلى ما قبل الاختبار',
'مراجعة درس اليوم بأسئلة قصيرة، والتدرب على قراءة السؤال كاملًا قبل الشروع في الإجابة',
'حل أسئلة إثرائية من مستوى أعلى في القواعد والفهم القرائي'],
ar_writing:['writing','الكتابة وتنظيم الأفكار وسلامة الإملاء والخط',
'قد يعود ذلك إلى البدء بالكتابة دون تخطيط للأفكار أو إهمال المراجعة بعد الانتهاء',
'كتابة خمسة أسطر أسبوعيًا بعد رسم خريطة أفكار بسيطة، ثم مراجعة الإملاء والخط',
'كتابة قصة قصيرة أو رسالة وعرضها في ركن الصف'],
ar_reading:['reading','القراءة الجهرية وفهم المقروء',
'قد يعود ذلك إلى قلة القراءة اليومية أو التوقف الطويل عند الكلمات الصعبة',
'قراءة صفحة يوميًا بصوت مرتفع مع تلخيص ما فهمه في سطرين',
'قراءة قصة أطول وتقديم ملخصها للصف'],
ar_spelling:['writing','الإملاء وضبط رسم الكلمات',
'قد يعود ذلك إلى الاعتماد على النطق دون ملاحظة رسم الكلمة ومواضع الحروف',
'إملاء قصير مرتين أسبوعيًا مع تصحيح ذاتي وكتابة الكلمة الخاطئة ثلاث مرات',
'المشاركة في مسابقة إملائية صفية أو إملاء فقرة من نص خارجي'],
ar_grammar:['test','تطبيق القواعد النحوية والصرفية على النصوص',
'قد يعود ذلك إلى حفظ القاعدة دون تدريب كافٍ على أمثلة متنوعة',
'حل تدريب قصير على قاعدة الأسبوع بأمثلة مأخوذة من النصوص المقروءة',
'إعراب جمل مختارة أو صياغة أمثلة جديدة على القاعدة'],
ar_listening:['listening','الاستماع وفهم المسموع والتقاط الفكرة الرئيسة',
'قد يعود ذلك إلى تشتت الانتباه أثناء الاستماع أو صعوبة تتبع تسلسل الأفكار',
'الاستماع إلى نص قصير ثم إعادة أهم ما سمعه في جملتين',
'تلخيص مقطع مسموع أطول ومناقشته مع الزملاء'],
en_test:['test','فهم المفردات والقواعد وتطبيقها في الاختبار',
'قد يعود ذلك إلى مراجعة المفردات منفردة دون استخدامها في جمل',
'مراجعة كلمات الأسبوع داخل جمل من إنشائه وحل تدريب قصير قبل الاختبار',
'حل تدريبات قراءة وقواعد من مستوى أعلى'],
en_oral:['oral','التحدث والعرض باللغة الإنجليزية بثقة',
'قد يعود ذلك إلى الخجل من النطق أو قلة التدرب على الجمل بصوت مرتفع',
'التدرب على تقديم نفسه وجمل الدرس بصوت مرتفع دقائق يوميًا',
'تقديم عرض قصير بالإنجليزية أمام الصف'],
en_interaction:['oral','التفاعل والمشاركة والحوار داخل الصف',
'قد يعود ذلك إلى التردد في رفع اليد أو الخوف من الخطأ في النطق',
'المشاركة بجملة واحدة على الأقل في كل حصة وترديد عبارات الدرس مع زميل',
'قيادة حوار قصير مع زميل أمام الصف'],
en_reading:['reading','القراءة بالإنجليزية وفهم المقروء',
'قد يعود ذلك إلى التوقف الطويل عند الكلمات الجديدة دون تخمين معناها من السياق',
'قراءة فقرة قصيرة يوميًا وتخمين معنى الكلمات الجديدة من السياق قبل البحث عنها',
'قراءة قصة إنجليزية مبسطة وتلخيصها في جمل قصيرة'],
en_writing:['writing','الكتابة بالإنجليزية وتنظيم الجمل والأفكار',
'قد يعود ذلك إلى ترجمة الأفكار حرفيًا أو إهمال ترتيب الجملة وعلامات الترقيم',
'كتابة ثلاث جمل يوميًا عن يومه ومراجعة ترتيب الكلمات وعلامات الترقيم',
'كتابة فقرة أو رسالة قصيرة بالإنجليزية'],
en_grammar:['test','إتقان القواعد والمفردات الإنجليزية',
'قد يعود ذلك إلى حفظ الكلمات منفردة دون ربطها بقاعدة أو سياق',
'ربط كل كلمة جديدة بجملة، وحل تدريب قصير على قاعدة الأسبوع',
'تكوين جمل متنوعة على القاعدة وتصحيح جمل خاطئة'],
en_spelling:['writing','الإملاء الإنجليزي وضبط رسم الكلمات',
'قد يعود ذلك إلى اختلاف نطق الكلمة عن رسمها في الإنجليزية',
'إملاء قصير أسبوعيًا مع كتابة الكلمات الخاطئة في جمل من إنشائه',
'المشاركة في مسابقة تهجئة صفية'],
en_listening:['listening','الاستماع بالإنجليزية وفهم المسموع',
'قد يعود ذلك إلى صعوبة تمييز الأصوات المتقاربة أو سرعة النص المسموع',
'الاستماع إلى مقطع قصير مرتين وكتابة الكلمات التي التقطها',
'تلخيص مقطع مسموع أطول بالإنجليزية'],
math_test:['test','فهم المفاهيم الرياضية وتطبيقها في حل المسائل',
'قد يعود ذلك إلى التسرع في الحساب أو تخطي خطوات الحل الوسيطة',
'حل مسائل قصيرة يوميًا مع كتابة الخطوات والتحقق من معقولية الناتج',
'مسائل تفكير ومسائل لفظية من مستوى أعلى'],
math_practical:['practical','التطبيق العملي واستخدام الأدوات الهندسية والقياس بدقة',
'قد يعود ذلك إلى قلة التدرب على استخدام الأدوات الهندسية بدقة',
'تدريب قصير على القياس والرسم بالأدوات مرة أسبوعيًا',
'مشروع قياس أو مجسّم هندسي من صنعه'],
math_mental:['test','الحساب الذهني وسرعة إجراء العمليات ودقتها',
'قد يعود ذلك إلى ضعف استرجاع حقائق الضرب والقسمة بسرعة',
'تدريب يومي قصير على جداول الضرب والعمليات ذهنيًا دون آلة حاسبة',
'تحدي حساب ذهني مع الزملاء'],
sci_test:['test','فهم المفاهيم العلمية وربطها بالظواهر اليومية',
'قد يعود ذلك إلى حفظ التعريفات دون ربطها بأمثلة من الحياة اليومية',
'ربط كل مفهوم جديد بمثال من الحياة اليومية ورسم مخطط بسيط له',
'بحث قصير أو عرض عن ظاهرة علمية يختارها'],
sci_practical:['practical','المهارات العملية والاستقصاء والتجريب وتدوين النتائج',
'قد يعود ذلك إلى ملاحظة التجربة دون تدوين خطواتها ونتيجتها',
'تدوين خطوات كل تجربة ونتيجتها في دفتر خاص ومراجعتها بعد الحصة',
'تجربة منزلية آمنة بسيطة وعرض نتيجتها على الصف'],
islamic_memorize:['memorize','حفظ النصوص الشرعية وتلاوتها بإتقان',
'قد يعود ذلك إلى الحفظ المتقطع دون مراجعة ما سبق حفظه',
'حفظ آيات قصيرة يوميًا مع مراجعة ما سبق وتسميعه على أحد أفراد الأسرة',
'حفظ سورة إضافية وتلاوتها أمام الصف'],
islamic_test:['test','فهم النصوص الشرعية والأحكام والقيم الإسلامية وتطبيقها',
'قد يعود ذلك إلى حفظ المعلومات دون ربطها بمواقف من حياته اليومية',
'ربط كل درس بموقف من حياته اليومية ومراجعة الدرس بأسئلة قصيرة',
'إعداد عرض قصير عن قيمة إسلامية وأثرها في حياته'],
social_map:['practical','قراءة الخرائط والرسوم واستخراج المعلومات منها',
'قد يعود ذلك إلى قلة التدرب على قراءة مفتاح الخريطة وعناصرها',
'التدرب على قراءة خريطة أو رسم بياني واستخراج ثلاث معلومات منه',
'رسم خريطة أو مخطط توضيحي لموضوع الدرس'],
social_test:['test','فهم الأحداث والمفاهيم الاجتماعية وربطها ببعضها',
'قد يعود ذلك إلى حفظ التواريخ والأسماء دون فهم تسلسل الأحداث وأسبابها',
'تلخيص كل درس في خريطة مفاهيم تربط الأحداث بأسبابها ونتائجها',
'بحث قصير عن معلم أو حدث تاريخي وعرضه على الصف'],
ict_practical:['practical','التطبيق العملي على الحاسوب وإنتاج الأعمال الرقمية',
'قد يعود ذلك إلى قلة الممارسة العملية خارج حصة المختبر',
'تطبيق مهارة الحصة على ملف تدريبي قصير مرة أسبوعيًا',
'إنتاج عرض تقديمي أو ملف رقمي من إبداعه'],
art_practical:['practical','التعبير الفني واستخدام الخامات والألوان بمهارة',
'قد يعود ذلك إلى التسرع في التنفيذ قبل التخطيط للعمل الفني',
'التخطيط للعمل برسم أولي بسيط قبل استخدام الخامات والألوان',
'إنتاج عمل فني حر وعرضه في معرض الصف'],
sport_practical:['practical','المهارات الحركية واللياقة والالتزام بقواعد اللعب',
'قد يعود ذلك إلى قلة التدرب على المهارة خارج حصة الرياضة',
'تدريب قصير منتظم على المهارة الحركية مع الالتزام بقواعد السلامة',
'المشاركة في نشاط رياضي مدرسي أو قيادة إحماء الصف'],
ar_project:['project','إنجاز مشروع أو بحث لغوي وتنظيمه وعرضه بلغة سليمة',
'قد يعود ذلك إلى البدء المتأخر في المشروع أو جمع المعلومات دون تنظيمها',
'تقسيم المشروع إلى مراحل قصيرة ومراجعة اللغة والإملاء قبل العرض',
'بحث لغوي حر أو مجلة صفية يعرضها على زملائه'],
ar_activity:['activity','المشاركة في الأنشطة اللغوية داخل الصف وتطبيق ما تعلمه',
'قد يعود ذلك إلى التردد في المشاركة أو التسرع في إنهاء النشاط دون مراجعة',
'المشاركة في نشاط لغوي واحد على الأقل في كل حصة ومراجعة الإجابة قبل التسليم',
'قيادة نشاط لغوي جماعي أو مسابقة لغوية صفية'],
en_homework:['homework','إنجاز واجبات اللغة الإنجليزية اليومية بدقة وانتظام',
'قد يعود ذلك إلى تأجيل الواجب أو حل التدريبات دون مراجعة المفردات والقواعد',
'حل واجب الإنجليزية في وقت ثابت ومراجعة كلمات الدرس داخل جمل قصيرة',
'واجب إثرائي أسبوعي: فقرة قصيرة بالإنجليزية عن موضوع يختاره'],
en_project:['project','إنجاز مشروع باللغة الإنجليزية وعرضه بثقة',
'قد يعود ذلك إلى تأجيل إعداد المشروع أو الاعتماد على الترجمة الحرفية',
'إعداد المشروع على مراحل وتدريب عرضه بصوت مرتفع قبل التقديم',
'مشروع أو عرض إنجليزي حر يقدمه أمام الصف'],
en_activity:['activity','المشاركة في أنشطة اللغة الإنجليزية داخل الصف',
'قد يعود ذلك إلى الخجل من استخدام الإنجليزية أمام الزملاء',
'استخدام جملة إنجليزية واحدة على الأقل في كل نشاط صفي',
'قيادة نشاط أو لعبة لغوية بالإنجليزية مع زملائه'],
math_homework:['homework','حل التدريبات الرياضية اليومية بدقة وانتظام',
'قد يعود ذلك إلى تأجيل التدريبات أو حلها دون مراجعة خطوات الحل',
'حل تدريبات قصيرة يوميًا مع كتابة خطوات الحل والتحقق من الناتج',
'مسائل إثرائية لفظية أو ألغاز رياضية أسبوعية'],
math_problem:['test','حل المسائل الرياضية واختيار الإستراتيجية المناسبة لها',
'قد يعود ذلك إلى البدء بالحساب قبل فهم معطيات المسألة والمطلوب منها',
'قراءة المسألة وتحديد المعطيات والمطلوب قبل الحل ثم التحقق من معقولية الناتج',
'مسائل متعددة الخطوات أو مسائل تفكير من مستوى أعلى'],
math_operations:['test','إجراء العمليات الحسابية بدقة وسرعة مناسبة',
'قد يعود ذلك إلى أخطاء متكررة في خطوات العملية أو ضعف حقائق العمليات الأساسية',
'تدريب قصير منتظم على العمليات مع مراجعة كل خطوة قبل الانتقال لما بعدها',
'تحديات حسابية متدرجة الصعوبة'],
math_geometry:['practical','الهندسة والقياس واستخدام الأدوات الهندسية بدقة',
'قد يعود ذلك إلى قلة التدرب على الرسم والقياس بالأدوات الهندسية',
'تدريب قصير على القياس والرسم بالأدوات مرة أسبوعيًا مع التحقق من الوحدات',
'مجسّم هندسي أو مشروع قياس من صنعه'],
math_logic:['test','التفكير المنطقي والاستدلال وتبرير خطوات الحل الرياضي',
'قد يعود ذلك إلى الاكتفاء بالناتج دون تبرير الخطوات أو ربطها بالمفهوم',
'تبرير كل خطوة في الحل بجملة قصيرة والتدرب على سؤال «لماذا؟» بعد كل مسألة',
'مسائل استدلال وبرهان أو أنماط عددية متقدمة'],
math_graph:['activity','قراءة الرسوم البيانية والجداول وتمثيل البيانات رياضيًا',
'قد يعود ذلك إلى قراءة الرسم دون الانتباه للمحاور والوحدات والمقياس',
'التدرب على قراءة رسم أو جدول واستخراج ثلاث معلومات منه مع الانتباه للوحدات',
'تمثيل بيانات حقيقية برسم بياني وتفسيره للصف'],
math_oral:['oral','شرح الحل الرياضي شفويًا وتبرير خطواته أمام الزملاء',
'قد يعود ذلك إلى معرفة الحل دون التدرب على شرحه بصوت مرتفع',
'شرح مسألة واحدة بصوت مرتفع يوميًا مع تبرير كل خطوة',
'تقديم شرح لمسألة متقدمة أمام الصف'],
math_activity:['activity','المشاركة في الأنشطة الرياضية وتطبيق المفاهيم داخل الصف',
'قد يعود ذلك إلى التردد في المشاركة أو التسرع في إنهاء النشاط دون تحقق',
'المشاركة في نشاط رياضي واحد على الأقل في كل حصة والتحقق من الناتج قبل التسليم',
'قيادة نشاط رياضي جماعي أو تحدي مسائل مع الزملاء'],
math_project:['project','توظيف الرياضيات في مشروع أو موقف من الحياة اليومية',
'قد يعود ذلك إلى صعوبة ربط المفهوم الرياضي بموقف حقيقي أو تأجيل مراحل المشروع',
'تقسيم المشروع إلى مراحل وربط كل مرحلة بحساب أو قياس واضح',
'مشروع رياضي حر يعرضه على الصف'],
math_adv_test:['test','تطبيق المفاهيم الرياضية المتقدمة في مسائل مركبة',
'قد يعود ذلك إلى ضعف الربط بين المفاهيم المتقدمة أو تخطي خطوات الاستدلال',
'حل مسائل مركبة قصيرة مع كتابة خطوات الاستدلال ومراجعة المفاهيم المرتبطة بها',
'مسائل إثرائية متقدمة أو براهين مختصرة'],
sci_homework:['homework','إنجاز واجبات العلوم ومتابعة دروسها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو نسخ الإجابة دون فهم الظاهرة العلمية',
'حل واجب العلوم في وقت ثابت وربط كل إجابة بمثال من الحياة اليومية',
'سؤال بحثي أسبوعي عن ظاهرة علمية يختارها'],
sci_observation:['practical','الملاحظة العلمية الدقيقة وتسجيلها وتنظيمها',
'قد يعود ذلك إلى الملاحظة السريعة دون تدوين ما تغير وما ثبت',
'تدوين الملاحظة في جدول بسيط: ماذا لاحظت، وماذا تغير، وماذا أستنتج',
'سجل ملاحظات علمية لظاهرة يتابعها أسبوعًا ويعرضه'],
sci_explain:['test','تفسير الظواهر العلمية وربط السبب بالنتيجة',
'قد يعود ذلك إلى حفظ التعريف دون فهم العلاقة بين السبب والنتيجة',
'تفسير كل ظاهرة جديدة بجملة «يحدث هذا لأن...» مع مثال من الحياة',
'عرض تفسير لظاهرة علمية أمام الصف'],
sci_terms:['test','المصطلحات العلمية وفهم معناها واستخدامها بدقة',
'قد يعود ذلك إلى حفظ المصطلح دون ربطه بمثال أو رسم توضيحي',
'ربط كل مصطلح جديد برسم أو مثال وكتابته في جملة من إنشائه',
'إعداد قاموس مصطلحات علمية مصور للوحدة'],
sci_project:['project','إنجاز مشروع علمي بالاستقصاء وعرض نتائجه',
'قد يعود ذلك إلى البدء المتأخر أو جمع المعلومات دون تجربة أو ملاحظة منظمة',
'تقسيم المشروع إلى سؤال وخطوات ونتائج وتدوين كل مرحلة أولًا بأول',
'مشروع استقصائي حر يعرضه في معرض العلوم بالمدرسة'],
sci_oral:['oral','عرض الأفكار العلمية ومناقشتها بثقة أمام الزملاء',
'قد يعود ذلك إلى قلة التدرب على شرح الظاهرة العلمية بصوت مرتفع',
'شرح فكرة علمية واحدة بصوت مرتفع دقائق يوميًا بأسلوبه الخاص',
'تقديم عرض علمي قصير أمام الصف'],
sci_report:['writing','كتابة تقرير علمي منظم يصف الخطوات والنتائج والاستنتاج',
'قد يعود ذلك إلى كتابة النتيجة دون ترتيب خطوات التجربة أو ملاحظاتها',
'كتابة التقرير بعناوين ثابتة: الهدف، الخطوات، النتائج، الاستنتاج',
'تقرير عن تجربة أو ظاهرة يختارها وعرضه على الصف'],
sci_activity:['activity','المشاركة في أنشطة العلوم وتطبيق المفاهيم داخل الصف',
'قد يعود ذلك إلى التسرع في إنهاء النشاط دون ملاحظة النتيجة أو مناقشتها',
'قراءة تعليمات النشاط كاملة وتدوين النتيجة قبل الإجابة عن أسئلته',
'قيادة نشاط استقصائي جماعي في الصف'],
phy_test:['test','تطبيق القوانين الفيزيائية في حل المسائل بدقة',
'قد يعود ذلك إلى اختيار القانون قبل تحديد المعطيات أو إهمال الوحدات',
'ترتيب كل مسألة في خطوات: المعطيات، القانون، التعويض، الوحدة، التحقق',
'مسائل فيزيائية مركبة من مستوى أعلى'],
phy_laws:['test','فهم القوانين الفيزيائية وربطها بالظواهر والمواقف اليومية',
'قد يعود ذلك إلى حفظ القانون دون فهم معنى رموزه ومتى يُستخدم',
'ربط كل قانون بموقف يومي وكتابة معنى كل رمز ووحدته',
'عرض قانون فيزيائي وتطبيقاته في الحياة أمام الصف'],
phy_problem:['test','حل المسائل الفيزيائية وترتيب المعطيات والقوانين والوحدات',
'قد يعود ذلك إلى البدء بالتعويض قبل ترتيب المعطيات والمطلوب',
'كتابة المعطيات والمطلوب والوحدات قبل اختيار القانون في كل مسألة',
'مسائل فيزيائية متعددة الخطوات'],
phy_lab:['practical','إجراء التجارب الفيزيائية والقياس وتسجيل النتائج بدقة',
'قد يعود ذلك إلى القياس السريع دون تكراره أو تدوين النتائج في جدول',
'تكرار القياس وتسجيله في جدول مع الوحدة قبل استنتاج العلاقة',
'تجربة فيزيائية بسيطة آمنة يعرض نتيجتها على الصف'],
phy_graph:['activity','قراءة الرسوم البيانية الفيزيائية واستنتاج العلاقات منها',
'قد يعود ذلك إلى قراءة الرسم دون الانتباه للمحاور والوحدات والميل',
'التدرب على وصف العلاقة في الرسم بجملة واحدة مع ذكر الوحدات',
'رسم بياني لبيانات تجربة وتفسير علاقته للصف'],
phy_homework:['homework','حل تدريبات الفيزياء اليومية بانتظام ومراجعة خطواتها',
'قد يعود ذلك إلى تأجيل التدريبات أو حلها دون مراجعة القانون والوحدات',
'حل تدريبات قصيرة يوميًا بترتيب المعطيات والقانون والوحدة',
'مسائل إثرائية في تطبيقات الفيزياء اليومية'],
phy_project:['project','إنجاز مشروع فيزيائي يربط القانون بالتطبيق العملي',
'قد يعود ذلك إلى اختيار فكرة واسعة دون خطة قياس أو تجربة واضحة',
'تقسيم المشروع إلى هدف وقياسات ونتائج وتدوين كل مرحلة',
'نموذج أو تجربة فيزيائية يعرضها على الصف'],
phy_oral:['oral','شرح الظواهر والقوانين الفيزيائية شفويًا بثقة',
'قد يعود ذلك إلى معرفة القانون دون التدرب على شرحه بمثال',
'شرح ظاهرة فيزيائية واحدة بصوت مرتفع مع مثال يومي',
'تقديم عرض فيزيائي قصير أمام الصف'],
phy_activity:['activity','المشاركة في أنشطة الفيزياء وتطبيق القوانين داخل الصف',
'قد يعود ذلك إلى التسرع في النشاط دون ملاحظة القياسات أو مناقشة النتيجة',
'تدوين القياس والنتيجة أثناء النشاط قبل الإجابة عن أسئلته',
'قيادة نشاط فيزيائي جماعي'],
chem_concepts:['test','فهم المفاهيم الكيميائية وربطها بخصائص المواد وتفاعلاتها',
'قد يعود ذلك إلى حفظ التعريفات دون ربطها بأمثلة على المواد والتفاعلات',
'ربط كل مفهوم كيميائي بمثال على مادة أو تفاعل من الحياة اليومية',
'بحث قصير عن مادة كيميائية واستخداماتها الآمنة'],
chem_equations:['test','كتابة المعادلات الكيميائية ووزنها وفهم دلالتها',
'قد يعود ذلك إلى كتابة المعادلة دون التحقق من الرموز والصيغ والوزن',
'التدرب على كتابة المعادلة ووزنها خطوة خطوة والتحقق من عدد الذرات في الطرفين',
'معادلات إثرائية لتفاعلات متنوعة يفسر دلالتها'],
chem_calc:['test','الحسابات الكيميائية والتعامل مع الكميات والوحدات بدقة',
'قد يعود ذلك إلى الخلط بين الكميات والوحدات أو تخطي خطوات الحساب',
'ترتيب الحساب في خطوات مكتوبة مع ذكر الوحدة في كل خطوة',
'مسائل حسابية كيميائية مركبة'],
chem_lab:['practical','العمل المخبري الآمن والملاحظة وتسجيل النتائج الكيميائية',
'قد يعود ذلك إلى ملاحظة التفاعل دون تدوين التغيرات أو اتباع خطوات السلامة بدقة',
'اتباع تعليمات السلامة وتدوين الملاحظة قبل التفاعل وبعده في جدول',
'عرض تجربة كيميائية آمنة بإشراف المعلم وشرح نتيجتها'],
chem_homework:['homework','حل تدريبات الكيمياء اليومية بانتظام ومراجعة خطواتها',
'قد يعود ذلك إلى تأجيل التدريبات أو حلها دون مراجعة الصيغ والمعادلات',
'حل تدريبات قصيرة يوميًا مع مراجعة الصيغ ووزن المعادلات',
'تدريبات إثرائية في المعادلات والحسابات الكيميائية'],
chem_project:['project','إنجاز مشروع كيميائي منظم وعرض نتائجه بأمان',
'قد يعود ذلك إلى جمع المعلومات دون سؤال بحثي أو خطة عمل واضحة',
'تقسيم المشروع إلى سؤال وخطوات ونتائج مع مراعاة السلامة',
'مشروع عن مادة أو تفاعل يعرضه على الصف'],
chem_report:['writing','كتابة تقرير كيميائي يصف الخطوات والملاحظات والاستنتاج',
'قد يعود ذلك إلى كتابة النتيجة دون ترتيب الملاحظات أو المعادلة',
'كتابة التقرير بعناوين ثابتة: الهدف، الخطوات، الملاحظات، المعادلة، الاستنتاج',
'تقرير عن تجربة كيميائية يعرضه على الصف'],
chem_activity:['activity','المشاركة في أنشطة الكيمياء وتطبيق المفاهيم داخل الصف',
'قد يعود ذلك إلى التسرع في النشاط دون ملاحظة التغيرات أو مناقشتها',
'تدوين الملاحظة أثناء النشاط قبل الإجابة عن أسئلته',
'قيادة نشاط كيميائي جماعي بإشراف المعلم'],
bio_concepts:['test','فهم المفاهيم الأحيائية وربط التراكيب بوظائفها',
'قد يعود ذلك إلى حفظ أسماء التراكيب دون ربط كل تركيب بوظيفته',
'ربط كل تركيب حي بوظيفته في جدول بسيط ومراجعته بالرسم',
'بحث قصير عن كائن حي وتكيفه مع بيئته'],
bio_diagram:['practical','قراءة الرسوم والتراكيب الأحيائية ورسمها وتسمية أجزائها',
'قد يعود ذلك إلى النظر إلى الرسم دون تتبع الأجزاء ووظيفة كل جزء',
'رسم التركيب وتسمية أجزائه وكتابة وظيفة كل جزء بجانبه',
'لوحة مرسومة لتركيب حي يعرضها على الصف'],
bio_infer:['activity','الاستنتاج والتحليل من البيانات والملاحظات الأحيائية',
'قد يعود ذلك إلى القفز إلى النتيجة دون فحص البيانات أو مقارنتها',
'مقارنة البيانات في جدول وكتابة الاستنتاج مدعومًا بدليل منها',
'تحليل بيانات أحيائية إثرائية وعرض الاستنتاج'],
bio_lab:['practical','الفحص والملاحظة العملية للعينات والتراكيب الحية بدقة',
'قد يعود ذلك إلى الفحص السريع دون تدوين الملاحظات أو رسم ما شاهده',
'رسم ما يشاهده أثناء الفحص وتدوين ملاحظة واحدة على الأقل لكل عينة',
'عرض فحص عينة حية وشرح تراكيبها بإشراف المعلم'],
bio_homework:['homework','إنجاز واجبات الأحياء ومراجعة الرسوم والمفاهيم أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو حفظ المفاهيم دون مراجعة الرسوم',
'حل الواجب في وقت ثابت ومراجعة رسم الدرس وتسمية أجزائه',
'سجل ملاحظات عن كائن حي يتابعها أسبوعًا'],
bio_project:['project','إنجاز مشروع أحيائي بالملاحظة والبحث وعرض النتائج',
'قد يعود ذلك إلى جمع المعلومات دون ملاحظة منظمة أو سؤال بحثي واضح',
'تقسيم المشروع إلى سؤال وملاحظات ونتائج مدعومة برسوم أو صور',
'مشروع عن بيئة محلية أو كائن حي يعرضه على الصف'],
bio_oral:['oral','عرض الأفكار الأحيائية ومناقشتها بثقة أمام الزملاء',
'قد يعود ذلك إلى قلة التدرب على شرح التركيب ووظيفته بصوت مرتفع',
'شرح تركيب حي ووظيفته بصوت مرتفع مستعينًا برسم توضيحي',
'تقديم عرض أحيائي قصير أمام الصف'],
bio_activity:['activity','المشاركة في أنشطة الأحياء وتطبيق المفاهيم داخل الصف',
'قد يعود ذلك إلى التسرع في النشاط دون ملاحظة العينة أو مناقشة النتيجة',
'تدوين الملاحظة أثناء النشاط قبل الإجابة عن أسئلته',
'قيادة نشاط أحيائي جماعي'],
env_concepts:['test','فهم القضايا والمفاهيم البيئية وربطها بالحياة اليومية',
'قد يعود ذلك إلى حفظ المعلومات البيئية دون ربطها بسلوكه وبيئته المحلية',
'ربط كل قضية بيئية بمثال من بيئته المحلية واقتراح سلوك عملي تجاهها',
'بحث قصير عن قضية بيئية عمانية وحلولها'],
env_field:['practical','الملاحظة الميدانية وجمع البيانات البيئية وتحليلها',
'قد يعود ذلك إلى جمع البيانات دون تنظيمها في جدول أو مقارنتها',
'تنظيم البيانات الميدانية في جدول وكتابة استنتاج واحد مدعوم بها',
'مسح ميداني بيئي صغير يعرض نتائجه على الصف'],
env_project:['project','إنجاز مشروع بيئي واقتراح حلول عملية لقضية بيئية',
'قد يعود ذلك إلى اختيار قضية واسعة دون خطة عمل أو متابعة للنتائج',
'تقسيم المشروع إلى قضية وخطة وحل ومتابعة وتدوين كل مرحلة',
'مبادرة بيئية مدرسية يقودها مع زملائه'],
env_homework:['homework','إنجاز واجبات العلوم البيئية ومتابعة دروسها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو الإجابة دون مثال من بيئته',
'حل الواجب في وقت ثابت وربط كل إجابة بمثال بيئي محلي',
'سجل سلوك بيئي أسبوعي يعرضه على الصف'],
env_activity:['activity','المشاركة في أنشطة العلوم البيئية ومناقشة قضاياها',
'قد يعود ذلك إلى التردد في المناقشة أو الإجابة دون دليل من الملاحظة',
'المشاركة برأي واحد مدعوم بمثال أو ملاحظة في كل نشاط',
'قيادة مناقشة أو حملة توعية بيئية صفية'],
social_homework:['homework','إنجاز واجبات الدراسات الاجتماعية ومراجعة دروسها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو حفظ المعلومات دون ربطها بالخريطة أو البيئة',
'حل الواجب في وقت ثابت وربط كل درس بخريطة أو مثال من مجتمعه',
'بحث قصير عن معلم أو عادة في منطقته'],
social_infer:['activity','الاستنتاج من النصوص والصور والمصادر في الدراسات الاجتماعية',
'قد يعود ذلك إلى قراءة المصدر دون استخراج دليل يدعم الاستنتاج',
'استخراج معلومتين من المصدر وكتابة الاستنتاج مدعومًا بهما',
'تحليل صورة أو مصدر اجتماعي وعرض الاستنتاج'],
social_project:['project','إنجاز مشروع في الدراسات الاجتماعية وعرض نتائجه',
'قد يعود ذلك إلى جمع المعلومات دون تنظيمها أو ربطها بخريطة أو صور',
'تقسيم المشروع إلى مراحل ودعمه بخريطة أو صور وملخص قصير',
'مشروع عن منطقته أو تراثها يعرضه على الصف'],
social_oral:['oral','عرض موضوعات الدراسات الاجتماعية ومناقشتها بثقة',
'قد يعود ذلك إلى قلة التدرب على العرض أو الاعتماد على الحفظ دون فهم',
'التدرب على عرض فقرة قصيرة بصوت مرتفع مستعينًا بخريطة أو صورة',
'تقديم عرض اجتماعي قصير أمام الصف'],
social_activity:['activity','المشاركة في أنشطة الدراسات الاجتماعية داخل الصف',
'قد يعود ذلك إلى التردد في المناقشة أو التسرع في إنهاء النشاط',
'المشاركة بإجابة أو رأي واحد على الأقل في كل نشاط صفي',
'قيادة نشاط أو مناقشة اجتماعية جماعية'],
hist_test:['test','فهم الأحداث التاريخية وتسلسلها وأسبابها ونتائجها',
'قد يعود ذلك إلى حفظ التواريخ والأسماء دون فهم تسلسل الأحداث وأسبابها',
'تلخيص كل درس في خط زمني يربط الحدث بسببه ونتيجته',
'بحث قصير عن شخصية أو حدث تاريخي وعرضه'],
hist_source:['activity','تحليل المصادر التاريخية واستخراج المعلومات منها',
'قد يعود ذلك إلى قراءة المصدر دون الانتباه لكاتبه وزمنه وهدفه',
'قراءة المصدر بأسئلة ثابتة: من كتبه، ومتى، وماذا يقول، وما الدليل',
'تحليل مصدر تاريخي إثرائي وعرض الاستنتاج'],
hist_homework:['homework','إنجاز واجبات التاريخ ومراجعة الأحداث وتسلسلها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو حفظ الأحداث دون ترتيبها زمنيًا',
'حل الواجب في وقت ثابت وترتيب أحداث الدرس على خط زمني بسيط',
'سجل زمني مصور لحدث تاريخي يختاره'],
hist_project:['project','إنجاز مشروع تاريخي بالبحث في المصادر وعرض النتائج',
'قد يعود ذلك إلى الاعتماد على مصدر واحد أو جمع المعلومات دون تنظيم زمني',
'تقسيم المشروع إلى مراحل والاعتماد على مصدرين على الأقل',
'مشروع عن حقبة أو شخصية تاريخية يعرضه على الصف'],
hist_oral:['oral','عرض الموضوعات التاريخية ومناقشتها بثقة',
'قد يعود ذلك إلى الاعتماد على الحفظ دون فهم تسلسل الأحداث',
'التدرب على سرد حدث تاريخي بصوت مرتفع بترتيبه الزمني',
'تقديم عرض تاريخي قصير أمام الصف'],
geo_test:['test','فهم المفاهيم والظواهر الجغرافية وتفسير توزيعها',
'قد يعود ذلك إلى حفظ المعلومات دون ربطها بالموقع والخريطة',
'ربط كل ظاهرة جغرافية بموقعها على الخريطة وتفسير سبب توزيعها',
'بحث قصير عن ظاهرة جغرافية في عُمان'],
geo_map:['practical','قراءة الخرائط والصور واستخراج المعلومات الجغرافية منها',
'قد يعود ذلك إلى قلة التدرب على قراءة مفتاح الخريطة ومقياسها واتجاهاتها',
'التدرب على قراءة خريطة واستخراج ثلاث معلومات منها مع الانتباه للمفتاح والمقياس',
'رسم خريطة توضيحية لمنطقته وعرضها'],
geo_tech:['practical','استخدام التقنيات الجغرافية ونظم المعلومات في دراسة المكان',
'قد يعود ذلك إلى قلة الممارسة العملية على الأدوات والبرامج الجغرافية',
'تطبيق مهارة الحصة على خريطة أو بيانات مكانية قصيرة مرة أسبوعيًا',
'إنتاج خريطة رقمية أو عرض مكاني من إعداده'],
geo_field:['practical','العمل الميداني الجغرافي وجمع البيانات وتمثيلها',
'قد يعود ذلك إلى جمع البيانات دون تنظيمها أو تمثيلها برسم أو خريطة',
'تنظيم البيانات الميدانية في جدول وتمثيلها برسم بسيط قبل الاستنتاج',
'مسح ميداني صغير لمحيط المدرسة يعرض نتائجه'],
geo_homework:['homework','إنجاز واجبات الجغرافيا ومراجعة الخرائط والمفاهيم أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو حفظ المفاهيم دون الرجوع إلى الخريطة',
'حل الواجب في وقت ثابت مع فتح خريطة الدرس وتحديد المواقع عليها',
'أطلس مصغر يرسمه لمواقع يختارها'],
geo_project:['project','إنجاز مشروع جغرافي بالخرائط والبيانات وعرض نتائجه',
'قد يعود ذلك إلى جمع المعلومات دون خريطة أو بيانات تدعمها',
'تقسيم المشروع إلى مراحل ودعمه بخريطة وجدول بيانات وملخص',
'مشروع عن منطقة عمانية يعرضه على الصف'],
watani_test:['test','الاعتزاز بالهوية العمانية وفهم قيم المواطنة وممارستها',
'قد يعود ذلك إلى حفظ المعلومات دون ربطها بمواقف من حياته ومجتمعه',
'ربط كل قيمة وطنية بموقف عملي في المدرسة أو الحي ومراجعتها بأسئلة قصيرة',
'عرض قصير عن معلم أو قيمة عمانية وأثرها في حياته'],
watani_project:['project','إنجاز مشروع يعزز الهوية والانتماء للوطن وعرضه بفخر',
'قد يعود ذلك إلى البدء المتأخر أو جمع المعلومات دون تنظيمها',
'تقسيم المشروع إلى مراحل ودعمه بصور أو قصص من بيئته المحلية',
'مشروع وطني حر يعرضه في مناسبة مدرسية'],
watani_homework:['homework','إنجاز واجبات «هذا وطني» ومتابعة دروسها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو الإجابة دون مثال من وطنه ومجتمعه',
'حل الواجب في وقت ثابت وربط كل إجابة بمثال عماني يعرفه',
'سجل مصور لمعالم أو عادات عمانية يجمعه أسبوعيًا'],
watani_activity:['activity','المشاركة في أنشطة «هذا وطني» ومناقشة قيم المواطنة',
'قد يعود ذلك إلى التردد في المناقشة أو الإجابة دون مثال من حياته',
'المشاركة برأي أو مثال واحد على الأقل في كل نشاط صفي',
'قيادة نشاط وطني أو إذاعة مدرسية قصيرة'],
islamic_recite:['oral','تلاوة القرآن الكريم بطلاقة ومراعاة أحكام التجويد',
'قد يعود ذلك إلى قلة الاستماع للتلاوة الصحيحة أو التسرع في القراءة',
'الاستماع لتلاوة قصيرة ثم ترديدها آية آية مع مراعاة مخارج الحروف',
'تلاوة سورة أو مقطع أمام الصف بإتقان'],
islamic_values:['activity','تمثّل القيم الإسلامية والسلوك الحسن في المواقف اليومية',
'قد يعود ذلك إلى معرفة القيمة دون تحويلها إلى سلوك يومي ثابت',
'اختيار قيمة واحدة أسبوعيًا وتطبيقها وملاحظة أثرها في تعامله مع الآخرين',
'مبادرة خير أو نشاط قيمي يقوده مع زملائه'],
islamic_homework:['homework','إنجاز واجبات التربية الإسلامية ومراجعة دروسها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو حفظ الدرس دون ربطه بسلوكه اليومي',
'حل الواجب في وقت ثابت وربط كل درس بموقف من حياته اليومية',
'سجل أذكار أو قيم أسبوعي يتابعه بنفسه'],
islamic_oral:['oral','مناقشة موضوعات التربية الإسلامية وعرضها بثقة وأدب',
'قد يعود ذلك إلى التردد في الكلام أو قلة التدرب على العرض بصوت مرتفع',
'التدرب على عرض فكرة من الدرس بصوت مرتفع مع الاستشهاد بنص شرعي',
'تقديم عرض قصير عن قيمة إسلامية أمام الصف'],
islamic_project:['project','إنجاز مشروع في التربية الإسلامية وعرض نتائجه',
'قد يعود ذلك إلى جمع المعلومات دون تنظيمها أو ربطها بنصوص شرعية',
'تقسيم المشروع إلى مراحل ودعمه بنص شرعي ومثال تطبيقي',
'مشروع قيمي أو بحث شرعي مبسط يعرضه على الصف'],
ict_digital:['practical','المهارات الرقمية واستخدام التطبيقات بفاعلية وأمان',
'قد يعود ذلك إلى قلة الممارسة العملية خارج حصة المختبر',
'تطبيق مهارة الحصة على ملف تدريبي قصير مرة أسبوعيًا مع مراعاة الأمان الرقمي',
'إنتاج ملف رقمي متقدم من إبداعه'],
ict_programming:['practical','البرمجة والتفكير الخوارزمي وحل المشكلات خطوة بخطوة',
'قد يعود ذلك إلى كتابة الأوامر قبل تخطيط خطوات الحل أو تتبع الخطأ',
'تخطيط الحل في خطوات مرقمة قبل البرمجة وتجربة كل جزء على حدة',
'برنامج أو لعبة بسيطة من صنعه يعرضها على الصف'],
ict_production:['project','إنتاج أعمال رقمية منظمة وعرضها بجودة',
'قد يعود ذلك إلى البدء بالإنتاج دون تخطيط للمحتوى والتصميم',
'رسم مخطط بسيط للعمل قبل إنتاجه ومراجعة جودته قبل العرض',
'عرض تقديمي أو ملف رقمي إبداعي يعرضه على الصف'],
ict_test:['test','فهم المفاهيم التقنية وتطبيقها في مواقف عملية',
'قد يعود ذلك إلى حفظ المصطلحات التقنية دون تطبيقها على الحاسوب',
'ربط كل مفهوم تقني بتطبيق عملي قصير ومراجعته بأسئلة سريعة',
'بحث قصير عن تقنية حديثة واستخداماتها'],
ict_homework:['homework','إنجاز واجبات تقنية المعلومات وتطبيق مهاراتها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو عدم توفر ممارسة عملية منتظمة',
'حل الواجب في وقت ثابت وتطبيق مهارة الدرس على ملف تدريبي قصير',
'مهمة رقمية إثرائية أسبوعية يختارها مع معلمه'],
life_practical:['practical','تطبيق المهارات الحياتية العملية بثقة واعتماد على النفس',
'قد يعود ذلك إلى قلة الممارسة العملية أو الاعتماد على الآخرين في إنجاز المهام',
'ممارسة مهارة حياتية واحدة أسبوعيًا بنفسه وتدوين ما تعلمه منها',
'عرض مهارة حياتية أتقنها أمام زملائه'],
life_communication:['oral','التواصل والعمل الجماعي وتحمل المسؤولية داخل الفريق',
'قد يعود ذلك إلى التردد في التعبير عن رأيه أو توزيع المهام داخل الفريق',
'المشاركة برأي واحد وتحمل مهمة محددة في كل عمل جماعي',
'قيادة فريق في نشاط أو مشروع صفي'],
life_project:['project','تخطيط مشروع حياتي صغير وتنفيذه وتقييم نتائجه',
'قد يعود ذلك إلى غياب خطة واضحة أو تأجيل مراحل المشروع',
'تقسيم المشروع إلى خطوات صغيرة بمواعيد واضحة ومتابعتها أولًا بأول',
'مشروع خدمة أو مبادرة صغيرة يقودها في المدرسة'],
life_activity:['activity','فهم المواقف الحياتية واتخاذ قرارات سليمة فيها',
'قد يعود ذلك إلى التسرع في القرار دون التفكير في البدائل والنتائج',
'التدرب على خطوات القرار: المشكلة، البدائل، النتائج، ثم الاختيار',
'قيادة مناقشة حول موقف حياتي واقتراح حلول له'],
life_homework:['homework','متابعة المهام الحياتية اليومية وتنظيم الوقت والمسؤوليات',
'قد يعود ذلك إلى نسيان المهام أو غياب جدول يومي منظم',
'كتابة مهام اليوم في قائمة قصيرة ومراجعتها قبل النوم',
'جدول تنظيم أسبوعي من تصميمه يتابعه بنفسه'],
art_critique:['activity','تذوق الأعمال الفنية ونقدها بملاحظة العناصر والألوان',
'قد يعود ذلك إلى النظر السريع إلى العمل دون ملاحظة عناصره وتكوينه',
'وصف عمل فني واحد أسبوعيًا بذكر ألوانه وخطوطه وما أعجبه فيه ولماذا',
'نقد عمل فني مشهور وعرض رأيه أمام الصف'],
art_drawing:['practical','الرسم والتخطيط وضبط النسب والتفاصيل بدقة',
'قد يعود ذلك إلى البدء بالتفاصيل قبل ضبط التخطيط الأولي والنسب',
'التخطيط الخفيف أولًا ثم إضافة التفاصيل تدريجيًا مع ملاحظة النسب',
'لوحة مرسومة حرة يعرضها في معرض الصف'],
art_project:['project','إنجاز مشروع فني متكامل من الفكرة إلى العرض',
'قد يعود ذلك إلى التسرع في التنفيذ قبل بلورة الفكرة والتخطيط للخامات',
'رسم مخطط أولي وتحديد الخامات قبل التنفيذ ومراجعة العمل قبل عرضه',
'عمل فني حر يعرضه في معرض المدرسة'],
art_test:['test','فهم المفاهيم والمصطلحات الفنية وتطبيقها في أعماله',
'قد يعود ذلك إلى حفظ المصطلحات دون ربطها بأعمال فنية يشاهدها',
'ربط كل مصطلح فني بمثال من عمل فني وتطبيقه في رسم صغير',
'بحث قصير عن فنان أو مدرسة فنية وعرضه'],
art_homework:['homework','إنجاز واجبات الفنون التشكيلية وتدريباتها أولًا بأول',
'قد يعود ذلك إلى تأجيل التدريب الفني أو نقص تجهيز الخامات مبكرًا',
'تجهيز الخامات مبكرًا وتخصيص وقت قصير ثابت للتدريب الفني',
'دفتر رسم حر يضيف إليه أسبوعيًا'],
music_performance:['practical','الأداء الموسيقي عزفًا أو غناءً بدقة وثقة',
'قد يعود ذلك إلى قلة التدرب المنتظم على المقطوعة أو الخجل أثناء الأداء',
'التدرب على المقطوعة أجزاء قصيرة يوميًا ثم أداؤها كاملة',
'أداء مقطوعة أمام الصف أو في نشاط مدرسي'],
music_rhythm:['practical','ضبط الإيقاع وقراءة النوتة الموسيقية بدقة',
'قد يعود ذلك إلى صعوبة عدّ الإيقاع أو قراءة رموز النوتة بسرعة',
'عدّ الإيقاع بصوت مرتفع والتصفيق معه قبل العزف أو الغناء',
'قراءة نوتة جديدة وأداؤها أمام الزملاء'],
music_listening:['listening','الاستماع الموسيقي وتمييز الأصوات والآلات وتذوقها',
'قد يعود ذلك إلى الاستماع دون تركيز على الآلات والإيقاع واللحن',
'الاستماع لمقطوعة قصيرة وتحديد آلة أو إيقاع سمعه ووصف شعوره بها',
'عرض مقطوعة موسيقية وتحليل عناصرها للصف'],
music_theory:['test','فهم المفاهيم والمصطلحات الموسيقية وتطبيقها في الأداء',
'قد يعود ذلك إلى حفظ المصطلحات دون ربطها بما يسمعه أو يؤديه',
'ربط كل مصطلح موسيقي بمثال سمعي أو أدائي قصير',
'بحث قصير عن آلة موسيقية أو تراث موسيقي عماني'],
music_homework:['homework','متابعة تدريبات المهارات الموسيقية أولًا بأول',
'قد يعود ذلك إلى تأجيل التدريب أو التدرب دفعة واحدة قبل التقييم',
'تدريب موسيقي قصير منتظم عدة مرات أسبوعيًا بدل جلسة طويلة واحدة',
'مقطوعة إثرائية يتدرب عليها ويؤديها'],
sport_fitness:['practical','اللياقة البدنية والتحمل وبذل الجهد المنتظم',
'قد يعود ذلك إلى قلة النشاط البدني خارج حصة الرياضة المدرسية',
'نشاط بدني قصير منتظم عدة مرات أسبوعيًا مع الإحماء والسلامة',
'المشاركة في نشاط أو بطولة رياضية مدرسية'],
sport_team:['activity','اللعب الجماعي والالتزام بقواعد اللعب والروح الرياضية',
'قد يعود ذلك إلى التركيز على الأداء الفردي دون التعاون مع الفريق',
'الالتزام بدوره في الفريق وتشجيع زملائه واحترام قرارات الحكم',
'قيادة فريق أو إحماء الصف في حصة الرياضة'],
sport_test:['test','فهم قواعد الألعاب والمفاهيم الصحية والرياضية',
'قد يعود ذلك إلى ممارسة اللعب دون مراجعة قواعده ومفاهيمه الصحية',
'مراجعة قاعدة أو مفهوم صحي واحد قبل كل حصة وتطبيقه أثناء اللعب',
'عرض قصير عن لعبة أو عادة صحية رياضية'],
sport_homework:['homework','متابعة مهام الرياضة المدرسية والنشاط البدني أولًا بأول',
'قد يعود ذلك إلى نسيان المهام أو قلة النشاط البدني المنتظم',
'نشاط بدني قصير منتظم وتدوين ما أنجزه في سجل بسيط',
'تحدي لياقة أسبوعي يتابعه بنفسه'],
econ_concepts:['test','فهم المفاهيم الاقتصادية والإدارية وربطها بمواقف السوق والعمل',
'قد يعود ذلك إلى حفظ التعريفات دون ربطها بأمثلة من السوق والمؤسسات',
'ربط كل مفهوم بمثال من السوق أو مؤسسة يعرفها ومراجعته بأسئلة قصيرة',
'بحث قصير عن قطاع اقتصادي عماني وعرضه'],
econ_calc:['test','الحسابات المالية وقراءة الجداول والمؤشرات الاقتصادية بدقة',
'قد يعود ذلك إلى الخلط بين المؤشرات أو تخطي خطوات الحساب',
'ترتيب الحساب في خطوات مكتوبة والتحقق من الناتج قبل الانتقال لغيره',
'تحليل جدول أو مؤشر اقتصادي حقيقي وعرض الاستنتاج'],
econ_case:['activity','تحليل دراسات الحالة واتخاذ قرارات إدارية مدروسة',
'قد يعود ذلك إلى القفز إلى القرار دون تحليل المشكلة والبدائل',
'تحليل الحالة بخطوات ثابتة: المشكلة، البدائل، النتائج، ثم القرار',
'دراسة حالة لمؤسسة محلية وعرض توصياته'],
econ_project:['project','إعداد خطة عمل أو مشروع تجاري صغير وتنظيم مراحله',
'قد يعود ذلك إلى غياب دراسة بسيطة للسوق أو تأجيل مراحل الخطة',
'تقسيم الخطة إلى فكرة وسوق وتكاليف وخطوات تنفيذ ومتابعتها أولًا بأول',
'عرض فكرة مشروع ريادي أمام الصف'],
econ_homework:['homework','إنجاز واجبات الاقتصاد وإدارة الأعمال ومراجعة مفاهيمها أولًا بأول',
'قد يعود ذلك إلى تأجيل الواجب أو حفظ المفاهيم دون أمثلة تطبيقية',
'حل الواجب في وقت ثابت وربط كل مفهوم بمثال من السوق',
'متابعة خبر اقتصادي أسبوعيًا وتلخيصه في سطرين'],
econ_oral:['oral','عرض الأفكار الاقتصادية والإدارية ومناقشتها بثقة',
'قد يعود ذلك إلى قلة التدرب على العرض أو غياب أمثلة تدعم الفكرة',
'التدرب على عرض الفكرة بصوت مرتفع مدعومة بمثال أو رقم',
'تقديم عرض عن فكرة مشروع أمام الصف'],
for_test:['test','فهم مفردات وقواعد اللغة {lang} وتطبيقها في الاختبار',
'قد يعود ذلك إلى مراجعة المفردات منفردة دون استخدامها في جمل',
'مراجعة كلمات الأسبوع داخل جمل من إنشائه وحل تدريب قصير قبل الاختبار',
'حل تدريبات قراءة وقواعد باللغة {lang} من مستوى أعلى'],
for_oral:['oral','التحدث والعرض باللغة {lang} بثقة',
'قد يعود ذلك إلى الخجل من النطق أو قلة التدرب على الجمل بصوت مرتفع',
'التدرب على تقديم نفسه وجمل الدرس باللغة {lang} بصوت مرتفع دقائق يوميًا',
'تقديم عرض قصير باللغة {lang} أمام الصف'],
for_interaction:['oral','التفاعل والمشاركة والحوار باللغة {lang} داخل الصف',
'قد يعود ذلك إلى التردد في رفع اليد أو الخوف من الخطأ في النطق',
'المشاركة بجملة واحدة على الأقل باللغة {lang} في كل حصة',
'قيادة حوار قصير باللغة {lang} مع زميل أمام الصف'],
for_reading:['reading','القراءة باللغة {lang} وفهم المقروء',
'قد يعود ذلك إلى التوقف الطويل عند الكلمات الجديدة دون تخمين معناها من السياق',
'قراءة فقرة قصيرة باللغة {lang} يوميًا وتخمين معنى الكلمات الجديدة من السياق',
'قراءة قصة مبسطة باللغة {lang} وتلخيصها في جمل قصيرة'],
for_writing:['writing','الكتابة باللغة {lang} وتنظيم الجمل والأفكار',
'قد يعود ذلك إلى ترجمة الأفكار حرفيًا أو إهمال ترتيب الجملة وعلامات الترقيم',
'كتابة ثلاث جمل يوميًا باللغة {lang} ومراجعة ترتيب الكلمات وعلامات الترقيم',
'كتابة فقرة أو رسالة قصيرة باللغة {lang}'],
for_grammar:['test','إتقان قواعد ومفردات اللغة {lang} واستخدامها في سياق',
'قد يعود ذلك إلى حفظ الكلمات منفردة دون ربطها بقاعدة أو سياق',
'ربط كل كلمة جديدة بجملة باللغة {lang} وحل تدريب قصير على قاعدة الأسبوع',
'تكوين جمل متنوعة باللغة {lang} على القاعدة وتصحيح جمل خاطئة'],
for_listening:['listening','الاستماع باللغة {lang} وفهم المسموع',
'قد يعود ذلك إلى صعوبة تمييز الأصوات المتقاربة أو سرعة النص المسموع',
'الاستماع إلى مقطع قصير باللغة {lang} مرتين وكتابة الكلمات التي التقطها',
'تلخيص مقطع مسموع أطول باللغة {lang}'],
for_homework:['homework','إنجاز واجبات اللغة {lang} اليومية بدقة وانتظام',
'قد يعود ذلك إلى تأجيل الواجب أو حل التدريبات دون مراجعة المفردات',
'حل واجب اللغة {lang} في وقت ثابت ومراجعة كلمات الدرس داخل جمل',
'واجب إثرائي أسبوعي باللغة {lang} حول موضوع يختاره'],
for_project:['project','إنجاز مشروع باللغة {lang} وعرضه بثقة',
'قد يعود ذلك إلى تأجيل إعداد المشروع أو الاعتماد على الترجمة الحرفية',
'إعداد المشروع على مراحل وتدريب عرضه باللغة {lang} بصوت مرتفع',
'مشروع أو عرض حر باللغة {lang} يقدمه أمام الصف'],
g_homework:['homework','الالتزام بالمتابعة اليومية وإنجاز الواجب في وقته',
'قد يعود ذلك إلى تأجيل الواجب إلى آخر اليوم أو نسيان تدوينه',
'تخصيص وقت ثابت قصير للواجب بعد المدرسة ومراجعة دفتر الواجبات قبل النوم',
'مهمة إثرائية أسبوعية يختارها مع معلمه'],
g_test:['test','الفهم والاستيعاب وتطبيق ما تعلمه في الاختبار',
'قد يعود ذلك إلى التسرع في قراءة السؤال أو تأجيل المراجعة إلى ما قبل الاختبار',
'مراجعة درس اليوم بأسئلة قصيرة والتدرب على قراءة السؤال كاملًا قبل الإجابة',
'حل أسئلة إثرائية من مستوى أعلى'],
g_oral:['oral','التحدث والعرض الشفوي بثقة',
'قد يعود ذلك إلى التردد أو قلة التدرب على العرض بصوت مرتفع',
'التدرب على عرض فقرة قصيرة بصوت مرتفع دقائق يوميًا',
'تقديم عرض قصير أمام الصف'],
g_writing:['writing','الكتابة وتنظيم الأفكار وسلامة الأسلوب',
'قد يعود ذلك إلى البدء بالكتابة دون تخطيط للأفكار أو إهمال المراجعة',
'كتابة فقرة قصيرة أسبوعيًا بعد تخطيط أفكارها ثم مراجعتها',
'كتابة موضوع حر وعرضه على الصف'],
g_reading:['reading','القراءة وفهم المقروء',
'قد يعود ذلك إلى قلة القراءة اليومية أو التوقف الطويل عند الكلمات الصعبة',
'قراءة صفحة يوميًا مع تلخيص ما فهمه في سطرين',
'قراءة نص أطول وتقديم ملخصه للصف'],
g_memorize:['memorize','الحفظ والاستظهار الدقيق',
'قد يعود ذلك إلى محاولة الحفظ دفعة واحدة دون تقسيم أو مراجعة متباعدة',
'تقسيم المطلوب حفظه إلى أجزاء صغيرة ومراجعتها على فترات متباعدة',
'حفظ نص إضافي قصير وتسميعه بطلاقة'],
g_project:['project','إنجاز المشاريع والبحث وتنظيم العمل حتى إتمامه',
'قد يعود ذلك إلى البدء المتأخر في المشروع أو غياب خطة لمراحله',
'تقسيم المشروع إلى مراحل صغيرة بمواعيد واضحة ومتابعتها أولًا بأول',
'مشروع بحثي حر يعرضه على الصف'],
g_participation:['oral','المشاركة والتفاعل داخل الصف',
'قد يعود ذلك إلى التردد في رفع اليد أو الخوف من الخطأ أمام الزملاء',
'المشاركة مرة واحدة على الأقل في كل حصة ولو بإجابة قصيرة',
'قيادة نشاط جماعي أو مناقشة قصيرة في الصف'],
g_practical:['practical','التطبيق العملي للمهارات بدقة',
'قد يعود ذلك إلى قلة الممارسة العملية خارج الحصة',
'تدريب عملي قصير منتظم على مهارة الأسبوع بمتابعة المعلم',
'تطبيق إثرائي يعرضه على زملائه'],
g_listening:['listening','الاستماع وفهم المسموع',
'قد يعود ذلك إلى تشتت الانتباه أثناء الاستماع أو صعوبة تتبع الأفكار',
'الاستماع إلى نص قصير ثم إعادة أهم ما سمعه في جملتين',
'تلخيص مقطع مسموع أطول ومناقشته'],
g_activity:['activity','إنجاز الأنشطة الصفية بدقة ومتابعة',
'قد يعود ذلك إلى التسرع في إنهاء النشاط دون مراجعة المطلوب',
'قراءة تعليمات النشاط كاملة قبل البدء ومراجعة الإجابة قبل التسليم',
'نشاط إثرائي متقدم يختاره مع معلمه'],
g_observation:['activity','الملاحظة والمتابعة المستمرة لأدائه وتقدمه',
'قد يعود ذلك إلى عدم تدوين الملاحظات أولًا بأول',
'تدوين ملاحظة قصيرة بعد كل حصة عن أهم ما تعلمه',
'إعداد سجل متابعة شخصي لتقدمه وعرضه على معلمه']
};
/* قواعد مطابقة الأداة بالمهارة بحسب المادة، ثم بدائل عامة بأسماء
الأدوات الشائعة في أي مادة، ثم بديل أخير يشتق المهارة من اسم
الأداة نفسها فلا تبقى أداة بلا وصف. */
const CARD_MATH_KINDS=['math','math_adv'];
const CARD_FOREIGN_KINDS=['french','german','foreign'];
const CARD_SKILL_RULES=[
['arabic',/مشروع|بحث|ملف انجاز/,'ar_project'],
['arabic',/واجب/,'ar_homework'],
['arabic',/عرض|شفوي|تحدث|القاء|محادثه/,'ar_oral'],
['arabic',/تسميع|ملاحظه|حفظ|استظهار/,'ar_memorize'],
['arabic',/تعبير|كتابه|انشاء/,'ar_writing'],
['arabic',/املاء/,'ar_spelling'],
['arabic',/نحو|قواعد|صرف/,'ar_grammar'],
['arabic',/استماع/,'ar_listening'],
['arabic',/قراءه|مطالعه|نصوص/,'ar_reading'],
['arabic',/نشاط|مشاركه|تفاعل/,'ar_activity'],
['arabic',/اختبار|امتحان/,'ar_test'],
['english',/project/,'en_project'],
['english',/homework|واجب/,'en_homework'],
['english',/presentation|speaking|oral|عرض|شفوي/,'en_oral'],
['english',/interaction|participation|مشاركه|تفاعل/,'en_interaction'],
['english',/reading|قراءه/,'en_reading'],
['english',/writing|كتابه/,'en_writing'],
['english',/spelling|dictation|املاء/,'en_spelling'],
['english',/grm|vcb|grammar|vocab|قواعد|مفردات/,'en_grammar'],
['english',/listening|استماع/,'en_listening'],
['english',/activity|نشاط/,'en_activity'],
['english',/test|quiz|exam|اختبار|امتحان/,'en_test'],
[CARD_MATH_KINDS,/ذهني|جداول الضرب/,'math_mental'],
[CARD_MATH_KINDS,/هندس|قياس|اشكال|زوايا/,'math_geometry'],
[CARD_MATH_KINDS,/رسم بياني|رسوم بيانيه|بيانات|دوال|تمثيل بياني/,'math_graph'],
[CARD_MATH_KINDS,/منطق|استدلال|برهان|تبرير|انماط/,'math_logic'],
[CARD_MATH_KINDS,/مسائل|مشكلات/,'math_problem'],
[CARD_MATH_KINDS,/عمليات|حساب|جمع وطرح|ضرب وقسمه/,'math_operations'],
[CARD_MATH_KINDS,/مشروع|بحث|ملف انجاز/,'math_project'],
[CARD_MATH_KINDS,/واجب/,'math_homework'],
[CARD_MATH_KINDS,/عرض|شرح|شفوي/,'math_oral'],
[CARD_MATH_KINDS,/عملي|تطبيق/,'math_practical'],
[CARD_MATH_KINDS,/نشاط|مشاركه|تفاعل/,'math_activity'],
['math_adv',/اختبار|امتحان/,'math_adv_test'],
['math',/اختبار|امتحان/,'math_test'],
['science',/مصطلح/,'sci_terms'],
['science',/تجرب|مختبر|مخبر|عملي|استقصاء/,'sci_practical'],
['science',/ملاحظه|رصد/,'sci_observation'],
['science',/تفسير|ظواهر|استنتاج/,'sci_explain'],
['science',/تقرير|كتابه/,'sci_report'],
['science',/مشروع|بحث|ملف انجاز/,'sci_project'],
['science',/واجب/,'sci_homework'],
['science',/عرض|شفوي|مناقشه/,'sci_oral'],
['science',/نشاط|مشاركه|تفاعل/,'sci_activity'],
['science',/اختبار|امتحان/,'sci_test'],
['physics',/قوانين|قانون/,'phy_laws'],
['physics',/رسم بياني|رسوم بيانيه|علاقات بيانيه/,'phy_graph'],
['physics',/تجرب|مختبر|مخبر|عملي|قياس/,'phy_lab'],
['physics',/مسائل|حسابات/,'phy_problem'],
['physics',/مشروع|بحث|ملف انجاز/,'phy_project'],
['physics',/واجب/,'phy_homework'],
['physics',/عرض|شرح|شفوي/,'phy_oral'],
['physics',/نشاط|مشاركه|تفاعل/,'phy_activity'],
['physics',/اختبار|امتحان/,'phy_test'],
['chemistry',/معادلات|معادله|وزن/,'chem_equations'],
['chemistry',/حسابات|مول|تركيز/,'chem_calc'],
['chemistry',/مختبر|مخبر|عملي|تجرب/,'chem_lab'],
['chemistry',/تقرير|كتابه/,'chem_report'],
['chemistry',/مشروع|بحث|ملف انجاز/,'chem_project'],
['chemistry',/واجب/,'chem_homework'],
['chemistry',/عرض|شفوي|مناقشه/,'chem_report'],
['chemistry',/نشاط|مشاركه|تفاعل/,'chem_activity'],
['chemistry',/اختبار|امتحان/,'chem_concepts'],
['biology',/رسم|رسوم|تراكيب|تشريح|مجهر/,'bio_diagram'],
['biology',/استنتاج|تحليل بيانات/,'bio_infer'],
['biology',/عملي|مختبر|مخبر|فحص|عينات/,'bio_lab'],
['biology',/مشروع|بحث|ملف انجاز/,'bio_project'],
['biology',/واجب/,'bio_homework'],
['biology',/عرض|شفوي|مناقشه/,'bio_oral'],
['biology',/نشاط|مشاركه|تفاعل|ملاحظه/,'bio_activity'],
['biology',/اختبار|امتحان/,'bio_concepts'],
['environment',/ميداني|مسح|جمع بيانات/,'env_field'],
['environment',/مشروع|بحث|مبادره|ملف انجاز/,'env_project'],
['environment',/واجب/,'env_homework'],
['environment',/عملي|تجرب|ملاحظه/,'env_field'],
['environment',/نشاط|مشاركه|مناقشه|عرض|شفوي/,'env_activity'],
['environment',/اختبار|امتحان/,'env_concepts'],
['social',/خرائط|خريطه|رسوم|بياني/,'social_map'],
['social',/استنتاج|مصادر|تحليل/,'social_infer'],
['social',/مشروع|بحث|ملف انجاز/,'social_project'],
['social',/واجب/,'social_homework'],
['social',/عرض|شفوي|مناقشه/,'social_oral'],
['social',/نشاط|مشاركه|تفاعل/,'social_activity'],
['social',/اختبار|امتحان/,'social_test'],
['history',/مصادر|مصدر|وثائق|تحليل/,'hist_source'],
['history',/مشروع|بحث|ملف انجاز/,'hist_project'],
['history',/واجب/,'hist_homework'],
['history',/عرض|شفوي|مناقشه|سرد/,'hist_oral'],
['history',/نشاط|مشاركه|تفاعل/,'hist_source'],
['history',/اختبار|امتحان/,'hist_test'],
['geography',/تقنيات|نظم معلومات|استشعار|خرائط رقميه/,'geo_tech'],
['geography',/ميداني|مسح|جمع بيانات/,'geo_field'],
['geography',/خرائط|خريطه|صور جويه|رسم/,'geo_map'],
['geography',/مشروع|بحث|ملف انجاز/,'geo_project'],
['geography',/واجب/,'geo_homework'],
['geography',/عملي|تطبيق/,'geo_map'],
['geography',/نشاط|مشاركه|مناقشه|عرض|شفوي/,'geo_map'],
['geography',/اختبار|امتحان/,'geo_test'],
['watani',/مشروع|بحث|مبادره|ملف انجاز/,'watani_project'],
['watani',/واجب/,'watani_homework'],
['watani',/نشاط|مشاركه|مناقشه|عرض|شفوي/,'watani_activity'],
['watani',/اختبار|امتحان/,'watani_test'],
['islamic',/تلاوه|تجويد|ترتيل/,'islamic_recite'],
['islamic',/حفظ|تسميع|استظهار/,'islamic_memorize'],
['islamic',/قيم|سلوك|ملاحظه/,'islamic_values'],
['islamic',/مشروع|بحث|ملف انجاز/,'islamic_project'],
['islamic',/واجب/,'islamic_homework'],
['islamic',/عرض|شفوي|مناقشه/,'islamic_oral'],
['islamic',/نشاط|مشاركه|تفاعل/,'islamic_values'],
['islamic',/اختبار|امتحان|نصوص|احكام|فقه|سيره/,'islamic_test'],
['ict',/برمج|خوارزم|كود|روبوت/,'ict_programming'],
['ict',/انتاج|تصميم|عرض تقديمي|مشروع|ملف انجاز/,'ict_production'],
['ict',/واجب/,'ict_homework'],
['ict',/رقمي|تطبيقات|حاسوب|عملي|تطبيق|نشاط|مشاركه/,'ict_digital'],
['ict',/اختبار|امتحان|نظري/,'ict_test'],
['life',/تواصل|جماعي|فريق|قياده/,'life_communication'],
['life',/مشروع|مبادره|ملف انجاز/,'life_project'],
['life',/واجب|مهام يوميه|تنظيم/,'life_homework'],
['life',/عرض|شفوي|مناقشه/,'life_communication'],
['life',/عملي|مهارات|تطبيق|ملاحظه/,'life_practical'],
['life',/نشاط|مشاركه|تفاعل|قرار/,'life_activity'],
['life',/اختبار|امتحان/,'life_activity'],
['art',/تذوق|نقد|تحليل عمل/,'art_critique'],
['art',/رسم|تخطيط/,'art_drawing'],
['art',/مشروع|معرض|ملف انجاز/,'art_project'],
['art',/واجب/,'art_homework'],
['art',/عملي|فني|تلوين|خامات|نشاط|مشاركه/,'art_practical'],
['art',/اختبار|امتحان|نظري/,'art_test'],
['music',/ايقاع|نوته|قراءه موسيقيه/,'music_rhythm'],
['music',/استماع|تذوق/,'music_listening'],
['music',/عزف|غناء|اداء|عملي|نشاط|مشاركه|مشروع/,'music_performance'],
['music',/واجب|تدريب/,'music_homework'],
['music',/اختبار|امتحان|نظري|مصطلح/,'music_theory'],
['sport',/لياقه|تحمل|بدني/,'sport_fitness'],
['sport',/جماعي|فريق|قواعد اللعب|روح رياضيه/,'sport_team'],
['sport',/واجب|مهام/,'sport_homework'],
['sport',/عملي|مهارات|حركي|نشاط|مشاركه|مشروع/,'sport_practical'],
['sport',/اختبار|امتحان|نظري|صحي/,'sport_test'],
['economics',/حسابات|ماليه|مؤشرات|جداول/,'econ_calc'],
['economics',/حاله|تحليل|قرار/,'econ_case'],
['economics',/مشروع|خطه عمل|رياده|ملف انجاز/,'econ_project'],
['economics',/واجب/,'econ_homework'],
['economics',/عرض|شفوي|مناقشه/,'econ_oral'],
['economics',/نشاط|مشاركه|تفاعل/,'econ_case'],
['economics',/اختبار|امتحان/,'econ_concepts'],
[CARD_FOREIGN_KINDS,/project|مشروع/,'for_project'],
[CARD_FOREIGN_KINDS,/homework|واجب/,'for_homework'],
[CARD_FOREIGN_KINDS,/presentation|speaking|oral|عرض|شفوي|تحدث/,'for_oral'],
[CARD_FOREIGN_KINDS,/interaction|participation|مشاركه|تفاعل/,'for_interaction'],
[CARD_FOREIGN_KINDS,/listening|استماع/,'for_listening'],
[CARD_FOREIGN_KINDS,/reading|قراءه/,'for_reading'],
[CARD_FOREIGN_KINDS,/writing|كتابه/,'for_writing'],
[CARD_FOREIGN_KINDS,/grammar|vocab|قواعد|مفردات/,'for_grammar'],
[CARD_FOREIGN_KINDS,/test|quiz|exam|اختبار|امتحان|نشاط|activity/,'for_test'],
['*',/واجب|homework/,'g_homework'],
['*',/مشروع|بحث|ملف انجاز|project/,'g_project'],
['*',/مشاركه|تفاعل|interaction|participation/,'g_participation'],
['*',/عرض|شفوي|تحدث|presentation|speaking/,'g_oral'],
['*',/استماع|listening/,'g_listening'],
['*',/قراءه|reading/,'g_reading'],
['*',/كتابه|تعبير|writing/,'g_writing'],
['*',/حفظ|تسميع/,'g_memorize'],
['*',/عملي|تطبيق|practical/,'g_practical'],
['*',/نشاط|activity/,'g_activity'],
['*',/ملاحظه|observation/,'g_observation'],
['*',/اختبار|امتحان|test|quiz|exam/,'g_test']
];
/* مهارة افتراضية لكل مادة معروفة إن جاء اسم الأداة غامضًا لا يدل على
نوعها، فلا تسقط بطاقة مادة معروفة إلى وصف عام. */
const CARD_SUBJECT_DEFAULTS={
arabic:'ar_test',english:'en_test',math:'math_test',
math_adv:'math_adv_test',science:'sci_test',physics:'phy_test',
chemistry:'chem_concepts',biology:'bio_concepts',
environment:'env_concepts',social:'social_test',history:'hist_test',
geography:'geo_test',watani:'watani_test',islamic:'islamic_test',
ict:'ict_test',life:'life_practical',art:'art_practical',
music:'music_performance',sport:'sport_practical',
economics:'econ_concepts',french:'for_test',german:'for_test',
foreign:'for_test'
};
function cardSubjectKind(subject){
const s=cardKey(subject);
if(/هذا وطني|وطني/.test(s))return 'watani';
if(/اسلاميه|قران|فقه/.test(s))return 'islamic';
if(/عربي|اداب/.test(s))return 'arabic';
if(/انجليز|english/.test(s))return 'english';
if(/فرنسي|french/.test(s))return 'french';
if(/الماني|german/.test(s))return 'german';
if(/اسباني|صيني|ياباني|كوري|روسي|ايطالي|لغه اجنبيه|لغات اجنبيه/.test(s))return 'foreign';
if(/رياضيات[^ ]* [^ ]*متقدم|advanced math/.test(s))return 'math_adv';
if(/رياضيات|math/.test(s))return 'math';
if(/فيزياء|physics/.test(s))return 'physics';
if(/كيمياء|chemistry/.test(s))return 'chemistry';
if(/احياء|biology/.test(s))return 'biology';
if(/بيي|بيئ|environment/.test(s))return 'environment';
if(/تقنيه المعلومات|حاسوب|computer|معلوماتيه/.test(s))return 'ict';
if(/العلوم|^علوم(\s|$)|science/.test(s))return 'science';
if(/جغرافيا|geography/.test(s))return 'geography';
if(/تاريخ|history/.test(s))return 'history';
if(/اجتماعيه|اجتماعيات/.test(s))return 'social';
if(/اقتصاد|اداره الاعمال|اداره اعمال|رياده|business|economics/.test(s))return 'economics';
if(/حياتيه/.test(s))return 'life';
if(/موسيقي|music/.test(s))return 'music';
if(/فنون|تشكيليه|تربيه فنيه/.test(s))return 'art';
if(/رياضه|بدنيه|sport|physical/.test(s))return 'sport';
return 'generic';
}
function cardSkillEntry(key,subjectKind){
const e=CARD_SKILL_BOOK[key];
const lang=subjectKind==='french'?'الفرنسية':
subjectKind==='german'?'الألمانية':'الأجنبية';
const fill=t=>String(t).replace(/\{lang\}/g,lang);
return{kind:e[0],skill:fill(e[1]),cause:fill(e[2]),
step:fill(e[3]),challenge:fill(e[4])};
}
function cardSkillFor(subjectKind,toolName){
const name=cardKey(toolName);
for(const rule of CARD_SKILL_RULES){
const subjects=Array.isArray(rule[0])?rule[0]:[rule[0]];
if((subjects.indexOf('*')>=0||subjects.indexOf(subjectKind)>=0)&&
rule[1].test(name))
return cardSkillEntry(rule[2],subjectKind);
}
if(CARD_SUBJECT_DEFAULTS[subjectKind])
return cardSkillEntry(CARD_SUBJECT_DEFAULTS[subjectKind],subjectKind);
const tool=String(toolName||'هذه الأداة').trim()||'هذه الأداة';
return{kind:'activity',
skill:'إتقان مهارة «'+tool+'» وتطبيقها بثقة',
cause:'قد يعود ذلك إلى حاجة مهارة «'+tool+'» إلى تدريب أكثر انتظامًا وتغذية راجعة واضحة',
step:'تدريب قصير منتظم على «'+tool+'» مرة أو مرتين أسبوعيًا مع مراجعة أخطائه أولًا بأول',
challenge:'مهمة إثرائية متقدمة في «'+tool+'» يختارها مع معلمه ويعرض نتيجتها'};
}
/* نطاقات الوصف: إتقان تام، تميّز، جيد جدًا، جيد، يحتاج تعزيزًا،
يحتاج دعمًا، ولكل نطاق صياغات متعددة لنقاط القوة وللتحسين. */
const CARD_BANDS=[
{min:99.5,label:'إتقان تام'},
{min:90,label:'تميّز'},
{min:80,label:'جيد جدًا'},
{min:70,label:'جيد'},
{min:60,label:'يحتاج إلى تعزيز'},
{min:0,label:'يحتاج إلى دعم'}
];
function cardBandIndex(pct){
for(let i=0;i<CARD_BANDS.length;i++)
if(pct>=CARD_BANDS[i].min)return i;
return CARD_BANDS.length-1;
}
const CARD_STRENGTH_TEMPLATES=[
['بلغ الإتقان التام في «{tool}» ({score} من {max}، {pct}%)، وهو ما يعكس {skill} على أكمل وجه.',
'درجة كاملة في «{tool}» ({score}/{max})؛ إتقان يليق بأن يكون قدوة في {skill}.',
'أتمّ «{tool}» بلا أي نقص ({pct}%)، فأظهر {skill} بصورة مكتملة تستحق الإشادة.',
'في «{tool}» حقق العلامة الكاملة ({score} من {max})، دليل واضح على رسوخ {skill} لديه.',
'لا نقص في «{tool}» إطلاقًا ({score}/{max})؛ إتقان تام في {skill}.',
'ختم «{tool}» بدرجة كاملة ({pct}%)، وهو إتقان نادر في {skill} يستحق أن يُحتفى به.'],
['تميّز في «{tool}» ({score} من {max}، {pct}%)، ويظهر ذلك جليًا في {skill}.',
'أداء لافت في «{tool}» بنسبة {pct}% ({score}/{max})، يعكس قوة حقيقية في {skill}.',
'من أبرز مواطن قوته «{tool}» ({pct}%)، حيث يتجلى {skill} بثقة ووضوح.',
'حقق في «{tool}» {score} من {max} ({pct}%)، وهو مستوى متميز في {skill} يستحق التعزيز.',
'«{tool}» شاهد على تميزه ({pct}%)، إذ يتقدم فيها على متوسط أدواته بنحو {aboveAvg}.',
'يبدع في «{tool}» بنسبة {pct}% ({score}/{max})، فـ{skill} من أسلحته القوية في المادة.'],
['أداء جيد جدًا في «{tool}» ({score} من {max}، {pct}%)، يدل على تقدم ثابت في {skill}.',
'يُحسن في «{tool}» بنسبة {pct}% ({score}/{max})، وقربه من التميز في {skill} واضح.',
'من نقاط قوته «{tool}» ({pct}%)؛ ف{skill} عنده في مستوى جيد جدًا وقابل للارتقاء.',
'حقق {score} من {max} في «{tool}» ({pct}%)، أداء جيد جدًا في {skill} يفصله عن الكمال {gap} فقط.',
'«{tool}» من مواطن قوته ({pct}%)، و{skill} عنده على بعد خطوة من التميز.',
'تقدمه في «{tool}» واضح ({score}/{max})، إذ يعلو متوسط أدواته بنحو {aboveAvg}.'],
['أفضل أدائه في «{tool}» ({score} من {max}، {pct}%)، وهو أساس جيد في {skill} يُبنى عليه.',
'يظهر تقدمه أوضح ما يكون في «{tool}» بنسبة {pct}%، فـ{skill} عنده في مستوى جيد.',
'«{tool}» من أقوى أدواته ({score}/{max})، ويعكس بداية طيبة في {skill} تستحق التشجيع.',
'حقق في «{tool}» {pct}%، مستوى جيد في {skill} يمكن أن يرتفع بمزيد من التدريب المنتظم.',
'«{tool}» تتصدر أدواته بنسبة {pct}%، وهي قاعدة صلبة في {skill} يُبنى عليها التقدم.',
'أحسن ما يكون في «{tool}» ({score} من {max})، فـ{skill} أقرب مهاراته إلى التميز.'],
['أقرب أدواته إلى الإتقان «{tool}» ({score} من {max}، {pct}%)، وهي نقطة انطلاق طيبة في {skill}.',
'يظهر جهده أوضح في «{tool}» بنسبة {pct}%، فهي مدخل طيب لبناء ثقته بنفسه في {skill}.',
'«{tool}» أفضل ما لديه حتى الآن ({score}/{max})، وبالتشجيع يتحول {skill} إلى قوة حقيقية.',
'في «{tool}» حقق {pct}%، وهي أعلى أدواته؛ {skill} بذرة قوة تحتاج إلى رعاية وتشجيع.',
'«{tool}» ({score}/{max}) أفضل محطاته حتى الآن، والانطلاق منها في {skill} يمنحه ثقة متزايدة.'],
['رغم حاجته إلى الدعم، فإن «{tool}» ({score} من {max}، {pct}%) هي أقرب نقطة يبدأ منها في {skill}.',
'أفضل محاولاته حتى الآن في «{tool}» بنسبة {pct}%، وهي بداية تُبنى عليها خطة الدعم في {skill}.',
'يُلاحظ بذله جهدًا في «{tool}» ({score}/{max})، وتشجيعه على {skill} خطوة أولى مهمة.',
'«{tool}» ({pct}%) هي الأقرب إلى قلبه من أدواته، والانطلاق منها في {skill} يمنحه دفعة ثقة.',
'رغم صعوبة المادة عليه، يبذل في «{tool}» جهدًا ظاهرًا ({score} من {max}) يستحق التقدير والتشجيع.']
];
const CARD_IMPROVE_TEMPLATES=[
['حتى أضعف أدواته «{tool}» في مستوى الإتقان ({score} من {max}، {pct}%)، ولا ضعف يُذكر فيها.'],
['حتى أضعف أدواته «{tool}» متميزة ({score} من {max}، {pct}%)، و{skill} أقربها إلى مزيد من الصقل.',
'«{tool}» ({pct}%) هي الأدنى بين أدواته رغم تميزها، وصقل {skill} يقرّبه من الإتقان التام.'],
['حتى أضعف أدواته «{tool}» في مستوى جيد جدًا ({score} من {max}، {pct}%)، و{skill} أقربها إلى مزيد من الصقل.',
'«{tool}» ({pct}%) هي الأدنى بين أدواته رغم جودتها، وصقل {skill} يقرّبه من التميز.',
'أدناها «{tool}» بنسبة {pct}%، وهي جيدة جدًا في ذاتها؛ مزيد من العناية ب{skill} يرفعها إلى التميز.'],
['أقرب أدواته إلى التحسين «{tool}» ({score} من {max}، {pct}%)؛ ف{skill} في مستوى جيد لكنه دون بقية أدواته.',
'في «{tool}» مستواه جيد ({pct}%)، ورفع {skill} إلى مستوى بقية أدواته هدف قريب المنال.',
'«{tool}» ({score}/{max}) ليست ضعفًا بقدر ما هي فرصة لرفع {skill} درجة أخرى.',
'نسبته في «{tool}» {pct}%، ويفصله عن الدرجة الكاملة {gap}؛ تعزيز {skill} يقصّر هذا الفارق.'],
['يحتاج إلى تعزيز في «{tool}» ({score} من {max}، {pct}%)؛ إذ لم يصل {skill} بعد إلى المستوى المأمول.',
'«{tool}» من الأدوات التي تحتاج عناية أكبر ({pct}%)، وهي مهارة قابلة للتحسن بخطوات منتظمة.',
'حقق في «{tool}» {score} من {max}، ويفصله عن الدرجة الكاملة {gap}، وفيه حاجة إلى مزيد من التدريب على {skill}.',
'نسبته في «{tool}» {pct}%، وهي فرصة لتعزيز {skill} قبل أن يتسع الفارق عن بقية أدواته.'],
['يحتاج إلى دعم ومتابعة في «{tool}» ({score} من {max}، {pct}%)؛ إذ لم يترسخ {skill} بعد.',
'أضعف أدواته «{tool}» بنسبة {pct}% ({score}/{max})، و{skill} في حاجة إلى بناء هادئ من الأساس.',
'في «{tool}» حقق {score} من {max} ({pct}%)، وهو ما يشير إلى حاجة {skill} إلى عناية خاصة.',
'يتعثر في «{tool}» ({pct}%)، و{skill} أولوية للدعم والمتابعة في الفترة القادمة.']
];
const CARD_CHALLENGE_TEMPLATES=[
'ولتعزيز هذا التميز يُقترح: {challenge}.',
'وتحدٍّ مناسب لمستواه: {challenge}.',
'ويمكن دفعه خطوة أبعد ب{challenge}.',
'وللحفاظ على هذا المستوى وتطويره: {challenge}.',
'ومكافأة تليق بتميزه وتدفعه أبعد: {challenge}.',
'وخطوة إثرائية مقترحة لمواصلة التألق: {challenge}.'
];
const CARD_STEP_TEMPLATES=[
'الخطوة العملية: {step}. وهدف قريب قابل للقياس: رفع «{tool}» إلى نحو {goalScore} من {max} ({goalPct}%).',
'ويُقترح عمليًا: {step}، على أن يكون الهدف القريب {goalScore} من {max} ({goalPct}%) في «{tool}».',
'خطة بسيطة للتحسين: {step}. والهدف أن تصل «{tool}» إلى {goalPct}% تقريبًا ({goalScore} من {max}).',
'وسبيل التحسن: {step}، بهدف قريب هو {goalScore} من {max} في «{tool}» ({goalPct}%).'
];
function cardGoal(row){
const targetPct=Math.min(95,Math.max(Math.ceil((row.pct+8)/5)*5,
Math.ceil(row.pct)+5));
let goalScore=Math.min(row.max,
Math.ceil(row.max*targetPct/100*2)/2);
if(goalScore<=row.value)goalScore=Math.min(row.max,row.value+0.5);
return{goalPct:Math.round(goalScore/row.max*100),
goalScore:fmtNum(goalScore)};
}
function cardRowMap(row){
const goal=cardGoal(row);
return{tool:row.name,skill:row.skill.skill,score:fmtNum(row.value),
max:fmtNum(row.max),pct:Math.round(row.pct),
gap:fmtNum(Math.round((row.max-row.value)*100)/100),
goalScore:goal.goalScore,goalPct:goal.goalPct,
aboveAvg:(function(n){return n+' '+(n>=3&&n<=10?'نقاط':'نقطة');})
(Math.max(0,Math.round(row.pct-(row.meanPct!=null?row.meanPct:row.pct)))),
aboveAvgNum:Math.max(0,Math.round(row.pct-(row.meanPct!=null?row.meanPct:row.pct))),
cause:row.skill.cause,step:row.skill.step,
challenge:row.skill.challenge};
}
function cardLevelLabel(pct){
if(pct>=90)return 'ممتاز';
if(pct>=80)return 'جيد جدًا';
if(pct>=70)return 'جيد';
if(pct>=60)return 'مقبول';
if(pct>=50)return 'يحتاج إلى تعزيز';
return 'يحتاج إلى دعم ومتابعة';
}
/* كشف نمط الطالب من توزيع نسب أدواته لا من عبارات جاهزة: متوسطات
أنواع الأدوات (شفوي، اختبارات، واجبات، كتابي، حفظ، عملي) والفارق
بين أعلاها وأدناها والمستوى العام. */
function cardPattern(recorded,overallPct,seed){
const byKind={};
for(const r of recorded){
const k=r.skill.kind;
if(!byKind[k])byKind[k]=[];
byKind[k].push(r.pct);
}
const avg=k=>byKind[k]&&byKind[k].length?
byKind[k].reduce((a,v)=>a+v,0)/byKind[k].length:null;
const oral=avg('oral'),test=avg('test'),homework=avg('homework'),
writing=avg('writing'),memorize=avg('memorize'),
practical=avg('practical'),reading=avg('reading');
const pcts=recorded.map(r=>r.pct);
const spread=Math.max(...pcts)-Math.min(...pcts);
const r0=v=>Math.round(v);
function pick(list){return cardPick(list,seed+'|pattern');}
if(recorded.length>=3&&Math.min(...pcts)>=90)
return{label:'متميّز شامل',sentence:pick([
'نمطه متميز شامل؛ أدواته المرصودة كلها في مستوى مرتفع ومتقارب، فلا فجوة تُذكر بين مهارة وأخرى.',
'يتميز في جميع أدواته المرصودة دون استثناء، وتقارب نسبها يدل على إتقان متوازن لا يعتمد على مهارة واحدة.',
'تفوقه شامل لا جزئي؛ فأدنى أدواته المرصودة لا تقل عن '+r0(Math.min(...pcts))+'%، وهو ما يجعله من صفوة طلبة المادة.'])};
if(overallPct<50&&spread<25)
return{label:'يحتاج دعمًا أساسيًا',sentence:pick([
'نمطه العام يشير إلى حاجة إلى دعم أساسي هادئ في مهارات المادة، يبدأ بالأقرب إلى الإتقان ثم يتدرج دون استعجال.',
'أدواته متقاربة في مستواها المنخفض، ما يعني أن الأساس يحتاج إلى إعادة بناء تدريجية بتشجيع مستمر لا بمقارنة بالآخرين.',
'يحتاج إلى خطة دعم أساسية لطيفة؛ فالمهارات لم تترسخ بعد، والتحسن التدريجي بخطوات صغيرة هدف واقعي ومشجع.'])};
if(oral!=null&&test!=null&&oral-test>=15)
return{label:'قوي في الأداء الشفوي، أضعف في الاختبارات',sentence:pick([
'نمطه واضح: قوي في الأداء الشفوي ('+r0(oral)+'%) أضعف في الاختبارات ('+r0(test)+'%)، فقدرته حاضرة عند الكلام وتحتاج أن تظهر على الورق.',
'يتألق شفويًا بنسبة '+r0(oral)+'% بينما تنخفض نسبته في الاختبارات إلى '+r0(test)+'%؛ الفارق غالبًا في إدارة وقت الاختبار وقراءة السؤال لا في الفهم.',
'حضوره الشفوي أقوى من أدائه الاختباري بفارق '+r0(oral-test)+' نقطة، وهو ما يستحق تدريبًا على أسئلة الاختبارات القصيرة.',
'إذا تحدث أبدع ('+r0(oral)+'%)، وإذا اختُبر تراجع إلى '+r0(test)+'%؛ جسره إلى التميز تدريب قصير منتظم على نمط أسئلة الاختبار.'])};
if(practical!=null&&test!=null&&practical-test>=15)
return{label:'قوي في الأداء العملي، أضعف في الاختبارات',sentence:pick([
'نمطه عملي بامتياز: أداؤه العملي '+r0(practical)+'% بينما اختباراته '+r0(test)+'%، فيتعلم بيده أكثر مما يتعلم بالحفظ.',
'يتقن التطبيق العملي ('+r0(practical)+'%) أكثر من الاختبارات النظرية ('+r0(test)+'%)، وربط النظرية بالتطبيق يقرّب الفارق.'])};
if(test!=null&&oral!=null&&test-oral>=15)
return{label:'قوي في الاختبارات، يحتاج ثقة شفوية',sentence:pick([
'نمطه عكس كثيرين: قوي في الاختبارات ('+r0(test)+'%) يحتاج ثقة في الأداء الشفوي ('+r0(oral)+'%)، فعلمه حاضر ويحتاج جرأة على إظهاره.',
'يتفوق على الورق بنسبة '+r0(test)+'% ويتراجع شفويًا إلى '+r0(oral)+'%؛ تشجيعه على الكلام أمام الصف يطلق قدرته.'])};
if(homework!=null&&test!=null&&homework>=85&&homework-test>=15)
return{label:'مجتهد في الواجبات، يحتاج نقل جهده إلى الاختبار',sentence:pick([
'مجتهد في واجباته ('+r0(homework)+'%) لكن جهده لا ينتقل كاملًا إلى الاختبار ('+r0(test)+'%)، فمراجعة قصيرة قبل الاختبار تحصد ثمرة اجتهاده.',
'التزامه اليومي ممتاز بنسبة '+r0(homework)+'%، ولو رافقته مراجعة مركزة قبل الاختبار لاقتربت نسبة اختباراته ('+r0(test)+'%) منها.'])};
if(homework!=null&&test!=null&&test-homework>=15&&homework<70)
return{label:'قدرة جيدة يعيقها ضعف المتابعة اليومية',sentence:pick([
'قدرته في الاختبار ('+r0(test)+'%) أعلى من متابعته اليومية ('+r0(homework)+'%)، فالواجب المنتظم هو ما ينقصه لا الفهم.',
'يفهم ويؤدي وقت الاختبار بنسبة '+r0(test)+'%، لكن واجباته عند '+r0(homework)+'%؛ انتظام المتابعة اليومية يرفع مستواه العام سريعًا.'])};
if(memorize!=null&&test!=null&&memorize-test>=15)
return{label:'حفظه قوي، يحتاج فهمًا وتطبيقًا',sentence:pick([
'حفظه قوي ('+r0(memorize)+'%) لكن تطبيقه في الاختبار أقل ('+r0(test)+'%)، فيحتاج أن يربط ما يحفظه بمعناه واستخدامه.',
'يستظهر بدقة بنسبة '+r0(memorize)+'% ويتراجع عند التطبيق إلى '+r0(test)+'%؛ أسئلة الفهم بعد الحفظ تسد هذه الفجوة.'])};
if(writing!=null&&oral!=null&&writing-oral>=15)
return{label:'قوي كتابيًا، يحتاج جرأة شفوية',sentence:pick([
'قوته كتابية ('+r0(writing)+'%) أكثر منها شفوية ('+r0(oral)+'%)، فيعبّر بقلمه أجرأ مما يعبّر بلسانه.',
'يكتب بمستوى '+r0(writing)+'% ويتحدث بمستوى '+r0(oral)+'%؛ فرص كلام قصيرة متكررة توازن بينهما.'])};
if(reading!=null&&writing!=null&&reading-writing>=15)
return{label:'قارئ جيد، يحتاج تطوير الكتابة',sentence:pick([
'يقرأ ويفهم بمستوى '+r0(reading)+'% بينما كتابته عند '+r0(writing)+'%، فمدخلاته اللغوية أقوى من مخرجاته.',
'قراءته ('+r0(reading)+'%) تتقدم على كتابته ('+r0(writing)+'%)، وتحويل ما يقرأه إلى كتابة قصيرة يطوّر الثانية.'])};
if(spread>=30)
return{label:'متذبذب بين الأدوات',sentence:pick([
'أداؤه متذبذب بين الأدوات بفارق '+r0(spread)+' نقطة بين أعلاها وأدناها، ففيه مهارات قوية وأخرى تحتاج عناية مركزة.',
'تتفاوت نسب أدواته تفاوتًا كبيرًا ('+r0(spread)+' نقطة)، ما يعني أن التحسن الأسرع يأتي من معالجة الأداة الأضعف لا من رفع الجميع.'])};
if(overallPct>=85&&spread<=15)
return{label:'متوازن متفوق',sentence:pick([
'أداؤه متوازن ومتفوق؛ نسب أدواته متقاربة في مستوى مرتفع، فلا مهارة تتخلف عن أخواتها.',
'توازنه لافت: مهاراته تسير معًا في مستوى عالٍ دون فجوات، وهو ما يدل على تأسيس متين.'])};
if(spread<=12)
return{label:'متوازن',sentence:pick([
'أداؤه متوازن بين الأدوات؛ نسبها متقاربة، فتقدمه عام لا يقوم على مهارة دون أخرى.',
'مهاراته متقاربة المستوى، فأي تحسن في واحدة منها ينعكس على مستواه العام كله.'])};
if(overallPct>=85){
const weakest=recorded.slice().sort((a,b)=>a.pct-b.pct)[0];
return{label:'متفوق يقترب من الإتقان الشامل',sentence:pick([
'مستواه متفوق في مجمله، وأقرب أدواته إلى الصقل «'+weakest.name+'» بنسبة '+r0(weakest.pct)+'%، فالفجوة صغيرة وقابلة للإغلاق بعناية مركزة.',
'تفوقه عام لا جزئي؛ فأغلب أدواته في القمة، وأدناها «'+weakest.name+'» عند '+r0(weakest.pct)+'%، وهي على بعد خطوة من اللحاق بها.'])};
}
if(overallPct>=70)
return{label:'تقدم مطّرد',sentence:pick([
'تقدمه مطّرد في أغلب الأدوات، والفارق بينها معتدل يمكن تقليصه بعناية مركزة بالأضعف.',
'يسير في تقدم ثابت؛ أغلب مهاراته في مستوى طيب، والأضعف منها قريبة من اللحاق بها.',
'خطواته ثابتة نحو الأعلى؛ مهاراته تتقدم معًا دون تعثر يُذكر في أي منها.'])};
return{label:'يبني أساسه تدريجيًا',sentence:pick([
'يبني أساسه تدريجيًا؛ مهاراته في طور الترسخ، والمتابعة المنتظمة تصنع فرقًا واضحًا مع الوقت.',
'مستواه في مرحلة البناء؛ خطوات صغيرة منتظمة في الأدوات الأضعف ترفع مستواه العام بهدوء.'])};
}
function studentCard(data,group,student,opts){
opts=opts||{};
const subject=data.meta.subject||'';
const subjectKind=cardSubjectKind(subject);
const rows=data.tools.map((t,i)=>({name:t.name,max:t.max,
value:student.tools[i],pct:cardPct(student.tools[i],t.max),
skill:cardSkillFor(subjectKind,t.name)}));
const recorded=rows.filter(r=>r.value!=null);
const seedBase=student.name+'|'+subject;
/* كسر تعادل الأدوات المتساوية النسبة ببذرة اسم الطالب، حتى لا
تُبرز البطاقة الأدوات نفسها عند كل المتفوقين المتعادلين. */
const sorted=recorded.slice().sort((a,b)=>b.pct-a.pct||
cardHash(seedBase+'|tie|'+a.name)-cardHash(seedBase+'|tie|'+b.name));
const cont={label:'التقويم المستمر',value:student.cont,max:data.contMax,
pct:cardPct(student.cont,data.contMax)};
const totals=[cont];
let total=null;
if(data.hasFinal){
totals.push({label:'الامتحان النهائي',value:student.final,
max:data.finalMax,pct:cardPct(student.final,data.finalMax)});
total={label:'المجموع الكلي',
value:student.cont!=null&&student.final!=null?
Math.round((student.cont+student.final)*100)/100:null,
max:data.totalMax,
pct:student.cont!=null&&student.final!=null?
cardPct(student.cont+student.final,data.totalMax):null};
totals.push(total);
}
const overall=total&&total.value!=null?
{pct:total.pct,label:'من المجموع'}:
cont.value!=null?{pct:cont.pct,label:'من المستمر'}:null;
const missingNames=rows.filter(r=>r.value==null).map(r=>r.name);
let strengths=[],improve=[],strengthText,improveText,
analysisText,patternLabel='';
if(!recorded.length){
strengthText='لم تُرصد درجات بعد؛ ستظهر نقاط القوة مع اكتمال الرصد.';
improveText='عند رصد الدرجات سنحدد معًا أولويات التحسين بهدوء.';
analysisText='لم تُرصد أي درجة بعد في '+(subject||'هذه المادة')+
'، فلا قراءة ممكنة للأداء حتى يكتمل الرصد؛ الشرطة في الكشف تعني «لم تُرصد بعد» لا درجة صفرية.';
patternLabel='بانتظار الرصد';
}else{
const meanPct=recorded.reduce((a,r)=>a+r.pct,0)/recorded.length;
recorded.forEach(r=>{r.meanPct=meanPct;});
const overallPct=missingNames.length?meanPct:
(overall?overall.pct:meanPct);
const nStrength=recorded.length>=6&&sorted[2].pct>=88?3:
recorded.length>=3?2:1;
strengths=sorted.slice(0,nStrength);
const rest=sorted.slice(nStrength);
/* لا تدخل أداة متميزة (85% فأكثر) في «يحتاج إلى تحسين» ولو
كانت من أضعف الباقي بعد إبراز نقاط القوة. */
improve=rest.filter(r=>r.pct<85).slice(-2).reverse();
const weakest=sorted[sorted.length-1];
/* نقاط القوة: أقوى أداتين (وثلاث إن تميزت الثالثة) بوصف مهارة
محدد، وتحدٍّ إثرائي لمن أبدع. */
const sParts=strengths.map((r,idx)=>{
if(idx>0&&r.skill.skill===strengths[0].skill.skill)
return cardFill(cardPick([
'و«{tool}» ({score} من {max}، {pct}%) تؤكد القوة نفسها في {skill}.',
'كما أن «{tool}» بنسبة {pct}% شاهد آخر على رسوخ {skill} لديه.'],
seedBase+'|strength|'+r.name+'|'+Math.round(r.pct)),
cardRowMap(r));
const rowMap=cardRowMap(r);
let templates=CARD_STRENGTH_TEMPLATES[cardBandIndex(r.pct)];
if(rowMap.aboveAvgNum<2)
templates=templates.filter(t=>t.indexOf('{aboveAvg}')<0);
return cardFill(
cardPick(templates,
seedBase+'|strength|'+r.name+'|'+Math.round(r.pct)),
rowMap);
});
const top=strengths[0];
if(top.pct>=80){
const challengeRow=strengths.filter(r=>r.pct>=80)
.slice().sort((a,b)=>b.max-a.max)[0]||top;
sParts.push(cardFill(cardPick(CARD_CHALLENGE_TEMPLATES,
seedBase+'|challenge|'+challengeRow.name+'|'+
Math.round(challengeRow.pct)),cardRowMap(challengeRow)));
}else if(top.pct>=60){
sParts.push(cardPick([
'وتشجيعه على هذه المهارة مدخل لرفع بقية أدواته إلى مستواها.',
'والبناء على هذه القوة بالتشجيع والمتابعة يقرّبه من التميز.',
'فليحافظ على هذا الجهد، وليكن أساسًا لتقدم أوسع في المادة.'],
seedBase+'|encourage|'+top.name));
}else{
sParts.push(cardPick([
'والاحتفاء بكل تقدم صغير فيها يبني ثقته ويدفعه للمزيد.',
'وخطوات صغيرة مشجعة هنا تصنع بداية حقيقية للتحسن.',
'فالتشجيع الصادق على هذا الجهد أول مفاتيح تقدمه.'],
seedBase+'|encourage|'+top.name));
}
strengthText=sParts.join(' ');
/* ما يحتاج إلى تحسين: أضعف أداتين بسبب محتمل وخطوة عملية وهدف
قريب لكل مهارة، أو محافظة وتحدٍّ إن لم يوجد ضعف حقيقي، أو
خطة دعم لطيفة إن كان الكل ضعيفًا. */
if(recorded.length===1){
const only=recorded[0];
improve=[only];
improveText=only.pct>=85?
'الأداة الوحيدة المرصودة حتى الآن في مستوى متميز، ومع رصد بقية الأدوات ستتضح الصورة كاملة. '+
cardFill(cardPick(CARD_CHALLENGE_TEMPLATES,
seedBase+'|challenge|'+only.name),cardRowMap(only)):
'مع رصد بقية الأدوات ستتضح أولويات التحسين أكثر؛ وحتى ذلك الحين فالعناية ب'+
only.skill.skill+' هي الأولوية. '+only.skill.cause+'. '+
cardFill(cardPick(CARD_STEP_TEMPLATES,
seedBase+'|step|'+only.name+'|'+Math.round(only.pct)),
cardRowMap(only));
}else if(weakest.pct>=85){
improve=[weakest];
const floor=weakest.pct>=90?90:85;
improveText=cardFill(cardPick([
'لا يظهر ضعف حقيقي في أي أداة؛ أدناها «{tool}» بنسبة {pct}% ({score}/{max})، والمطلوب المحافظة على هذا التوازن الجميل.',
'مستواه متقارب ومرتفع في جميع الأدوات، وأقربها إلى الصقل «{tool}» ({pct}%) دون أن يكون ذلك ضعفًا يُعالج.',
'جميع أدواته في مستوى متميز، وأدناها «{tool}» {score} من {max}؛ فالتحدي الآن هو الثبات والتوسع لا المعالجة.'],
seedBase+'|noweak|'+weakest.name+'|'+Math.round(weakest.pct)),
cardRowMap(weakest))+' '+
cardFill(cardPick(CARD_CHALLENGE_TEMPLATES,
seedBase+'|challenge|'+weakest.name+'|'+Math.round(weakest.pct)),
cardRowMap(weakest))+
' وهدف قريب قابل للقياس: الحفاظ على جميع الأدوات فوق '+floor+'% في الرصد القادم.';
}else{
const iParts=improve.map((r,idx)=>{
const map=cardRowMap(r);
const sentence=cardFill(
cardPick(CARD_IMPROVE_TEMPLATES[cardBandIndex(r.pct)],
seedBase+'|improve|'+r.name+'|'+Math.round(r.pct)),map);
if(idx===0)
return sentence+' '+r.skill.cause+'. '+cardFill(
cardPick(CARD_STEP_TEMPLATES,
seedBase+'|step|'+r.name+'|'+Math.round(r.pct)),map);
if(r.skill.skill===improve[0].skill.skill)
return sentence+' وينطبق عليه السبب نفسه والخطوة العملية نفسها، وهدفه القريب '+
map.goalScore+' من '+map.max+' ('+map.goalPct+'%).';
return sentence+' '+r.skill.cause+'، وخطوته العملية: '+
r.skill.step+'، وهدفه القريب '+map.goalScore+' من '+
map.max+' ('+map.goalPct+'%).';
});
if(improve.length<2&&rest.length>improve.length)
iParts.push(cardPick([
'وبقية أدواته في مستوى متميز لا يحتاج إلا إلى المحافظة عليه.',
'وما عدا ذلك فأدواته مرتفعة المستوى، فالتركيز على ما تقدم يكفي.'],
seedBase+'|restfine'));
if(overallPct<55)
iParts.push(cardPick([
'وخطة الدعم تبدأ بالأقرب إلى الإتقان ثم تتدرج بهدوء، دون استعجال أو مقارنة بالآخرين؛ فكل خطوة صغيرة تقدم حقيقي.',
'والمطلوب خطة دعم لطيفة منتظمة لا ضغطًا إضافيًا؛ فالثقة تُبنى بالنجاحات الصغيرة المتتالية.'],
seedBase+'|supportplan'));
improveText=iParts.join(' ');
}
/* قراءة في أداء الطالب: المستوى العام والنمط والتوازن بين
المستمر والنهائي، والشرطة لا تدخل التحليل. */
const pattern=cardPattern(recorded,overallPct,seedBase);
patternLabel=pattern.label;
const basis=missingNames.length?{word:'الأدوات المرصودة',score:'',max:''}:
total&&total.value!=null?
{word:'المجموع الكلي',score:fmtNum(total.value),max:fmtNum(total.max)}:
cont.value!=null?
{word:'التقويم المستمر',score:fmtNum(cont.value),max:fmtNum(cont.max)}:
{word:'الأدوات المرصودة',score:'',max:''};
const level=cardLevelLabel(overallPct);
const subjectWord=subject||'هذه المادة';
let reading=cardFill(cardPick([
'مستواه العام في {subject} {level}؛ حقق {score} من {max} ({pct}%) في {basis}.',
'يقف مستواه العام عند {level} في {subject}، بـ{score} من {max} ({pct}%) في {basis}.',
'قراءة درجاته في {subject} تضع مستواه العام في خانة {level} ({score} من {max}، {pct}% في {basis}).'],
seedBase+'|level|'+Math.round(overallPct)),
{subject:subjectWord,level:level,score:basis.score,max:basis.max,
pct:Math.round(overallPct),basis:basis.word});
if(!basis.score)
reading='مستواه العام في '+subjectWord+' '+level+
' بمتوسط '+Math.round(overallPct)+'% في أدواته المرصودة حتى الآن.';
reading+=' '+pattern.sentence;
if(recorded.length>=3&&sorted[0].pct-weakest.pct>=15&&
patternLabel.indexOf('متفوق يقترب')!==0)
reading+=' '+cardPick([
'أقوى أدواته «'+sorted[0].name+'» ('+Math.round(sorted[0].pct)+'%) وأقربها إلى التحسين «'+weakest.name+'» ('+Math.round(weakest.pct)+'%).',
'تتصدر أدواته «'+sorted[0].name+'» بنسبة '+Math.round(sorted[0].pct)+'%، بينما تتذيلها «'+weakest.name+'» بنسبة '+Math.round(weakest.pct)+'%.'],
seedBase+'|extremes');
if(data.hasFinal&&student.final!=null&&cont.value!=null){
const fPct=Math.round(cardPct(student.final,data.finalMax));
const cPct=Math.round(cont.pct);
if(fPct-cPct>=10)
reading+=' '+cardPick([
'وأداؤه في الامتحان النهائي ('+fPct+'%) أعلى من تقويمه المستمر ('+cPct+'%)، ما يدل على قدرة جيدة على الحسم وقت الاختبار الشامل.',
'وتفوّق في الامتحان النهائي ('+fPct+'%) على مستواه المستمر ('+cPct+'%)، فهو ممن يظهرون أفضل ما لديهم في المواقف الحاسمة.'],
seedBase+'|balance');
else if(cPct-fPct>=10)
reading+=' '+cardPick([
'وتقويمه المستمر ('+cPct+'%) أعلى من امتحانه النهائي ('+fPct+'%)، فيحتاج إلى تدريب على إدارة وقت الامتحان ومراجعة شاملة قبله.',
'وجهده اليومي في المستمر ('+cPct+'%) لم ينعكس كاملًا في النهائي ('+fPct+'%)؛ مراجعة شاملة قبل الامتحان وإدارة هادئة لوقته تسدان الفارق.'],
seedBase+'|balance');
else if(cPct<55&&fPct<55)
reading+=' وتقويمه المستمر ('+cPct+'%) وامتحانه النهائي ('+fPct+
'%) متقاربان في مستواهما الحالي، فالدعم يشمل العمل اليومي والاستعداد للامتحان معًا.';
else
reading+=' وتقويمه المستمر ('+cPct+'%) وامتحانه النهائي ('+fPct+
'%) متقاربان، ما يعكس ثباتًا في الأداء بين العمل اليومي والاختبار الشامل.';
}else if(data.hasFinal&&student.final==null){
reading+=' ولم يُرصد الامتحان النهائي بعد، فهذه القراءة مبنية على التقويم المستمر وحده.';
}
if(missingNames.length){
reading+=' ولم تُرصد بعد '+(missingNames.length<=3?
'أدوات: '+missingNames.map(n=>'«'+n+'»').join(' و'):
missingNames.length+' أدوات')+'، فلم تدخل في هذا التحليل.';
}
analysisText=reading;
}
return {
studentName:student.name,groupLabel:group.label,
subject:subject,school:data.meta.school||'',
semester:data.meta.semester||'',exportStamp:data.meta.exportStamp||'',
teacher:opts.teacher!=null?opts.teacher:(data.meta.teacher||''),
note:String(opts.note||'').trim(),
rows,totals,overall,strengths,improve,strengthText,improveText,
analysisText,patternLabel,missingNames
};
}
function cardBarColor(pct){
return pct>=85?'#0e6b62':pct>=70?'#2e8b6e':pct>=50?'#b98a2f':'#c96a3b';
}
/* رسم بطاقة واحدة داخل مستطيل: صفحة A4 كاملة لبطاقة الطالب، أو نصف
صفحة عند جمع بطاقتين في صفحة شعبة واحدة، بنفس الهوية والتخطيط. */
function drawStudentCard(ctx,x,y,w,h,card){
const FONT='Tahoma,"Segoe UI",Arial,sans-serif';
const TEAL='#0b4f4a',TEAL2='#0e6b62',GOLD='#b98a2f',CREAM='#faf6ec',
GOLD_SOFT='#f4e8cd',TEAL_SOFT='#e3efec',LINE='#d8cba6',INK='#1c2b2a',
MUTED='#5a6b68',GOLD_DARK='#7a5c14';
const u=w/2480,tall=h>w*1.05,f=tall?1.7:1;
const P=96*u,n=Math.max(1,card.rows.length);
const sf=n<=6?1:n<=8?0.86:0.74;
function rr(rx,ry,rw,rh,r){
r=Math.min(r,rw/2,rh/2);
ctx.beginPath();ctx.moveTo(rx+r,ry);ctx.lineTo(rx+rw-r,ry);
ctx.arcTo(rx+rw,ry,rx+rw,ry+r,r);ctx.lineTo(rx+rw,ry+rh-r);
ctx.arcTo(rx+rw,ry+rh,rx+rw-r,ry+rh,r);ctx.lineTo(rx+r,ry+rh);
ctx.arcTo(rx,ry+rh,rx,ry+rh-r,r);ctx.lineTo(rx,ry+r);
ctx.arcTo(rx,ry,rx+r,ry,r);ctx.closePath();
}
function fitSize(text,maxW,size,bold){
let s=size;ctx.font=(bold?'bold ':'')+s+'px '+FONT;
while(ctx.measureText(text).width>maxW&&s>24*u){
s-=3*u;ctx.font=(bold?'bold ':'')+s+'px '+FONT;
}
return s;
}
function wrap(text,maxW,size,bold,maxLines){
ctx.font=(bold?'bold ':'')+size+'px '+FONT;
const words=String(text).split(/\s+/).filter(Boolean),lines=[];
let line='';
for(const word of words){
const trial=line?line+' '+word:word;
if(ctx.measureText(trial).width>maxW&&line){lines.push(line);line=word;}
else line=trial;
}
if(line)lines.push(line);
if(maxLines&&lines.length>maxLines){
lines.length=maxLines;
lines[maxLines-1]=lines[maxLines-1].replace(/\s+\S*$/,'')+'…';
}
return lines;
}
function text(str,tx,ty,size,opts){
opts=opts||{};
ctx.fillStyle=opts.color||INK;
ctx.direction=opts.ltr?'ltr':'rtl';
ctx.textAlign=opts.align||'right';ctx.textBaseline='middle';
ctx.font=(opts.bold?'bold ':'')+size+'px '+FONT;
ctx.fillText(str,tx,ty,opts.maxW);
}
ctx.fillStyle=CREAM;ctx.fillRect(x,y,w,h);
ctx.strokeStyle=GOLD;ctx.lineWidth=5*u;
ctx.strokeRect(x+8*u,y+8*u,w-16*u,h-16*u);
/* شريط العنوان */
const headerH=(150*f*sf+40)*u;
ctx.fillStyle=TEAL;ctx.fillRect(x,y,w,headerH);
ctx.fillStyle=GOLD;ctx.fillRect(x,y+headerH,w,12*u);
ctx.save();ctx.globalAlpha=0.16;ctx.fillStyle=GOLD;
ctx.font='bold '+(headerH*1.35)+'px '+FONT;
ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
ctx.fillText('ض',x+w-150*u,y+headerH*0.55);ctx.restore();
const titleSize=fitSize('بطاقة تقدم الطالب',w-2*P-320*u*f,76*u*f,true);
text('بطاقة تقدم الطالب',x+w-P,y+headerH*0.38,titleSize,
{bold:true,color:'#ffffff'});
const sub=[card.subject&&('المادة: '+card.subject),card.semester]
.filter(Boolean).join('   |   ');
if(sub)text(sub,x+w-P,y+headerH*0.76,
fitSize(sub,w-2*P-320*u*f,44*u*f,true),{bold:true,color:GOLD_SOFT});
if(card.overall){
const r=Math.min(92*u*f,headerH/2-12*u),cx=x+P+r,cyC=y+headerH/2;
ctx.beginPath();ctx.arc(cx,cyC,r,0,Math.PI*2);
ctx.fillStyle='rgba(250,246,236,0.12)';ctx.fill();
ctx.strokeStyle=GOLD;ctx.lineWidth=9*u;ctx.stroke();
text(Math.round(card.overall.pct)+'%',cx,cyC-18*u*f,58*u*f,
{bold:true,color:'#ffffff',align:'center',ltr:true});
text(card.overall.label,cx,cyC+36*u*f,28*u*f,
{color:GOLD_SOFT,align:'center'});
}
let cy=y+headerH+12*u;
/* الاسم والبيانات */
const nameH=130*u*f*sf;
text(card.studentName,x+w-P,cy+nameH*0.40,
fitSize(card.studentName,w-2*P,88*u*f,true),{bold:true,color:TEAL});
const meta=[card.groupLabel,card.teacher&&('المعلم: '+card.teacher),
card.school].filter(Boolean).join('   |   ');
text(meta,x+w-P,cy+nameH*0.83,fitSize(meta,w-2*P,42*u*f,false),
{color:MUTED});
cy+=nameH;
const titleH=60*u*f*sf;
text('درجات أدوات التقويم',x+w-P,cy+titleH/2,48*u*f,
{bold:true,color:TEAL2});
ctx.strokeStyle=LINE;ctx.lineWidth=3*u;
ctx.beginPath();ctx.moveTo(x+P,cy+titleH-6*u);
ctx.lineTo(x+w-P,cy+titleH-6*u);ctx.stroke();
cy+=titleH;
/* توزيع الارتفاع: التحليل (قراءة الأداء ونقاط القوة والتحسين)
يأخذ ارتفاعه اللازم من نصه الفعلي بخط يصغر تلقائيًا حتى يتسع،
وصفوف الأدوات تأخذ الباقي بحد أدنى مقروء، فيبقى النص كاملًا في
بطاقة A4 الكاملة وفي نصف الصفحة عند جمع بطاقتين في صفحة. */
const totalsH=150*u*f*sf,footerH=56*u*f*sf,
boxGap=24*u,halfW=(w-2*P-boxGap)/2;
const gapBase=20*u*f,
minRowH=(tall?104:64)*u*Math.min(1,8/Math.max(8,n));
const analysisBudget=h-(cy-y)-totalsH-footerH-n*minRowH-5*gapBase;
let aSize=(tall?52:40)*u*sf,aLineH,aTitleH,readingH,boxesH,noteH=0;
const aMin=(tall?30:22)*u;
while(true){
aLineH=aSize*1.34;aTitleH=aSize*1.55;
readingH=aTitleH+wrap(card.analysisText,w-2*P-60*u,aSize,false)
.length*aLineH+18*u;
boxesH=aTitleH+Math.max(
wrap(card.strengthText,halfW-60*u,aSize,false).length,
wrap(card.improveText,halfW-60*u,aSize,false).length)*aLineH+18*u;
noteH=card.note?aTitleH+
wrap(card.note,w-2*P-60*u,aSize,false).length*aLineH+18*u:0;
if(readingH+boxesH+noteH<=analysisBudget||aSize<=aMin)break;
aSize-=2*u;
}
const rowsAvail=h-(cy-y)-totalsH-readingH-boxesH-noteH-footerH-5*gapBase;
const rowH=Math.max(minRowH,Math.min(tall?220*u:126*u,rowsAvail/n));
const slack=Math.max(0,rowsAvail-rowH*n);
const gap=gapBase+slack/5;
const rowFont=Math.min(46*u*f,rowH*0.62);
card.rows.forEach((row,i)=>{
const ry=cy+i*rowH;
if(i%2===0){
ctx.fillStyle='#ffffff';rr(x+P,ry+5*u,w-2*P,rowH-10*u,18*u);ctx.fill();
}
const midY=ry+rowH/2;
text(row.name,x+w-P-26*u,midY,
fitSize(row.name,790*u,rowFont,false),{bold:true});
const barX=x+P+470*u,barW=w-2*P-470*u-840*u,barH=Math.min(36*u*f,rowH*0.42);
ctx.fillStyle=TEAL_SOFT;rr(barX,midY-barH/2,barW,barH,barH/2);ctx.fill();
if(row.value!=null&&row.pct>0){
const fillW=Math.max(barH,barW*row.pct/100);
ctx.fillStyle=cardBarColor(row.pct);
rr(barX+barW-fillW,midY-barH/2,fillW,barH,barH/2);ctx.fill();
}
if(row.value==null)
text('لم تُرصد بعد',x+P+26*u,midY,Math.min(42*u*f,rowFont),{color:MUTED,align:'left'});
else
text(fmtNum(row.value)+' / '+fmtNum(row.max)+' · '+
Math.round(row.pct)+'%',x+P+26*u,midY,Math.min(44*u*f,rowFont),
{bold:true,align:'left',ltr:true});
});
cy+=rowH*n+gap;
/* المستمر والنهائي والمجموع */
const k=card.totals.length,boxW=(w-2*P-(k-1)*boxGap)/k;
card.totals.forEach((t,i)=>{
const bx=x+w-P-(i+1)*boxW-i*boxGap;
ctx.fillStyle='#ffffff';rr(bx,cy,boxW,totalsH,20*u);ctx.fill();
ctx.strokeStyle=LINE;ctx.lineWidth=3*u;rr(bx,cy,boxW,totalsH,20*u);ctx.stroke();
ctx.fillStyle=GOLD;ctx.fillRect(bx+boxW*0.35,cy,boxW*0.3,8*u);
text(t.label,bx+boxW/2,cy+totalsH*0.26,
fitSize(t.label,boxW-40*u,40*u*f,true),
{bold:true,color:MUTED,align:'center'});
if(t.value==null)
text('لم تُرصد بعد',bx+boxW/2,cy+totalsH*0.62,46*u*f,
{bold:true,color:MUTED,align:'center'});
else{
text(fmtNum(t.value)+' / '+fmtNum(t.max),bx+boxW/2,cy+totalsH*0.58,
fitSize(fmtNum(t.value)+' / '+fmtNum(t.max),boxW-40*u,62*u*f,true),
{bold:true,color:TEAL,align:'center',ltr:true});
if(t.pct!=null)text(Math.round(t.pct)+'%',bx+boxW/2,cy+totalsH*0.85,
38*u*f,{bold:true,color:GOLD_DARK,align:'center',ltr:true});
}
});
cy+=totalsH+gap;
/* قراءة في أداء الطالب: المستوى والنمط والتوازن */
ctx.fillStyle='#ffffff';rr(x+P,cy,w-2*P,readingH,20*u);ctx.fill();
ctx.strokeStyle=TEAL2;ctx.lineWidth=3*u;
rr(x+P,cy,w-2*P,readingH,20*u);ctx.stroke();
const readTitle='قراءة في أداء الطالب'+
(card.patternLabel?' — '+card.patternLabel:'');
text(readTitle,x+w-P-30*u,cy+aTitleH/2+4*u,
fitSize(readTitle,w-2*P-60*u,aSize*1.08,true),
{bold:true,color:TEAL});
const readMaxLines=Math.max(1,
Math.floor((readingH-aTitleH-12*u)/aLineH));
wrap(card.analysisText,w-2*P-60*u,aSize,false,readMaxLines)
.forEach((line,li)=>{
text(line,x+w-P-30*u,cy+aTitleH+li*aLineH+aLineH/2,aSize,{});
});
cy+=readingH+gap;
/* نقاط القوة وما يحتاج إلى تحسين */
[[card.strengthText,'نقاط القوة',TEAL_SOFT,TEAL,x+w-P-halfW],
[card.improveText,'ما يحتاج إلى تحسين',GOLD_SOFT,GOLD_DARK,x+P]
].forEach(([body,title,bg,titleColor,bx])=>{
ctx.fillStyle=bg;rr(bx,cy,halfW,boxesH,20*u);ctx.fill();
text(title,bx+halfW-30*u,cy+aTitleH/2+4*u,aSize*1.08,
{bold:true,color:titleColor});
const maxLines=Math.max(1,Math.floor((boxesH-aTitleH-12*u)/aLineH));
wrap(body,halfW-60*u,aSize,false,maxLines).forEach((line,li)=>{
text(line,bx+halfW-30*u,cy+aTitleH+li*aLineH+aLineH/2,aSize,{});
});
});
cy+=boxesH+gap;
/* ملاحظة المعلم */
if(card.note){
ctx.fillStyle='#ffffff';rr(x+P,cy,w-2*P,noteH,20*u);ctx.fill();
ctx.strokeStyle=GOLD;ctx.lineWidth=3*u;
ctx.setLineDash([14*u,10*u]);rr(x+P,cy,w-2*P,noteH,20*u);ctx.stroke();
ctx.setLineDash([]);
text('ملاحظة المعلم',x+w-P-30*u,cy+aTitleH/2+4*u,aSize*1.08,
{bold:true,color:GOLD_DARK});
const maxLines=Math.max(1,Math.floor((noteH-aTitleH-12*u)/aLineH));
wrap(card.note,w-2*P-60*u,aSize,false,maxLines).forEach((line,li)=>{
text(line,x+w-P-30*u,cy+aTitleH+li*aLineH+aLineH/2,aSize,{});
});
cy+=noteH+gap;
}
/* التذييل */
const foot=[card.school,card.semester,
card.exportStamp&&('تاريخ التصدير: '+card.exportStamp)]
.filter(Boolean).join('   |   ')||'بطاقة متابعة من معلم المادة';
text(foot,x+w/2,y+h-footerH/2-8*u,
fitSize(foot,w-2*P,36*u*f,false),{color:MUTED,align:'center'});
}
function cardCanvas(){
const canvas=document.createElement('canvas');
canvas.width=2480;canvas.height=3508; /* A4 عمودي عند 300dpi */
return canvas;
}
async function buildStudentCardPdf(data,groupIndex,studentIndex,opts){
const group=data.groups[groupIndex];
const card=studentCard(data,group,group.students[studentIndex],opts);
const canvas=cardCanvas();
drawStudentCard(canvas.getContext('2d'),0,0,2480,3508,card);
return pdfFromImages([await canvasJpeg(canvas)],'portrait');
}
async function studentCardPng(data,groupIndex,studentIndex,opts){
const group=data.groups[groupIndex];
const card=studentCard(data,group,group.students[studentIndex],opts);
const canvas=cardCanvas();
drawStudentCard(canvas.getContext('2d'),0,0,2480,3508,card);
const blob=await new Promise((resolve,reject)=>{
if(canvas.toBlob)canvas.toBlob(b=>b?resolve(b):reject(new Error('png')),
'image/png');
else reject(new Error('png'));
});
return new Uint8Array(await blob.arrayBuffer());
}
/* بطاقات الشعبة كلها في PDF واحد: بطاقتان في كل صفحة A4 عمودية
(كل بطاقة بحجم A5 تقريبًا) توفيرًا للورق مع بقاء الخط مقروءًا،
وخط قصّ منقط بينهما. */
async function buildSectionCardsPdf(data,groupIndex,opts){
opts=opts||{};
const group=data.groups[groupIndex],images=[];
for(let i=0;i<group.students.length;i+=2){
const canvas=cardCanvas(),ctx=canvas.getContext('2d');
ctx.fillStyle='#faf6ec';ctx.fillRect(0,0,2480,3508);
[0,1].forEach(slot=>{
const student=group.students[i+slot];
if(!student){
ctx.save();ctx.globalAlpha=0.07;ctx.fillStyle='#0b4f4a';
ctx.font='bold 900px Tahoma,Arial,sans-serif';
ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
ctx.fillText('ض',1240,1754+877);ctx.restore();
return;
}
const note=opts.noteFor?opts.noteFor(student,i+slot):opts.note;
drawStudentCard(ctx,0,slot*1754,2480,1754,
studentCard(data,group,student,{teacher:opts.teacher,note}));
});
ctx.strokeStyle='#b98a2f';ctx.lineWidth=3;ctx.setLineDash([22,16]);
ctx.beginPath();ctx.moveTo(60,1754);ctx.lineTo(2420,1754);ctx.stroke();
ctx.setLineDash([]);
images.push(await canvasJpeg(canvas));
}
return pdfFromImages(images,'portrait');
}
return{parseExport,parsePdfExport,buildWorkbook,buildPdf,analyzeGrades,detectAnomalies,buildAnalyticsPdf,
studentCard,buildStudentCardPdf,studentCardPng,buildSectionCardsPdf};
}
var Org=orgCore();
function khalilSettings(){
var defaults={orgOrientation:'portrait',orgThreshold:50,teacherName:'',
updateUrl:'https://raw.githubusercontent.com/omk811/khalil-tools/main/khalil-tools.user.js',shortcuts:true};
try{
var raw=JSON.parse(localStorage.getItem('khalil-tools-settings:v1')||'null');
if(raw&&typeof raw==='object'){
if(raw.orgOrientation==='landscape'||raw.orgOrientation==='portrait')
defaults.orgOrientation=raw.orgOrientation;
var th=Number(raw.orgThreshold);
if(Number.isFinite(th))defaults.orgThreshold=Math.max(0,Math.min(100,th));
if(typeof raw.teacherName==='string')defaults.teacherName=raw.teacherName.slice(0,120);
if(typeof raw.updateUrl==='string'&&/^https:\/\/[^\s]+$/i.test(raw.updateUrl))
defaults.updateUrl=raw.updateUrl.slice(0,500);
if(typeof raw.shortcuts==='boolean')defaults.shortcuts=raw.shortcuts;
}
}catch(_){}
return defaults;
}
function saveKhalilSettings(patch){
var next=khalilSettings();
Object.keys(patch||{}).forEach(function(k){next[k]=patch[k];});
try{localStorage.setItem('khalil-tools-settings:v1',JSON.stringify(next));}catch(_){}
return next;
}
function orgAnalyticsElement(Org,data,threshold,hooks){
hooks=hooks||{};
var uiState=hooks.state||{};
if(!uiState.reviewed)uiState.reviewed={};
if(uiState.query==null)uiState.query='';
var a=Org.analyzeGrades(data,threshold);
function el(tag,text,cls){
var e=document.createElement(tag);
if(text!=null)e.textContent=text;
if(cls)e.className=cls;
return e;
}
function f2(v){return v==null?'—':(Math.round(v*100)/100).toFixed(2);}
function fp(v){return v==null?'—':(Math.round(v*10)/10).toFixed(1)+'%';}
function table(headers,rows){
var wrap=el('div',null,'tw'),t=el('table'),thead=el('thead'),hr=el('tr');
headers.forEach(function(h){hr.appendChild(el('th',h));});
thead.appendChild(hr);t.appendChild(thead);
var tbody=el('tbody');
rows.forEach(function(row){
var tr=el('tr');
row.forEach(function(v){tr.appendChild(el('td',v));});
tbody.appendChild(tr);
});
t.appendChild(tbody);wrap.appendChild(t);return wrap;
}
var box=el('div',null,'analytics');
box.appendChild(el('h3','تحليلات الدرجات'));
var stats=el('div',null,'stats');
[['متوسط التقويم المستمر',f2(a.overallContAvg)+' من '+data.contMax+' ('+fp(a.overallContPct)+')'],
['دون عتبة '+a.threshold+'%',String(a.struggling.length)+' طالبًا'],
['تنقصهم درجات',String(a.missing.length)+' طالبًا']]
.forEach(function(pair){
var chip=el('span',null,'stat');
chip.appendChild(el('b',pair[0]+': '));
chip.appendChild(document.createTextNode(pair[1]));
stats.appendChild(chip);
});
box.appendChild(stats);
box.appendChild(el('h4','متوسط كل أداة'));
box.appendChild(table(['الأداة','العظمى','المتوسط','النسبة','مرصودة','غير مرصودة'],
a.toolStats.map(function(t){return[t.name,String(t.max),f2(t.average),fp(t.pct),
String(t.recorded),String(t.missing)];})));
box.appendChild(el('h4','متوسط كل أداة في كل شعبة'));
var groupToolRows=[];
a.toolStats.forEach(function(t){t.byGroup.forEach(function(g){
groupToolRows.push([t.name,g.label,f2(g.average),fp(g.pct),
String(g.recorded),String(g.missing)]);
});});
box.appendChild(table(['الأداة','الصف / الشعبة','المتوسط','النسبة','مرصودة','غير مرصودة'],
groupToolRows));
box.appendChild(el('h4','متوسطات الشعب'));
box.appendChild(table(['الصف / الشعبة','الطلبة','متوسط المستمر','نسبة المستمر']
.concat(data.hasFinal?['متوسط النهائي','متوسط المجموع']:[]),
a.groupStats.map(function(g){return[g.label,String(g.count),f2(g.contAvg),fp(g.contPct)]
.concat(data.hasFinal?[f2(g.finalAvg),f2(g.totalAvg)]:[]);})));
box.appendChild(el('h4','الطلبة دون عتبة '+a.threshold+'% ('+a.struggling.length+')'));
if(a.struggling.length){
var list=el('ol',null,'analytics-list');
a.struggling.forEach(function(x){
list.appendChild(el('li',x.name+' — '+x.group+' — '+x.score+' / '+x.max+
' ('+fp(x.pct)+'، '+x.basis+')'+(x.missing?' — نواقص: '+x.missing:'')));
});
box.appendChild(list);
}else box.appendChild(el('div','لا طالب دون العتبة المختارة.','info'));
box.appendChild(el('h4','طلبة تنقصهم درجات ('+a.missing.length+')'));
if(a.missing.length){
var mlist=el('ol',null,'analytics-list');
a.missing.forEach(function(x){
mlist.appendChild(el('li',x.name+' — '+x.group+' — ينقص: '+x.parts.join('، ')));
});
box.appendChild(mlist);
}else box.appendChild(el('div','لا درجات ناقصة في الأدوات والتقويم المستمر.','info'));
box.appendChild(el('p','المتوسطات من المرصود فقط، والشرطة والفراغ لا يدخلان فيها. '+
'أساس التعثر المجموع الكلي متى رُصد النهائي للطالب وإلا التقويم المستمر، '+
'ولا يُعد النهائي ناقصًا إلا إذا بدأ رصده في شعبة الطالب.','small'));
/* كاشف شذوذ الدرجات قبل الاعتماد: أحمر قطعي يمنع التنزيل حتى
يُعلَّم «راجعتها»، وبرتقالي وأصفر للمراجعة دون منع. */
var anomalies=Org.detectAnomalies?Org.detectAnomalies(data):[];
box.appendChild(el('h4','كاشف شذوذ الدرجات ('+anomalies.length+' تنبيهًا)'));
var blockNote=el('p','','small');
function refreshBlock(){
var openRed=anomalies.filter(function(x){
return x.level==='red'&&!uiState.reviewed[x.key];}).length;
if(hooks.setBlock)hooks.setBlock(openRed>0);
blockNote.textContent=openRed?
'يوجد '+openRed+' تنبيه أحمر (خطأ قطعي) لم تُعلّمه «راجعتها» بعد، فأزرار التنزيل متوقفة حتى تراجعه في نور أو تعلّمه هنا. التنبيهات البرتقالية والصفراء لا تمنع التنزيل.':
(anomalies.length?'لا تنبيه أحمر مفتوحًا؛ التنبيهات البرتقالية والصفراء للمراجعة ولا تمنع التنزيل.':
'لا شذوذ مكتشفًا في هذا الكشف: لا فوق العظمى، ولا صفر مفاجئ لمتفوق، ولا فراغات، ولا فروق كبيرة، والمجاميع مطابقة.');
}
if(!anomalies.length){
box.appendChild(el('div','لا شذوذ مكتشفًا في هذا الكشف.','info'));
}else{
var counts={red:0,orange:0,yellow:0};
anomalies.forEach(function(x){counts[x.level]++;});
box.appendChild(el('p','أحمر (قطعي): '+counts.red+' · برتقالي (راجع): '+
counts.orange+' · أصفر (فراغات): '+counts.yellow+
'. علّم «راجعتها» بعد التأكد من كل تنبيه.','small'));
var alist=el('div',null,'anom-list');
anomalies.slice(0,300).forEach(function(x){
var item=el('label',null,'anom-item anom-'+x.level+
(uiState.reviewed[x.key]?' anom-done':''));
var cb=document.createElement('input');
cb.type='checkbox';cb.checked=!!uiState.reviewed[x.key];
cb.setAttribute('aria-label','راجعتها: '+x.text);
var txt=el('span',x.text);
var tag=el('span','راجعتها','anom-tag');
cb.addEventListener('change',function(){
uiState.reviewed[x.key]=cb.checked;
item.className='anom-item anom-'+x.level+(cb.checked?' anom-done':'');
refreshBlock();
});
item.appendChild(cb);item.appendChild(txt);item.appendChild(tag);
alist.appendChild(item);
});
if(anomalies.length>300)
alist.appendChild(el('p','وعُرض أول 300 تنبيه من '+anomalies.length+
'؛ عالجها في نور ثم أعد التصدير والإرفاق.','small'));
box.appendChild(alist);
}
box.appendChild(blockNote);
refreshBlock();
/* بحث موحد في الطلبة عبر الشعب كلها من التصدير المرفق نفسه. */
box.appendChild(el('h4','بحث موحد في الطلبة'));
box.appendChild(el('p','ابحث باسم طالب عبر شعبك كلها في هذا التصدير، فتظهر بطاقته كاملة بدرجاته وزر بطاقة تقدمه، دون الرقم المدني.','small'));
var searchInput=document.createElement('input');
searchInput.type='text';searchInput.className='student-search';
searchInput.placeholder='اكتب جزءًا من اسم الطالب…';
searchInput.setAttribute('aria-label','بحث موحد في الطلبة عبر الشعب');
searchInput.value=uiState.query;
box.appendChild(searchInput);
var searchResults=el('div',null,'search-results');
box.appendChild(searchResults);
function normName(t){
return String(t||'').replace(/[ً-ٰٟ]/g,'')
.replace(/[إأآا]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
.replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
}
function fmtV(v){return v==null?'لم تُرصد بعد':String(Math.round(v*100)/100);}
function renderSearch(){
var q=normName(uiState.query);
searchResults.replaceChildren();
if(q.length<2){
searchResults.appendChild(el('p','اكتب حرفين على الأقل من الاسم.','small'));
return;
}
var hits=[];
data.groups.forEach(function(g,gi){
g.students.forEach(function(st,si){
if(normName(st.name).indexOf(q)>=0)hits.push({g:g,gi:gi,st:st,si:si});
});
});
if(!hits.length){
searchResults.appendChild(el('p','لا طالب يطابق «'+uiState.query+
'» في شعب هذا التصدير. جرّب جزءًا أقصر من الاسم.','small'));
return;
}
searchResults.appendChild(el('p','وجدت '+hits.length+' طالبًا'+
(hits.length>20?'، أعرض أول 20؛ ضيّق البحث باسم أطول':'')+'.','small'));
hits.slice(0,20).forEach(function(hit){
var card=el('div',null,'search-card');
card.appendChild(el('b',hit.st.name+' — '+hit.g.label));
var rows=data.tools.map(function(tool,ti){
return tool.name+': '+fmtV(hit.st.tools[ti])+
(hit.st.tools[ti]==null?'':' / '+tool.max);
});
rows.push('التقويم المستمر: '+fmtV(hit.st.cont)+' / '+data.contMax);
if(data.hasFinal){
rows.push('الامتحان النهائي: '+fmtV(hit.st.final)+
(data.finalMax?' / '+data.finalMax:''));
if(hit.st.cont!=null&&hit.st.final!=null&&data.totalMax)
rows.push('المجموع الكلي: '+fmtV(hit.st.cont+hit.st.final)+
' / '+data.totalMax);
}
card.appendChild(el('p',rows.join(' · '),'small'));
if(hooks.download&&hooks.show){
var row=el('div',null,'act btnrow');
[['pdf','بطاقة تقدمه PDF'],['png','بطاقة تقدمه PNG']].forEach(function(pair){
var b=el('button',pair[1],'s secondary');b.type='button';
b.addEventListener('click',async function(){
b.disabled=true;
hooks.show('info','جارٍ توليد بطاقة تقدم '+hit.st.name+' محليًا…');
try{
var opts={teacher:hooks.teacher?hooks.teacher():''};
var bytes=pair[0]==='pdf'?
await Org.buildStudentCardPdf(data,hit.gi,hit.si,opts):
await Org.studentCardPng(data,hit.gi,hit.si,opts);
var name='بطاقة-تقدم-'+hit.st.name.replace(/[\\/:*?"<>|]/g,' ')+
'.'+pair[0];
hooks.download(bytes,pair[0]==='pdf'?'application/pdf':'image/png',name);
hooks.show('ok','نُزّلت «'+name+'» دون الرقم المدني؛ راجعها قبل الإرسال لولي الأمر.');
}catch(_){
hooks.show('bad','تعذّر توليد بطاقة التقدم في هذا المتصفح.');
}finally{b.disabled=false;}
});
row.appendChild(b);
});
card.appendChild(row);
}
searchResults.appendChild(card);
});
}
searchInput.addEventListener('input',function(){
uiState.query=searchInput.value;renderSearch();
});
renderSearch();
return box;
}
function orgCardsElement(Org,data,hooks){
var state=hooks.state;
if(state.group==null||state.group>=data.groups.length)state.group=0;
if(state.student==null)state.student='all';
if(!state.notes)state.notes={};
if(state.generalNote==null)state.generalNote='';
function el(tag,text,cls){
var e=document.createElement(tag);
if(text!=null)e.textContent=text;
if(cls)e.className=cls;
return e;
}
function fmt(v){return v==null?'':String(Math.round(v*100)/100);}
function barColor(pct){
return pct>=85?'#0e6b62':pct>=70?'#2e8b6e':pct>=50?'#b98a2f':'#c96a3b';
}
function group(){return data.groups[state.group];}
function studentIndex(){
if(state.student==='all')return 0;
var i=Number(state.student);
return i>=0&&i<group().students.length?i:0;
}
function noteKey(student){return group().label+'|'+student.name;}
function noteFor(student){
var own=state.notes[noteKey(student)];
return own&&own.trim()?own:state.generalNote;
}
var box=el('div',null,'cards');
box.appendChild(el('h3','بطاقات تقدم الطالب'));
box.appendChild(el('p','اختر الشعبة وطالبًا واحدًا أو كل طلبة الشعبة، '+
'وعاين البطاقة بهوية القناة قبل تنزيلها: درجات كل أداة من عظماها '+
'مع شريط تقدم، والمستمر والنهائي والمجموع إن وجدت، و«قراءة في '+
'أداء الطالب» تلخص مستواه ونمطه وتوازنه، ونقاط قوة بمهارات '+
'محددة بحسب المادة وكل أداة ودرجتها مع تحدٍّ إثرائي لمن أبدع، '+
'وما يحتاج إلى تحسين بسبب محتمل وخطوة عملية وهدف قريب قابل '+
'للقياس لكل مهارة؛ فتختلف العبارات من طالب لآخر باختلاف '+
'درجاته. الشرطة تظهر «لم تُرصد بعد» ولا تدخل التحليل، ولا '+
'يظهر الرقم المدني أبدًا. بطاقة الطالب الواحد تملأ صفحة A4 '+
'عمودية (PDF أو صورة PNG للإرسال لولي الأمر)، وبطاقات الشعبة '+
'كلها في PDF واحد ببطاقتين في كل صفحة A4. كل المعالجة محلية '+
'على جهازك.','small'));
var controls=el('div',null,'cards-controls');
function field(labelText,control){
var wrap=el('div',null,'cards-field');
wrap.appendChild(el('label',labelText));
wrap.appendChild(control);
return wrap;
}
var groupSel=document.createElement('select');
groupSel.setAttribute('aria-label','اختيار الشعبة لبطاقات التقدم');
data.groups.forEach(function(g,i){
var o=el('option',g.label+' ('+g.count+' طالبًا)');
o.value=String(i);groupSel.appendChild(o);
});
groupSel.value=String(state.group);
var studentSel=document.createElement('select');
studentSel.setAttribute('aria-label','اختيار الطالب لبطاقة التقدم');
var teacherInput=document.createElement('input');
teacherInput.type='text';
teacherInput.setAttribute('aria-label','اسم المعلم في بطاقة التقدم');
teacherInput.placeholder='اسم المعلم كما يظهر في البطاقة';
teacherInput.value=hooks.teacher()||'';
controls.appendChild(field('الشعبة',groupSel));
controls.appendChild(field('الطالب',studentSel));
controls.appendChild(field('اسم المعلم في البطاقة',teacherInput));
box.appendChild(controls);
var generalNote=document.createElement('textarea');
generalNote.rows=2;
generalNote.setAttribute('aria-label','ملاحظة عامة لكل البطاقات');
generalNote.placeholder='ملاحظة عامة تظهر في كل بطاقة (اختيارية)';
generalNote.value=state.generalNote;
var ownNote=document.createElement('textarea');
ownNote.rows=2;
ownNote.setAttribute('aria-label','ملاحظة خاصة بالطالب المختار');
var notesBox=el('div',null,'cards-controls');
notesBox.appendChild(field('ملاحظة عامة لكل البطاقات',generalNote));
notesBox.appendChild(field('ملاحظة خاصة بالطالب المختار',ownNote));
box.appendChild(notesBox);
box.appendChild(el('p','الملاحظة الخاصة تتقدّم على العامة في بطاقة '+
'طالبها، وإن تركتها فارغة ظهرت العامة. الملاحظات في ذاكرة '+
'الصفحة فقط ولا تُحفظ بعد إغلاقها.','small'));
var preview=el('div',null,'pcard-wrap');
box.appendChild(preview);
var act=el('div',null,'act btnrow');
var pdfBtn=el('button','تنزيل بطاقة الطالب PDF');pdfBtn.type='button';
var pngBtn=el('button','تنزيل بطاقة الطالب PNG','s secondary');
pngBtn.type='button';
var allBtn=el('button','تنزيل بطاقات الشعبة كلها PDF','s secondary');
allBtn.type='button';
act.appendChild(pdfBtn);act.appendChild(pngBtn);act.appendChild(allBtn);
box.appendChild(act);
function fillStudents(){
studentSel.replaceChildren();
var all=el('option','كل طلبة الشعبة ('+group().count+' بطاقة)');
all.value='all';studentSel.appendChild(all);
group().students.forEach(function(s,i){
var o=el('option',s.name);o.value=String(i);
studentSel.appendChild(o);
});
if(state.student!=='all'&&studentIndex()!==Number(state.student))
state.student='all';
studentSel.value=String(state.student);
}
function renderPreview(){
var g=group(),si=studentIndex(),student=g.students[si];
var card=Org.studentCard(data,g,student,
{teacher:hooks.teacher(),note:noteFor(student)});
preview.replaceChildren();
if(state.student==='all')
preview.appendChild(el('p','معاينة بطاقة أول طالب في الشعبة؛ '+
'اختر طالبًا بعينه لمعاينة بطاقته وتنزيلها وحدها.','small'));
var pc=el('div',null,'pcard');
var head=el('div',null,'pcard-head');
var headText=el('div');
headText.appendChild(el('div','بطاقة تقدم الطالب','pcard-title'));
var sub=[card.subject&&('المادة: '+card.subject),card.semester]
.filter(Boolean).join(' | ');
if(sub)headText.appendChild(el('div',sub,'pcard-sub'));
head.appendChild(headText);
if(card.overall){
var pct=el('div',null,'pcard-pct');
pct.appendChild(el('b',Math.round(card.overall.pct)+'%'));
pct.appendChild(el('span',card.overall.label));
head.appendChild(pct);
}
pc.appendChild(head);
pc.appendChild(el('div',card.studentName,'pcard-name'));
var meta=[card.groupLabel,card.teacher&&('المعلم: '+card.teacher),
card.school].filter(Boolean).join(' | ');
pc.appendChild(el('div',meta,'pcard-meta'));
pc.appendChild(el('div','درجات أدوات التقويم','pcard-tools-title'));
card.rows.forEach(function(row){
var r=el('div',null,'pcard-row');
r.appendChild(el('span',row.name,'pcard-tool'));
var bar=el('span',null,'pcard-bar');
if(row.value!=null&&row.pct>0){
var fill=el('i');
fill.style.width=row.pct+'%';
fill.style.background=barColor(row.pct);
bar.appendChild(fill);
}
r.appendChild(bar);
r.appendChild(el('span',row.value==null?'لم تُرصد بعد':
fmt(row.value)+' / '+fmt(row.max)+' · '+Math.round(row.pct)+'%',
'pcard-val'+(row.value==null?' pcard-missing':'')));
pc.appendChild(r);
});
var totals=el('div',null,'pcard-totals');
card.totals.forEach(function(t){
var b=el('div',null,'pcard-total');
b.appendChild(el('span',t.label,'pcard-total-label'));
b.appendChild(el('b',t.value==null?'لم تُرصد بعد':
fmt(t.value)+' / '+fmt(t.max)));
if(t.value!=null&&t.pct!=null)
b.appendChild(el('span',Math.round(t.pct)+'%','pcard-total-pct'));
totals.appendChild(b);
});
pc.appendChild(totals);
var reading=el('div',null,'pcard-reading');
reading.appendChild(el('b','قراءة في أداء الطالب'));
if(card.patternLabel)
reading.appendChild(el('span',' — '+card.patternLabel,
'pcard-pattern'));
reading.appendChild(el('p',card.analysisText));
pc.appendChild(reading);
var boxes=el('div',null,'pcard-boxes');
var sBox=el('div',null,'pcard-box pcard-strength');
sBox.appendChild(el('b','نقاط القوة'));
sBox.appendChild(el('p',card.strengthText));
var iBox=el('div',null,'pcard-box pcard-improve');
iBox.appendChild(el('b','ما يحتاج إلى تحسين'));
iBox.appendChild(el('p',card.improveText));
boxes.appendChild(sBox);boxes.appendChild(iBox);
pc.appendChild(boxes);
if(card.note){
var nBox=el('div',null,'pcard-note');
nBox.appendChild(el('b','ملاحظة المعلم'));
nBox.appendChild(el('p',card.note));
pc.appendChild(nBox);
}
var foot=[card.school,card.semester,
card.exportStamp&&('تاريخ التصدير: '+card.exportStamp)]
.filter(Boolean).join(' | ')||'بطاقة متابعة من معلم المادة';
pc.appendChild(el('div',foot,'pcard-foot'));
preview.appendChild(pc);
var single=state.student!=='all';
pdfBtn.disabled=!single;pngBtn.disabled=!single;
ownNote.disabled=!single;
ownNote.placeholder=single?
'ملاحظة خاصة بهذا الطالب تتقدّم على العامة (اختيارية)':
'اختر طالبًا بعينه لكتابة ملاحظة خاصة به';
var ownVal=single?(state.notes[noteKey(student)]||''):'';
if(ownNote.value!==ownVal)ownNote.value=ownVal;
}
groupSel.addEventListener('change',function(){
state.group=Number(groupSel.value)||0;
fillStudents();renderPreview();
});
studentSel.addEventListener('change',function(){
state.student=studentSel.value==='all'?'all':Number(studentSel.value);
renderPreview();
});
teacherInput.addEventListener('input',function(){
hooks.setTeacher(teacherInput.value.trim());
renderPreview();
});
generalNote.addEventListener('input',function(){
state.generalNote=generalNote.value;renderPreview();
});
ownNote.addEventListener('input',function(){
if(state.student==='all')return;
state.notes[noteKey(group().students[studentIndex()])]=ownNote.value;
renderPreview();
});
function safeName(name){
return String(name).replace(/[\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim();
}
async function downloadSingle(kind){
if(state.student==='all')return;
var si=studentIndex(),student=group().students[si];
var opts={teacher:hooks.teacher(),note:noteFor(student)};
var btn=kind==='pdf'?pdfBtn:pngBtn;
btn.disabled=true;
hooks.show('info','جارٍ توليد بطاقة التقدم محليًا…');
try{
var bytes=kind==='pdf'?
await Org.buildStudentCardPdf(data,state.group,si,opts):
await Org.studentCardPng(data,state.group,si,opts);
var name='بطاقة-تقدم-'+safeName(student.name)+'.'+kind;
hooks.download(bytes,kind==='pdf'?'application/pdf':'image/png',name);
hooks.show('ok','نُزّلت «'+name+'» بهوية القناة ودون الرقم المدني، '+
'جاهزة للإرسال لولي الأمر أو الطباعة. راجعها قبل الإرسال.');
}catch(_){
hooks.show('bad','تعذّر توليد بطاقة التقدم في هذا المتصفح. '+
'جرّب متصفحًا حديثًا أو أعد إرفاق الملف.');
}finally{
btn.disabled=state.student==='all';
}
}
pdfBtn.addEventListener('click',function(){downloadSingle('pdf');});
pngBtn.addEventListener('click',function(){downloadSingle('png');});
allBtn.addEventListener('click',async function(){
allBtn.disabled=true;
hooks.show('info','جارٍ توليد بطاقات الشعبة كلها محليًا…');
try{
var bytes=await Org.buildSectionCardsPdf(data,state.group,{
teacher:hooks.teacher(),
noteFor:function(student){return noteFor(student);}
});
var name='بطاقات-تقدم-'+safeName(group().label)+'.pdf';
hooks.download(bytes,'application/pdf',name);
hooks.show('ok','نُزّلت «'+name+'»: '+group().count+' بطاقة، '+
'بطاقتان في كل صفحة A4 عمودية بخط قصّ منقط بينهما، ودون '+
'الرقم المدني. راجعها قبل الطباعة أو الإرسال.');
}catch(_){
hooks.show('bad','تعذّر توليد بطاقات الشعبة في هذا المتصفح. '+
'جرّب متصفحًا حديثًا أو أعد إرفاق الملف.');
}finally{
allBtn.disabled=false;
}
});
fillStudents();
renderPreview();
return box;
}
(function orgPanel(Org,orgFinalStatus,orgVerificationText,orgAnalyticsElement,orgCardsElement,khalilSettings,saveKhalilSettings){
var old=document.getElementById('khalil-org-host');
if(old)old.remove();
var host=document.createElement('div');
host.id='khalil-org-host';
host.style.cssText='position:fixed;top:8px;left:8px;z-index:2147483647;direction:rtl;';
var root=host.attachShadow({mode:'open'});
var style=document.createElement('style');
style.textContent='*{box-sizing:border-box}.p{font-family:Tahoma,"Segoe UI",Arial,sans-serif;direction:rtl;background:#fffdf7;color:#1c2b2a;width:min(620px,94vw);max-height:92dvh;overflow:auto;border:2px solid #b98a2f;border-radius:16px;padding:16px;font-size:14px;line-height:1.75;box-shadow:0 18px 50px rgba(11,79,74,.35)}h2{font-size:20px;margin:0;color:#0b4f4a}.sub{margin:2px 0 10px;color:#5a6b68}.top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}button{background:#0e6b62;color:#fff;border:0;border-radius:10px;padding:11px 16px;font:inherit;font-weight:bold;min-height:46px;cursor:pointer}button.s{background:#e3efec;color:#0b4f4a}button:disabled{background:#b9c4c0;cursor:not-allowed}.bad,.ok,.info,.warn{border-radius:10px;padding:11px;margin:10px 0;white-space:pre-line}.bad{background:#fbeae7;color:#9c2b1e}.ok{background:#e6f4ea;color:#14663f}.info{background:#e3efec}.warn{background:#fdf3d8;color:#8a5a00}.stats{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.stat{background:#f4e8cd;border:1px solid #ddd3ba;border-radius:12px;padding:6px 12px;font-size:13.5px}.stat b{color:#0b4f4a}.tw{overflow:auto;border:1px solid #ddd3ba;border-radius:10px;margin:10px 0}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border-bottom:1px solid #e7dfca;padding:7px 8px;text-align:center}th{background:#e3efec;color:#0b4f4a}td:first-child,th:first-child{text-align:start;font-weight:bold}.act{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}label{font-weight:bold;display:block;margin:12px 0 6px}input[type=file],input[type=text]{width:100%;min-height:48px;font:inherit;border:1.5px dashed #0e6b62;border-radius:10px;padding:9px;background:#fff;color:#1c2b2a}input[type=text]{border-style:solid}.orient{border:1.5px solid #0e6b62;border-radius:12px;padding:10px 14px;margin:14px 0}.orient legend{font-weight:bold;color:#0b4f4a;padding:0 6px}.orient label{display:inline-flex;align-items:center;gap:7px;min-height:42px;margin:0 0 0 14px;cursor:pointer}.orient input{width:20px;height:20px;accent-color:#0e6b62}.small{font-size:13px;color:#5a6b68}.fname{font-size:13px;color:#5a6b68;word-break:break-all;margin-top:6px}.analytics{margin-top:16px;border-top:2px solid #b98a2f;padding-top:12px}.analytics h3{color:#0b4f4a;margin:0 0 8px}.analytics h4{color:#0b4f4a;margin:16px 0 6px;font-size:15px}.analytics-list{max-height:300px;overflow:auto;padding-inline-start:24px}.analytics-list li{margin:5px 0}.anom-list{display:grid;gap:8px;margin:10px 0;max-height:420px;overflow:auto}.anom-item{display:flex;gap:10px;align-items:flex-start;border:1.5px solid;border-radius:12px;padding:10px 12px;cursor:pointer;line-height:1.7}.anom-item input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#0e6b62}.anom-item span{flex:1}.anom-tag{flex:none!important;font-size:12.5px;font-weight:800;border:1px solid currentColor;border-radius:999px;padding:1px 10px}.anom-red{background:#fbeae7;border-color:#c0392b;color:#7c1d12}.anom-orange{background:#fdf0e2;border-color:#d97c1e;color:#7a3d05}.anom-yellow{background:#fdf8d8;border-color:#c9a227;color:#6b5605}.anom-done{opacity:.55}.anom-done span:first-of-type{text-decoration:line-through}.student-search{width:100%;min-height:50px;padding:10px 14px;font:inherit;color:#1c2b2a;background:#fff;border:1.5px solid #0e6b62;border-radius:12px}.search-results{display:grid;gap:10px;margin-top:10px}.search-card{border:1.5px solid #ddd3ba;border-radius:14px;padding:12px 14px;background:#fff}.search-card b{color:#0b4f4a;font-size:16.5px}.search-card .act{margin:8px 0 0}input[type=number]{width:120px;min-height:48px;font:inherit;border:1.5px solid #0e6b62;border-radius:10px;padding:9px;background:#fff;color:#1c2b2a}.cards{margin-top:18px;border-top:2px solid #b98a2f;padding-top:14px}.cards h3{color:#0b4f4a}.cards-controls{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin:12px 0}.cards-field label{display:block;font-weight:800;color:#0b4f4a;margin-bottom:6px}.cards-field select,.cards-field input[type=text],.cards-field textarea{width:100%;min-height:48px;padding:9px 12px;font:inherit;color:#1c2b2a;background:#fff;border:1.5px solid #0e6b62;border-radius:12px}.cards-field textarea{resize:vertical;line-height:1.6}.cards-field select:focus-visible,.cards-field input:focus-visible,.cards-field textarea:focus-visible{outline:3px solid #b98a2f;outline-offset:2px}@media(max-width:640px){.cards-controls{grid-template-columns:1fr}}.pcard-wrap{margin:14px 0}.pcard{background:#faf6ec;color:#1c2b2a;border:2px solid #b98a2f;border-radius:16px;overflow:hidden;max-width:760px;margin:0 auto;box-shadow:0 10px 30px rgba(11,79,74,.18)}.pcard-head{background:#0b4f4a;color:#fff;border-bottom:5px solid #b98a2f;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px}.pcard-title{font-size:23px;font-weight:800;line-height:1.4}.pcard-sub{color:#f4e8cd;font-weight:700;font-size:14.5px}.pcard-pct{flex:none;width:86px;height:86px;border:3px solid #b98a2f;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(250,246,236,.12)}.pcard-pct b{font-size:24px;line-height:1.1;direction:ltr}.pcard-pct span{font-size:12px;color:#f4e8cd}.pcard-name{font-size:27px;font-weight:800;color:#0b4f4a;padding:14px 20px 0;line-height:1.45}.pcard-meta{color:#5a6b68;padding:2px 20px 8px;font-size:14.5px}.pcard-tools-title{font-weight:800;color:#0e6b62;padding:6px 20px;border-bottom:1px solid #d8cba6;margin:0 0 6px}.pcard-row{display:flex;align-items:center;gap:12px;padding:7px 20px}.pcard-row:nth-child(even){background:#fff}.pcard-tool{flex:0 0 34%;font-weight:700}.pcard-bar{flex:1;height:14px;background:#e3efec;border-radius:999px;overflow:hidden;display:flex;direction:ltr;justify-content:flex-end}.pcard-bar i{display:block;height:100%;border-radius:999px}.pcard-val{flex:0 0 24%;font-weight:800;direction:ltr;text-align:left;font-variant-numeric:tabular-nums}.pcard-val.pcard-missing{color:#5a6b68;font-weight:700;direction:rtl}.pcard-totals{display:flex;gap:10px;padding:12px 20px 4px}.pcard-total{flex:1;background:#fff;border:1px solid #d8cba6;border-top:4px solid #b98a2f;border-radius:12px;padding:8px;text-align:center}.pcard-total-label{display:block;color:#5a6b68;font-weight:700;font-size:13.5px}.pcard-total b{display:block;color:#0b4f4a;font-size:21px;direction:ltr}.pcard-total-pct{color:#7a5c14;font-weight:800;direction:ltr;display:inline-block}.pcard-reading{margin:12px 20px 4px;background:#fff;border:1px solid #0e6b62;border-radius:12px;padding:10px 14px}.pcard-reading b{color:#0b4f4a}.pcard-reading .pcard-pattern{color:#7a5c14;font-weight:800}.pcard-reading p{margin:2px 0 6px;line-height:1.9}.pcard-boxes{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px 20px 4px}.pcard-box{border-radius:12px;padding:10px 14px}.pcard-box p{margin:2px 0 6px;line-height:1.9}.pcard-strength{background:#e3efec}.pcard-strength b{color:#0b4f4a}.pcard-improve{background:#f4e8cd}.pcard-improve b{color:#7a5c14}.pcard-note{margin:12px 20px 4px;background:#fff;border:1.5px dashed #b98a2f;border-radius:12px;padding:10px 14px}.pcard-note b{color:#7a5c14}.pcard-note p{margin:2px 0 6px}.pcard-foot{text-align:center;color:#5a6b68;font-size:13px;padding:12px 20px 16px}@media(max-width:640px){.pcard-tool{flex-basis:38%}.pcard-val{flex-basis:27%;font-size:13.5px}.pcard-boxes{grid-template-columns:1fr}.pcard-name{font-size:23px}.pcard-totals{flex-wrap:wrap}.pcard-total{min-width:30%}}';
root.append(style);
function el(tag,text,cls){
var e=document.createElement(tag);
if(text!=null)e.textContent=text;
if(cls)e.className=cls;
return e;
}
var panel=el('div',null,'p');root.append(panel);
var top=el('div',null,'top'),head=el('div');
head.append(el('h2','منظّم تصدير نور'),
el('p','أرفق ملف التصدير Excel أو PDF، راجع المعاينة ونتيجة التحقق، ثم نزّل الكشف المنظم. المعالجة محلية على جهازك دون شبكة، ويُحذف الرقم المدني من الناتج.','sub'));
var closeBtn=el('button','إغلاق','s');closeBtn.type='button';
closeBtn.addEventListener('click',function(){host.remove();});
top.append(head,closeBtn);panel.append(top);
var fileLabel=el('label','ملف تصدير نور (Excel أو PDF)');
var fileInput=document.createElement('input');fileInput.type='file';
fileInput.accept='.xlsx,.pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/pdf';
fileLabel.append(fileInput);panel.append(fileLabel);
var fileName=el('div','لم يُرفق ملف بعد','fname');panel.append(fileName);
var teacherLabel=el('label','اسم المعلم (يظهر في الكشف المنظم إن كُتب)');
var teacherInput=document.createElement('input');teacherInput.type='text';
teacherInput.placeholder='يُملأ من ملف التصدير إن وُجد، أو اكتبه هنا';
teacherLabel.append(teacherInput);panel.append(teacherLabel);
var settings=khalilSettings();
teacherInput.value=settings.teacherName||'';
var orientBox=el('fieldset',null,'orient');
orientBox.append(el('legend','اتجاه طباعة الكشف المنظم'));
function orientOption(value,text,checked){
var lab=el('label'),radio=document.createElement('input');
radio.type='radio';radio.name='khalil-org-orient';radio.value=value;
radio.checked=checked;
lab.append(radio,document.createTextNode(text));
return lab;
}
orientBox.append(
orientOption('portrait','عمودي A4 — كل شعبة في صفحة واحدة بكل طلبتها',
settings.orgOrientation!=='landscape'),
orientOption('landscape','أفقي A4 — لمواد كثيرة الأدوات',
settings.orgOrientation==='landscape'),
el('div','يُطبَّق الاختيار على تنزيلَي Excel وPDF وتقرير التحليلات معًا.','small'));
panel.append(orientBox);
var thresholdLabel=el('label','عتبة التعثر في التحليلات (%)');
var thresholdInput=document.createElement('input');
thresholdInput.type='number';thresholdInput.min='0';thresholdInput.max='100';
thresholdInput.step='1';thresholdInput.value=String(settings.orgThreshold);
thresholdLabel.append(thresholdInput);panel.append(thresholdLabel);
panel.append(el('p','يُعد الطالب دون العتبة إذا قلّت نسبته عنها؛ الأساس المجموع الكلي متى رُصد النهائي وإلا التقويم المستمر.','small'));
function threshold(){
var v=Number(thresholdInput.value);
return Number.isFinite(v)?Math.max(0,Math.min(100,v)):50;
}
thresholdInput.addEventListener('change',function(){
thresholdInput.value=String(threshold());
saveKhalilSettings({orgThreshold:threshold()});
if(data)renderPreview(data);
});
orientBox.addEventListener('change',function(){
saveKhalilSettings({orgOrientation:orientation()});
});
teacherInput.addEventListener('change',function(){
saveKhalilSettings({teacherName:teacherInput.value.trim()});
if(data)renderPreview(data);
});
function orientation(){
var r=panel.querySelector('input[name="khalil-org-orient"]:checked');
return r&&r.value==='landscape'?'landscape':'portrait';
}
function orientationWord(o){return o==='landscape'?'أفقية':'عمودية';}
var info=el('div'),preview=el('div');panel.append(info,preview);
var act=el('div',null,'act');
var dlX=el('button','تنزيل الكشف المنظم Excel');dlX.type='button';dlX.disabled=true;
var dlP=el('button','تنزيل الكشف المنظم PDF','s');dlP.type='button';dlP.disabled=true;
var dlA=el('button','تنزيل تقرير التحليلات PDF','s');dlA.type='button';dlA.disabled=true;
act.append(dlX,dlP,dlA);panel.append(act);
panel.append(el('p','إن صدّرت PDF من نور فاطبعه أفقيًا على A4 بمقياس 65% وهوامش ضيقة حتى يظهر عمود «المجموع الكلي» كاملًا؛ وسيرفض المنظّم الملف المنقطع بدل إخراج كشف ناقص. ويبقى Excel هو الأدق، خصوصًا لأسماء الطلبة.','small'));
document.documentElement.append(host);
function show(kind,text){info.replaceChildren(el('div',text,kind));}
function download(bytes,type,name){
var a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([bytes],{type:type}));a.download=name;
document.body.appendChild(a);a.click();a.remove();
setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
}
var data=null;
var cardsState={group:0,student:'all',generalNote:'',notes:{},reviewed:{},query:''};
var anomalyBlocked=false;
function renderPreview(d){
preview.replaceChildren();
var stats=el('div',null,'stats');
function chip(label,value){
if(!value)return;
var s=el('span',null,'stat');
s.append(el('b',label+': '),document.createTextNode(value));
stats.append(s);
}
chip('مصدر التصدير',d.source==='pdf'?'PDF':'Excel');
chip('مجموع الطلبة',String(d.totalStudents));
chip('الشعب',String(d.groups.length));
chip('المادة',d.meta.subject);
chip('المدرسة',d.meta.school);
chip('الفصل الدراسي',d.meta.semester.replace(/^الفصل الدراسي\s*/,''));
chip('تاريخ التصدير',d.meta.exportStamp);
chip('الأدوات',d.tools.map(function(t){return t.name+' ('+t.max+')';}).join('، '));
chip('الأوزان','تقويم مستمر '+d.contMax+(d.hasFinal
?' / امتحان نهائي '+(d.finalMax!=null?d.finalMax:'—')+' / مجموع كلي '+(d.totalMax!=null?d.totalMax:'—')
:' (بلا امتحان نهائي)'));
preview.append(stats);
var v=d.verification;
var vBad=v.countMatch===false||v.contMismatch>0||v.totalMismatch>0;
preview.append(el('div',(vBad?'⚠ نتيجة التحقق الآلي: ':'✓ نتيجة التحقق الآلي: ')+
orgVerificationText(d)+(vBad?' راجع المخالفات قبل التنزيل والاعتماد.':''),
vBad?'warn':'ok'));
var tw=el('div',null,'tw'),table=el('table'),thead=el('thead'),hrow=el('tr');
['الصف / الشعبة','عدد الطلبة','متوسط التقويم المستمر ('+d.contMax+')','أعلى درجة','أدنى درجة']
.concat(d.hasFinal?['الامتحان النهائي'+(d.finalMax!=null?' ('+d.finalMax+')':'')]:[])
.forEach(function(h){hrow.append(el('th',h));});
thead.append(hrow);table.append(thead);
var tbody=el('tbody');
d.groups.forEach(function(g){
var tr=el('tr');
[g.label,String(g.count),g.avgCont.toFixed(2),String(g.maxCont),String(g.minCont)]
.concat(d.hasFinal?[orgFinalStatus(g)]:[])
.forEach(function(vv){tr.append(el('td',vv));});
tbody.append(tr);
});
table.append(tbody);tw.append(table);preview.append(tw);
d.warnings.forEach(function(w){preview.append(el('div',w,'warn'));});
preview.append(orgAnalyticsElement(Org,d,threshold(),{
state:cardsState,
teacher:function(){return teacherInput.value.trim();},
download:download,
show:show,
setBlock:function(blocked){anomalyBlocked=blocked;
dlX.disabled=blocked||!data;dlP.disabled=blocked||!data;
dlA.disabled=blocked||!data;}
}));
preview.append(orgCardsElement(Org,d,{
state:cardsState,
teacher:function(){return teacherInput.value.trim();},
setTeacher:function(v){teacherInput.value=v;
saveKhalilSettings({teacherName:v});},
download:download,
show:show
}));
preview.append(el('p',(!d.hasFinal
?'لا عمود امتحان نهائي في هذا التصدير، فسيكون الكشف المنظم بمجموع التقويم المستمر فقط دون عمودي النهائي والمجموع الكلي. '
:d.finalRecorded===0
?'الامتحان النهائي صفر للجميع في التصدير، فسيُترك فارغًا في كشف Excel المنظم لتكتبه لاحقًا ويُحسب المجموع الكلي تلقائيًا. '
:'')+
'نزّل «كشف-درجات-نور-منظم.xlsx» بمعادلات حية وفيه ورقة «للبوابة» بعناوين نظيفة جاهزة للإرفاق في ناقل الدرجات داخل البوابة، أو «كشف-درجات-نور-منظم.pdf» جاهزًا للطباعة؛ وفي كليهما صفحة ملخص وصفحة A4 لكل شعبة تضم كل طلبتها دون الرقم المدني، باتجاه الطباعة المختار أعلاه (عمودي افتراضيًا).','small'));
}
fileInput.addEventListener('change',async function(){
var file=fileInput.files&&fileInput.files[0];
data=null;dlX.disabled=true;dlP.disabled=true;dlA.disabled=true;
preview.replaceChildren();info.replaceChildren();
if(!file){fileName.textContent='لم يُرفق ملف بعد';return;}
fileName.textContent=file.name;
var isXlsx=/\.xlsx$/i.test(file.name),isPdf=/\.pdf$/i.test(file.name);
if(!isXlsx&&!isPdf){
show('bad','المنظّم يقبل ملف تصدير نور بصيغة Excel (xlsx) أو PDF فقط. صدّر الكشف من نور بإحدى الصيغتين وأرفقه كما هو؛ وإن كان PDF فاطبعه أفقيًا A4 بمقياس 65% حتى تظهر كل الأعمدة.');
return;
}
show('info','جارٍ قراءة ملف التصدير محليًا…');
try{
var buf=await file.arrayBuffer();
data=isPdf?await Org.parsePdfExport(buf):await Org.parseExport(buf);
teacherInput.value=data.meta.teacher||khalilSettings().teacherName||'';
show('ok','تم التعرف على تصدير نور ('+(isPdf?'PDF':'Excel')+'): '+data.totalStudents+
' طالبًا في '+data.groups.length+' شعبة، و'+data.tools.length+
' أدوات تقويم. راجع المعاينة ونتيجة التحقق ثم نزّل الكشف المنظم Excel أو PDF.');
renderPreview(data);
dlX.disabled=anomalyBlocked;dlP.disabled=anomalyBlocked;dlA.disabled=anomalyBlocked;
}catch(err){
data=null;
show('bad',err&&err.message?err.message:'تعذّرت قراءة الملف.');
}
});
dlX.addEventListener('click',function(){
if(!data)return;
data.meta.teacher=teacherInput.value.trim();
var orient=orientation();
try{
download(Org.buildWorkbook(data,orient),
'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
'كشف-درجات-نور-منظم.xlsx');
show('ok','نُزّل «كشف-درجات-نور-منظم.xlsx»: ورقة ملخص وورقة «للبوابة» جاهزة للإرفاق في البوابة وورقة لكل شعبة مضبوطة لصفحة A4 واحدة '+orientationWord(orient)+' تضم كل طلبتها. افتحه وراجعه قبل الطباعة أو المشاركة.');
}catch(_){
show('bad','تعذّر توليد الكشف المنظم Excel في هذا المتصفح. جرّب متصفحًا حديثًا أو أعد إرفاق الملف.');
}
});
dlP.addEventListener('click',async function(){
if(!data)return;
data.meta.teacher=teacherInput.value.trim();
var orient=orientation();
dlP.disabled=true;
show('info','جارٍ توليد الكشف المنظم PDF محليًا…');
try{
download(await Org.buildPdf(data,orient),'application/pdf','كشف-درجات-نور-منظم.pdf');
show('ok','نُزّل «كشف-درجات-نور-منظم.pdf»: صفحة ملخص وصفحة A4 '+orientationWord(orient)+' لكل شعبة تضم كل طلبتها، دون الرقم المدني. افتحه وراجعه قبل الطباعة أو المشاركة.');
}catch(_){
show('bad','تعذّر توليد الكشف المنظم PDF في هذا المتصفح. جرّب متصفحًا حديثًا أو نزّل نسخة Excel.');
}finally{
if(data)dlP.disabled=false;
}
});
dlA.addEventListener('click',async function(){
if(!data)return;
data.meta.teacher=teacherInput.value.trim();
saveKhalilSettings({teacherName:data.meta.teacher,
orgThreshold:threshold(),orgOrientation:orientation()});
dlA.disabled=true;
show('info','جارٍ توليد تقرير تحليلات الدرجات PDF محليًا…');
try{
download(await Org.buildAnalyticsPdf(data,threshold(),orientation()),
'application/pdf','تقرير-تحليلات-الدرجات.pdf');
show('ok','نُزّل «تقرير-تحليلات-الدرجات.pdf» بهوية القناة ودون الرقم المدني: '+
'متوسطات الأدوات والشعب، والطلبة دون عتبة '+threshold()+
'%، ومن تنقصهم درجات. افتحه وراجعه قبل الطباعة أو المشاركة.');
}catch(_){
show('bad','تعذّر توليد تقرير التحليلات PDF في هذا المتصفح. جرّب متصفحًا حديثًا أو أعد إرفاق الملف.');
}finally{
if(data)dlA.disabled=false;
}
});
})(Org,function orgFinalStatus(g){
if(g.finalRecorded===0)return'لم يُرصد بعد';
if(g.finalRecorded<g.count)return'مُرصد جزئيًا ('+g.finalRecorded+' من '+g.count+')';
return'مُرصد';
},function orgVerificationText(data){
const v=data.verification,parts=[];
parts.push(v.countMatch===null
?'عدد الطلبة المستخرج '+v.totalStudents+' (لا «مجموع طلبة» في بيانات التصدير للمقارنة)'
:v.countMatch
?'عدد الطلبة مطابق لمجموع التصدير ('+v.totalStudents+')'
:'عدد الطلبة المستخرج '+v.totalStudents+' يخالف مجموع التصدير ('+v.metaTotal+')');
parts.push(v.weighted
?'الأدوات موزونة فلا يُقارن مجموعها بالمستمر جمعًا'
:v.contMismatch===0
?'مجموع أدوات كل طالب مطابق لمجموع تقويمه المستمر'
:'مجموع الأدوات يخالف المستمر لدى '+v.contMismatch+' طالبًا');
if(data.hasFinal)parts.push(v.totalMismatch===0
?'المجموع الكلي مطابق للمستمر + النهائي'
:'المجموع الكلي يخالف المستمر + النهائي لدى '+v.totalMismatch+' طالبًا');
return parts.join('؛ ')+'.';
},orgAnalyticsElement,orgCardsElement,khalilSettings,saveKhalilSettings);
})();(function khalilPanelChrome(id,title,noFile){var d=document,h=d.getElementById(id);if(!h||!h.shadowRoot)return;var r=h.shadowRoot,p=r.querySelector('.p'),top=r.querySelector('.top');if(!p||!top||top.dataset.ktChrome)return;top.dataset.ktChrome='1';function el(t,c,s){var e=d.createElement(t);if(c)e.className=c;if(s)e.style.cssText=s;return e;}p.style.maxHeight='92dvh';p.style.maxWidth='calc(100vw - 16px)';h.style.top=h.style.left='8px';var cs=getComputedStyle(p),pt=parseFloat(cs.paddingTop)+'px',ps=parseFloat(cs.paddingLeft)+'px';top.style.cssText='position:sticky;top:-'+pt+';margin:-'+pt+' -'+ps+' 10px;'+'padding:10px '+ps+';background:'+cs.backgroundColor+';z-index:30;display:flex;'+'justify-content:space-between;gap:10px;align-items:flex-start;'+'border-bottom:2px solid #b98a2f;border-radius:14px 14px 0 0';var old=top.querySelector('button');if(old)old.remove();function btn(txt,label,fn,style){var b=el('button','s',style||'min-width:48px;min-height:48px;padding:6px 12px;font-size:22px;line-height:1;flex:none');b.type='button';b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;}var init=new Map(),SEL='textarea,input[type=text],input[type=number],input[type=datetime-local]';function snap(scope){scope.querySelectorAll(SEL).forEach(function(f){if(!init.has(f))init.set(f,f.value);});}snap(p);if(window.MutationObserver)new window.MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(SEL)&&!init.has(n))init.set(n,n.value);if(n.querySelectorAll)snap(n);});});}).observe(p,{childList:true,subtree:true});function dirty(){if(!noFile){var files=p.querySelectorAll('input[type=file]');for(var i=0;i<files.length;i++)if(files[i].files&&files[i].files.length)return true;}if(p.querySelector('.ack input'))return true;var bad=false;p.querySelectorAll(SEL).forEach(function(f){if(f.id==='bulk'||f.classList.contains('student-search'))return;if(init.has(f)?f.value!==init.get(f):!!(f.value&&f.value.trim()))bad=true;});return bad;}var bar=el('div',null,'display:none;align-items:center;gap:10px;background:#0b4f4a;'+'color:#faf6ec;border:2px solid #b98a2f;border-radius:999px;padding:6px 8px 6px 16px;'+'font:700 15px Tahoma,Arial,sans-serif;box-shadow:0 12px 34px rgba(11,79,74,.35);direction:rtl');var name=el('span',null,'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap');name.textContent=title;bar.appendChild(name);var scroll=0,hostCss='';function minimize(){scroll=p.scrollTop;hostCss=h.style.cssText;p.style.display='none';bar.style.display='flex';h.style.cssText='position:fixed;left:10px;'+'bottom:calc(10px + env(safe-area-inset-bottom,0px));'+'z-index:2147483647;direction:rtl;max-width:calc(100vw - 20px)';}function restore(){h.style.cssText=hostCss;bar.style.display='none';p.style.display='';p.scrollTop=scroll;}var ov=el('div',null,'position:fixed;inset:0;z-index:2147483647;'+'background:rgba(11,79,74,.45);display:none;align-items:center;'+'justify-content:center;padding:16px;direction:rtl');ov.setAttribute('role','alertdialog');ov.setAttribute('aria-label','تأكيد إغلاق '+title);var card=el('div',null,'background:#fffdf7;color:#1c2b2a;border:2px solid #b98a2f;'+'border-radius:16px;padding:18px;max-width:min(430px,94vw);'+'font:15px/1.8 Tahoma,Arial,sans-serif;box-shadow:0 18px 50px rgba(11,79,74,.4)');var msg=el('p',null,'margin:0 0 14px');msg.textContent='عندك عمل داخل «'+title+'» قد يضيع بإغلاقها الآن: '+'ملف مرفق أو معاينة لم تُنفَّذ أو نص لم يُحفظ. صغّرها بـ«—» إن أردت إبقاءه.';var act=el('div',null,'display:flex;gap:8px;flex-wrap:wrap');var keep=btn('إبقاء اللوحة','إبقاء اللوحة',function(){ov.style.display='none';},'min-height:48px;padding:10px 16px');var yes=btn('إغلاق رغم ذلك','إغلاق رغم ذلك',function(){h.remove();},'min-height:48px;padding:10px 16px;background:#9c2b1e;color:#fff');act.append(keep,yes);card.append(msg,act);ov.appendChild(card);ov.addEventListener('click',function(e){if(e.target===ov)ov.style.display='none';});ov.addEventListener('keydown',function(e){if(e.key==='Escape')ov.style.display='none';});function close(){if(!dirty()){h.remove();return;}if(bar.style.display==='flex')restore();ov.style.display='flex';keep.focus();}var box=el('div',null,'display:flex;gap:8px;flex:none');box.append(btn('—','تصغير '+title,minimize),btn('×','إغلاق '+title,close));top.appendChild(box);bar.append(btn('استعادة','استعادة '+title,restore,'min-height:44px;padding:8px 16px;background:#b98a2f;color:#fff;border-radius:999px'),btn('×','إغلاق '+title,close,'min-width:44px;min-height:44px;padding:6px 10px;font-size:20px;line-height:1;border-radius:999px'));r.append(bar,ov);})('khalil-org-host','منظّم التصدير');
}
function ktCoreYasmin(){
(function yasminPrep(){'use strict';var LABELS=['المخرجات التعليمية','المستوى','الاستراتيجيات','المصادر','المفاهيم','التهيئة / التمهيد / التعلم القبلي','إجراءات سير الدرس / الأنشطة التدريسية','التقويم التكويني','التقويم الختامي','ملاحظات ضمن خطة الدراسة الأسبوعية'];var EDIT=[0,4,5,6,7,8,9];var SEL=[{id:'taxonomies',i:1,t:'المستوى المعرفي',other:null},{id:'strategies',i:2,t:'الاستراتيجيات',other:'PreparationStrategiesOther'},{id:'teaching_aids',i:3,t:'المصادر التعليمية',other:'PreparationTeachingAidsOther'}];var ANCHORS=[['المخرجات التعليميه','مخرجات التعلم','نواتج التعلم','الاهداف التعليميه','الاهداف السلوكيه','اهداف الدرس','الاهداف'],['المستوي المعرفي','مستوي الاهداف','المستوي'],['الاستراتيجيات','استراتيجيات التدريس','طرائق التدريس','طرق التدريس'],['المصادر التعليميه','مصادر التعلم','الوسائل والمصادر','الوسائل التعليميه','الوسائل','المصادر'],['المفاهيم والمفردات','المفاهيم الجديده','مفاهيم الدرس','المفاهيم','المفردات'],['التهيئه التمهيد التعلم القبلي','التهيئه والتمهيد','التهيئه','التمهيد','التعلم القبلي'],['اجراءات سير الدرس','سير الدرس','الانشطه التدريسيه','الانشطه التعليميه','خطوات الدرس','عرض الدرس'],['التقويم التكويني','التقويم البنائي','التقويم المرحلي','التقويم اثناء الدرس'],['التقويم الختامي','التقويم النهائي','تقويم نهايه الدرس'],['ملاحظات ضمن خطه الدراسه الاسبوعيه','ملاحظات خطه الدراسه الاسبوعيه','ملاحظات للطالب وولي الامر','ملاحظات المعلم','الملاحظات','ملاحظات']];var ORD=['اولا','ثانيا','ثالثا','رابعا','خامسا','سادسا','سابعا','ثامنا','تاسعا','عاشرا'];var DRAFT_KEY='yasmin-prep-draft:v1',WEEK=7*864e5;var THEMES=[{n:'ياسمين',t:'#0b4f4a',a:'#b98a2f',tb:'#e3efec',pb:'#fffaf0',sb:'#f4e8cd',sc:'#0e6b62',te:'#0e6b62',st:'#6b4e9e',q:'#a15c13',no:'#9c2b1e'},{n:'أنيقة',t:'#5b2a4a',a:'#c48aa0',tb:'#f7e8ef',pb:'#fdf7fa',sb:'#f3dfe9',sc:'#7a3b5e',te:'#7a3b5e',st:'#2e6b7a',q:'#a15c13',no:'#9c2b1e'},{n:'رسمية',t:'#1f3a5f',a:'#8a94a6',tb:'#e8edf3',pb:'#f7f9fb',sb:'#dde5ee',sc:'#1f3a5f',te:'#1f3a5f',st:'#4a5a6a',q:'#7a5a13',no:'#8a2a2a'},{n:'بسيطة',t:'#1c2b2a',a:'#1c2b2a',tb:'',pb:'',sb:'',sc:'#1c2b2a',te:'#1c2b2a',st:'#1c2b2a',q:'#1c2b2a',no:'#1c2b2a'}];var STYLE={theme:0,font:'Tahoma,Arial,sans-serif',size:18,tbg:1,pbg:1,sem:1,decor:1};try{var sv=JSON.parse(localStorage.getItem('yasmin-prep-style:v1')||'null');if(sv)for(var sk in STYLE)if(sk in sv)STYLE[sk]=sv[sk];}catch(_){}function saveStyle(){try{localStorage.setItem('yasmin-prep-style:v1',JSON.stringify(STYLE));}catch(_){}}function theme(){return THEMES[STYLE.theme]||THEMES[0];}function norm(s){return String(s==null?'':s).replace(/[٠-٩]/g,function(c){return'٠١٢٣٤٥٦٧٨٩'.indexOf(c);}).replace(/[۰-۹]/g,function(c){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(c);}).replace(/[\u064b-\u065f\u0670\u0640\u200e\u200f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim().toLowerCase();}function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;}function visible(e){if(!e||e.closest('[hidden],[aria-hidden="true"]'))return false;var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>25&&r.height>18&&s.display!=='none'&&s.visibility!=='hidden';}function words(s){return(String(s||'').match(/[\p{L}\p{N}]+/gu)||[]).length;}function headingOf(line,seen){var raw=String(line||'').trim();if(!raw||raw.length>240||/^[-_=*]{3,}$/.test(raw))return null;var decorated=/^#{1,6}\s+/.test(raw)||/\*\*|__/.test(raw);var t=raw.replace(/^#{1,6}\s*/,'').replace(/^[-•*>]\s+/,'').replace(/\*\*|__/g,'').replace(/^\*+|\*+$/g,'').trim();var m=t.match(/^(?:المستطيل|الحقل|القسم)?\s*[\[(]?([0-9٠-٩]{1,2})[\])]?\s*(?:[-.):：]\s*|\s+)(.+)$/);if(m&&+norm(m[1])>=1&&+norm(m[1])<=10){decorated=true;t=m[2].trim();}var n0=norm(t),ord=ORD.findIndex(function(o){return n0===o||n0.indexOf(o+' ')===0;});if(ord>=0){decorated=true;t=t.replace(/^[^:：.\-–،)\s]+[:：.\-–،)]?\s*/,'');}t=t.replace(/\*\*|__/g,'').trim();var cut=t.search(/[:：]/),head=cut>=0?t.slice(0,cut):t,tail=cut>=0?t.slice(cut+1).trim():'';var nh=norm(head);if(!nh||nh.split(' ').length>12)return null;for(var i=0;i<10;i++){var hit=ANCHORS[i].some(function(a){if(nh===a)return true;if(nh.indexOf(a+' ')===0){var rest=nh.slice(a.length+1);return rest==='يشاهدها الطالب وولي الامر'||(decorated&&rest.split(' ').length<=6)||(!tail&&rest.split(' ').length<=2);}return false;});if(!hit&&i===6&&decorated&&nh==='الانشطه')hit=true;if(hit){if(tail&&seen[i]&&!decorated)return null;return{i:i,tail:tail};}}return null;}function cleanLines(lines){var out=[];lines.forEach(function(raw){var s=String(raw).replace(/\r/g,'');if(/^\s*```/.test(s))return;if(/^\s*\|?[\s:|-]+\|?\s*$/.test(s)&&s.indexOf('-')>=0)return;if(/^\s*[-_=]{3,}\s*$/.test(s))return;if(/^\s*\|.*\|\s*$/.test(s))s=s.replace(/^\s*\||\|\s*$/g,'').split('|').map(function(x){return x.trim();}).filter(Boolean).join('، ');s=s.replace(/\*\*([^*]+)\*\*/g,'$1').replace(/^#{1,6}\s+/,'').replace(/\s+$/,'');out.push(s);});return out.join('\n').replace(/\n{3,}/g,'\n\n').trim();}function parse(text){var lines=String(text||'').replace(/\r\n?/g,'\n').split('\n');var buckets=LABELS.map(function(){return[];}),seen={},found=[],dups=[],pre=0,cur=-1;lines.forEach(function(line){var h=headingOf(line,seen);if(h){if(seen[h.i]&&buckets[h.i].join('').trim())dups.push(LABELS[h.i]);if(!seen[h.i])found.push(h.i);seen[h.i]=true;cur=h.i;if(h.tail)buckets[cur].push(h.tail);return;}if(cur<0){if(line.trim())pre++;return;}buckets[cur].push(line);});var data=buckets.map(cleanLines);return{data:data,found:found,missing:LABELS.map(function(_,i){return i;}).filter(function(i){return!seen[i];}),empty:LABELS.map(function(_,i){return i;}).filter(function(i){return seen[i]&&!data[i];}),dups:dups,preamble:pre};}function selectEl(f){var e=document.getElementById(f.id);if(e&&e.tagName==='SELECT')return e;var cands=[].slice.call(document.querySelectorAll('select[multiple]'));for(var k=0;k<cands.length;k++){var s=cands[k],lab='';if(s.labels&&s.labels.length)lab=s.labels[0].textContent;var box=s.closest('.form-group,.form-field,.field-wrapper,.row,div');if(box)lab+=' '+box.textContent.slice(0,120);if(norm(lab).indexOf(norm(f.t))>=0||norm(lab).indexOf(norm(LABELS[f.i]))>=0)return s;}return null;}function optionsOf(f){var s=selectEl(f);if(!s)return null;return{el:s,opts:[].slice.call(s.options).filter(function(o){return o.value&&o.textContent.trim();}).map(function(o){return{value:o.value,label:o.textContent.trim(),sel:o.selected};})};}function termsOf(text){return String(text||'').split(/\n|[,،؛;]|\s*\|\s*/).map(function(s){return s.replace(/^[-•*\d٠-٩.)\s]+/,'').trim();}).filter(function(s){return s.length>1;});}function matchChoices(f,text){var info=optionsOf(f);if(!info)return{error:'لم أجد قائمة «'+f.t+'» في الصفحة.'};var pool=info.opts.filter(function(o){return norm(o.label)!=='اخري';});var other=info.opts.filter(function(o){return norm(o.label)==='اخري';})[0]||null;var matched=[],unmatched=[],ambiguous=[],used={};function add(o,how){if(!used[o.value]){used[o.value]=true;matched.push({value:o.value,label:o.label,how:how});}}termsOf(text).forEach(function(term){var nt=norm(term);if(!nt)return;var exact=pool.filter(function(o){return norm(o.label)===nt;});if(exact.length===1){add(exact[0],'مطابق');return;}if(exact.length>1){ambiguous.push({term:term,cands:exact.map(function(o){return o.label;})});return;}var cont=pool.filter(function(o){var no=norm(o.label);return(' '+nt+' ').indexOf(' '+no+' ')>=0||(nt.length>=4&&(' '+no+' ').indexOf(' '+nt+' ')>=0);});if(cont.length===1){add(cont[0],'تقريبي');return;}if(cont.length>1){ambiguous.push({term:term,cands:cont.map(function(o){return o.label;})});return;}var tt=nt.split(' '),best=0,winners=[];pool.forEach(function(o){var ot=norm(o.label).split(' ');var shared=ot.filter(function(w){return tt.indexOf(w)>=0;}).length;var score=ot.length?shared/ot.length:0;if(score>best){best=score;winners=[o];}else if(score===best&&score>0)winners.push(o);});if(best>=0.6&&winners.length===1){add(winners[0],'تقريبي');return;}if(best>=0.6&&winners.length>1){ambiguous.push({term:term,cands:winners.map(function(o){return o.label;})});return;}unmatched.push(term);});var whole=' '+norm(text)+' ';pool.forEach(function(o){if(!used[o.value]&&whole.indexOf(' '+norm(o.label)+' ')>=0)add(o,'مذكور في النص');});return{el:info.el,matched:matched,unmatched:unmatched,ambiguous:ambiguous,other:other};}function lessonContext(){var lesson='',subject='',grade='';var inputs=[].slice.call(document.querySelectorAll('input,textarea')).filter(function(e){return visible(e)&&!/hidden|file|password|checkbox|radio|submit|button|date|time/.test(e.type||'');});var scored=[];inputs.forEach(function(e){var v=(e.value||'').trim();if(v.length<3||v.length>180)return;var meta=[e.id,e.getAttribute('name')||'',e.getAttribute('placeholder')||'',e.getAttribute('aria-label')||''].join(' '),score=0;if(/title/i.test(meta))score+=12;if(/العنوان|عنوان الدرس/.test(meta))score+=12;if(e.labels&&[].some.call(e.labels,function(l){return/العنوان/.test(l.textContent);}))score+=15;if(score)scored.push({v:v,score:score});});scored.sort(function(a,b){return b.score-a.score;});if(scored.length&&(scored.length===1||scored[0].score>scored[1].score))lesson=scored[0].v;var leaves=[].slice.call(document.querySelectorAll('span,b,strong,small,label,div'));for(var k=0;k<leaves.length;k++){var t=(leaves[k].textContent||'').replace(/\s+/g,' ').trim();if(t.length>170||!/صف/.test(t)||!/عرض الشجرة|كتاب/.test(t))continue;var m=t.replace(/^.*?كتاب\s*/,'').replace(/^عرض الشجرة\s*[-–:]\s*/,'').match(/^(.*?)\s+(?:لل)?صف\s*(?:ال)?(الثاني عشر|الحادي عشر|أول|اول|ثاني|ثالث|رابع|خامس|سادس|سابع|ثامن|تاسع|عاشر|[0-9٠-٩]{1,2})(?=\s|[0-9٠-٩]|$|[-–])/);if(m){subject=m[1].trim();var g=m[2].replace(/^ال/,'');grade='الصف '+(/^[0-9٠-٩]/.test(g)?g:'ال'+g);break;}}return{lesson:lesson,subject:subject,grade:grade};}function buildPrompt(ctx,typeKey){function optList(f){var info=optionsOf(f);if(!info||!info.opts.length)return'';var labels=info.opts.map(function(o){return o.label;}).filter(function(l){return norm(l)!=='اخري';});return labels.length?' اختر حرفيًا من خيارات نور هذه: '+labels.join('، ')+'.':'';}var desc=['مخرجات قابلة للقياس بأفعال مثل: يقرأ، يستخرج، يميّز، يطبّق؛ كل مخرج في سطر.','مستوى أو مستويات المخرجات، كل مستوى في سطر.'+optList(SEL[0]),'كل استراتيجية في سطر.'+optList(SEL[1]),'كل مصدر أو وسيلة في سطر.'+optList(SEL[2]),'المفاهيم والمفردات الجديدة بدقة من محتوى الدرس.','تمهيد قصير تفاعلي وسؤال يستدعي التعلم السابق.','أنشطة متدرجة بعناوين فرعية مثل «نشاط استكشافي:»، وتحت كل نشاط «دور المعلم:» و«دور الطالب:».','أسئلة ومهام قصيرة أثناء الدرس بصيغة «سؤال تقويمي: ...؟» مع إجابات متوقعة مختصرة.','أسئلة ومهمة ختامية لقياس المخرجات مع إجابات متوقعة مختصرة.','توجيه مختصر للطالب وولي الأمر عن متابعة الدرس، دون بيانات شخصية.'];var typeGuide={reading:'نوع الدرس: قراءة. ركّز على القراءة الجهرية والصامتة، والمفردات في سياقها، والفكرة الرئيسة والأفكار الجزئية، وأسئلة الفهم والاستنتاج، ونشاط قراءة موجّهة بمعايير واضحة.',grammar:'نوع الدرس: نحو. ركّز على استقراء القاعدة من أمثلة النص، والتمييز بين الأمثلة وغير الأمثلة، والإعراب التطبيقي المتدرج، وتصويب الأخطاء الشائعة دون تجاوز مقرر الصف.',spelling:'نوع الدرس: إملاء. ركّز على الظاهرة الإملائية وأمثلتها، والتدريب البصري والسمعي، والإملاء المنظور أو المسموع بحسب الدرس، وتصويب الأخطاء ومتابعتها.',expression:'نوع الدرس: تعبير كتابي. ركّز على توليد الأفكار وتنظيمها، وبناء الفقرة، وعناصر الموضوع، وكتابة مسودة ومراجعتها بمعايير واضحة، مع نموذج جزئي لا يكتب الموضوع كاملًا عن الطالب.'}[typeKey]||'نوع الدرس: عام؛ التزم بطبيعة الدرس كما في الكتاب ودليل المعلم.';return'أنت معلم خبير بمناهج عُمان ونور. أنشئ تحضيرًا جاهزًا للنقل إلى نور من الكتاب ودليل المعلم دون اختلاق؛ وإن غابت معلومة فاكتب «يلزم الرجوع إلى الكتاب».\n'+typeGuide+'\n'+'المادة: '+(ctx.subject||'[اكتب المادة]')+'\nالصف: '+(ctx.grade||'[اكتب الصف]')+'\nعنوان الدرس: '+(ctx.lesson||'[اكتب عنوان الدرس]')+'\nعدد الحصص: [اكتب العدد إن عُرف]\n'+'أخرج عشرة أقسام فقط بالعناوين الآتية حرفيًا وبالترتيب، كل عنوان في سطر مستقل دون عريض أو Markdown ومحتواه بعده، دون مقدمة أو خاتمة أو جداول، ولا تدمج القسم العاشر في التاسع:\n\n'+LABELS.map(function(l,i){return(i+1)+'. '+l+'\n'+desc[i];}).join('\n\n');}function richEditors(){var seen=[],out=[];[].slice.call(document.querySelectorAll('iframe,[contenteditable="true"],.ql-editor,.ProseMirror,.note-editable,[role="textbox"]')).forEach(function(e){if(!visible(e))return;if(e.tagName==='IFRAME'){try{var d=e.contentDocument;if(!d||!d.body||!(d.designMode==='on'||d.body.isContentEditable||/cke|mce|tox|editor|wysiwyg/i.test(e.className+' '+(e.parentElement?e.parentElement.className:''))))return;}catch(_){return;}}else{if(e.closest('[role="toolbar"],.ql-toolbar,.cke_top,.tox-toolbar,.note-toolbar'))return;var ce=e.closest('[contenteditable="true"]');if(ce&&ce!==e)return;if(!e.isContentEditable&&!e.matches('.ql-editor,.ProseMirror,.note-editable'))return;}if(seen.indexOf(e)<0){seen.push(e);out.push(e);}});return out.sort(function(a,b){var ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return ra.top-rb.top||ra.left-rb.left;});}function findEditors(){var tas=[].slice.call(document.querySelectorAll('textarea')).filter(visible);var rich=richEditors();if(rich.length===6&&tas.length>=1){var first=tas.filter(function(t){return t.getBoundingClientRect().top<rich[0].getBoundingClientRect().top;})[0]||tas[0];return{ok:true,map:{0:first,4:rich[0],5:rich[1],6:rich[2],7:rich[3],8:rich[4],9:rich[5]},how:'بالترتيب المعروف في نور'};}var all=tas.concat(rich),map={},used=[];for(var k=0;k<EDIT.length;k++){var i=EDIT[k],target=norm(LABELS[i]).split(' ').slice(0,3).join(' ');var labs=[].slice.call(document.querySelectorAll('label,span,div,strong,p,h1,h2,h3,h4')).filter(function(e){return visible(e)&&e.children.length<=2&&norm(e.textContent).indexOf(target)===0&&norm(e.textContent).length<90;});var foundEl=null;for(var a=0;a<labs.length&&!foundEl;a++)for(var b=0;b<all.length;b++){if(used.indexOf(all[b])>=0)continue;if(labs[a].compareDocumentPosition(all[b])&Node.DOCUMENT_POSITION_FOLLOWING){foundEl=all[b];break;}}if(!foundEl)return{ok:false,error:'وجدت '+tas.length+' مربع نص و'+rich.length+' محررًا، ولم أربط حقل «'+LABELS[i]+'» بثقة. تأكد من اختيار الدرس ثم أعد الضغط. لم يتغير أي حقل.'};map[i]=foundEl;used.push(foundEl);}return{ok:true,map:map,how:'بربط العناوين بحقولها'};}function bodyOf(e){return e.tagName==='IFRAME'?e.contentDocument.body:e;}function currentText(e){if(e.tagName==='TEXTAREA')return e.value||'';var b=bodyOf(e);return b?(b.innerText||b.textContent||''):'';}function signal(e){[e,e.tagName==='IFRAME'?bodyOf(e):null].forEach(function(t){if(!t)return;t.dispatchEvent(new Event('input',{bubbles:true}));t.dispatchEvent(new Event('change',{bubbles:true}));try{t.dispatchEvent(new Event('keyup',{bubbles:true}));}catch(_){}});}function roleOf(s){return s.match(/^(دور المعلم|دور الطالب|دور الطلبة|المعلم|الطالب|الطلبة|سؤال تقويمي|سؤال تمهيدي|سؤال|ملاحظة|تنبيه)(\s*[:：\-–])\s*/);}function richFragment(doc,title,value){var th=theme(),fs=+STYLE.size||18,ff='font-family:'+STYLE.font+';';var dec=STYLE.decor&&th.tb?'❀ ':'';var frag=doc.createDocumentFragment();function para(css){var p=doc.createElement('p');p.setAttribute('dir','rtl');p.style.cssText=css;return p;}function span(css,text){var s=doc.createElement('span');s.style.cssText=css;if(text!=null)s.textContent=text;return s;}function wrap(node){if(STYLE.pbg&&th.pb){var w=span('background-color:'+th.pb+';padding:3px 10px;border-radius:6px');while(node.firstChild)w.appendChild(node.firstChild);node.appendChild(w);}return node;}var head=para('margin:5px 0 10px;text-align:right;line-height:1.9');head.appendChild(span(ff+'font-size:'+(fs+2)+'px;font-weight:700;color:'+th.t+(STYLE.tbg&&th.tb?';background-color:'+th.tb+';padding:6px 14px;border-radius:8px;'+'border-right:5px solid '+th.a+';border-bottom:2px solid '+th.a:''),dec+title+(dec?' ❀':'')));frag.appendChild(head);var list=null;String(value).split('\n').forEach(function(raw){var s=raw.trim();if(!s){list=null;return;}var bullet=s.match(/^[-•*]\s+(.+)$/);if(bullet){if(!list){list=doc.createElement('ul');list.setAttribute('dir','rtl');list.style.cssText='margin:2px 0 8px;padding-right:12px;list-style:none;'+ff+'font-size:'+fs+'px;line-height:1.85;color:#1c2b2a;text-align:right';frag.appendChild(list);}var li=doc.createElement('li');li.appendChild(span('color:'+th.a+';font-weight:700',dec?'◆ ':'• '));li.appendChild(doc.createTextNode(bullet[1]));list.appendChild(wrap(li));return;}list=null;var sub=s.length<=70&&(/[:：]$/.test(s)||/^(النشاط|نشاط|الخطوة|أولًا|ثانيًا|ثالثًا|التطبيق|الاستكشاف|الشرح|التدريب|العمل الفردي|العمل الجماعي|القاعدة|المهمة)\b/.test(s));if(sub&&!roleOf(s)){var sp=para('margin:10px 0 6px;text-align:right;line-height:1.9');sp.appendChild(span(ff+'font-size:'+(fs+1)+'px;font-weight:700;color:'+th.sc+(STYLE.tbg&&th.sb?';background-color:'+th.sb+';padding:4px 12px;border-radius:7px;'+'border-right:3px solid '+th.sc:''),(dec?'✿ ':'')+s.replace(/[:：]\s*$/,'')));frag.appendChild(sp);return;}var p=para(ff+'font-size:'+fs+'px;line-height:1.85;'+'text-align:right;color:#1c2b2a;margin:0 0 5px');var role=roleOf(s);var num=s.match(/^([٠-٩0-9]{1,3}\s*[.)\-–])\s+/);var rest=s;if(num){p.appendChild(span('color:'+th.t+';font-weight:700',num[1]+' '));rest=s.slice(num[0].length);role=roleOf(rest);}if(role){var color=!STYLE.sem?'#1c2b2a':/ملاحظة|تنبيه/.test(role[1])?th.no:/المعلم/.test(role[1])?th.te:/الطالب|الطلبة/.test(role[1])?th.st:th.q;p.appendChild(span('color:'+color+';font-weight:700'+(STYLE.sem&&STYLE.pbg&&th.sb?';background-color:'+th.sb+';padding:1px 7px;border-radius:6px':''),role[1]+role[2]+' '));rest=rest.slice(role[0].length);}if(rest)p.appendChild(doc.createTextNode(rest));frag.appendChild(wrap(p));});return frag;}function writeEditor(e,title,value){if(e.tagName==='TEXTAREA'){var setter=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set;setter.call(e,value);signal(e);return true;}var b=bodyOf(e);if(!b)return false;b.replaceChildren(richFragment(b.ownerDocument,title,value));signal(e);return true;}function refreshChosen(id){try{var jq=window.jQuery;if(jq&&jq.fn&&jq.fn.chosen)jq('#'+id).trigger('chosen:updated');}catch(_){}}var old=document.getElementById('yasmin-prep-host');if(old)old.remove();var host=el('div');host.id='yasmin-prep-host';host.style.cssText='position:fixed;top:8px;left:8px;z-index:2147483647;direction:rtl;';var shadow=host.attachShadow({mode:'open'});var style=el('style');style.textContent='*{box-sizing:border-box}'+'.p{font-family:Tahoma,Arial,sans-serif;direction:rtl;background:#fffdf7;color:#1c2b2a;'+'width:min(580px,94vw);max-height:92dvh;overflow:auto;border:2px solid #b98a2f;'+'border-radius:16px;padding:16px;font-size:14px;line-height:1.75;box-shadow:0 14px 44px rgba(11,79,74,.28)}'+'h2{font-size:21px;margin:0;color:#0b4f4a}.sub{color:#5a6b68;margin:2px 0 10px}'+'.top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}'+'button{background:#0e6b62;color:#fff;border:0;border-radius:10px;padding:11px 16px;'+'font:inherit;font-weight:700;min-height:46px;cursor:pointer}'+'button.s{background:#e3efec;color:#0b4f4a}button.gold{background:#b98a2f}'+'button:disabled{background:#b9c4c0;cursor:not-allowed}'+'.act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}'+'textarea{width:100%;font:inherit;font-size:15px;line-height:1.8;border:1.5px solid #0e6b62;'+'border-radius:12px;padding:10px;background:#fff;color:#1c2b2a;resize:vertical}'+'#bulk{height:170px}.part{border:1px solid #ddd3ba;border-radius:12px;padding:10px;margin:10px 0;background:#fff}'+'.part h3{margin:0 0 4px;font-size:15px;color:#0b4f4a}'+'.meta{font-size:12.5px;color:#5a6b68}.hint{font-size:12.5px;color:#8a5a00}'+'.part textarea{height:86px;border-color:#ddd3ba}'+'.bad,.ok,.info,.warn{border-radius:10px;padding:11px;margin:10px 0;white-space:pre-line}'+'.bad{background:#fbeae7;color:#9c2b1e}.ok{background:#e6f4ea;color:#14663f}'+'.info{background:#e3efec}.warn{background:#fdf3d8;color:#8a5a00}'+'.ack{display:flex;gap:9px;align-items:flex-start;margin:12px 0;cursor:pointer}'+'.ack input{width:22px;height:22px;flex:none;margin-top:3px}'+'.chip{display:inline-block;background:#e3efec;color:#0b4f4a;border-radius:999px;'+'padding:2px 10px;margin:2px;font-size:12.5px}'+'.chip.no{background:#fdf3d8;color:#8a5a00}.chip.amb{background:#fbeae7;color:#9c2b1e}'+'.ctl{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:6px 0}'+'.ctl label{cursor:pointer;display:flex;gap:5px;align-items:center}'+'.ctl select{font:inherit;padding:5px;border:1.5px solid #0e6b62;border-radius:8px;background:#fff}'+'.ctl input{width:19px;height:19px}'+'#stylePrev{border:1px dashed #b98a2f;border-radius:10px;padding:8px 10px;margin-top:8px;background:#fff}'+'.bank{border:1px solid #ddd3ba;border-radius:12px;padding:10px;margin:10px 0;background:#fff}'+'.bank summary{cursor:pointer;font-weight:700;color:#0b4f4a;min-height:44px}'+'.bank label{display:block;font-weight:700;margin:8px 0 4px}'+'.bank input,.bank select,.typeSel{width:100%;min-height:46px;font:inherit;border:1.5px solid #0e6b62;border-radius:10px;padding:8px;background:#fff;color:#1c2b2a}'+'.bankItem{border-top:1px solid #e7dfca;padding:10px 0}.bankItem b{color:#0b4f4a}';shadow.appendChild(style);var panel=el('div',null,'p');shadow.appendChild(panel);var top=el('div',null,'top'),titleBox=el('div');titleBox.appendChild(el('h2','تحضير ياسمين'));titleBox.appendChild(el('p','معاينة وتعديل أولًا، وحفظ يدوي دائمًا.','sub'));var closeBtn=el('button','إغلاق','s');closeBtn.type='button';closeBtn.addEventListener('click',function(){host.remove();});top.appendChild(titleBox);top.appendChild(closeBtn);panel.appendChild(top);var body=el('div');panel.appendChild(body);document.documentElement.appendChild(host);var onPrep=location.hostname==='lms.moe.gov.om'&&location.pathname.indexOf('/teacher/courses/add_preparation')===0;var ctx=onPrep?lessonContext():{lesson:'',subject:'',grade:''};var status=el('div');status.setAttribute('aria-live','polite');function show(kind,text){status.replaceChildren(el('div',text,kind));}function copyText(text,done){function fallback(){var ta=el('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.focus();ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(_){}ta.remove();done(ok);}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true);},fallback);else fallback();}var LESSON_TYPES=[['general','عام'],['reading','قراءة'],['grammar','نحو'],['spelling','إملاء'],['expression','تعبير كتابي']];function lessonTypeName(key){var found=LESSON_TYPES.filter(function(t){return t[0]===key;})[0];return found?found[1]:'عام';}var typeLabel=el('label','نوع الدرس لقالب أمر التوليد والبنك');typeLabel.style.cssText='display:block;font-weight:700;margin:8px 0 4px';var typeSel=el('select',null,'typeSel');LESSON_TYPES.forEach(function(t){var op=el('option',t[1]);op.value=t[0];typeSel.appendChild(op);});typeLabel.appendChild(typeSel);var promptBtn=el('button','نسخ أمر توليد التحضير','gold');promptBtn.type='button';promptBtn.addEventListener('click',function(){if(onPrep)ctx=lessonContext();copyText(buildPrompt(ctx,typeSel.value),function(ok){show(ok?'ok':'bad',ok?'نُسخ أمر توليد تحضير '+lessonTypeName(typeSel.value)+(ctx.lesson?' لدرس «'+ctx.lesson+'»':'')+'، بالأقسام العشرة'+(onPrep?' وخيارات قوائم نور الفعلية':'')+'. الصقه في أي ذكاء اصطناعي مع نص الدرس، ثم الصق الناتج هنا.'+(ctx.lesson?'':'\nلم أقرأ عنوان الدرس بثقة؛ املأ المادة والصف والعنوان بنفسك.'):'تعذّر النسخ؛ جرّب مرة أخرى.');});});body.appendChild(el('div',onPrep?'الدرس: '+(ctx.lesson||'لم يُقرأ بثقة — اختره من الشجرة')+(ctx.subject?'\nالمادة: '+ctx.subject+(ctx.grade?' · '+ctx.grade:''):'')+'\nالصق التحضير المنقول كاملًا؛ سأحلّله لأقسام نور العشرة للمعاينة قبل التعبئة.':'أهلًا بك في «تحضير ياسمين»؛ يعبّئ تحضير الدرس داخل نور، وأنت في صفحة أخرى.\n'+'افتح نور ← إضافة تحضير الدرس، واختر الدرس من الشجرة، ثم اضغط «تحضير ياسمين».\n'+'ويمكنك من هنا نسخ أمر التوليد بحسب نوع الدرس، ولصق تحضير وحفظه في بنك التحضير أو البحث فيه واستعادته وتصديره.','info'));body.appendChild(typeLabel);var bulk=el('textarea');bulk.id='bulk';bulk.placeholder='الصق التحضير هنا…\n1. المخرجات التعليمية\n…\n2. المستوى\n…';bulk.setAttribute('aria-label','نص التحضير المنقول');body.appendChild(bulk);var draftNote=el('p',null,'meta');body.appendChild(draftNote);var act=el('div',null,'act');var parseBtn=el('button','تحليل ومعاينة');parseBtn.type='button';var clearBtn=el('button','مسح المسودة','s');clearBtn.type='button';act.appendChild(promptBtn);if(onPrep)act.appendChild(parseBtn);act.appendChild(clearBtn);body.appendChild(act);body.appendChild(status);if(!onPrep){clearBtn.addEventListener('click',function(){bulk.value='';try{localStorage.removeItem(DRAFT_KEY);}catch(_){}draftNote.textContent='مُسحت المسودة من هذا الجهاز.';show('info','مُسحت المسودة. الصق تحضيرًا جديدًا متى شئت.');});try{var rawDraft=localStorage.getItem(DRAFT_KEY);if(rawDraft){var draftObj=JSON.parse(rawDraft);if(draftObj&&typeof draftObj.text==='string'&&draftObj.text.trim()){if(Date.now()-(+draftObj.savedAt||0)>WEEK){localStorage.removeItem(DRAFT_KEY);draftNote.textContent='انتهت مسودة سابقة (7 أيام) فحُذفت.';}else{bulk.value=draftObj.text;draftNote.textContent='استُرجعت مسودتك المحلية؛ تنتهي بعد 7 أيام.';}}}}catch(_){}bulk.addEventListener('input',function(){try{if(bulk.value.trim())localStorage.setItem(DRAFT_KEY,JSON.stringify({text:bulk.value,savedAt:Date.now()}));else localStorage.removeItem(DRAFT_KEY);}catch(_){}});}var BANK_KEY='yasmin-prep-bank:v1',bank=[],editingBankId=null;function validBankItem(x){return x&&typeof x==='object'&&typeof x.text==='string'&&x.text.trim()&&x.text.length<=200000&&typeof x.title==='string'&&x.title.trim()&&x.title.length<=300;}function loadBank(){try{var parsedBank=JSON.parse(localStorage.getItem(BANK_KEY)||'[]');bank=Array.isArray(parsedBank)?parsedBank.filter(validBankItem).slice(0,200):[];}catch(_){bank=[];}bank.forEach(function(x){if(!x.id)x.id='prep-'+Math.random().toString(36).slice(2)+'-'+Date.now();if(!x.date)x.date='';if(!x.type)x.type='general';if(!x.updatedAt)x.updatedAt=Date.now();});}function persistBank(){try{localStorage.setItem(BANK_KEY,JSON.stringify(bank));return true;}catch(_){return false;}}loadBank();var bankBox=el('details',null,'bank');var bankSummary=el('summary','بنك التحضير المحلي');bankBox.appendChild(bankSummary);bankBox.appendChild(el('p','احفظ التحضير الحالي بعنوان وتاريخ ونوع، وابحث في المحفوظ واستعده وعدّله واحذفه، '+'أو صدّر البنك ملف JSON واستورده على جهاز آخر. الحفظ محلي على نطاق هذه الصفحة، '+'ولا ينتهي تلقائيًا، فاحذف ما لا تحتاجه خصوصًا على جهاز مشترك.','meta'));var bankTitleLabel=el('label','عنوان التحضير');var bankTitle=el('input');bankTitle.type='text';bankTitle.placeholder=ctx.lesson||'مثال: درس القراءة — عنوان الدرس';bankTitle.value=ctx.lesson||'';bankTitleLabel.appendChild(bankTitle);bankBox.appendChild(bankTitleLabel);var bankDateLabel=el('label','تاريخ التحضير');var bankDate=el('input');bankDate.type='date';var today=new Date();bankDate.value=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');bankDateLabel.appendChild(bankDate);bankBox.appendChild(bankDateLabel);var bankAct=el('div',null,'act');var bankSaveBtn=el('button','حفظ التحضير الحالي في البنك');bankSaveBtn.type='button';var bankNewBtn=el('button','تحضير جديد','s');bankNewBtn.type='button';var bankExportBtn=el('button','تصدير البنك JSON','s');bankExportBtn.type='button';var bankImportLabel=el('label','استيراد بنك JSON');var bankImport=el('input');bankImport.type='file';bankImport.accept='.json,application/json';bankImportLabel.appendChild(bankImport);bankAct.appendChild(bankSaveBtn);bankAct.appendChild(bankNewBtn);bankAct.appendChild(bankExportBtn);bankBox.appendChild(bankAct);bankBox.appendChild(bankImportLabel);var bankSearchLabel=el('label','بحث في البنك بالعنوان أو النوع أو النص');var bankSearch=el('input');bankSearch.type='search';bankSearch.placeholder='اكتب كلمة للبحث…';bankSearchLabel.appendChild(bankSearch);bankBox.appendChild(bankSearchLabel);var bankList=el('div');bankBox.appendChild(bankList);body.appendChild(bankBox);function renderBank(){bankSummary.textContent='بنك التحضير المحلي ('+bank.length+')';bankList.replaceChildren();var q=norm(bankSearch.value);var items=bank.filter(function(x){return!q||norm(x.title+' '+lessonTypeName(x.type)+' '+x.date+' '+x.text).indexOf(q)>=0;}).sort(function(a,b){return(b.updatedAt||0)-(a.updatedAt||0);});if(!items.length){bankList.appendChild(el('p',bank.length?'لا تحضير يطابق البحث.':'البنك فارغ؛ الصق تحضيرًا واحفظه هنا.','meta'));return;}items.forEach(function(item){var row=el('div',null,'bankItem');row.appendChild(el('b',item.title));row.appendChild(el('div',(item.date||'بلا تاريخ')+' · '+lessonTypeName(item.type)+' · '+words(item.text)+' كلمة','meta'));var rowAct=el('div',null,'act');var restoreBtn=el('button','استعادة','s');restoreBtn.type='button';restoreBtn.addEventListener('click',function(){bulk.value=item.text;bankTitle.value=item.title;bankDate.value=item.date||bankDate.value;typeSel.value=item.type||'general';editingBankId=item.id;bulk.dispatchEvent(new Event('input',{bubbles:true}));show('ok','استُعيد «'+item.title+'» إلى مربع التحضير'+(onPrep?' وحُلّل للمعاينة. راجعه قبل التعبئة.':'. افتح صفحة تحضير نور لتعبئته.'));if(onPrep)parseBtn.click();bulk.focus();});var editBtn=el('button','تعديل','s');editBtn.type='button';editBtn.addEventListener('click',function(){bulk.value=item.text;bankTitle.value=item.title;bankDate.value=item.date||bankDate.value;typeSel.value=item.type||'general';editingBankId=item.id;bankBox.open=true;show('info','عدّل النص أو العنوان أو التاريخ أو النوع ثم اضغط «حفظ التحضير الحالي في البنك» لتحديث «'+item.title+'».');bankTitle.focus();});var deleteBtn=el('button','حذف','s');deleteBtn.type='button';deleteBtn.addEventListener('click',function(){if(deleteBtn.dataset.armed!=='1'){deleteBtn.dataset.armed='1';deleteBtn.textContent='اضغط مرة أخرى لتأكيد الحذف';return;}bank=bank.filter(function(x){return x.id!==item.id;});if(editingBankId===item.id)editingBankId=null;if(persistBank())show('ok','حُذف «'+item.title+'» من بنك التحضير على هذا الجهاز.');else show('bad','تعذّر حفظ الحذف في التخزين المحلي.');renderBank();});rowAct.appendChild(restoreBtn);rowAct.appendChild(editBtn);rowAct.appendChild(deleteBtn);row.appendChild(rowAct);bankList.appendChild(row);});}bankSearch.addEventListener('input',renderBank);bankSaveBtn.addEventListener('click',function(){var text=bulk.value.trim();if(!text){show('warn','الصق نص التحضير أولًا ثم احفظه في البنك.');return;}if(text.length>200000){show('bad','نص التحضير أطول من حد البنك (200 ألف حرف).');return;}var title=bankTitle.value.trim()||ctx.lesson||text.split('\n').filter(function(x){return x.trim();})[0].slice(0,120);var now=Date.now(),existing=null;if(editingBankId)existing=bank.filter(function(x){return x.id===editingBankId;})[0]||null;if(existing){existing.title=title;existing.date=bankDate.value;existing.type=typeSel.value;existing.text=bulk.value;existing.updatedAt=now;}else{if(bank.length>=200){show('bad','بلغ البنك حد 200 تحضير؛ احذف أو صدّر ثم احذف قبل إضافة جديد.');return;}existing={id:'prep-'+now+'-'+Math.random().toString(36).slice(2),title:title,date:bankDate.value,type:typeSel.value,text:bulk.value,createdAt:now,updatedAt:now};bank.push(existing);editingBankId=existing.id;}if(!persistBank()){show('bad','تعذّر الحفظ في التخزين المحلي؛ قد تكون المساحة ممتلئة. صدّر البنك واحذف بعض التحضيرات.');loadBank();renderBank();return;}bankTitle.value=title;renderBank();show('ok','حُفظ «'+title+'» في بنك التحضير المحلي ('+lessonTypeName(typeSel.value)+(bankDate.value?'، '+bankDate.value:'')+').');});bankNewBtn.addEventListener('click',function(){editingBankId=null;bankTitle.value=ctx.lesson||'';show('info','سيُحفظ الضغط التالي على زر الحفظ تحضيرًا جديدًا لا تحديثًا لما استعدته.');});bankExportBtn.addEventListener('click',function(){if(!bank.length){show('warn','البنك فارغ؛ لا شيء لتصديره.');return;}var payload=JSON.stringify({kind:'khalil-yasmin-prep-bank',version:1,exportedAt:new Date().toISOString(),items:bank},null,2);var a=el('a');a.href=URL.createObjectURL(new Blob([payload],{type:'application/json;charset=utf-8'}));a.download='بنك-تحضير-ياسمين.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);show('ok','نُزّل بنك التحضير JSON ('+bank.length+' تحضيرًا). احتفظ به في مكان آمن؛ فيه نصوص تحضيرك.');});bankImport.addEventListener('change',function(){var file=bankImport.files&&bankImport.files[0];if(!file)return;if(file.size>5*1024*1024){show('bad','ملف البنك أكبر من 5 ميغابايت؛ لم يُستورد شيء.');return;}file.text().then(function(text){var data=JSON.parse(text);var items=Array.isArray(data)?data:data&&data.items;if(!Array.isArray(items))throw Error('shape');var incoming=items.filter(validBankItem).slice(0,200);if(!incoming.length)throw Error('empty');var byId={};bank.forEach(function(x){byId[x.id]=x;});var added=0,updated=0;incoming.forEach(function(x){var item={id:String(x.id||('prep-'+Date.now()+'-'+Math.random().toString(36).slice(2))),title:x.title.trim(),date:typeof x.date==='string'?x.date.slice(0,20):'',type:LESSON_TYPES.some(function(t){return t[0]===x.type;})?x.type:'general',text:x.text,createdAt:+x.createdAt||Date.now(),updatedAt:+x.updatedAt||Date.now()};if(byId[item.id]){byId[item.id]=item;updated++;}else{byId[item.id]=item;added++;}});var merged=Object.keys(byId).map(function(k){return byId[k];}).sort(function(a,b){return(b.updatedAt||0)-(a.updatedAt||0);}).slice(0,200);bank=merged;if(!persistBank())throw Error('storage');renderBank();show('ok','استُورد بنك التحضير: أُضيف '+added+' وحُدّث '+updated+'، وصار في البنك '+bank.length+' تحضيرًا على هذا الجهاز.');}).catch(function(){loadBank();renderBank();show('bad','تعذّر استيراد الملف؛ تأكد أنه JSON صدّرته من بنك تحضير ياسمين، ولم يتغير البنك.');}).finally(function(){bankImport.value='';});});renderBank();if(!onPrep)return;var styleBox=el('div',null,'part');styleBox.appendChild(el('h3','تنسيق التعبئة في نور'));var ctlRow=el('div',null,'ctl');styleBox.appendChild(ctlRow);var stylePrev=el('div');stylePrev.id='stylePrev';styleBox.appendChild(stylePrev);function renderStylePrev(){stylePrev.replaceChildren(richFragment(document,LABELS[6],'نشاط استكشافي:\nدور المعلم: يوجّه الأسئلة.\nدور الطالب: يستخرج الفكرة.\n'+'- ملاحظة مهمة\nسؤال تقويمي: ما الفكرة الرئيسة؟\nملاحظة: راجعوا الدرس في البيت.'));}function selCtl(label,opts,val,fn){var lab=el('label',label),s=el('select');opts.forEach(function(o){var op=el('option',o[0]);op.value=o[1];s.appendChild(op);});s.value=val;s.addEventListener('change',function(){fn(s.value);saveStyle();renderStylePrev();});lab.appendChild(s);ctlRow.appendChild(lab);}function chkCtl(label,key){var lab=el('label'),c=el('input');c.type='checkbox';c.checked=!!STYLE[key];c.addEventListener('change',function(){STYLE[key]=c.checked?1:0;saveStyle();renderStylePrev();});lab.appendChild(c);lab.appendChild(el('span',label));ctlRow.appendChild(lab);}selCtl('السمة',THEMES.map(function(t,i){return[t.n,i];}),STYLE.theme,function(v){STYLE.theme=+v;});selCtl('الخط',[['Tahoma','Tahoma,Arial,sans-serif'],['Arial','Arial,sans-serif'],['Traditional Arabic',"'Traditional Arabic',serif"]],STYLE.font,function(v){STYLE.font=v;});selCtl('الحجم',[[16,16],[18,18],[20,20]],STYLE.size,function(v){STYLE.size=+v;});chkCtl('خلفية العناوين','tbg');chkCtl('خلفية الفقرات','pbg');chkCtl('ألوان دلالية','sem');chkCtl('زخارف','decor');renderStylePrev();body.appendChild(styleBox);var preview=el('div');body.appendChild(preview);var ackLabel=el('label',null,'ack'),ack=el('input');ack.type='checkbox';ackLabel.appendChild(ack);ackLabel.appendChild(el('span','استبدال النص الموجود في حقول نور وقوائمها (بدونه تُترك غير الفارغة كما هي)'));ackLabel.style.display='none';body.appendChild(ackLabel);var fillRow=el('div',null,'act');var fillBtn=el('button','تعبئة التحضير في نور');fillBtn.type='button';fillBtn.disabled=true;var undoBtn=el('button','استرجاع ما قبل التعبئة','s');undoBtn.type='button';undoBtn.disabled=true;fillRow.appendChild(fillBtn);fillRow.appendChild(undoBtn);body.appendChild(fillRow);body.appendChild(el('p','لا حفظ تلقائي؛ احفظ يدويًا في نور. المسودة والتنسيق محليان على جهازك.','meta'));var saveTimer=null;function saveDraft(){try{if(bulk.value.trim())localStorage.setItem(DRAFT_KEY,JSON.stringify({text:bulk.value,savedAt:Date.now()}));else localStorage.removeItem(DRAFT_KEY);}catch(_){}}bulk.addEventListener('input',function(){clearTimeout(saveTimer);saveTimer=setTimeout(saveDraft,400);});clearBtn.addEventListener('click',function(){bulk.value='';try{localStorage.removeItem(DRAFT_KEY);}catch(_){}draftNote.textContent='مُسحت المسودة من هذا الجهاز.';show('info','مُسحت المسودة. الصق تحضيرًا جديدًا متى شئت.');});try{var raw=localStorage.getItem(DRAFT_KEY);if(raw){var d=JSON.parse(raw);if(d&&typeof d.text==='string'&&d.text.trim()){if(Date.now()-(+d.savedAt||0)>WEEK){localStorage.removeItem(DRAFT_KEY);draftNote.textContent='انتهت مسودة سابقة (7 أيام) فحُذفت.';}else{bulk.value=d.text;draftNote.textContent='استُرجعت مسودتك المحلية؛ تنتهي بعد 7 أيام.';}}}}catch(_){}var parsed=null,partAreas=[];var VERBS=['يقرا','يكتب','يحدد','يستخرج','يميز','يصنف','يطبق','يحلل','يقارن','يعلل','يوظف','يشرح','يستنتج','يكون','يستخدم','يحل','يصف','يلخص'];function qualityHints(i,text){var hints=[],w=words(text),n=norm(text);if(!text.trim()){hints.push('قسم فارغ؛ سيُترك حقل نور دون تعديل.');return hints;}if(EDIT.indexOf(i)>=0&&w<6)hints.push('نص قصير جدًا ('+w+' كلمات)؛ تأكد أنه كامل.');if(/\[اكتب|\[ادخل|todo|ضع هنا|نص تجريبي|يلزم الرجوع/.test(n))hints.push('فيه عبارة مؤقتة تحتاج استكمالًا قبل الحفظ.');if(i===0&&!VERBS.some(function(v){return n.indexOf(v)>=0;}))hints.push('لا يظهر فعل قابل للقياس في المخرجات؛ راجع صياغتها.');if((i===7||i===8)&&!/[؟?]/.test(text)&&!/(سؤال|اذكر|حدد|استخرج|اختر|علل|اجب|صنف|طبق|كون)/.test(n))hints.push('لا يظهر سؤال أو مهمة تطبيقية.');if(i===6&&n.indexOf('دور المعلم')<0&&n.indexOf('دور الطالب')<0)hints.push('لا يظهر «دور المعلم/دور الطالب».');return hints;}function renderPreview(){preview.replaceChildren();partAreas=[];parsed.data.forEach(function(text,i){var box=el('div',null,'part');box.appendChild(el('h3',(i+1)+' — '+LABELS[i]));var meta=el('div',null,'meta');box.appendChild(meta);var ta=el('textarea');ta.value=text;ta.setAttribute('aria-label',LABELS[i]);box.appendChild(ta);partAreas[i]=ta;var hintBox=el('div');box.appendChild(hintBox);var choiceBox=el('div');box.appendChild(choiceBox);function refresh(){var v=ta.value;meta.textContent=words(v)+' كلمة · '+v.split('\n').filter(function(s){return s.trim();}).length+' سطرًا';hintBox.replaceChildren();qualityHints(i,v).forEach(function(h){hintBox.appendChild(el('div','تنبيه: '+h,'hint'));});choiceBox.replaceChildren();var f=SEL.filter(function(x){return x.i===i;})[0];if(f&&v.trim()){var plan=matchChoices(f,v);if(plan.error){choiceBox.appendChild(el('div',plan.error,'hint'));return;}var line=el('div',null,'meta');line.appendChild(el('span','سيُختار من قائمة نور: '));if(plan.matched.length)plan.matched.forEach(function(m){line.appendChild(el('span',m.label+(m.how==='مطابق'?'':' ('+m.how+')'),'chip'));});else line.appendChild(el('span','لا شيء بعد','chip no'));choiceBox.appendChild(line);if(plan.unmatched.length){var u=el('div',null,'meta');u.appendChild(el('span',f.other?'سيُكتب في «أخرى»: ':'يُختار يدويًا: '));plan.unmatched.forEach(function(t){u.appendChild(el('span',t,'chip no'));});choiceBox.appendChild(u);}plan.ambiguous.forEach(function(a){var u2=el('div',null,'meta');u2.appendChild(el('span','ملتبس «'+a.term+'» بين: ','chip amb'));a.cands.forEach(function(c){u2.appendChild(el('span',c,'chip amb'));});u2.appendChild(el('span',' — عدّل النص لاسم الخيار حرفيًا.'));choiceBox.appendChild(u2);});}}ta.addEventListener('input',refresh);refresh();preview.appendChild(box);});ackLabel.style.display='flex';fillBtn.disabled=false;}parseBtn.addEventListener('click',function(){if(!bulk.value.trim()){show('warn','الصق نص التحضير أولًا، أو ولّده بأمر التوليد ثم الصق ناتجه هنا.');return;}saveDraft();parsed=parse(bulk.value);var foundCount=parsed.found.length;if(!foundCount){preview.replaceChildren();fillBtn.disabled=true;ackLabel.style.display='none';show('bad','لم أتعرف على أي قسم في هذا النص. تأكد من عناوين مثل «المخرجات التعليمية»، أو ولّده بأمر التوليد. لم يتغير أي حقل.');return;}renderPreview();var lines=['وُجد '+foundCount+' من 10 أقسام. راجع المعاينة ثم عبّئ.'];if(parsed.missing.length)lines.push('أقسام غير موجودة (تُترك حقولها): '+parsed.missing.map(function(i){return LABELS[i];}).join('، ')+'.');if(parsed.empty.length)lines.push('أقسام موجودة العنوان فارغة المحتوى: '+parsed.empty.map(function(i){return LABELS[i];}).join('، ')+'.');if(parsed.dups.length)lines.push('عناوين مكررة دُمج محتواها في قسمها: '+parsed.dups.join('، ')+'.');if(parsed.preamble)lines.push('تُركت '+parsed.preamble+' أسطر قبل أول عنوان.');show(parsed.missing.length||parsed.empty.length?'warn':'ok',lines.join('\n'));});var snapshot=null;fillBtn.addEventListener('click',function(){if(!parsed)return;var data=partAreas.map(function(ta){return ta.value.trim();});var found=findEditors();if(!found.ok){show('bad',found.error);return;}var overwrite=ack.checked,report=[],skipped=[],fmtLost=0;snapshot={editors:{},selects:{},others:{}};EDIT.forEach(function(i){var e=found.map[i];snapshot.editors[i]={el:e,value:e.tagName==='TEXTAREA'?e.value:bodyOf(e).innerHTML};});SEL.forEach(function(f){var s=selectEl(f);if(s)snapshot.selects[f.id]={el:s,values:[].slice.call(s.selectedOptions).map(function(o){return o.value;})};if(f.other){var o=document.getElementById(f.other);if(o)snapshot.others[f.other]={el:o,value:o.value};}});EDIT.forEach(function(i){var e=found.map[i],v=data[i];if(!v){skipped.push(LABELS[i]+' (فارغ في النص)');return;}if(!overwrite&&currentText(e).trim()){skipped.push(LABELS[i]+' (فيه نص سابق ولم تفعّل الاستبدال)');return;}try{if(!writeEditor(e,LABELS[i],v)){skipped.push(LABELS[i]+' (تعذرت الكتابة)');return;}var probe=norm(v.split('\n')[0]).split(' ').slice(0,5).join(' ');var ok=probe&&norm(currentText(e)).indexOf(probe)>=0;if(e.tagName!=='TEXTAREA'&&((STYLE.tbg&&theme().tb)||(STYLE.pbg&&theme().pb))&&bodyOf(e).innerHTML.indexOf('background')<0)fmtLost++;report.push((ok?'✓ ':'⚠ ')+LABELS[i]+(ok?'':' (كُتب ولم أتحقق من ظهوره؛ راجعه بنفسك)'));}catch(err){skipped.push(LABELS[i]+' (خطأ: '+err.message+')');}});SEL.forEach(function(f){var v=data[f.i];if(!v){skipped.push(f.t+' (فارغ في النص)');return;}var plan=matchChoices(f,v);if(plan.error){skipped.push(f.t+' ('+plan.error+')');return;}var targets=plan.matched.map(function(m){return m.value;});var otherEl=f.other?document.getElementById(f.other):null;var writeOther=plan.unmatched.length&&plan.other&&f.other;if(writeOther)targets.push(plan.other.value);if(!overwrite){var already=[].slice.call(plan.el.selectedOptions).map(function(o){return o.value;});targets=targets.filter(function(t){return already.indexOf(t)<0;});}targets.forEach(function(t){[].slice.call(plan.el.options).forEach(function(o){if(o.value===t)o.selected=true;});});plan.el.dispatchEvent(new Event('input',{bubbles:true}));plan.el.dispatchEvent(new Event('change',{bubbles:true}));refreshChosen(f.id);var otherNote='';if(writeOther){var val=plan.unmatched.join('، ');function putOther(){var inp=document.getElementById(f.other);if(!inp){otherNote='؛ حقل «أخرى» لم يظهر، أكمل «'+val+'» يدويًا';return;}if(inp.value.trim()&&!overwrite){otherNote='؛ في «أخرى» نص سابق فلم أستبدله، أضف يدويًا: '+val;return;}var setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;setter.call(inp,val);inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));otherNote=inp.value===val?'؛ وكُتب في «أخرى»: '+val:'؛ تعذر التحقق من «أخرى»';}if(otherEl)putOther();else setTimeout(putOther,350);}var selectedNow=[].slice.call(plan.el.selectedOptions).map(function(o){return o.value;});var verified=plan.matched.every(function(m){return selectedNow.indexOf(m.value)>=0;});report.push((verified?'✓ ':'⚠ ')+f.t+': اختير '+(plan.matched.map(function(m){return m.label;}).join('، ')||'لا شيء من القائمة')+otherNote+(plan.ambiguous.length?'؛ ملتبس تُرك لقرارك: '+plan.ambiguous.map(function(a){return a.term;}).join('، '):'')+(!f.other&&plan.unmatched.length?'؛ غير مطابق يُختار يدويًا: '+plan.unmatched.join('، '):''));});undoBtn.disabled=false;show(report.length?'ok':'warn',(report.length?'عُبّئ وتُحقق:\n'+report.join('\n'):'لم يُعبَّأ أي قسم.')+(skipped.length?'\nتُرك دون تغيير:\n'+skipped.join('\n'):'')+(fmtLost?'\nتنبيه: أزال محرر نور الخلفيات في '+fmtLost+' حقول؛ النص باقٍ.':(STYLE.tbg||STYLE.pbg)&&theme().tb&&report.length?'\nبقيت الخلفيات والزخارف ظاهرة في المحررات.':'')+'\nرُبطت الحقول '+found.how+'. راجعها في نور، واحفظ يدويًا؛ لم يُحفظ شيء تلقائيًا.');});undoBtn.addEventListener('click',function(){if(!snapshot)return;Object.keys(snapshot.editors).forEach(function(i){var s=snapshot.editors[i];if(s.el.tagName==='TEXTAREA'){var setter=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set;setter.call(s.el,s.value);}else bodyOf(s.el).innerHTML=s.value;signal(s.el);});Object.keys(snapshot.selects).forEach(function(id){var s=snapshot.selects[id];[].slice.call(s.el.options).forEach(function(o){o.selected=s.values.indexOf(o.value)>=0;});s.el.dispatchEvent(new Event('change',{bubbles:true}));refreshChosen(id);});Object.keys(snapshot.others).forEach(function(id){var s=snapshot.others[id];var setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;setter.call(s.el,s.value);s.el.dispatchEvent(new Event('change',{bubbles:true}));});snapshot=null;undoBtn.disabled=true;show('info','استُرجع ما قبل التعبئة. راجعه في نور واحفظ يدويًا ما تريده.');});})();(function khalilPanelChrome(id,title,noFile){var d=document,h=d.getElementById(id);if(!h||!h.shadowRoot)return;var r=h.shadowRoot,p=r.querySelector('.p'),top=r.querySelector('.top');if(!p||!top||top.dataset.ktChrome)return;top.dataset.ktChrome='1';function el(t,c,s){var e=d.createElement(t);if(c)e.className=c;if(s)e.style.cssText=s;return e;}p.style.maxHeight='92dvh';p.style.maxWidth='calc(100vw - 16px)';h.style.top=h.style.left='8px';var cs=getComputedStyle(p),pt=parseFloat(cs.paddingTop)+'px',ps=parseFloat(cs.paddingLeft)+'px';top.style.cssText='position:sticky;top:-'+pt+';margin:-'+pt+' -'+ps+' 10px;'+'padding:10px '+ps+';background:'+cs.backgroundColor+';z-index:30;display:flex;'+'justify-content:space-between;gap:10px;align-items:flex-start;'+'border-bottom:2px solid #b98a2f;border-radius:14px 14px 0 0';var old=top.querySelector('button');if(old)old.remove();function btn(txt,label,fn,style){var b=el('button','s',style||'min-width:48px;min-height:48px;padding:6px 12px;font-size:22px;line-height:1;flex:none');b.type='button';b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;}var init=new Map(),SEL='textarea,input[type=text],input[type=number],input[type=datetime-local]';function snap(scope){scope.querySelectorAll(SEL).forEach(function(f){if(!init.has(f))init.set(f,f.value);});}snap(p);if(window.MutationObserver)new window.MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(SEL)&&!init.has(n))init.set(n,n.value);if(n.querySelectorAll)snap(n);});});}).observe(p,{childList:true,subtree:true});function dirty(){if(!noFile){var files=p.querySelectorAll('input[type=file]');for(var i=0;i<files.length;i++)if(files[i].files&&files[i].files.length)return true;}if(p.querySelector('.ack input'))return true;var bad=false;p.querySelectorAll(SEL).forEach(function(f){if(f.id==='bulk'||f.classList.contains('student-search'))return;if(init.has(f)?f.value!==init.get(f):!!(f.value&&f.value.trim()))bad=true;});return bad;}var bar=el('div',null,'display:none;align-items:center;gap:10px;background:#0b4f4a;'+'color:#faf6ec;border:2px solid #b98a2f;border-radius:999px;padding:6px 8px 6px 16px;'+'font:700 15px Tahoma,Arial,sans-serif;box-shadow:0 12px 34px rgba(11,79,74,.35);direction:rtl');var name=el('span',null,'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap');name.textContent=title;bar.appendChild(name);var scroll=0,hostCss='';function minimize(){scroll=p.scrollTop;hostCss=h.style.cssText;p.style.display='none';bar.style.display='flex';h.style.cssText='position:fixed;left:10px;'+'bottom:calc(10px + env(safe-area-inset-bottom,0px));'+'z-index:2147483647;direction:rtl;max-width:calc(100vw - 20px)';}function restore(){h.style.cssText=hostCss;bar.style.display='none';p.style.display='';p.scrollTop=scroll;}var ov=el('div',null,'position:fixed;inset:0;z-index:2147483647;'+'background:rgba(11,79,74,.45);display:none;align-items:center;'+'justify-content:center;padding:16px;direction:rtl');ov.setAttribute('role','alertdialog');ov.setAttribute('aria-label','تأكيد إغلاق '+title);var card=el('div',null,'background:#fffdf7;color:#1c2b2a;border:2px solid #b98a2f;'+'border-radius:16px;padding:18px;max-width:min(430px,94vw);'+'font:15px/1.8 Tahoma,Arial,sans-serif;box-shadow:0 18px 50px rgba(11,79,74,.4)');var msg=el('p',null,'margin:0 0 14px');msg.textContent='عندك عمل داخل «'+title+'» قد يضيع بإغلاقها الآن: '+'ملف مرفق أو معاينة لم تُنفَّذ أو نص لم يُحفظ. صغّرها بـ«—» إن أردت إبقاءه.';var act=el('div',null,'display:flex;gap:8px;flex-wrap:wrap');var keep=btn('إبقاء اللوحة','إبقاء اللوحة',function(){ov.style.display='none';},'min-height:48px;padding:10px 16px');var yes=btn('إغلاق رغم ذلك','إغلاق رغم ذلك',function(){h.remove();},'min-height:48px;padding:10px 16px;background:#9c2b1e;color:#fff');act.append(keep,yes);card.append(msg,act);ov.appendChild(card);ov.addEventListener('click',function(e){if(e.target===ov)ov.style.display='none';});ov.addEventListener('keydown',function(e){if(e.key==='Escape')ov.style.display='none';});function close(){if(!dirty()){h.remove();return;}if(bar.style.display==='flex')restore();ov.style.display='flex';keep.focus();}var box=el('div',null,'display:flex;gap:8px;flex:none');box.append(btn('—','تصغير '+title,minimize),btn('×','إغلاق '+title,close));top.appendChild(box);bar.append(btn('استعادة','استعادة '+title,restore,'min-height:44px;padding:8px 16px;background:#b98a2f;color:#fff;border-radius:999px'),btn('×','إغلاق '+title,close,'min-width:44px;min-height:44px;padding:6px 10px;font-size:20px;line-height:1;border-radius:999px'));r.append(bar,ov);})('yasmin-prep-host','تحضير ياسمين');
}
function ktCoreTasks(){
(function noorTasks(){'use strict';var old=document.getElementById('khalil-tasks-host');if(old)old.remove();var host=document.createElement('div');host.id='khalil-tasks-host';host.style.cssText='position:fixed;top:8px;left:8px;z-index:2147483647;direction:rtl;';var root=host.attachShadow({mode:'open'});function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;}var style=el('style');style.textContent='*{box-sizing:border-box}'+'.p{font-family:Tahoma,Arial,sans-serif;direction:rtl;background:#fffdf7;color:#1c2b2a;'+'width:min(700px,94vw);max-height:92dvh;overflow:auto;border:2px solid #b98a2f;'+'border-radius:16px;padding:16px;font-size:14px;line-height:1.75;box-shadow:0 14px 44px rgba(11,79,74,.28)}'+'h2{font-size:21px;margin:0;color:#0b4f4a}h3{font-size:16px;margin:0 0 6px;color:#0b4f4a}'+'.sub{color:#5a6b68;margin:2px 0 10px}.top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}'+'button{background:#0e6b62;color:#fff;border:0;border-radius:10px;padding:11px 15px;'+'font:inherit;font-weight:700;min-height:46px;cursor:pointer}'+'button.s{background:#e3efec;color:#0b4f4a}button.gold{background:#b98a2f}'+'button:disabled{background:#b9c4c0;cursor:not-allowed}'+'.act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;align-items:center}'+'textarea,input,select{font:inherit;color:#1c2b2a;background:#fff}'+'textarea{width:100%;font-size:15px;line-height:1.8;border:1.5px solid #0e6b62;'+'border-radius:12px;padding:10px;resize:vertical}'+'#data{height:150px}.step{border:1px solid #ddd3ba;border-radius:12px;padding:12px;margin:12px 0;background:#fff}'+'.bad,.ok,.info,.warn{border-radius:10px;padding:11px;margin:10px 0;white-space:pre-line}'+'.bad{background:#fbeae7;color:#9c2b1e}.ok{background:#e6f4ea;color:#14663f}'+'.info{background:#e3efec}.warn{background:#fdf3d8;color:#8a5a00}'+'.small{font-size:13px;color:#5a6b68}.tw{overflow:auto;max-height:300px;border:1px solid #ddd3ba;border-radius:10px;margin:10px 0}'+'table{width:100%;border-collapse:collapse;font-size:12.5px}th,td{border-bottom:1px solid #e7dfca;padding:7px;text-align:start;vertical-align:top}'+'th{background:#e3efec;color:#0b4f4a}label{display:block;font-weight:700;margin:9px 0 4px}'+'label.ack{display:flex;gap:9px;align-items:flex-start;cursor:pointer;font-weight:400}'+'.ack input{width:22px;height:22px;flex:none;margin-top:3px}'+'input[type=text],input[type=number],input[type=file],select{width:100%;min-height:46px;'+'border:1.5px solid #0e6b62;border-radius:10px;padding:8px}'+'.editItem textarea{min-height:70px;border-color:#ddd3ba}';root.appendChild(style);var panel=el('div',null,'p');root.appendChild(panel);var top=el('div',null,'top'),titleBox=el('div');titleBox.appendChild(el('h2','مهام نور'));titleBox.appendChild(el('p','استيراد الأسئلة وتدقيقها وتعبئتها بعد معاينة وتأكيد؛ الحفظ والنشر يدويان دائمًا.','sub'));var closeBtn=el('button','إغلاق','s');closeBtn.type='button';closeBtn.addEventListener('click',function(){host.remove();});top.appendChild(titleBox);top.appendChild(closeBtn);panel.appendChild(top);document.documentElement.appendChild(host);var onTaskPage=location.hostname==='lms.moe.gov.om'&&location.pathname.indexOf('/teacher/questions/add_bulk_questions/')>=0;panel.appendChild(el('div',onTaskPage?'أنت في صفحة إنشاء المفردات الجماعي في نور. الصق الأسئلة أو أرفق ملفها النصي، ثم «فحص ومعاينة».':'تنبيه آمن: لست في صفحة إنشاء مفردات معروفة في نور، فلن تُنشأ صفوف ولن تُعبَّأ أي حقول هنا. '+'يمكنك لصق الأسئلة وتدقيق مصدرها ومعاينتها فقط، ثم افتح صفحة إنشاء المفردات الجماعي في نور واضغط «مهام نور» من جديد.',onTaskPage?'info':'warn'));var dataEl=el('textarea');dataEl.id='data';dataEl.spellcheck=false;dataEl.placeholder='TFQ | 1 | تبدأ الجملة الفعلية بفعل | صحيح\n'+'MCQ | 1 | ما نوع الجملة: قرأ الطالب؟ | 3 | 2 | اسمية | فعلية | شبه جملة\n'+'MSQ | 1 | اختر جميع حروف الجر | 4 | 1,3 | من | ذهب | إلى | قرأ';dataEl.setAttribute('aria-label','نص أسئلة المهمة');panel.appendChild(dataEl);var fileLabel=el('label','أو أرفق ملف أسئلة نصيًا (TXT أو MD أو CSV)');var fileEl=el('input');fileEl.type='file';fileEl.accept='.txt,.md,.csv,text/plain,text/markdown,text/csv';fileLabel.appendChild(fileEl);panel.appendChild(fileLabel);var statusEl=el('div',null,'info');statusEl.setAttribute('role','status');statusEl.textContent='لم يبدأ الفحص.';var previewEl=el('div');var editorBox=el('div',null,'step');editorBox.style.display='none';editorBox.appendChild(el('h3','محرر مراجعة الأسئلة'));editorBox.appendChild(el('p','عدّل النوع والدرجة والنص والإجابة والبدائل أو احذف سؤالًا، ثم «اعتماد التعديلات ومعاينة».','small'));var editItems=el('div');editorBox.appendChild(editItems);var applyEditsBtn=el('button','اعتماد التعديلات ومعاينة');applyEditsBtn.type='button';var applyRow=el('div',null,'act');applyRow.appendChild(applyEditsBtn);editorBox.appendChild(applyRow);var QUESTION_PROMPT='أنت معلم خبير في إعداد المهام الإلكترونية لطلبة المدارس في سلطنة عُمان. '+'أنشئ أسئلة دقيقة من المادة والصف والدرس والمحتوى المرجعي الذي أحدده، ولا تخترع معلومات غير متاحة؛ '+'وإن نقصت بيانات لازمة فاطلبها قبل الإنشاء.\n'+'المادة: [اكتب المادة]\nالصف: [اكتب الصف]\nعنوان الدرس: [اكتب الدرس]\n'+'النص أو المحتوى المرجعي: [ألصق نص الدرس أو المخرجات]\n'+'عدد الاختيار من متعدد: [العدد]، وعدد صح/خطأ: [العدد]، وعدد متعدد الإجابات: [العدد]\n'+'درجة كل سؤال 1 وبدائل الاختيار 4 ما لم أطلب غير ذلك.\n\n'+'أعد الناتج بهذه الصيغة حرفيًا دون جداول أو كتل شيفرة أو شرح بين المفردات:\n\n'+'أولًا: أسئلة الاختيار من متعدد\n١. [نص السؤال]\nأ. [البديل الأول]\nب. [البديل الثاني]\n'+'ج. [البديل الثالث]\nد. [البديل الرابع]\nالإجابة الصحيحة: ب. [نص البديل الصحيح]\nالدرجة: 1\n\n'+'ثانيًا: أسئلة متعدد الإجابات\n١. [سؤال يطلب اختيار جميع الإجابات الصحيحة]\nأ. [بديل]\nب. [بديل]\n'+'ج. [بديل]\nد. [بديل]\nالإجابات الصحيحة: أ، ج\nالدرجة: 1\n\n'+'ثالثًا: أسئلة الصح والخطأ\n١. [عبارة واضحة]\nالإجابة الصحيحة: صح\nالدرجة: 1\n\n'+'نوّع مواضع الإجابة، ولا تكرر البدائل، واجعل المشتتات معقولة، وراجع تطابق كل إجابة مع سؤالها قبل الإخراج.';function copyText(text,done){function fallback(){var ta=el('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.focus();ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(_){}ta.remove();done(ok);}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true);},fallback);else fallback();}var mainAct=el('div',null,'act');var promptBtn=el('button','نسخ أمر توليد الأسئلة','gold');promptBtn.type='button';var exampleBtn=el('button','إدراج نموذج','s');exampleBtn.type='button';var reviewBtn=el('button','فحص ومعاينة');reviewBtn.type='button';var refreshBtn=el('button','إعادة فحص صفوف نور','s');refreshBtn.type='button';mainAct.appendChild(promptBtn);mainAct.appendChild(exampleBtn);mainAct.appendChild(reviewBtn);mainAct.appendChild(refreshBtn);panel.appendChild(mainAct);panel.appendChild(editorBox);panel.appendChild(statusEl);panel.appendChild(previewEl);function stepBox(title,desc){var box=el('div',null,'step');box.appendChild(el('h3',title));box.appendChild(el('p',desc,'small'));panel.appendChild(box);return box;}var fillBox=stepBox('المرحلة الأولى: إنشاء الصفوف وتعبئتها','تُنشأ الصفوف الناقصة بأنواعها ويُضبط عدد البدائل، ثم تُعبَّأ الدرجة والإجابة والخيارات وتُتحقق. '+'إن وُجدت صفوف مسبقًا وجب تطابق أنواعها وأعدادها؛ لا تُحذف صفوف ولا تُحفظ المهمة.');var approveLabel=el('label',null,'ack'),approveEl=el('input');approveEl.type='checkbox';approveLabel.appendChild(approveEl);approveLabel.appendChild(el('span','راجعت الأسئلة والإجابات والترتيب، وأوافق على إنشاء الصفوف الناقصة وتعبئة الحقول أو استبدال قيم الصفوف المطابقة الموجودة.'));fillBox.appendChild(approveLabel);var fillBtn=el('button','إنشاء الصفوف وتعبئتها');fillBtn.type='button';fillBtn.disabled=true;var fillAct=el('div',null,'act');fillAct.appendChild(fillBtn);fillBox.appendChild(fillAct);var textBox=stepBox('المرحلة الثانية: نصوص الأسئلة','بعد نجاح تعبئة الصفوف، عبّئ نص كل سؤال في محرر نور بالتتابع مع إعادة فتحه للتحقق. '+'يتوقف التنفيذ عند أي التباس في الصف أو المحرر أو زر التأكيد، ويمكن الاستئناف من آخر سؤال لم يكتمل.');var textApproveLabel=el('label',null,'ack'),textApproveEl=el('input');textApproveEl.type='checkbox';textApproveLabel.appendChild(textApproveEl);textApproveLabel.appendChild(el('span','أوافق على فتح محرر نص كل سؤال وكتابة النص المعاين وتأكيده داخل نافذة نور والتحقق منه، دون حفظ المهمة أو نشرها.'));textBox.appendChild(textApproveLabel);var indexLabel=el('label','رقم السؤال للتعبئة اليدوية للمحرر المفتوح');var indexEl=el('input');indexEl.type='number';indexEl.min='1';indexEl.value='1';indexLabel.appendChild(indexEl);textBox.appendChild(indexLabel);var autoTextsBtn=el('button','تعبئة نصوص الأسئلة بالتتابع');autoTextsBtn.type='button';autoTextsBtn.disabled=true;var resumeBtn=el('button','استئناف من آخر سؤال لم يكتمل','s');resumeBtn.type='button';resumeBtn.disabled=true;var writeTextBtn=el('button','تعبئة نص السؤال المفتوح','s');writeTextBtn.type='button';writeTextBtn.disabled=true;var textAct=el('div',null,'act');textAct.appendChild(autoTextsBtn);textAct.appendChild(resumeBtn);textAct.appendChild(writeTextBtn);textBox.appendChild(textAct);var editorStatus=el('div','لم تُعبَّأ نصوص الأسئلة.','info');textBox.appendChild(editorStatus);var auditBox=stepBox('المرحلة الثالثة: تدقيق المهمة قبل الحفظ','فحص قراءة فقط يقارن النموذج المعاين بدرجة كل صف ونوعه وإجابته وبدائله، ويعيد فتح محرر النص للتحقق. '+'لا يغيّر الحقول ولا يحفظ المهمة، ولا يعلن نجاحًا كاملًا إن بقي بند غير متحقق.');var auditBtn=el('button','تدقيق كل المفردات الآن');auditBtn.type='button';var copyAuditBtn=el('button','نسخ تقرير التدقيق','s');copyAuditBtn.type='button';copyAuditBtn.disabled=true;var diagBtn=el('button','نسخ تقرير تشخيص آمن','s');diagBtn.type='button';var auditAct=el('div',null,'act');auditAct.appendChild(auditBtn);auditAct.appendChild(copyAuditBtn);auditAct.appendChild(diagBtn);auditBox.appendChild(auditAct);var auditStatus=el('div','لم يبدأ التدقيق.','info');var auditResult=el('div');auditBox.appendChild(auditStatus);auditBox.appendChild(auditResult);panel.appendChild(el('p','كل المعالجة محلية، والأسئلة لا تُخزَّن ولا تُرسل. راجع المهمة في نور واحفظها وانشرها يدويًا.','small'));var normText=function(s){return String(s||'').replace(/[\u200e\u200f]/g,'').replace(/\r/g,'').trim();};var digitText=function(s){return normText(s).replace(/[٠-٩]/g,function(c){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c));}).replace(/[۰-۹]/g,function(c){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c));});};function normalizeAnswer(s){var x=digitText(s).replace(/[.،:؛\s()]+/g,'').replace(/أ|إ|آ/g,'ا');if(['صح','صحيح','صحيحة','true','نعم','صواب','✓','✔'].indexOf(x.toLowerCase())>=0)return'صحيح';if(['خطا','خاطئ','خاطئة','false','غلط','غيرصحيح','✗','✘'].indexOf(x.toLowerCase())>=0)return'خطأ';return null;}function parsePipe(line){var p=line.split('|').map(normText);var t=p[0].toUpperCase()==='MCA'?'MSQ':p[0].toUpperCase();var mark=Number(digitText(p[1]||'').replace('٫','.'));if(['TFQ','MCQ','MSQ'].indexOf(t)<0)return null;return{type:t,mark:mark,q:p[2]||'',n:t!=='TFQ'?Number(digitText(p[3]||'')):0,correct:t==='MCQ'?Number(digitText(p[4]||'')):0,corrects:t==='MSQ'?digitText(p[4]||'').split(/[,،+؛]/).map(function(v){return Number(v.trim());}):[],choices:t!=='TFQ'?p.slice(5):[],answer:t==='TFQ'?normalizeAnswer(p[3]):String(t==='MCQ'?Number(digitText(p[4]||'')):0),answerToken:t==='TFQ'?p[3]:null};}function parseQuestions(text){var source=normText(text).replace(/```(?:[^\n]*)\n?/g,'').replace(/\*\*/g,'');if(!source)return{items:[],errors:['لم تُدخل أسئلة'],warnings:[]};var lines=source.split('\n').map(function(s){return digitText(normText(s));});var items=[],errors=[],warnings=[],section=null,current=null;function headingType(line){var x=line.replace(/^[#*\s]+/,'').replace(/^(?:[اأإآ]ول[ًاأإآ]*|ثانيًا|ثانياً|ثانيا|ثالثًا|ثالثا)\s*[:：\-–]?\s*/,'').replace(/^(?:القسم|أسئلة|اسئلة|تمارين|نوع الأسئلة)\s*[:：\-–]?\s*/,'').trim();if(/^(?:متعدد\s+الإجابات(?:\s*\([^)]*\))?|اختيار\s+أكثر\s+من\s+إجابة|اختر\s+جميع\s+الإجابات\s+الصحيحة|MSQ|MCA)\s*[:：.]?$/i.test(x))return'MSQ';if(/^(?:الاختيار\s+من\s+متعدد|اختيار\s+من\s+متعدد|متعدد\s+الاختيارات|اختر\s+الإجابة\s+الصحيحة|MCQ)\s*[:：.]?$/i.test(x))return'MCQ';if(/^(?:الصح\s*(?:و|أو)\s*الخطأ|صح\s*(?:و|أو|\/)\s*خطأ|صحيح\s*(?:أم|أو)\s*خطأ|TFQ)\s*[:：.]?$/i.test(x))return'TFQ';return null;}function labelIndex(s){var x=digitText(s).trim().replace(/[أإآ]/g,'ا').replace(/[.،:؛)\s]+$/g,'').toLowerCase();var map={'ا':1,'ب':2,'ج':3,'د':4,'ه':5,'هـ':5,'و':6,'a':1,'b':2,'c':3,'d':4,'e':5,'f':6};return map[x]||(/^[1-6]$/.test(x)?Number(x):0);}function answerIndex(token,choices){var clean=digitText(token).trim();var labelled=clean.match(/^([أإآابجدهـوa-f1-6])\s*[).،:\-–]\s*(.*)$/i);if(labelled){var idx=labelIndex(labelled[1]);if(idx>0&&idx<=choices.length){if(!labelled[2]||normText(labelled[2])===normText(choices[idx-1]))return idx;return 0;}}var plain=labelIndex(clean);if(plain>0&&plain<=choices.length)return plain;var match=choices.findIndex(function(c){return normText(c)===normText(clean);});return match<0?0:match+1;}function finish(){if(!current)return;if(current.type==='MCQ'||current.type==='MSQ'){current.n=current.choices.length;if(current.answerToken){if(current.type==='MCQ')current.correct=answerIndex(current.answerToken,current.choices);else current.corrects=current.answerToken.split(/[,،+؛]/).map(function(v){return answerIndex(v.trim(),current.choices);});}}items.push(current);current=null;}lines.forEach(function(line){if(!line)return;var piped=/^(TFQ|MCQ|MSQ|MCA)\s*\|/i.test(line)?parsePipe(line):null;if(piped){finish();items.push(piped);return;}var heading=headingType(line);if(heading){finish();section=heading;return;}if(/^(?:نموذج|مفتاح)\s+الإجابات?\s*[:：]?$/i.test(line)){finish();warnings.push('مفتاح الإجابة المنفصل يحتاج مراجعة يدوية في هذه الصيغة');return;}var answer=line.match(/^(?:الإجابات\s*الصحيحة|الإجابة\s*الصحيحة|الجواب\s*الصحيح|الإجابة|الجواب|answer|correct answer)\s*[:：=\-]\s*(.+)$/i);if(answer){if(current){current.answerToken=normText(answer[1]);if(current.type==='TFQ')current.answer=normalizeAnswer(answer[1]);}else warnings.push('إجابة خارج سؤال: '+line.slice(0,60));return;}var score=line.match(/^(?:الدرجة|الدرجات|score|mark|points?)\s*[:：=]?\s*(\d+(?:[.٫]\d+)?)/i);if(score){if(current)current.mark=Number(score[1].replace('٫','.'));else warnings.push('درجة خارج سؤال');return;}var numbered=line.match(/^(?:[-*]\s*)?(?:السؤال\s*)?(\d+)\s*[).،:\-–]\s*(.+)$/i);if(numbered){finish();var q=normText(numbered[2]);current={type:section||(/\?$|؟$/.test(q)?'MCQ':'TFQ'),mark:1,q:q,n:0,correct:0,choices:[],answer:null,answerToken:null};return;}var alternative=line.match(/^\s*[-*•]?\s*([أإآابجدهـوa-f])\s*[).،:\-–]\s*(.+)$/i);if(alternative&&current){if(current.type==='TFQ'&&current.choices.length===0)current.type='MCQ';current.choices.push(normText(alternative[2]));return;}var direct=line.match(/^(.+?)\s*[|\-–—]\s*(صح(?:يح)?|خط[أا])\s*$/i);if(direct){finish();current={type:'TFQ',mark:1,q:normText(direct[1]),n:0,correct:0,choices:[],answer:normalizeAnswer(direct[2]),answerToken:null};return;}var explicit=line.match(/^(?:السؤال|س)\s*[:：]\s*(.+)$/);if(explicit){finish();current={type:section||'TFQ',mark:1,q:normText(explicit[1]),n:0,correct:0,choices:[],answer:null,answerToken:null};return;}if(current&&current.type==='TFQ'&&normalizeAnswer(line)){current.answer=normalizeAnswer(line);return;}if(current&&/^(?:الاختيارات|الخيارات|البدائل)\s*[:：]?$/.test(line))return;if(!current&&/[؟?]$/.test(line)){current={type:section||'MCQ',mark:1,q:line,n:0,correct:0,choices:[],answer:null,answerToken:null};return;}if(current&&!current.choices.length&&!current.answerToken){current.q+=' '+line;return;}if(!/^[-_=]{3,}$/.test(line))warnings.push('سطر غير مصنف: '+line.slice(0,65));});finish();var seen={};items.forEach(function(q,i){q.q=normText(q.q);if(q.type==='MCQ'||q.type==='MSQ'){q.n=q.choices.length;if(q.answerToken){if(q.type==='MCQ')q.correct=answerIndex(q.answerToken,q.choices);else q.corrects=q.answerToken.split(/[,،+؛]/).map(function(v){return answerIndex(v.trim(),q.choices);});}}var issue=[];if(!q.q)issue.push('نص السؤال فارغ');if(!Number.isFinite(q.mark)||q.mark<=0)issue.push('الدرجة غير صحيحة');if(q.type==='TFQ'&&['صحيح','خطأ'].indexOf(q.answer)<0)issue.push('إجابة صح/خطأ غير محددة');if(q.type==='TFQ'&&q.answerToken&&normalizeAnswer(q.answerToken)!==q.answer)issue.push('تعارض بين إجابة المصدر والإجابة المحللة');if(q.type==='MSQ'&&(q.n<2||q.n>6||!Array.isArray(q.corrects)||q.corrects.length<2||new Set(q.corrects).size!==q.corrects.length||q.corrects.some(function(v){return!Number.isInteger(v)||v<1||v>q.n;})||q.choices.some(function(c){return!c;})||new Set(q.choices.map(normText)).size!==q.n))issue.push('متعدد الإجابات: حدّد إجابتين صحيحتين مختلفتين على الأقل، وبدائل بين 2 و6 غير مكررة');if(q.type==='MCQ'&&(q.n<2||q.n>6||!Number.isInteger(q.correct)||q.correct<1||q.correct>q.n||q.choices.some(function(c){return!c;})||new Set(q.choices.map(normText)).size!==q.n))issue.push('الخيارات ناقصة أو مكررة أو الإجابة الصحيحة غير محددة');var key=q.q.replace(/\s+/g,' ').toLowerCase();if(seen[key])issue.push('السؤال مكرر');seen[key]=true;q.err=issue;if(issue.length)errors.push('السؤال '+(i+1)+': '+issue.join('، '));});if(!items.length)errors.push('لم يتعرف المحلل على أي سؤال. راجع العناوين وترقيم الأسئلة.');return{items:items,errors:errors,warnings:warnings};}var parsed=null,signature='',lastRows=[],busy=false,autoBusy=false,auditing=false;var nextTextIndex=0,textRunSignature='',lastAudit=null;function setStatus(message,bad){statusEl.textContent=message;statusEl.className=bad?'warn':'info';}function invalidate(){nextTextIndex=0;textRunSignature='';parsed=null;signature='';fillBtn.disabled=true;writeTextBtn.disabled=true;autoTextsBtn.disabled=true;resumeBtn.disabled=true;approveEl.checked=false;textApproveEl.checked=false;auditBtn.dataset.armed='';auditBtn.textContent='تدقيق كل المفردات الآن';writeTextBtn.dataset.armed='';writeTextBtn.textContent='تعبئة نص السؤال المفتوح';}dataEl.addEventListener('input',invalidate);fileEl.addEventListener('change',function(){var file=fileEl.files&&fileEl.files[0];if(!file)return;if(file.size>2*1024*1024){setStatus('ملف الأسئلة أكبر من 2 ميغابايت؛ لم يُقرأ شيء.',true);return;}file.text().then(function(text){dataEl.value=text;invalidate();setStatus('قُرئ ملف الأسئلة محليًا: '+file.name+' ('+text.length+' حرفًا). اضغط «فحص ومعاينة».');}).catch(function(){setStatus('تعذّرت قراءة ملف الأسئلة.',true);});});promptBtn.addEventListener('click',function(){copyText(QUESTION_PROMPT,function(ok){if(ok)setStatus('نُسخ أمر توليد الأسئلة. الصقه في أي ذكاء اصطناعي وأكمل بيانات الصف والدرس والأعداد والمحتوى.');else{dataEl.value=QUESTION_PROMPT;dataEl.focus();dataEl.select();invalidate();setStatus('تعذّر النسخ التلقائي؛ وُضع الأمر محددًا في مربع النص لتنسخه يدويًا. احذفه قبل لصق الأسئلة.',true);}});});exampleBtn.addEventListener('click',function(){dataEl.value='TFQ | 1 | تبدأ الجملة الفعلية بفعل | صحيح\n'+'MCQ | 1 | ما نوع الجملة: قرأ الطالب؟ | 3 | 2 | اسمية | فعلية | شبه جملة\n'+'MSQ | 1 | اختر جميع حروف الجر | 4 | 1,3 | من | ذهب | إلى | قرأ';invalidate();});function rows(){var marks=[].slice.call(document.querySelectorAll('input[id^="mark_"]')).filter(function(x){return/^mark_\d+$/.test(x.id);});return marks.map(function(mark){var idx=mark.id.slice(5),tr=mark.closest('tr');var select=document.getElementById('tfq_answer_'+idx);var n=document.getElementById('number_of_choices_'+idx);var type=document.querySelector('input[name="data[type]['+idx+']"]');var options=[];for(var i=0;i<6;i++)options.push(document.getElementById('option_'+idx+'_'+(i+1)));var cellType=String(tr&&tr.cells&&tr.cells[0]?tr.cells[0].textContent:'').replace(/[\u200e\u200f]/g,'').trim().toUpperCase();var hiddenType=String(type?type.value:'').trim().toUpperCase();function recognize(s){var matches=s.match(/\b(?:MSQ|MCQ|TFQ)\b/g)||[];return matches.length===1?matches[0]:null;}var kind=recognize(cellType)||recognize(hiddenType)||'UNKNOWN';var answerCell=tr&&tr.cells?tr.cells[3]||null:null;var allChecks=kind==='MSQ'&&answerCell?[].slice.call(answerCell.querySelectorAll('input[type="checkbox"]')):[];var cellRect=answerCell?answerCell.getBoundingClientRect():null;function usableCheck(check){if(!check.isConnected||check.disabled||check.hidden||check.closest('[hidden],[aria-hidden="true"]'))return false;var cs=getComputedStyle(check);if(cs.display==='none'||cs.visibility==='hidden'||cs.visibility==='collapse')return false;var rect=check.getBoundingClientRect();if(!check.getClientRects().length||rect.width<4||rect.height<4||!cellRect)return false;return rect.right>=cellRect.left-2&&rect.left<=cellRect.right+2&&rect.bottom>=cellRect.top-2&&rect.top<=cellRect.bottom+2;}return{idx:idx,mark:mark,select:select,n:n,type:type,options:options,kind:kind,tr:tr,answerCell:answerCell,checks:allChecks.filter(usableCheck),allChecks:allChecks};});}function checkRows(items,rr,allowChoiceSetup){var issues=[];if(!onTaskPage)issues.push('ليست صفحة إنشاء المفردات المعروفة في نور؛ التعبئة متوقفة حمايةً للبيانات');if(rr.length>items.length)issues.push('يوجد '+rr.length+' صفوف في نور مقابل '+items.length+' أسئلة؛ لن تُحذف الصفوف الزائدة');function fmt(arr){return['MSQ','MCQ','TFQ'].map(function(t){return(t==='MSQ'?'متعدد الإجابات':t==='MCQ'?'اختيار واحد':'صح/خطأ')+': '+arr.filter(function(x){return x===t;}).length;}).join('، ');}if(rr.length===items.length&&items.length){var a=items.map(function(x){return x.type;});var b=rr.map(function(x){return x.kind;});if(['MSQ','MCQ','TFQ'].some(function(t){return a.filter(function(x){return x===t;}).length!==b.filter(function(x){return x===t;}).length;}))issues.push('أنواع الأسئلة لا تتطابق في العدد؛ المطلوب: '+fmt(a)+'، الموجود في نور: '+fmt(b)+'. عدّل أنواع الصفوف قبل التعبئة.');}rr.forEach(function(r,i){var q=items[i];if(!q)return;if(r.kind==='UNKNOWN')issues.push('الصف '+(i+1)+': تعذر تحديد رمز النوع من عمود «النوع» (MSQ أو MCQ أو TFQ)؛ لم نخمن نوع السؤال');else if(r.kind!==q.type)issues.push('الصف '+(i+1)+': نوع نور '+r.kind+' لا يطابق '+q.type);if(!r.mark)issues.push('الصف '+(i+1)+': حقل الدرجة غير موجود');if(q.type==='TFQ'&&r.kind==='TFQ'&&!r.select)issues.push('الصف '+(i+1)+': قائمة صح أو خطأ غير موجودة');if(q.type==='MCQ'&&r.kind==='MCQ'&&(!r.select||!r.n||(!allowChoiceSetup&&r.options.slice(0,q.n).some(function(x){return!x;}))))issues.push('الصف '+(i+1)+': حقول الاختيار الواحد غير مكتملة');if(q.type==='MSQ'&&r.kind==='MSQ'){if(!r.n||(!allowChoiceSetup&&r.options.slice(0,q.n).some(function(x){return!x;})))issues.push('الصف '+(i+1)+': حقول بدائل متعدد الإجابات غير مكتملة');if(!allowChoiceSetup&&Number(r.n&&r.n.value)!==q.n)issues.push('الصف '+(i+1)+': عدد الاختيارات في نور لا يطابق '+q.n);if(!allowChoiceSetup&&r.checks.length!==q.n)issues.push('الصف '+(i+1)+': لم أتحقق من '+q.n+' مربعات إجابة MSQ ظاهرة (الظاهرة '+r.checks.length+' من أصل '+r.allChecks.length+')؛ التعبئة متوقفة');if(r.checks.some(function(c){return c.disabled||!c.isConnected;}))issues.push('الصف '+(i+1)+': بعض مربعات إجابة MSQ غير متاحة');}});return issues;}function parseAligned(){var result=parseQuestions(dataEl.value);if(result.errors.length||!result.items.length||!onTaskPage)return result;var current=rows();if(!current.length)return result;var available=result.items.map(function(q,i){return{q:q,i:i};});var selected=[];for(var r=0;r<current.length;r++){var pos=available.findIndex(function(entry){return entry.q.type===current[r].kind;});if(pos<0)return result;selected.push(available.splice(pos,1)[0]);}var aligned=selected.concat(available);if(aligned.some(function(entry,i){return entry.i!==i;})){result.items=aligned.map(function(entry){return entry.q;});result.orderNotice='رُتبت الأسئلة لتوافق أنواع الصفوف الموجودة أولًا، ثم ستُنشأ الصفوف الناقصة بالترتيب المعروض. راجع معاينة كل سؤال قبل التأكيد؛ النص الأصلي لم يتغير.';}return result;}function showEditor(items){editorBox.style.display=items.length?'block':'none';editItems.replaceChildren();items.forEach(function(q,i){var box=el('div',null,'step editItem');var head=el('div',null,'act');head.appendChild(el('b','السؤال '+(i+1)));var removeBtn=el('button','حذف السؤال','s');removeBtn.type='button';removeBtn.addEventListener('click',function(){box.remove();invalidate();});head.appendChild(removeBtn);box.appendChild(head);function field(label,control){var lab=el('label',label);lab.appendChild(control);box.appendChild(lab);return control;}var typeSel=el('select');[['TFQ','صح / خطأ'],['MCQ','اختيار من متعدد — إجابة واحدة'],['MSQ','متعدد الإجابات']].forEach(function(pair){var op=el('option',pair[1]);op.value=pair[0];typeSel.appendChild(op);});typeSel.value=q.type;typeSel.dataset.k='type';field('النوع',typeSel);var markEl=el('input');markEl.type='number';markEl.step='0.5';markEl.min='0.5';markEl.value=q.mark;markEl.dataset.k='mark';field('الدرجة',markEl);var qEl=el('textarea');qEl.value=q.q;qEl.dataset.k='q';field('نص السؤال',qEl);var answerSel=el('select');[['','اختر'],['صحيح','صحيح'],['خطأ','خطأ']].forEach(function(pair){var op=el('option',pair[1]);op.value=pair[0];answerSel.appendChild(op);});answerSel.value=q.answer||'';answerSel.dataset.k='answer';field('الإجابة في صح/خطأ',answerSel);var correctEl=el('input');correctEl.type='number';correctEl.min='1';correctEl.max='6';correctEl.value=q.correct||'';correctEl.dataset.k='correct';field('إجابة الاختيار الواحد (رقم البديل)',correctEl);var correctsEl=el('input');correctsEl.type='text';correctsEl.value=(q.corrects||[]).join(',');correctsEl.dataset.k='corrects';field('إجابات متعدد الإجابات (أرقام مفصولة بفواصل مثل 1,3)',correctsEl);var choicesEl=el('textarea');choicesEl.value=(q.choices||[]).join('\n');choicesEl.dataset.k='choices';field('البدائل: كل بديل في سطر مستقل',choicesEl);editItems.appendChild(box);});editItems.addEventListener('input',function(){fillBtn.disabled=true;approveEl.checked=false;});}function parseEdits(){return[].slice.call(editItems.querySelectorAll('.editItem')).map(function(box){function get(k){return box.querySelector('[data-k="'+k+'"]');}var type=get('type').value;var choices=get('choices').value.split(/\r?\n/).map(function(x){return x.trim();}).filter(Boolean);return{type:type,mark:Number(get('mark').value),q:get('q').value.trim(),n:type!=='TFQ'?choices.length:0,correct:type==='MCQ'?Number(get('correct').value):0,corrects:type==='MSQ'?get('corrects').value.split(/[,،+؛]/).map(function(x){return Number(x.trim());}):[],choices:type!=='TFQ'?choices:[],answer:type==='TFQ'?get('answer').value:null};});}function serialize(items){return items.map(function(q){return q.type==='TFQ'?['TFQ',q.mark,q.q,q.answer].join(' | '):[q.type,q.mark,q.q,q.n,q.type==='MSQ'?(q.corrects||[]).join(','):q.correct].concat(q.choices).join(' | ');}).join('\n');}applyEditsBtn.addEventListener('click',function(){dataEl.value=serialize(parseEdits());invalidate();review();});function drawPreview(items,rr){previewEl.replaceChildren();if(!items.length)return;var wrap=el('div',null,'tw'),table=el('table'),thead=el('thead'),hr=el('tr');['#','النوع','الدرجة','السؤال','الإجابة والبدائل','صف نور'].forEach(function(h){hr.appendChild(el('th',h));});thead.appendChild(hr);table.appendChild(thead);var tbody=el('tbody');items.forEach(function(q,i){var tr=el('tr');var answer=q.type==='TFQ'?q.answer:(q.type==='MSQ'?'الإجابات: '+(q.corrects||[]).join('، '):'الإجابة: '+q.correct)+' — '+(q.choices||[]).join(' / ');[String(i+1),q.type,String(q.mark),q.q,answer,rr[i]?rr[i].kind:'سيُنشأ تلقائيًا'].forEach(function(v){tr.appendChild(el('td',v));});tbody.appendChild(tr);});table.appendChild(tbody);wrap.appendChild(table);previewEl.appendChild(wrap);}function review(){invalidate();var p=parseAligned(),rr=onTaskPage?rows():[];var structural=onTaskPage&&rr.length?checkRows(p.items,rr,true):onTaskPage?[]:['ليست صفحة إنشاء المفردات المعروفة في نور؛ المعاينة وتدقيق المصدر فقط، والتعبئة متوقفة'];var issues=p.errors.concat(structural);lastRows=rr;showEditor(p.items);drawPreview(p.items,rr);var counts='عدد الأسئلة: '+p.items.length+' (صح/خطأ: '+p.items.filter(function(q){return q.type==='TFQ';}).length+'، اختيار واحد: '+p.items.filter(function(q){return q.type==='MCQ';}).length+'، متعدد الإجابات: '+p.items.filter(function(q){return q.type==='MSQ';}).length+') — مجموع الدرجات: '+p.items.reduce(function(s,q){return s+(q.mark||0);},0)+' — صفوف نور: '+rr.length;var detail=issues.length?issues.join('\n'):rr.length<p.items.length?'الصفوف الموجودة مطابقة؛ ستُنشأ '+(p.items.length-rr.length)+' صفوف ناقصة ثم تُضبط الاختيارات والإجابات. راجع الترتيب وعلّم التأكيد.':rr.length?'مطابقة الأنواع ناجحة. ستُضبط أعداد الاختيارات وتُتحقق الإجابات عند التنفيذ. راجع الصفوف وعلّم التأكيد.':'ستُنشأ صفوف الأسئلة بعد تأكيدك، ثم تُضبط أعداد الاختيارات وتُتحقق.';setStatus(counts+'\n'+(p.orderNotice?p.orderNotice+'\n':'')+detail+(p.warnings&&p.warnings.length?'\nتنبيهات: '+p.warnings.join('؛ '):''),!!issues.length);if(!issues.length){parsed=p.items;signature=rr.map(function(r){return r.idx+':'+r.kind;}).join('|');writeTextBtn.disabled=rr.length!==p.items.length;autoTextsBtn.disabled=rr.length!==p.items.length;}return!issues.length;}reviewBtn.addEventListener('click',review);refreshBtn.addEventListener('click',review);approveEl.addEventListener('change',function(){fillBtn.disabled=!parsed||!approveEl.checked;});textApproveEl.addEventListener('change',function(){var ready=!!parsed&&rows().length===parsed.length&&textApproveEl.checked;autoTextsBtn.disabled=!ready;writeTextBtn.disabled=!ready;resumeBtn.disabled=!ready||nextTextIndex>=parsed.length||currentTextSignature()!==textRunSignature;});function tfqExpected(q){if(!q||q.type!=='TFQ')throw Error('نوع السؤال لا يطابق صح/خطأ');var answer=String(q.answer||'').trim();if(answer!=='صحيح'&&answer!=='خطأ')throw Error('إجابة صح/خطأ غير محددة بدقة');if(q.answerToken&&normalizeAnswer(q.answerToken)!==answer)throw Error('إجابة صح/خطأ في المصدر لا تطابق المعاينة؛ أوقفنا التعبئة');return answer;}function normalizeOptionLabel(text){return String(text||'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640\u200c\u200d\u200e\u200f]/g,'').replace(/[أإآ]/g,'ا').replace(/[.،:؛()\[\]\s]/g,'').toLowerCase();}function getTFQValue(select,answer,rowIndex){if(!select)throw Error('السؤال '+(rowIndex+1)+': حقل إجابة صح/خطأ غير موجود');var trueWords=['صح','صحيح','صحيحة','صواب','true','correct','right','yes'];var falseWords=['خطا','خاطئ','خاطئة','غلط','false','incorrect','wrong','no'];var labeled=[].slice.call(select.options).map(function(o){return{value:String(o.value),label:normalizeOptionLabel(o.textContent||o.label)};}).filter(function(o){return o.value!==''&&o.label;});var trues=labeled.filter(function(o){return trueWords.indexOf(o.label)>=0;});var falses=labeled.filter(function(o){return falseWords.indexOf(o.label)>=0;});if(trues.length!==1||falses.length!==1||trues[0].value===falses[0].value)throw Error('السؤال '+(rowIndex+1)+': لم نتمكن من تحديد معنى صح وخطأ في قائمته بشكل قاطع؛ لم نخمّن الإجابة');return answer==='صحيح'?trues[0].value:falses[0].value;}function setNative(elm,value){if(elm.value===String(value))return;var proto=Object.getPrototypeOf(elm);var setter=Object.getOwnPropertyDescriptor(proto,'value');setter=setter&&setter.set;if(setter)setter.call(elm,String(value));else elm.value=String(value);elm.dispatchEvent(new Event('input',{bubbles:true}));elm.dispatchEvent(new Event('change',{bubbles:true}));}function snapshotRow(r){return{values:[r.mark,r.select,r.n].concat(r.options).filter(Boolean).map(function(e){return[e,e.value];}),checks:r.checks.map(function(e){return[e,e.checked];})};}function setChecked(elm,checked){if(!elm||elm.type!=='checkbox')throw Error('حقل الإجابة ليس مربع اختيار');if(elm.checked===checked)return;var proto=Object.getPrototypeOf(elm);var setter=Object.getOwnPropertyDescriptor(proto,'checked');setter=setter&&setter.set;if(setter)setter.call(elm,checked);else elm.checked=checked;elm.dispatchEvent(new Event('input',{bubbles:true}));elm.dispatchEvent(new Event('change',{bubbles:true}));}function verifyMSQ(q,r,i){if(r.checks.length!==q.n)throw Error('السؤال '+(i+1)+': تغير عدد مربعات إجابات MSQ');var actual=r.checks.map(function(elm,k){return elm.checked?k+1:null;}).filter(Boolean);var wanted=q.corrects.slice().sort(function(a,b){return a-b;});if(JSON.stringify(actual)!==JSON.stringify(wanted))throw Error('السؤال '+(i+1)+': الإجابات المحددة في MSQ لا تطابق النموذج');}function addControls(kind){function normalize(s){return String(s||'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640\u200e\u200f]/g,'').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ').trim().replace(/^[+＋]\s*|\s*[+＋]$/g,'').trim().toLowerCase();}var controls=[].slice.call(document.querySelectorAll('button,a,[role="button"],input[type="button"]')).filter(function(elm){return!host.contains(elm)&&elm.isConnected&&elm.getClientRects().length&&!elm.disabled&&!elm.closest('[hidden],[aria-hidden="true"]')&&(elm.tagName!=='BUTTON'||elm.type!=='submit')&&(elm.tagName!=='A'||!elm.hasAttribute('download'));});var patterns={TFQ:/^(?:صح\s*[\/\-]\s*خطا|صح\s*او\s*خطا|tfq)(?:\s*[+＋])?$/i,MCQ:/^(?:متعدد\s*الاختيارات|اختيار\s*من\s*متعدد|mcq)(?:\s*[+＋])?$/i,MSQ:/^(?:مفردة\s*متعددة(?:\s*الاجابات)?|msq)(?:\s*[+＋])?$/i};return controls.filter(function(elm){var labels=[elm.textContent,elm.getAttribute('aria-label'),elm.getAttribute('title'),elm.value].filter(Boolean).map(normalize);return labels.some(function(label){return patterns[kind].test(label);});});}function delay(ms){return new Promise(function(resolve){setTimeout(resolve,ms);});}async function configureChoices(items){for(var i=0;i<items.length;i++){var q=items[i];if(q.type==='TFQ')continue;var r=rows()[i];if(!r||r.kind!==q.type||!r.n)throw Error('السؤال '+(i+1)+': نوع الصف أو حقل عدد الاختيارات غير متاح');if(![].slice.call(r.n.options).some(function(o){return String(o.value)===String(q.n);}))throw Error('السؤال '+(i+1)+': نور لا يتيح '+q.n+' اختيارات');if(Number(r.n.value)!==q.n)setNative(r.n,q.n);var ready=false;for(var attempt=0;attempt<25;attempt++){await delay(120);r=rows()[i];if(!r||r.kind!==q.type)throw Error('السؤال '+(i+1)+': تغير نوع الصف بعد تحديد عدد الاختيارات');var hasOptions=r.options.slice(0,q.n).every(Boolean);var hasChecks=q.type!=='MSQ'||r.checks.length===q.n;if(r.n&&Number(r.n.value)===q.n&&hasOptions&&hasChecks){ready=true;break;}}if(!ready)throw Error('السؤال '+(i+1)+': لم تكتمل حقول '+q.type+' بعد ضبط '+q.n+' اختيارات؛ تحقق من صف نور يدويًا');}var rr=rows(),problems=checkRows(items,rr,false);if(problems.length)throw Error(problems.join('؛ '));return rr;}async function createMissing(items){var rr=rows();if(rr.length>items.length)throw Error('عدد صفوف نور أكبر من عدد الأسئلة؛ لن نحذف أي صف');var issues=checkRows(items,rr,true);if(issues.length)throw Error('الصفوف الموجودة لا تطابق أنواع الأسئلة المطلوبة؛ لن نغير أنواعها: '+issues.join('؛ '));var initialCount=rr.length;for(var i=initialCount;i<items.length;i++){var type=items[i].type,buttons=addControls(type);if(buttons.length!==1)throw Error('السؤال '+(i+1)+': تعذّر تحديد زر إضافة '+type+' بشكل فريد (المرشحون '+buttons.length+')');var before=rows();buttons[0].click();var after=[];for(var t=0;t<25;t++){await delay(140);after=rows();if(after.length===before.length+1)break;}if(after.length!==before.length+1)throw Error('السؤال '+(i+1)+': لم تُنشأ مفردة واحدة بالضبط؛ أوقفنا التنفيذ');if(after[after.length-1].kind!==type)throw Error('السؤال '+(i+1)+': أنشأت نور نوعًا مختلفًا عن '+type+'؛ أوقفنا التنفيذ');setStatus('اكتُشف '+initialCount+' صفوف سابقة، وأُنشئ '+(i-initialCount+1)+' من '+(items.length-initialCount)+' صفوف ناقصة. جارٍ الإعداد والتحقق.');}rr=rows();if(rr.length!==items.length)throw Error('بعد الإنشاء، صفوف نور '+rr.length+' ولا تطابق الأسئلة '+items.length);return configureChoices(items);}fillBtn.addEventListener('click',async function(){if(busy||!parsed||!approveEl.checked||!dataEl.value.trim()){setStatus('أعد المعاينة وعلّم التأكيد أولًا.',true);return;}var fresh=parseAligned();if(fresh.errors.length||JSON.stringify(fresh.items)!==JSON.stringify(parsed)){setStatus('تغيّر النص بعد المعاينة؛ أعد الفحص.',true);return;}var rr=rows();if(rr.length&&signature!==rr.map(function(r){return r.idx+':'+r.kind;}).join('|')){setStatus('تغيرت الصفوف بعد المعاينة؛ أعد الفحص.',true);return;}busy=true;fillBtn.disabled=true;var changes=0;try{rr=await createMissing(parsed);rr.forEach(function(r,i){if(parsed[i].type==='TFQ')getTFQValue(r.select,tfqExpected(parsed[i]),i);});var snapshots=rr.map(snapshotRow);try{rr.forEach(function(r,i){var q=parsed[i];setNative(r.mark,q.mark);if(q.type==='MCQ'||q.type==='MSQ'){setNative(r.n,q.n);r.options.forEach(function(elm,j){if(elm)setNative(elm,j<q.n?q.choices[j]:'');});if(q.type==='MCQ')setNative(r.select,q.correct);else{var freshRow=rows()[i];if(freshRow.checks.length!==q.n)throw Error('السؤال '+(i+1)+': مربعات الإجابات تغيرت بعد كتابة البدائل');freshRow.checks.forEach(function(elm,j){setChecked(elm,q.corrects.indexOf(j+1)>=0);});verifyMSQ(q,freshRow,i);}}else{var value=getTFQValue(r.select,tfqExpected(q),i);setNative(r.select,value);if(r.select.value!==value||r.select.selectedOptions.length!==1)throw Error('السؤال '+(i+1)+': القيمة المختارة داخل نور لا تطابق الإجابة النموذجية');}changes++;});rr.forEach(function(r,i){var q=parsed[i],freshRow=rows()[i];var expected=q.type==='MCQ'?String(q.correct):q.type==='TFQ'?getTFQValue(r.select,q.answer,i):null;if(q.type==='MSQ')verifyMSQ(q,freshRow,i);if(Number(r.mark.value)!==q.mark||(q.type!=='MSQ'&&r.select.value!==expected)||((q.type==='MCQ'||q.type==='MSQ')&&(r.n.value!==String(q.n)||r.options.slice(0,q.n).some(function(elm,j){return elm.value!==q.choices[j];}))))throw Error('فشل التحقق من الصف '+(i+1));});}catch(fillError){snapshots.forEach(function(snap){snap.values.forEach(function(pair){try{setNative(pair[0],pair[1]);}catch(_){}});snap.checks.forEach(function(pair){try{setChecked(pair[0],pair[1]);}catch(_){}});});throw fillError;}setStatus('نجح إنشاء/مطابقة '+rr.length+' صفوف وتعبئة '+changes+' درجات وإجابات وبدائل والتحقق منها.\n'+rr.map(function(r,i){return parsed[i].type==='TFQ'?'السؤال '+(i+1)+': '+parsed[i].answer+' (مطابق)':parsed[i].type==='MSQ'?'السؤال '+(i+1)+': MSQ — الخيارات الصحيحة '+(parsed[i].corrects||[]).join('، ')+' (مطابق)':'السؤال '+(i+1)+': الخيار '+parsed[i].correct+' (مطابق)';}).join('\n')+'\nبقيت نصوص الأسئلة. لم تُحفظ المهمة أو تُنشر.');approveEl.checked=false;textApproveEl.checked=false;autoTextsBtn.disabled=true;writeTextBtn.disabled=true;resumeBtn.disabled=true;}catch(error){setStatus('توقفت العملية: '+error.message+'\nقد تكون أضيفت بعض الصفوف قبل التوقف؛ راجعها قبل المحاولة مجددًا. '+'عند خطأ التعبئة حاولنا استرجاع قيم الصفوف السابقة. لم نضغط حفظ المهمة.',true);}finally{busy=false;fillBtn.disabled=!parsed||!approveEl.checked;}});function visibleEditor(){return[].slice.call(document.querySelectorAll('iframe.cke_wysiwyg_frame')).filter(function(frame){try{return!!frame.getClientRects().length&&frame.contentDocument&&frame.contentDocument.body&&frame.contentDocument.body.isContentEditable;}catch(_){return false;}});}function isVisible(elm){return!!elm&&!!elm.getClientRects().length&&getComputedStyle(elm).visibility!=='hidden';}function questionControl(r){var tr=r.tr;if(!tr)return null;var cells=[].slice.call(tr.querySelectorAll('td'));var table=tr.closest('table');var headers=table?[].slice.call(table.querySelectorAll('thead th')).map(function(x){return x.textContent.trim();}):[];var idx=headers.findIndex(function(h){return h==='النص'||h.indexOf('نص المفردة')>=0;});var zone=idx>=0&&cells[idx]?cells[idx]:tr;var candidates=[].slice.call(zone.querySelectorAll('a,button,[role="button"]')).filter(function(elm){return isVisible(elm)&&/نص\s*المفردة/.test(elm.textContent||elm.getAttribute('title')||'');});return candidates.length===1?candidates[0]:null;}function modalContainer(frame){var selectors='.modal.show,.modal.in,[role="dialog"],.ui-dialog,.bootbox,.modal';var elm=frame;while(elm&&elm!==document.body){if(elm.matches&&elm.matches(selectors)&&isVisible(elm))return elm;elm=elm.parentElement;}return null;}function modalButton(modal,pattern){if(!modal)return null;var controls=[].slice.call(modal.querySelectorAll('button,input[type="button"],input[type="submit"],a,[role="button"]')).filter(isVisible);var safe=controls.filter(function(elm){var val=(elm.textContent||elm.value||elm.getAttribute('title')||'').trim().replace(/\s+/g,' ');return pattern.test(val)&&!host.contains(elm);});return safe.length===1?safe[0]:null;}function modalConfirm(modal){return modalButton(modal,/^(موافق|حفظ|تأكيد|اعتماد|تم|OK|Save|Confirm)$/i);}function modalDismiss(modal){return modalButton(modal,/^(إلغاء|إغلاق|إقفال|Close|Cancel|×)$/i);}async function awaitCondition(fn,limit,pause){limit=limit||30;pause=pause||120;for(var i=0;i<limit;i++){var x=fn();if(x)return x;await delay(pause);}return null;}var normalizeQuestion=function(value){return String(value||'').replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();};function editorText(frame){try{return normalizeQuestion(frame.contentDocument.body.innerText||frame.contentDocument.body.textContent);}catch(_){return'';}}function setEditorText(frame,question){var body=frame.contentDocument&&frame.contentDocument.body;if(!body||!body.isContentEditable)throw Error('المحرر غير قابل للكتابة');var p=body.ownerDocument.createElement('p');p.dir='rtl';question.split('\n').forEach(function(line,i){if(i)p.appendChild(body.ownerDocument.createElement('br'));p.appendChild(body.ownerDocument.createTextNode(line));});body.replaceChildren(p);body.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:question}));body.dispatchEvent(new Event('change',{bubbles:true}));if(normalizeQuestion(body.textContent)!==normalizeQuestion(question))throw Error('النص لم يثبت داخل CKEditor');return body;}function findPersistedText(r,question){var tr=r.tr;if(!tr)return false;if(normalizeQuestion(tr.textContent).indexOf(normalizeQuestion(question))>=0)return true;var candidates=[].slice.call(tr.querySelectorAll('input[type="hidden"],textarea,[data-question-text],[data-content]'));return candidates.some(function(elm){return normalizeQuestion(elm.value||elm.getAttribute('data-question-text')||elm.getAttribute('data-content')).indexOf(normalizeQuestion(question))>=0;});}function currentTextSignature(){return JSON.stringify(parsed||[])+'::'+rows().map(function(r){return r.idx+':'+r.kind;}).join('|');}async function openEditorFor(r,i){var button=questionControl(r);if(!button)throw Error('السؤال '+(i+1)+': لم أجد زر «نص المفردة» داخل صف السؤال.');if(visibleEditor().length)throw Error('توجد نافذة نص مفتوحة، أغلقها أولًا.');button.click();var frame=await awaitCondition(function(){var frames=visibleEditor();return frames.length===1?frames[0]:null;},42,125);if(!frame)throw Error('السؤال '+(i+1)+': لم يظهر محرر نص المفردة.');var modal=modalContainer(frame);if(!modal)throw Error('السؤال '+(i+1)+': لم أتعرف على نافذة نص المفردة بصورة آمنة.');return{frame:frame,modal:modal};}async function closeEditor(frame,button,i){button.click();var closed=await awaitCondition(function(){return!isVisible(frame)||!frame.isConnected||visibleEditor().indexOf(frame)<0;},42,125);if(!closed)throw Error('السؤال '+(i+1)+': لم تُغلق نافذة النص بعد التأكيد.');await delay(180);}async function processOneText(i){var opened=await openEditorFor(rows()[i],i);var ok=modalConfirm(opened.modal);if(!ok)throw Error('السؤال '+(i+1)+': زر تأكيد نص السؤال غير محدد. لم تُكتب بيانات.');var oldHtml=opened.frame.contentDocument.body.innerHTML;try{setEditorText(opened.frame,parsed[i].q);await delay(160);if(editorText(opened.frame)!==normalizeQuestion(parsed[i].q))throw Error('السؤال '+(i+1)+': النص الظاهر في المحرر لا يطابق المطلوب.');}catch(error){try{opened.frame.contentDocument.body.innerHTML=oldHtml;opened.frame.contentDocument.body.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}throw error;}await closeEditor(opened.frame,ok,i);if(findPersistedText(rows()[i],parsed[i].q))return;var reopened=await openEditorFor(rows()[i],i);if(editorText(reopened.frame)!==normalizeQuestion(parsed[i].q)){var dismissWrong=modalDismiss(reopened.modal);if(dismissWrong)await closeEditor(reopened.frame,dismissWrong,i);throw Error('السؤال '+(i+1)+': بعد إعادة فتح النص لم نجد السؤال المتوقع؛ توقفنا قبل بقية الأسئلة.');}var dismiss=modalDismiss(reopened.modal);if(!dismiss)throw Error('السؤال '+(i+1)+': تأكد النص بعد إعادة فتحه، لكن تعذّر تحديد زر إغلاق آمن. أغلق المحرر يدويًا قبل الاستئناف.');await closeEditor(reopened.frame,dismiss,i);}async function runTextSequence(resume){if(autoBusy||busy||!parsed||!textApproveEl.checked){editorStatus.textContent='أكمل المعاينة وتعبئة الصفوف وعلّم تأكيد نصوص الأسئلة أولًا.';editorStatus.className='warn';return;}var rr=rows(),errors=checkRows(parsed,rr,false);if(errors.length||rr.length!==parsed.length){editorStatus.textContent='اختلاف صفوف نور؛ أعد المعاينة. '+errors.join('؛ ');editorStatus.className='warn';return;}var sig=currentTextSignature();if(resume&&sig!==textRunSignature){editorStatus.textContent='تغيرت الأسئلة أو الصفوف؛ أعد التعبئة والمراجعة قبل الاستئناف.';editorStatus.className='warn';return;}var start=resume?nextTextIndex:0;if(!resume){nextTextIndex=0;textRunSignature=sig;}autoBusy=true;autoTextsBtn.disabled=true;resumeBtn.disabled=true;try{for(var i=start;i<parsed.length;i++){if(currentTextSignature()!==textRunSignature)throw Error('تغير ترتيب أو عدد الصفوف؛ توقفنا حمايةً للبيانات.');if(checkRows(parsed,rows(),false).length)throw Error('تغيرت صفوف نور أثناء التنفيذ.');editorStatus.textContent='الآن السؤال '+(i+1)+' من '+parsed.length+'...';editorStatus.className='info';await processOneText(i);nextTextIndex=i+1;editorStatus.textContent='تحققت من نص '+nextTextIndex+' من '+parsed.length+' سؤالًا.';await delay(220);}editorStatus.textContent='اكتملت نصوص '+parsed.length+' أسئلة وتُحقق منها. راجعها جميعًا ودقّقها ثم احفظ المهمة يدويًا؛ لم تُحفظ أو تُنشر.';editorStatus.className='ok';}catch(error){editorStatus.textContent='توقف الفحص عند السؤال '+(nextTextIndex+1)+': '+error.message+'\nالمكتمل والمتحقق منه: '+nextTextIndex+' من '+parsed.length+'. لا تعد التشغيل من البداية؛ أصلح المشكلة ثم علّم التأكيد واستخدم «استئناف».';editorStatus.className='warn';}finally{autoBusy=false;var ready=!!parsed&&textApproveEl.checked;autoTextsBtn.disabled=!ready;resumeBtn.disabled=!ready||nextTextIndex>=parsed.length||currentTextSignature()!==textRunSignature;}}autoTextsBtn.addEventListener('click',function(){runTextSequence(false);});resumeBtn.addEventListener('click',function(){runTextSequence(true);});writeTextBtn.addEventListener('click',function(){if(!parsed||checkRows(parsed,rows(),false).length||!textApproveEl.checked){editorStatus.textContent='أعد فحص الصفوف وعلّم تأكيد النصوص أولًا.';editorStatus.className='warn';return;}var i=Number(indexEl.value)-1;if(!Number.isInteger(i)||i<0||i>=parsed.length){editorStatus.textContent='اختر رقم سؤال صحيحًا.';editorStatus.className='warn';return;}var frames=visibleEditor();if(frames.length!==1){editorStatus.textContent='افتح نافذة «نص المفردة» داخل نور أولًا؛ يجب العثور على محرر واحد ظاهر فقط.';editorStatus.className='warn';return;}if(writeTextBtn.dataset.armed!==String(i+1)){writeTextBtn.dataset.armed=String(i+1);writeTextBtn.textContent='اضغط مرة أخرى لاستبدال نص السؤال '+(i+1);editorStatus.textContent='تأكد أن المحرر المفتوح هو نص السؤال '+(i+1)+'، ثم اضغط الزر مرة أخرى. سيُستبدل نصه بـ: '+parsed[i].q;editorStatus.className='warn';return;}writeTextBtn.dataset.armed='';writeTextBtn.textContent='تعبئة نص السؤال المفتوح';try{var frame=frames[0],body=frame.contentDocument.body;var oldNodes=[].slice.call(body.childNodes).map(function(n){return n.cloneNode(true);});var usedCk=false;try{var ck=window.CKEDITOR;if(ck&&ck.instances){var entries=Object.values(ck.instances).filter(function(inst){var editable=inst&&inst.editable&&inst.editable();return editable&&editable.$===body;});if(entries.length===1){var safe=parsed[i].q.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');entries[0].setData('<p dir="rtl">'+safe+'</p>');usedCk=true;}}}catch(_){}if(!usedCk){try{setEditorText(frame,parsed[i].q);}catch(error){body.replaceChildren.apply(body,oldNodes);throw error;}}if(editorText(frame)!==normalizeQuestion(parsed[i].q)){body.replaceChildren.apply(body,oldNodes);throw Error('نص المحرر لا يطابق السؤال؛ استُرجع النص السابق');}editorStatus.textContent='تم إدخال نص السؤال '+(i+1)+' في المحرر المفتوح والتحقق منه. راجعه ثم اضغط زر تأكيد النص في نافذة نور يدويًا.';editorStatus.className='ok';}catch(error){editorStatus.textContent='فشل إدخال نص السؤال: '+error.message;editorStatus.className='warn';}});function auditNormalize(v){return String(v==null?'':v).normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640\u200e\u200f]/g,'').replace(/\s+/g,' ').trim().replace(/[.،؛:]+$/,'').trim();}function auditTFQLabel(r){var selected=r.select&&r.select.selectedOptions&&r.select.selectedOptions[0];if(!selected)return null;var label=normalizeOptionLabel(selected.textContent||selected.label);if(['صح','صحيح','صحيحة','صواب','true','correct','right','yes'].indexOf(label)>=0)return'صحيح';if(['خطا','خاطئ','خاطئة','غلط','false','incorrect','wrong','no'].indexOf(label)>=0)return'خطأ';return null;}function auditRow(q,r){var failures=[],unchecked=[];if(!r){failures.push('صف السؤال غير موجود');return{failures:failures,unchecked:unchecked};}if(q.type!==r.kind)failures.push('النوع: المطلوب '+q.type+' والموجود '+r.kind);if(Number(r.mark&&r.mark.value)!==Number(q.mark))failures.push('الدرجة: المطلوب '+q.mark+' والموجود '+(r.mark&&r.mark.value));if(q.type!=='MSQ'&&!r.select)failures.push('قائمة الإجابة مفقودة');else if(q.type==='TFQ'){var actual=auditTFQLabel(r);if(!actual)unchecked.push('معنى الإجابة المختارة غير قابل للتحقق');else if(actual!==q.answer)failures.push('الإجابة: المطلوب '+q.answer+' والموجود '+actual);if(q.answerToken&&normalizeAnswer(q.answerToken)!==q.answer)failures.push('الإجابة في النص الأصلي لا تطابق المعاينة');}else if(q.type==='MSQ'){if(Number(r.n&&r.n.value)!==q.n)failures.push('عدد اختيارات MSQ لا يطابق النموذج');if(r.checks.length!==q.n)unchecked.push('تعذر التحقق من مربعات إجابات MSQ');else{var got=r.checks.map(function(c,k){return c.checked?k+1:null;}).filter(Boolean);if(JSON.stringify(got)!==JSON.stringify(q.corrects.slice().sort(function(a,b){return a-b;})))failures.push('خيارات MSQ الصحيحة تختلف عن النموذج');}for(var k=0;k<q.n;k++)if(!r.options[k]||auditNormalize(r.options[k].value)!==auditNormalize(q.choices[k]))failures.push('البديل '+(k+1)+' في MSQ لا يطابق النموذج');}else if(q.type==='MCQ'){if(Number(r.n&&r.n.value)!==q.n)failures.push('عدد البدائل: المطلوب '+q.n+' والموجود '+(r.n&&r.n.value));if(Number(r.select.value)!==q.correct)failures.push('رقم الإجابة: المطلوب '+q.correct+' والموجود '+r.select.value);for(var j=0;j<q.n;j++){if(!r.options[j]){failures.push('البديل '+(j+1)+' غير موجود');continue;}if(auditNormalize(r.options[j].value)!==auditNormalize(q.choices[j]))failures.push('البديل '+(j+1)+' يختلف عن النموذج');}var selectedIndex=Number(r.select.value)-1;if(selectedIndex>=0&&selectedIndex<q.n&&r.options[selectedIndex]&&auditNormalize(r.options[selectedIndex].value)!==auditNormalize(q.choices[q.correct-1]))failures.push('نص الإجابة المختارة لا يطابق النص الصحيح');}return{failures:failures,unchecked:unchecked};}async function auditQuestionText(r,q,i){var editor=null;try{editor=await openEditorFor(r,i);var actual=editorText(editor.frame);return actual===normalizeQuestion(q.q)?{ok:true,detail:'نص السؤال مطابق'}:{ok:false,detail:'نص السؤال داخل محرر نور مختلف عن النموذج'};}catch(error){return{ok:null,detail:'تعذر التحقق من نص السؤال: '+error.message};}finally{if(editor&&isVisible(editor.frame)){var dismiss=modalDismiss(editor.modal);if(dismiss){try{await closeEditor(editor.frame,dismiss,i);}catch(error){throw Error('السؤال '+(i+1)+': تعذر إغلاق نافذة فحص النص بأمان؛ أغلقها يدويًا قبل المتابعة. '+error.message);}}else{throw Error('السؤال '+(i+1)+': لم أتعرف على زر إغلاق آمن؛ أغلق نافذة النص يدويًا قبل المتابعة.');}}}}function drawAudit(report){var valid=report.results.filter(function(x){return x.status==='مطابق';}).length;var failed=report.results.filter(function(x){return x.status==='اختلاف';}).length;var unknown=report.results.filter(function(x){return x.status==='غير متحقق';}).length;auditStatus.textContent='المفردات: '+report.results.length+' | مطابقة: '+valid+' | اختلاف: '+failed+' | غير متحقق منها: '+unknown+'.\n'+(failed||unknown||report.results.length!==report.expectedCount?'لا تعتمد المهمة قبل معالجة الاختلافات ومراجعة العناصر غير المتحقق منها.':'اكتمل التدقيق دون اختلافات مكتشفة. راجع المهمة ثم احفظها يدويًا.');auditStatus.className=failed||unknown?'warn':'ok';auditResult.replaceChildren();var wrap=el('div',null,'tw'),table=el('table'),thead=el('thead'),hr=el('tr');['الصف','النوع','النتيجة','التفاصيل'].forEach(function(h){hr.appendChild(el('th',h));});thead.appendChild(hr);table.appendChild(thead);var tbody=el('tbody');report.results.forEach(function(x){var tr=el('tr');[String(x.row),x.type,x.status,x.details.join('؛ ')].forEach(function(v){tr.appendChild(el('td',v));});tbody.appendChild(tr);});table.appendChild(tbody);wrap.appendChild(table);auditResult.appendChild(wrap);copyAuditBtn.disabled=false;}auditBtn.addEventListener('click',async function(){if(auditing||busy||autoBusy){auditStatus.textContent='توجد عملية جارية؛ أكملها أولًا.';auditStatus.className='warn';return;}var p=parseAligned();if(p.errors.length){auditStatus.textContent='توجد أخطاء في النص الأصلي: '+p.errors.join('؛ ');auditStatus.className='warn';return;}if(!parsed||JSON.stringify(parsed)!==JSON.stringify(p.items)){auditStatus.textContent='تغيرت الأسئلة بعد المعاينة؛ اضغط «فحص ومعاينة» أولًا قبل التدقيق.';auditStatus.className='warn';return;}var rr=rows();if(!onTaskPage||rr.length!==parsed.length){auditStatus.textContent='عدد الصفوف لا يطابق الأسئلة أو الصفحة غير معروفة: '+rr.length+' مقابل '+parsed.length+'. لا تدقيق كامل.';auditStatus.className='warn';return;}if(visibleEditor().length){auditStatus.textContent='أغلق نافذة نص المفردة المفتوحة أولًا.';auditStatus.className='warn';return;}if(auditBtn.dataset.armed!=='1'){auditBtn.dataset.armed='1';auditBtn.textContent='اضغط مرة أخرى لبدء التدقيق';auditStatus.textContent='سيقرأ التدقيق '+parsed.length+' مفردة ويفتح محرر النص لكل سؤال للتحقق ثم يغلقه دون كتابة أو حفظ. اضغط الزر مرة أخرى للبدء.';auditStatus.className='warn';return;}auditBtn.dataset.armed='';auditBtn.textContent='تدقيق كل المفردات الآن';auditing=true;auditBtn.disabled=true;copyAuditBtn.disabled=true;var report={timestamp:new Date().toISOString(),expectedCount:parsed.length,results:[]};try{var sig=currentTextSignature();for(var i=0;i<parsed.length;i++){if(currentTextSignature()!==sig)throw Error('تغيرت الأسئلة أو ترتيب الصفوف أثناء التدقيق.');auditStatus.textContent='تدقيق السؤال '+(i+1)+' من '+parsed.length+'...';auditStatus.className='info';var checked=auditRow(parsed[i],rows()[i]);var textCheck=await auditQuestionText(rows()[i],parsed[i],i);if(textCheck.ok===false)checked.failures.push(textCheck.detail);else if(textCheck.ok===null)checked.unchecked.push(textCheck.detail);var status=checked.failures.length?'اختلاف':checked.unchecked.length?'غير متحقق':'مطابق';report.results.push({row:i+1,type:parsed[i].type,status:status,details:checked.failures.concat(checked.unchecked).concat(textCheck.ok===true?['نص السؤال مطابق']:[])});await delay(90);}}catch(error){report.interrupted=String(error.message||error);auditStatus.textContent='توقف التدقيق: '+report.interrupted+'؛ لا تعتبر الأسئلة غير المفحوصة مطابقة.';auditStatus.className='warn';}finally{for(var j=report.results.length;j<parsed.length;j++)report.results.push({row:j+1,type:parsed[j].type,status:'غير متحقق',details:['لم يكتمل فحص هذا السؤال']});if(report.interrupted)report.results.push({row:'—',type:'تنبيه',status:'غير متحقق',details:[report.interrupted]});lastAudit=report;drawAudit(report);auditing=false;auditBtn.disabled=false;}});copyAuditBtn.addEventListener('click',function(){if(!lastAudit)return;var lines=['تقرير تدقيق مهام نور — أدوات خليل 1.3.6','التاريخ: '+lastAudit.timestamp,'العدد المتوقع: '+lastAudit.expectedCount].concat(lastAudit.results.map(function(x){return x.row+' | '+x.type+' | '+x.status+' | '+x.details.join('؛ ');}));copyText(lines.join('\n'),function(ok){auditStatus.textContent=ok?'نُسخ تقرير التدقيق.':'تعذّر نسخ تقرير التدقيق.';auditStatus.className=ok?'ok':'warn';});});diagBtn.addEventListener('click',function(){var safePath=location.pathname.replace(/\d{4,}/g,'[رقم]');var text=['تقرير تشخيص آمن — أدوات خليل 1.3.6','الخدمة: مهام نور','الوقت: '+new Date().toLocaleString('ar-OM'),'النطاق: '+location.hostname,'مسار الصفحة دون معلمات: '+safePath,'صفحة مفردات معروفة: '+(onTaskPage?'نعم':'لا'),'أسئلة محللة: '+(parsed?parsed.length:0),'صفوف أسئلة في نور: '+rows().length,'محررات ظاهرة: '+visibleEditor().length,'المتصفح: '+String(navigator.userAgent||'').slice(0,160),'لا يحتوي هذا التقرير على أسماء أو درجات أو نصوص تحضير أو أسئلة.'].join('\n');copyText(text,function(ok){auditStatus.textContent=ok?'نُسخ تقرير التشخيص الآمن.':'تعذّر نسخ تقرير التشخيص.';auditStatus.className=ok?'ok':'warn';});});})();(function khalilPanelChrome(id,title,noFile){var d=document,h=d.getElementById(id);if(!h||!h.shadowRoot)return;var r=h.shadowRoot,p=r.querySelector('.p'),top=r.querySelector('.top');if(!p||!top||top.dataset.ktChrome)return;top.dataset.ktChrome='1';function el(t,c,s){var e=d.createElement(t);if(c)e.className=c;if(s)e.style.cssText=s;return e;}p.style.maxHeight='92dvh';p.style.maxWidth='calc(100vw - 16px)';h.style.top=h.style.left='8px';var cs=getComputedStyle(p),pt=parseFloat(cs.paddingTop)+'px',ps=parseFloat(cs.paddingLeft)+'px';top.style.cssText='position:sticky;top:-'+pt+';margin:-'+pt+' -'+ps+' 10px;'+'padding:10px '+ps+';background:'+cs.backgroundColor+';z-index:30;display:flex;'+'justify-content:space-between;gap:10px;align-items:flex-start;'+'border-bottom:2px solid #b98a2f;border-radius:14px 14px 0 0';var old=top.querySelector('button');if(old)old.remove();function btn(txt,label,fn,style){var b=el('button','s',style||'min-width:48px;min-height:48px;padding:6px 12px;font-size:22px;line-height:1;flex:none');b.type='button';b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;}var init=new Map(),SEL='textarea,input[type=text],input[type=number],input[type=datetime-local]';function snap(scope){scope.querySelectorAll(SEL).forEach(function(f){if(!init.has(f))init.set(f,f.value);});}snap(p);if(window.MutationObserver)new window.MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(SEL)&&!init.has(n))init.set(n,n.value);if(n.querySelectorAll)snap(n);});});}).observe(p,{childList:true,subtree:true});function dirty(){if(!noFile){var files=p.querySelectorAll('input[type=file]');for(var i=0;i<files.length;i++)if(files[i].files&&files[i].files.length)return true;}if(p.querySelector('.ack input'))return true;var bad=false;p.querySelectorAll(SEL).forEach(function(f){if(f.id==='bulk'||f.classList.contains('student-search'))return;if(init.has(f)?f.value!==init.get(f):!!(f.value&&f.value.trim()))bad=true;});return bad;}var bar=el('div',null,'display:none;align-items:center;gap:10px;background:#0b4f4a;'+'color:#faf6ec;border:2px solid #b98a2f;border-radius:999px;padding:6px 8px 6px 16px;'+'font:700 15px Tahoma,Arial,sans-serif;box-shadow:0 12px 34px rgba(11,79,74,.35);direction:rtl');var name=el('span',null,'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap');name.textContent=title;bar.appendChild(name);var scroll=0,hostCss='';function minimize(){scroll=p.scrollTop;hostCss=h.style.cssText;p.style.display='none';bar.style.display='flex';h.style.cssText='position:fixed;left:10px;'+'bottom:calc(10px + env(safe-area-inset-bottom,0px));'+'z-index:2147483647;direction:rtl;max-width:calc(100vw - 20px)';}function restore(){h.style.cssText=hostCss;bar.style.display='none';p.style.display='';p.scrollTop=scroll;}var ov=el('div',null,'position:fixed;inset:0;z-index:2147483647;'+'background:rgba(11,79,74,.45);display:none;align-items:center;'+'justify-content:center;padding:16px;direction:rtl');ov.setAttribute('role','alertdialog');ov.setAttribute('aria-label','تأكيد إغلاق '+title);var card=el('div',null,'background:#fffdf7;color:#1c2b2a;border:2px solid #b98a2f;'+'border-radius:16px;padding:18px;max-width:min(430px,94vw);'+'font:15px/1.8 Tahoma,Arial,sans-serif;box-shadow:0 18px 50px rgba(11,79,74,.4)');var msg=el('p',null,'margin:0 0 14px');msg.textContent='عندك عمل داخل «'+title+'» قد يضيع بإغلاقها الآن: '+'ملف مرفق أو معاينة لم تُنفَّذ أو نص لم يُحفظ. صغّرها بـ«—» إن أردت إبقاءه.';var act=el('div',null,'display:flex;gap:8px;flex-wrap:wrap');var keep=btn('إبقاء اللوحة','إبقاء اللوحة',function(){ov.style.display='none';},'min-height:48px;padding:10px 16px');var yes=btn('إغلاق رغم ذلك','إغلاق رغم ذلك',function(){h.remove();},'min-height:48px;padding:10px 16px;background:#9c2b1e;color:#fff');act.append(keep,yes);card.append(msg,act);ov.appendChild(card);ov.addEventListener('click',function(e){if(e.target===ov)ov.style.display='none';});ov.addEventListener('keydown',function(e){if(e.key==='Escape')ov.style.display='none';});function close(){if(!dirty()){h.remove();return;}if(bar.style.display==='flex')restore();ov.style.display='flex';keep.focus();}var box=el('div',null,'display:flex;gap:8px;flex:none');box.append(btn('—','تصغير '+title,minimize),btn('×','إغلاق '+title,close));top.appendChild(box);bar.append(btn('استعادة','استعادة '+title,restore,'min-height:44px;padding:8px 16px;background:#b98a2f;color:#fff;border-radius:999px'),btn('×','إغلاق '+title,close,'min-width:44px;min-height:44px;padding:6px 10px;font-size:20px;line-height:1;border-radius:999px'));r.append(bar,ov);})('khalil-tasks-host','مهام نور');
}
function ktCoreAssistant(){
(function noorAssistant(){'use strict';var old=document.getElementById('khalil-assistant-host');if(old)old.remove();var host=document.createElement('div');host.id='khalil-assistant-host';host.style.cssText='position:fixed;top:8px;left:8px;z-index:2147483647;direction:rtl;';var root=host.attachShadow({mode:'open'});function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;}var style=el('style');style.textContent='*{box-sizing:border-box}'+'.p{font-family:Tahoma,Arial,sans-serif;direction:rtl;background:#fffdf7;color:#1c2b2a;'+'width:min(720px,94vw);max-height:92dvh;overflow:auto;border:2px solid #b98a2f;'+'border-radius:16px;padding:16px;font-size:14px;line-height:1.75;box-shadow:0 14px 44px rgba(11,79,74,.28)}'+'h2{font-size:21px;margin:0;color:#0b4f4a}h3{font-size:16px;margin:0 0 6px;color:#0b4f4a}'+'.sub{color:#5a6b68;margin:2px 0 10px}.top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}'+'button{background:#0e6b62;color:#fff;border:0;border-radius:10px;padding:11px 15px;'+'font:inherit;font-weight:700;min-height:46px;cursor:pointer}'+'button.s{background:#e3efec;color:#0b4f4a}button.gold{background:#b98a2f}'+'button:disabled{background:#b9c4c0;cursor:not-allowed}'+'.act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;align-items:center}'+'.tabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}'+'.tabs button{background:#e3efec;color:#0b4f4a;min-height:46px;padding:9px 13px}'+'.tabs button.on{background:#0b4f4a;color:#faf6ec;border:2px solid #b98a2f}'+'textarea,input,select{font:inherit;color:#1c2b2a;background:#fff}'+'textarea{width:100%;font-size:15px;line-height:1.8;border:1.5px solid #0e6b62;'+'border-radius:12px;padding:10px;resize:vertical}'+'input[type=text],input[type=number],input[type=file],input[type=datetime-local],select{'+'width:100%;min-height:46px;border:1.5px solid #0e6b62;border-radius:10px;padding:8px}'+'label{display:block;font-weight:700;margin:9px 0 4px}'+'label.ack{display:flex;gap:9px;align-items:flex-start;cursor:pointer;font-weight:400}'+'.ack input{width:22px;height:22px;flex:none;margin-top:3px}'+'.step{border:1px solid #ddd3ba;border-radius:12px;padding:12px;margin:12px 0;background:#fff}'+'.bad,.ok,.info,.warn{border-radius:10px;padding:11px;margin:10px 0;white-space:pre-line}'+'.bad{background:#fbeae7;color:#9c2b1e}.ok{background:#e6f4ea;color:#14663f}'+'.info{background:#e3efec}.warn{background:#fdf3d8;color:#8a5a00}'+'.small{font-size:13px;color:#5a6b68}'+'.chips{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}'+'.chips button{min-height:42px;padding:7px 13px;background:#e3efec;color:#0b4f4a}'+'.chips button.on{background:#0b4f4a;color:#faf6ec}'+'.rows{display:grid;gap:7px;margin:10px 0;max-height:340px;overflow:auto}'+'.row{display:flex;gap:9px;align-items:center;flex-wrap:wrap;border:1.5px solid;border-radius:11px;padding:8px 12px;line-height:1.6}'+'.row b{flex:1}.row .tag{flex:none;font-size:12.5px;font-weight:800;border:1px solid currentColor;'+'border-radius:999px;padding:1px 10px}.row .meta{flex:1 1 100%;font-size:12.5px;color:#5a6b68}'+'.st-done{background:#e6f4ea;border-color:#2e8b6e;color:#0d4d2e}'+'.st-not{background:#fbeae7;border-color:#c0392b;color:#7c1d12}'+'.st-late{background:#fdf0e2;border-color:#d97c1e;color:#7a3d05}'+'.st-unknown{background:#f1eee3;border-color:#b8ab7d;color:#5a4d14}'+'.phrase{display:block;width:100%;text-align:right;background:#fff;color:#1c2b2a;'+'border:1.5px solid #ddd3ba;font-weight:400;margin:7px 0;line-height:1.75}'+'.phrase:hover{border-color:#0e6b62}.phrase .del{float:left;color:#9c2b1e;font-weight:800}'+'.bar-row{display:flex;align-items:center;gap:10px;margin:7px 0}'+'.bar-row .nm{flex:0 0 32%;font-weight:700}'+'.bar{flex:1;height:15px;background:#e3efec;border-radius:999px;overflow:hidden;display:flex;direction:ltr;justify-content:flex-end}'+'.bar i{display:block;height:100%;border-radius:999px;background:#0e6b62}'+'.bar-row .vl{flex:0 0 22%;font-weight:800;direction:ltr;text-align:left}'+'.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+'.ncard{position:relative;overflow:hidden;background:#faf6ec;border:2px solid #b98a2f;'+'border-radius:16px;margin:12px 0;box-shadow:0 6px 20px rgba(11,79,74,.16)}'+'.ncard .wm{position:absolute;left:-14px;bottom:-58px;font-size:190px;font-weight:900;'+'color:#0b4f4a;opacity:.07;line-height:1;pointer-events:none}'+'.ncard-head{display:flex;gap:12px;align-items:center;background:#0b4f4a;color:#faf6ec;'+'padding:13px 16px;border-bottom:3px solid #b98a2f}'+'.ncard-dad{flex:none;width:52px;height:52px;border:2px solid #d9b45c;border-radius:50%;'+'display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#d9b45c}'+'.ncard-head b{display:block;font-size:18px;line-height:1.5}'+'.ncard-head span{color:#e8d9ae;font-size:14px}'+'.ncard-body{position:relative;padding:12px 16px 14px}'+'.ncard-meta{font-weight:800;color:#0b4f4a;margin-bottom:6px}'+'.ncard-names{margin:4px 0;padding-inline-start:26px;line-height:1.95;font-size:15.5px}'+'.ncard-names.two{columns:2;column-gap:34px}'+'.ncard-names li{break-inside:avoid}'+'.ncard-remind{background:#fff;border:1.5px solid #d9b45c;border-radius:12px;'+'padding:9px 13px;margin:10px 0;white-space:pre-line}'+'.ncard-done{text-align:center;padding:14px 8px 6px}'+'.ncard-done .tick{display:inline-flex;width:66px;height:66px;border-radius:50%;'+'background:#0e6b62;color:#faf6ec;border:3px solid #d9b45c;align-items:center;'+'justify-content:center;font-size:36px;font-weight:900}'+'.ncard-done b{display:block;font-size:21px;color:#0b4f4a;margin:8px 0 2px}'+'.ncard-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;'+'border-top:1px dashed #b98a2f;padding-top:8px;color:#5a6b68;font-size:13px}'+'@media(max-width:640px){.grid2{grid-template-columns:1fr}.bar-row .nm{flex-basis:38%}'+'.ncard-names.two{columns:1}}';root.appendChild(style);var panel=el('div',null,'p');root.appendChild(panel);var top=el('div',null,'top'),titleBox=el('div');titleBox.appendChild(el('h2','مساعد نور'));titleBox.appendChild(el('p','تسليمات المهام وبطاقات لم يسلّموا لكل شعبة وبنك التعليقات وتحليل النتائج والرسائل الجاهزة؛ معاينة وتأكيد قبل أي إدراج، والحفظ والإرسال يدويان دائمًا.','sub'));var closeBtn=el('button','إغلاق','s');closeBtn.type='button';closeBtn.addEventListener('click',function(){host.remove();});top.appendChild(titleBox);top.appendChild(closeBtn);panel.appendChild(top);document.documentElement.appendChild(host);function msg(box,kind,text){box.className=kind;box.textContent=text;}function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}function copyText(text,done){function fallback(){var ta=el('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.documentElement.appendChild(ta);ta.focus();ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(_){}ta.remove();done(ok);}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true);},fallback);else fallback();}function printText(title,text){var w=null;try{w=window.open('','_blank');}catch(_){}if(!w)return false;w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>body{font-family:Tahoma,Arial,sans-serif;padding:24px;line-height:1.9;color:#1c2b2a}'+'h2{color:#0b4f4a}pre{white-space:pre-wrap;font:inherit}</style></head><body><h2>'+esc(title)+'</h2><pre>'+esc(text)+'</pre></body></html>');w.document.close();w.focus();try{w.print();}catch(_){}return true;}function western(t){return String(t==null?'':t).replace(/[٠-٩]/g,function(c){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c));}).replace(/[۰-۹]/g,function(c){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c));}).replace(/٫/g,'.').replace(/٬/g,'');}function parseNum(t){var s=western(t).trim();if(!s||s==='—'||s==='–'||s==='-')return null;var m=s.match(/-?\d+(?:\.\d+)?/);return m?Number(m[0]):null;}function fmt(v){return v==null?'—':String(Math.round(v*100)/100);}function normName(t){return String(t||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآا]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();}function fillVars(text,vars){var out=String(text||'');Object.keys(vars).forEach(function(k){out=out.split('{'+k+'}').join(vars[k]);});return out;}function fieldLabel(e){var parts=[e.getAttribute&&e.getAttribute('aria-label'),e.placeholder,e.name,e.id];if(e.id){var lab=document.querySelector('label[for="'+e.id+'"]');if(lab)parts.push(lab.textContent);}return parts.filter(Boolean).join(' ').replace(/\s+/g,' ').trim();}function visibleFields(kindRe){var els=document.querySelectorAll('textarea,input[type="text"],input:not([type]),[contenteditable="true"]');var out=[];for(var i=0;i<els.length;i++){var e=els[i];if(e.disabled||e.readOnly)continue;var r=e.getBoundingClientRect();if(r.width<40||r.height<18)continue;var cs=window.getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')continue;var label=fieldLabel(e);out.push({el:e,label:label||'حقل كتابة في الصفحة',score:kindRe&&kindRe.test(label)?1:0});}out.sort(function(a,b){return b.score-a.score;});return out;}function fillFieldSelect(sel,kindRe,emptyText){var fields=visibleFields(kindRe);sel.replaceChildren();if(!fields.length){var o=el('option',emptyText);o.value='';sel.appendChild(o);return fields;}fields.forEach(function(f,i){var o=el('option',(i+1)+'. '+f.label.slice(0,70)+(f.score?' (يبدو مناسبًا)':''));o.value=String(i);sel.appendChild(o);});sel.value='0';return fields;}var lastInsert=null;function insertIntoField(field,text){if(!field)return false;var e=field.el;if(e.isContentEditable){lastInsert={el:e,html:e.innerHTML,editable:true};e.focus();var ok=false;try{ok=document.execCommand('insertText',false,text);}catch(_){}if(!ok)e.textContent=(e.textContent?e.textContent+' ':'')+text;}else{lastInsert={el:e,value:e.value,editable:false};var start=typeof e.selectionStart==='number'?e.selectionStart:e.value.length;var end=typeof e.selectionEnd==='number'?e.selectionEnd:e.value.length;var before=e.value.slice(0,start),after=e.value.slice(end);var sep=before&&!/\s$/.test(before)?' ':'';e.value=before+sep+text+after;var pos=(before+sep+text).length;try{e.focus();e.setSelectionRange(pos,pos);}catch(_){}}try{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}return true;}function undoInsert(){if(!lastInsert)return false;var e=lastInsert.el;if(lastInsert.editable)e.innerHTML=lastInsert.html;else e.value=lastInsert.value;try{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}catch(_){}lastInsert=null;return true;}function normHeader(h){return western(h).replace(/[ً-ٰٟ]/g,'').replace(/[%٪]/g,' ').replace(/\s+/g,' ').trim();}var CIVIL_RE=/الرقم\s*(المدني|الوطني)|civil|national\s*id/i;function isVisibleEl(e){if(e.hidden)return false;try{var cs=window.getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return false;}catch(_){}return true;}function pageTables(){var tables=document.querySelectorAll('table'),out=[];for(var i=0;i<tables.length;i++){if(!isVisibleEl(tables[i]))continue;var trs=tables[i].querySelectorAll('tr'),rows=[],civilCols={};for(var h=0;h<trs.length;h++){var hc=trs[h].querySelectorAll('th,td'),hasTh=false;for(var k=0;k<hc.length;k++)if(hc[k].tagName==='TH')hasTh=true;if(!hasTh&&h>0)continue;for(var k2=0;k2<hc.length;k2++)if(CIVIL_RE.test(String(hc[k2].textContent||'')))civilCols[k2]=true;if(hasTh)break;}for(var r=0;r<trs.length;r++){if(!isVisibleEl(trs[r]))continue;var cells=trs[r].querySelectorAll('th,td'),row=[];for(var c=0;c<cells.length;c++)row.push(civilCols[c]?'':String(cells[c].textContent||'').replace(/\s+/g,' ').trim());if(row.some(function(x){return x;}))rows.push(row);}if(rows.length>1)out.push(rows);}return out;}function headerIndex(headers,re){for(var i=0;i<headers.length;i++)if(re.test(headers[i]))return i;return-1;}function headerExact(headers,names){for(var n=0;n<names.length;n++)for(var i=0;i<headers.length;i++)if(normHeader(headers[i])===names[n])return i;return-1;}var NAME_RE=/اسم\s*الطالب|الاسم\s*الكامل|الطالب|student|name/i;function findNameCol(headers){var exact=headerExact(headers,['الاسم الكامل','اسم الطالب','اسم الطالبة','الاسم']);if(exact>=0)return exact;for(var i=0;i<headers.length;i++){var h=normHeader(headers[i]);if(/المعلم|المهمة|المدرسة/.test(h))continue;if(NAME_RE.test(h))return i;}return-1;}function classifyStatus(text){var t=String(text||'').replace(/\s+/g,' ').trim();if(!t||t==='—'||t==='–'||t==='-')return'unknown';if(/لم\s*(يحلّ?|يسلّم|يسلم|يتم|تُسلَّم|يرسل|يبدأ|يحضر|ينجز)|غير\s*(مسلّم|مسلم|محلول|منجز)|not\s*(submitted|solved)|unsubmitted|unsolved|missing|no\s*submission/i.test(t))return'not';if(/قيد|بانتظار|جارٍ|جاري|pending|in\s*progress|under\s*review/i.test(t))return'unknown';if(/متأخر|تأخر|تاخر|late/i.test(t))return'late';if(/تم\s*(التسليم|الحل|الإرسال)|سلّم|سلم|مسلّم|مسلم|submitted|completed|done/i.test(t))return'done';return'unknown';}function isBlankStatus(text){var t=String(text==null?'':text).replace(/\s+/g,' ').trim();return!t||t==='—'||t==='–'||t==='-';}function parseDateTime(text){var t=western(text),dm,y,mo,d;dm=t.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);if(dm){y=Number(dm[1]);mo=Number(dm[2]);d=Number(dm[3]);}else{dm=t.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);if(!dm)return null;d=Number(dm[1]);mo=Number(dm[2]);y=Number(dm[3]);}var tm=t.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/);var dt=new Date(y,mo-1,d,tm?Number(tm[1]):0,tm?Number(tm[2]):0,tm&&tm[3]?Number(tm[3]):0);return isNaN(dt.getTime())?null:dt;}function parseDate(text){return parseDateTime(text);}function excelSerialDate(text){var t=western(text).trim();if(!/^\d+(?:\.\d+)?$/.test(t))return null;var v=Number(t);if(v<30000||v>70000)return null;var dt=new Date(Math.round((v-25569)*86400000));return isNaN(dt.getTime())?null:dt;}function fmtDateTime(dt){function pad(n){return(n<10?'0':'')+n;}return dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate())+' '+pad(dt.getHours())+':'+pad(dt.getMinutes());}function parseWhen(text){var t=String(text==null?'':text).trim();if(!t)return{date:null,text:''};var dt=parseDateTime(t);if(dt)return{date:dt,text:t};dt=excelSerialDate(t);if(dt)return{date:dt,text:fmtDateTime(dt)};return{date:null,text:t};}var STATUS_WORD={done:'سلّم',not:'لم يسلّم',late:'تأخر',unknown:'غير معروف'};function pageTaskMeta(){var meta={title:'',maxGrade:null,deadline:null,deadlineText:''};var heads=document.querySelectorAll('h1,h2');for(var i=0;i<heads.length;i++){var ht=String(heads[i].textContent||'').replace(/\s+/g,' ').trim();if(ht&&ht!=='المهام الإلكترونية'&&ht.length<=160){meta.title=ht;break;}}var els=document.querySelectorAll('h1,h2,h3,h4,p,span,div,li,small');var best=null;for(var j=0;j<els.length;j++){var e=els[j];if(e.querySelector&&e.querySelector('table'))continue;var t=String(e.textContent||'').replace(/\s+/g,' ').trim();if(!t||t.length>240)continue;if(!/تاريخ\s*التسليم\s*[:：]/.test(t)&&!/الدرجة\s*[:：]/.test(t))continue;if(!best||t.length<best.length)best=t;}if(best){var dm=best.match(/تاريخ\s*التسليم\s*[:：]\s*([0-9٠-٩]{1,4}[-/][0-9٠-٩]{1,2}[-/][0-9٠-٩]{1,4}(?:\s+[0-9٠-٩]{1,2}:[0-9٠-٩]{2}(?::[0-9٠-٩]{2})?)?)/);if(dm){meta.deadline=parseDateTime(dm[1]);meta.deadlineText=dm[1];}var gm=western(best).match(/الدرجة\s*[:：]\s*(\d+(?:\.\d+)?)/);if(gm)meta.maxGrade=Number(gm[1]);}return meta;}function hasPagination(){var els=document.querySelectorAll('a,button,li,span');for(var i=0;i<els.length;i++){if(/pagination|pager/i.test(String(els[i].className||'')))return true;var t=String(els[i].textContent||'').replace(/\s+/g,' ').trim();if(t.length<=24&&/^(التالي|السابق|next|prev|previous|»|«|›|‹)$/i.test(t))return true;}return false;}function isHomeworkListGrid(grid){if(!grid||!grid.length)return false;var headers=grid[0];return headerExact(headers,['العنوان'])>=0&&headerExact(headers,['عدد المفردات'])>=0&&headerExact(headers,['تاريخ النشر'])>=0&&headerExact(headers,['تاريخ التسليم'])>=0;}function parseSubmissionGrid(grid,meta){if(!grid||grid.length<2)return null;var headers=grid[0];var nameCol=findNameCol(headers);if(nameCol<0)return null;var statusCol=headerExact(headers,['حالة التسليم','حالة الحل','الحالة']);if(statusCol<0)statusCol=headerIndex(headers,/^حالة|status/i);var submittedCol=headerExact(headers,['تم التسليم','تم الحل']);var whenCol=headerExact(headers,['وقت التسليم','زمن التسليم','تاريخ تسليم الطالب']);var gradeCol=headerExact(headers,['درجة التسليم','الدرجة']);var pctCol=headerExact(headers,['النسبة المئوية','النسبة']);if(pctCol<0)pctCol=headerIndex(headers,/النسبة\s*المئوية/);var sectionCol=headerExact(headers,['الشعبة']);var classCol=headerExact(headers,['الصف']);var deadlineCol=-1;if(submittedCol>=0)deadlineCol=headerExact(headers,['تاريخ التسليم']);else if(whenCol<0)whenCol=headerExact(headers,['تاريخ التسليم']);if(statusCol<0&&submittedCol<0&&whenCol<0&&gradeCol<0)return null;var rows=[];for(var i=1;i<grid.length;i++){var row=grid[i];var name=String(row[nameCol]||'').trim();if(!name||normHeader(name)===normHeader(headers[nameCol]))continue;var grade=gradeCol>=0?parseNum(row[gradeCol]):null;var pct=pctCol>=0?parseNum(row[pctCol]):null;if(pct==null&&grade!=null&&meta&&meta.maxGrade)pct=Math.round(grade/meta.maxGrade*1000)/10;var whenParsed=parseWhen(whenCol>=0?row[whenCol]:'');var whenText=whenParsed.text,when=whenParsed.date;var submittedText=submittedCol>=0?String(row[submittedCol]||'').trim():'';var submittedWhen=parseWhen(submittedText).date;if(!when&&submittedWhen){when=submittedWhen;whenText=parseWhen(submittedText).text;}var hasGrade=(grade!=null&&grade>0)||(pct!=null&&pct>0);var statusText=statusCol>=0?String(row[statusCol]==null?'':row[statusCol]).replace(/\s+/g,' ').trim():'';var status='unknown';if(!isBlankStatus(statusText)){status=classifyStatus(statusText);}else if(!isBlankStatus(submittedText)){statusText=submittedText.replace(/\s+/g,' ').trim();status=classifyStatus(submittedText);if(status==='unknown'){if(submittedWhen||/^(نعم|صح|✓|✔|yes|true)$/i.test(submittedText))status='done';else if(/^(لا|✗|✘|no|false|0)$/i.test(submittedText))status='not';}}else{statusText='';if(when||hasGrade)status='done';else if(submittedCol>=0)status='not';else if(whenCol>=0&&gradeCol>=0&&grade==null)status='not';}var section='';if(sectionCol>=0)section=String(row[sectionCol]||'').trim();else if(classCol>=0)section=String(row[classCol]||'').trim();rows.push({name:name,status:status,baseStatus:status,statusText:status==='unknown'?statusText:'',date:when,when:whenText,section:section,grade:grade,pct:pct,deadline:deadlineCol>=0?parseWhen(row[deadlineCol]).date:null});}rows=rows.filter(function(r){return!(/^(الشعبة|الصف|المجموع|الإجمالي|المتوسط)(\s|\d|:|$)/.test(r.name)&&r.status==='unknown'&&r.grade==null&&r.pct==null&&!r.when);});var known=rows.filter(function(r){return r.status!=='unknown';}).length;if(!rows.length)return null;if(!known&&statusCol<0&&submittedCol<0)return null;return{rows:rows,known:known,structure:statusCol>=0?'monitor':(submittedCol>=0?'submissions':'generic')};}function isSubmissionHeaderRow(row){if(findNameCol(row)<0)return false;return headerExact(row,['حالة التسليم','حالة الحل','الحالة','تم التسليم','تم الحل','وقت التسليم','زمن التسليم','درجة التسليم','الدرجة','النسبة المئوية','النسبة'])>=0;}function findHeaderRow(grid,submission){var limit=Math.min(grid.length,20);for(var i=0;i<limit;i++){var row=grid[i]||[];if(submission){if(isSubmissionHeaderRow(row))return i;}else if(findNameCol(row)>=0&&row.filter(function(x){return String(x||'').trim();}).length>=2)return i;}return-1;}function blankCivilCols(grid,headerIdx){var headers=grid[headerIdx]||[],civil={};headers.forEach(function(h,j){if(CIVIL_RE.test(String(h||'')))civil[j]=true;});if(!Object.keys(civil).length)return grid;return grid.map(function(row,i){if(i<headerIdx)return row;return row.map(function(cell,j){return civil[j]?'':cell;});});}function gridMeta(preamble){var meta={title:'',maxGrade:null,deadline:null,deadlineText:''};var cells=[];(preamble||[]).forEach(function(row){(row||[]).forEach(function(c){var t=String(c==null?'':c).replace(/\s+/g,' ').trim();if(t)cells.push(t);});});var joined=cells.join(' | ');var tm=joined.match(/(?:اسم\s*المهمة|عنوان\s*المهمة|المهمة)\s*[:：]\s*([^|]+)/);if(tm)meta.title=tm[1].trim();var gm=western(joined).match(/الدرجة\s*(?:العظمى|القصوى|الكلية)?\s*[:：]\s*(\d+(?:\.\d+)?)/);if(gm)meta.maxGrade=Number(gm[1]);var dm=joined.match(/(?:تاريخ\s*التسليم|الموعد\s*النهائي|آخر\s*موعد(?:\s*للتسليم)?)\s*[:：]\s*([^|]+)/);if(dm){var parsed=parseWhen(dm[1].trim());if(parsed.date){meta.deadline=parsed.date;meta.deadlineText=parsed.text;}}if(!meta.title&&cells.length){var first=cells[0];if(first.length>=4&&first.length<=160&&!/تاريخ|الدرجة|تصدير|قائمة|تقرير|الرقم\s*المدني/.test(first)&&!/[:：]\s*$/.test(first))meta.title=first;}return meta;}function mergeMeta(a,b){if(!a.title&&b.title)a.title=b.title;if(a.maxGrade==null&&b.maxGrade!=null)a.maxGrade=b.maxGrade;if(!a.deadline&&b.deadline){a.deadline=b.deadline;a.deadlineText=b.deadlineText;}return a;}function parseSubmissionSheet(sheet){var grid=sheet.grid||[];var headerIdx=findHeaderRow(grid,true);if(headerIdx<0)return null;var meta=gridMeta(grid.slice(0,headerIdx));var clean=blankCivilCols(grid,headerIdx);var parsed=parseSubmissionGrid(clean.slice(headerIdx),meta);if(!parsed)return null;if(/شعبة|صف/.test(sheet.name||''))parsed.rows.forEach(function(r){if(!r.section)r.section=sheet.name;});parsed.meta=meta;parsed.sheetName=sheet.name||'';return parsed;}function splitDelimited(text){var lines=String(text||'').replace(/\r\n?/g,'\n').split('\n').filter(function(l){return l.trim();});if(!lines.length)return[];var first=lines[0];var delim=first.indexOf('\t')>=0?'\t':(first.split(';').length>first.split(',').length?';':',');return lines.map(function(line){var cells=[],cur='',quoted=false;for(var i=0;i<line.length;i++){var c=line[i];if(quoted){if(c==='"'&&line[i+1]==='"'){cur+='"';i++;}else if(c==='"')quoted=false;else cur+=c;}else if(c==='"')quoted=true;else if(c===delim){cells.push(cur.trim());cur='';}else cur+=c;}cells.push(cur.trim());return cells;});}function readXlsxSheets(buf){var dv=new DataView(buf),u8=new Uint8Array(buf);var eocd=-1;for(var i=u8.length-22;i>=0;i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}}if(eocd<0)throw new Error('zip');var count=dv.getUint16(eocd+10,true);var cd=dv.getUint32(eocd+16,true);var entries={},pos=cd;var decoder=new TextDecoder('utf-8');for(var n=0;n<count;n++){if(pos+46>u8.length||dv.getUint32(pos,true)!==0x02014b50)break;var method=dv.getUint16(pos+10,true);var compSize=dv.getUint32(pos+20,true);var nameLen=dv.getUint16(pos+28,true);var extraLen=dv.getUint16(pos+30,true);var commentLen=dv.getUint16(pos+32,true);var local=dv.getUint32(pos+42,true);var name=decoder.decode(u8.slice(pos+46,pos+46+nameLen));entries[name]={method:method,compSize:compSize,local:local};pos+=46+nameLen+extraLen+commentLen;}function extract(name){var e=entries[name];if(!e)return Promise.resolve(null);var ln=dv.getUint16(e.local+26,true);var le=dv.getUint16(e.local+28,true);var start=e.local+30+ln+le;var comp=u8.slice(start,start+e.compSize);if(e.method===0)return Promise.resolve(decoder.decode(comp));if(typeof DecompressionStream==='undefined')return Promise.reject(new Error('inflate'));var stream=new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Response(stream).text();}return Promise.all([extract('xl/sharedStrings.xml'),extract('xl/workbook.xml'),extract('xl/_rels/workbook.xml.rels')]).then(function(parts){var parser=new DOMParser(),shared=[];if(parts[0]){var sdoc=parser.parseFromString(parts[0],'text/xml');var sis=sdoc.getElementsByTagName('si');for(var a=0;a<sis.length;a++)shared.push(sis[a].textContent||'');}var rels={};if(parts[2]){var rdoc=parser.parseFromString(parts[2],'text/xml');var relEls=rdoc.getElementsByTagName('Relationship');for(var r=0;r<relEls.length;r++)rels[relEls[r].getAttribute('Id')]=relEls[r].getAttribute('Target')||'';}var sheetRefs=[];if(parts[1]){var wdoc=parser.parseFromString(parts[1],'text/xml');var sheetEls=wdoc.getElementsByTagName('sheet');for(var s2=0;s2<sheetEls.length;s2++){var rid=sheetEls[s2].getAttribute('r:id')||sheetEls[s2].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');var target=rels[rid]||'';if(target){if(target.charAt(0)==='/')target=target.replace(/^\/+/,'');else if(target.indexOf('xl/')!==0)target='xl/'+target;target=target.replace(/xl\/worksheets\/\.\.\//g,'xl/');}if(target&&entries[target])sheetRefs.push({name:sheetEls[s2].getAttribute('name')||('ورقة '+(sheetRefs.length+1)),path:target});}}if(!sheetRefs.length)sheetRefs=Object.keys(entries).filter(function(k){return/^xl\/worksheets\/[^/]+\.xml$/.test(k);}).sort().map(function(k,idx){return{name:'ورقة '+(idx+1),path:k};});if(!sheetRefs.length)throw new Error('sheet');return Promise.all(sheetRefs.map(function(ref){return extract(ref.path).then(function(xml){var grid=[];if(xml){var doc=parser.parseFromString(xml,'text/xml');var rowEls=doc.getElementsByTagName('row');for(var r2=0;r2<rowEls.length;r2++){var cells=rowEls[r2].getElementsByTagName('c'),row=[];for(var c=0;c<cells.length;c++){var refAttr=cells[c].getAttribute('r')||'';var letters=refAttr.replace(/\d+/g,'');var col=0;for(var k=0;k<letters.length;k++)col=col*26+(letters.charCodeAt(k)-64);col=Math.max(0,col-1);var t=cells[c].getAttribute('t');var vEl=cells[c].getElementsByTagName('v')[0];var isEl=cells[c].getElementsByTagName('is')[0];var value='';if(t==='s'&&vEl)value=shared[Number(vEl.textContent)]||'';else if(isEl)value=isEl.textContent||'';else if(vEl)value=vEl.textContent||'';while(row.length<col)row.push('');row[col]=String(value).trim();}if(row.some(function(x){return x;}))grid.push(row);}}return{name:ref.name,grid:grid};});}));});}function readSpreadsheetFile(file){if(file.size>15*1024*1024)return Promise.reject(new Error('big'));var isXlsx=/\.xlsx$/i.test(file.name);if(!isXlsx&&!/\.(csv|tsv|txt)$/i.test(file.name))return Promise.reject(new Error('type'));return file.arrayBuffer().then(function(buf){if(isXlsx)return readXlsxSheets(buf);return[{name:'البيانات',grid:splitDelimited(new TextDecoder('utf-8').decode(buf))}];});}function combineAnalysisSheets(sheets){var headers=[],indexByNorm={},rows=[],meta=gridMeta([]);var usedSheets=0;sheets.forEach(function(sheet){var grid=sheet.grid||[];var headerIdx=findHeaderRow(grid,false);if(headerIdx<0)return;mergeMeta(meta,gridMeta(grid.slice(0,headerIdx)));var clean=blankCivilCols(grid,headerIdx);var sheetHeaders=clean[headerIdx]||[];var map=sheetHeaders.map(function(h){var label=String(h||'').trim();if(!label||CIVIL_RE.test(label))return-1;var key=normHeader(label);if(indexByNorm[key]==null){indexByNorm[key]=headers.length;headers.push(label);}return indexByNorm[key];});var added=0;for(var i=headerIdx+1;i<clean.length;i++){var src=clean[i],row=[];for(var j=0;j<headers.length;j++)row.push('');map.forEach(function(target,srcIdx){if(target>=0)row[target]=src[srcIdx]==null?'':src[srcIdx];});if(row.some(function(x){return String(x||'').trim();})){rows.push(row);added++;}}if(added)usedSheets++;});return{grid:rows.length?[headers].concat(rows):[],meta:meta,usedSheets:usedSheets};}var tabsBox=el('div',null,'tabs');panel.appendChild(tabsBox);var sections={};function makeTab(id,label){var b=el('button',label);b.type='button';b.setAttribute('aria-label','قسم '+label);var sec=el('div');sec.style.display='none';tabsBox.appendChild(b);panel.appendChild(sec);sections[id]={btn:b,sec:sec};b.addEventListener('click',function(){showTab(id);});return sec;}function showTab(id){Object.keys(sections).forEach(function(k){sections[k].sec.style.display=k===id?'block':'none';sections[k].btn.className=k===id?'on':'';});}var subSec=makeTab('submissions','تسليمات المهام');subSec.appendChild(el('p','الطريق الرئيس: في صفحة مراقبة المهمة أو قائمة تسليماتها في نور اضغط زر «تصدير» ثم أرفق ملف Excel أو CSV المصدَّر هنا، فتقرأ الأداة كل الطلبة دفعة واحدة من كل الأوراق والصفوف — لا الصفحة الظاهرة فقط، لأن نور يقسّم التسليمات على صفحات كثيرة. من سلّم ومن لم يسلّم ومن تأخر في نظرة واحدة، بفلاتر ونسخ وطباعة وتذكير مهذب، والتأخر يُحسب من وقت التسليم مقابل الموعد النهائي في الملف أو الحقل أسفله، ويُحلَّل الملف نفسه في قسم «تحليل النتائج» أيضًا. الرقم المدني يُتجاهل تمامًا: لا يُقرأ ولا يُعرض ولا يُنسخ. قراءة الصفحة واللصق بديلان ثانويان أسفل الإرفاق. وبعد القراءة يولّد قسم «بطاقات لم يسلّموا» أسفل القائمة بطاقة خاصة لكل شعبة بأسماء من لم يسلّموا أو لم يحلّوا المهمة فقط، تنزّلها صورة أو تنسخ نصها أو تدرجه في حقل رسالة أو نقاش ظاهر لترسله إلى الصف أو تضعه في غرفة النقاش بنفسك. لا تُرسل الأداة شيئًا؛ التذكير والبطاقات تنسخها وترسلها أنت.','small'));var subMsg=el('div','صدّر التسليمات من نور بزر «تصدير» ثم أرفق الملف هنا، فيُقرأ كل الطلبة دفعة واحدة.','info');var subFileBox=el('div',null,'step');subFileBox.appendChild(el('h3','أرفق ملف تصدير التسليمات من نور (Excel أو CSV)'));subFileBox.appendChild(el('p','صدّر من نور ثم أرفق هنا فيقرأ كل الطلبة دفعة واحدة، بكل الأوراق والصفوف، متجاوزًا تقسيم نور للتسليمات على صفحات. تُعرَف بنيتا نور: مراقبة المهمة («الاسم الكامل» و«حالة التسليم»: تم التسليم/لم يحل بعد و«وقت التسليم» و«الدرجة» و«الشعبة») وقائمة التسليمات («اسم الطالب» و«تم التسليم» و«درجة التسليم» و«النسبة المئوية» و«الصف» و«تاريخ التسليم»)، ولو سبقت العناوينَ صفوفُ ترويسة. المعالجة محلية على جهازك دون شبكة.','small'));var subFileLabel=el('label','ملف التسليمات المصدَّر من نور');var subFile=el('input');subFile.type='file';subFile.accept='.xlsx,.csv,.tsv,.txt,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv';subFile.setAttribute('aria-label','إرفاق ملف تصدير تسليمات المهمة من نور Excel أو CSV');subFileLabel.appendChild(subFile);subFileBox.appendChild(subFileLabel);subSec.appendChild(subFileBox);var deadlineLabel=el('label','الموعد النهائي للتسليم (اختياري؛ يُقرأ تلقائيًا من ترويسة الملف أو عمود «تاريخ التسليم» أو رأس صفحة المراقبة، واكتبه هنا لتجاوزه)');var deadlineInput=el('input');deadlineInput.type='datetime-local';deadlineLabel.appendChild(deadlineInput);subSec.appendChild(deadlineLabel);subSec.appendChild(el('p','بديلان ثانويان عند تعذّر التصدير: قراءة جدول الصفحة الظاهرة (تنبيه: نور يقسّم التسليمات على صفحات، فلا تُقرأ إلا الصفوف المعروضة في الصفحة الحالية) أو لصق قائمة يدويًا.','small'));var subAct=el('div',null,'act');var scanSubBtn=el('button','اقرأ جدول التسليمات من الصفحة (الظاهر فقط)','s');var pasteSubBtn=el('button','اعتمد القائمة الملصقة أسفله','s');scanSubBtn.type='button';pasteSubBtn.type='button';subAct.appendChild(scanSubBtn);subAct.appendChild(pasteSubBtn);subSec.appendChild(subAct);var subPaste=el('textarea');subPaste.rows=5;subPaste.spellcheck=false;subPaste.placeholder='بديل يدوي أخير — سطر لكل طالب: الاسم | الحالة | الشعبة:\nاسم الطالب | سلّم | 5/1\nاسم الطالب | لم يسلّم | 5/1\nاسم الطالب | متأخر | 5/2 | 2026-12-20\nحالة مثل «قيد المراجعة» غير معروفة: لا تدخل بطاقات لم يسلّموا وتظهر منفصلة للمراجعة.';subPaste.setAttribute('aria-label','لصق قائمة التسليمات يدويًا');subSec.appendChild(subPaste);subSec.appendChild(subMsg);var subChips=el('div',null,'chips');subSec.appendChild(subChips);var subRows=el('div',null,'rows');subSec.appendChild(subRows);var reminderLabel=el('label','تذكير مهذب لمن لم يسلّم (قابل للتحرير؛ {الأسماء} تُستبدل تلقائيًا)');var reminderText=el('textarea');reminderText.rows=3;reminderText.value='السلام عليكم ورحمة الله وبركاته، تذكير لطيف بإكمال تسليم المهمة في أقرب وقت ممكن، ومن واجه صعوبة فليخبرني. الطلبة الذين لم يسلّموا بعد: {الأسماء}. بارك الله فيكم.';reminderLabel.appendChild(reminderText);subSec.appendChild(reminderLabel);var subAct2=el('div',null,'act');var copySubBtn=el('button','نسخ القائمة المعروضة','s');var printSubBtn=el('button','طباعة القائمة المعروضة','s');var copyReminderBtn=el('button','نسخ التذكير','gold');[copySubBtn,printSubBtn,copyReminderBtn].forEach(function(b){b.type='button';subAct2.appendChild(b);});subSec.appendChild(subAct2);var submissions=[],subFilter='all';var subMeta={title:'',maxGrade:null,deadline:null,deadlineText:''};var lastFileSheets=null,lastFileName='';function applyFileSheets(sheets,fileName){lastFileSheets=sheets;lastFileName=fileName;var fileMeta={title:'',maxGrade:null,deadline:null,deadlineText:''};var rows=[],structures={},usedSheets=0;sheets.forEach(function(sheet){var parsed=parseSubmissionSheet(sheet);if(!parsed)return;usedSheets++;structures[parsed.structure]=true;mergeMeta(fileMeta,parsed.meta);parsed.rows.forEach(function(r){rows.push(r);});});var seen={},deduped=[],dupCount=0;rows.forEach(function(r){var key=[normName(r.name),r.section,r.baseStatus,r.grade==null?'':r.grade,r.pct==null?'':r.pct,r.when].join('|');if(seen[key]){dupCount++;return;}seen[key]=true;deduped.push(r);});var analysis=null;try{var combined=combineAnalysisSheets(sheets);mergeMeta(fileMeta,combined.meta);if(combined.grid.length)analysis=analyzeGrid(combined.grid,thresholdValue(),fileMeta);}catch(_){analysis=null;}if(deduped.length){subMeta=fileMeta;submissions=applyDeadline(deduped);subFilter='all';renderSubmissions();var c={done:0,not:0,late:0,unknown:0};submissions.forEach(function(r){c[r.status]++;});var structWord=structures.monitor&&structures.submissions?'بنيتي مراقبة المهمة وقائمة التسليمات':structures.monitor?'بنية مراقبة المهمة':structures.submissions?'بنية قائمة التسليمات':'بنية جدول التسليمات';msg(subMsg,'ok','قُرئ ملف «'+fileName+'» كاملًا: '+submissions.length+' طالبًا من '+usedSheets+' ورقة ب'+structWord+(subMeta.title?' لمهمة «'+subMeta.title+'»':'')+': سلّم '+c.done+'، لم يسلّم '+c.not+'، تأخر '+c.late+(c.unknown?'، وحالات غير معروفة '+c.unknown+' لا تدخل بطاقات لم يسلّموا وتظهر منفصلة للمراجعة':'')+'.'+(dupCount?' حُذف '+dupCount+' صف مكرر تمامًا بين الأوراق.':'')+(subMeta.deadlineText?' الموعد النهائي من الملف: '+subMeta.deadlineText+'، وبه حُسب التأخر من وقت التسليم.':' لا موعد نهائي في الملف؛ اكتبه في الحقل أعلاه لحساب التأخر إن أردت.')+' كل الصفوف قُرئت دفعة واحدة دون تقسيم الصفحات، والرقم المدني تُجاهل تمامًا فلم يُقرأ ولم يُعرض.'+(analysis?' وحُلّلت نتائج الملف نفسه في قسم «تحليل النتائج».':'')+' راجع الأسماء والحالات قبل النسخ أو التذكير.');}else{msg(subMsg,'warn','توقف آمن: لم أجد في ملف «'+fileName+'» جدول تسليمات معروف البنية في أي ورقة، فلم أخمّن شيئًا. تأكد أن الملف تصدير تسليمات المهمة من نور (زر «تصدير» في صفحة مراقبة المهمة أو قائمة تسليماتها) بصيغة Excel أو CSV، وفيه «الاسم الكامل/اسم الطالب» و«حالة التسليم/تم التسليم». الرقم المدني تُجاهل تمامًا.');}if(analysis){renderAnalysis(analysis,'ملف '+fileName+' (كل الأوراق والصفوف)');}else if(deduped.length){msg(anaMsg,'warn','قُرئت تسليمات ملف «'+fileName+'» في قسم التسليمات، لكن لا درجات رقمية كافية فيه لتحليل النتائج هنا.');}return deduped.length>0||!!analysis;}function handleSpreadsheetFile(file){if(!file)return;msg(subMsg,'info','جارٍ قراءة «'+file.name+'» محليًا بكل أوراقه وصفوفه…');msg(anaMsg,'info','جارٍ قراءة «'+file.name+'» محليًا بكل أوراقه وصفوفه…');readSpreadsheetFile(file).then(function(sheets){applyFileSheets(sheets,file.name);}).catch(function(err){var why=err&&err.message==='big'?'الملف أكبر من 15 ميغابايت؛ صدّر تسليمات مهمة واحدة من نور وأرفقها.':err&&err.message==='type'?'الصيغة غير مدعومة؛ صدّر من نور بصيغة Excel (xlsx) أو CSV وأرفق الملف كما نزّلته.':'تعذّرت قراءة الملف؛ تأكد أنه ملف تصدير التسليمات من نور بصيغة Excel (xlsx) أو CSV كما نزّلته دون تعديل، ثم أرفقه من جديد.';msg(subMsg,'bad',why);msg(anaMsg,'bad',why);});}subFile.addEventListener('change',function(){var file=subFile.files&&subFile.files[0];handleSpreadsheetFile(file);subFile.value='';});function applyDeadline(rows){var userDl=deadlineInput.value?new Date(deadlineInput.value):null;if(userDl&&isNaN(userDl.getTime()))userDl=null;rows.forEach(function(r){if(!r.baseStatus)r.baseStatus=r.status;r.status=r.baseStatus;var dl=userDl||r.deadline||subMeta.deadline||null;if(r.status==='done'&&r.date&&dl&&r.date>dl)r.status='late';});return rows;}function scanSubmissions(){var tables=pageTables();var path=(location&&location.pathname)||'';var listPage=path.indexOf('/teacher/homeworks/')>=0||tables.some(isHomeworkListGrid);subMeta=pageTaskMeta();var best=null;tables.forEach(function(grid){if(isHomeworkListGrid(grid))return;var parsed=parseSubmissionGrid(grid,subMeta);if(parsed&&(!best||parsed.known>best.known||(parsed.known===best.known&&parsed.rows.length>best.rows.length)))best=parsed;});if(!best)return listPage?{listPage:true}:null;best.rows=applyDeadline(best.rows);best.paginated=hasPagination();return best;}function parsePastedSubmissions(){var rows=[];subPaste.value.split(/\r?\n/).forEach(function(line){var t=line.trim();if(!t)return;var parts=t.split(/\s*[|\t;]\s*/).filter(Boolean);var name=(parts[0]||'').replace(/^\d+\s*[-.)]\s*/,'').trim();if(!name)return;var statusParts=[],section='',date=null;parts.slice(1).forEach(function(part){var sec=part.match(/^(?:الشعبة|شعبة|الصف|صف)\s*[:：]?\s*(.+)$/);if(sec&&sec[1].trim()){section=sec[1].trim();return;}if(/^[0-9٠-٩]+\s*\/\s*[0-9٠-٩]+$/.test(part)){section=part.replace(/\s+/g,'');return;}var d=parseDate(part);if(d&&/[0-9٠-٩]{4}/.test(part)){date=d;return;}statusParts.push(part);});var statusText=statusParts.join(' ').trim();var st=classifyStatus(statusText);rows.push({name:name,status:st,baseStatus:st,statusText:st==='unknown'?statusText:'',date:date,when:'',section:section,grade:null,pct:null,deadline:null});});return applyDeadline(rows);}function submissionMeta(r){var parts=[];if(r.section)parts.push('الشعبة/الصف: '+r.section);if(r.grade!=null)parts.push('الدرجة: '+fmt(r.grade)+(subMeta.maxGrade?' من '+fmt(subMeta.maxGrade):''));if(r.pct!=null)parts.push('النسبة: '+fmt(r.pct)+'%');if(r.when)parts.push('وقت التسليم: '+r.when);if(r.status==='unknown'&&r.statusText)parts.push('الحالة كما وردت: '+r.statusText);return parts.join(' · ');}function renderSubmissions(){var counts={all:submissions.length,done:0,not:0,late:0,unknown:0};submissions.forEach(function(r){counts[r.status]++;});subChips.replaceChildren();[['all','الكل'],['done','سلّم'],['not','لم يسلّم'],['late','تأخر'],['unknown','غير معروف']].forEach(function(pair){if(pair[0]==='unknown'&&!counts.unknown)return;var b=el('button',pair[1]+' ('+counts[pair[0]]+')');b.type='button';b.className=subFilter===pair[0]?'on':'';b.addEventListener('click',function(){subFilter=pair[0];renderSubmissions();});subChips.appendChild(b);});subRows.replaceChildren();submissions.filter(function(r){return subFilter==='all'||r.status===subFilter;}).forEach(function(r){var row=el('div',null,'row st-'+r.status);row.appendChild(el('b',r.name));row.appendChild(el('span',STATUS_WORD[r.status],'tag'));var meta=submissionMeta(r);if(meta)row.appendChild(el('span',meta,'meta'));subRows.appendChild(row);});if(submissions.length&&!subRows.children.length)subRows.appendChild(el('p','لا طالب في هذا الفلتر.','small'));if(typeof renderCards==='function')renderCards();}function submissionsText(){var title='متابعة تسليمات المهمة'+(subMeta.title?' «'+subMeta.title+'»':'')+' — '+(subFilter==='all'?'الكل':STATUS_WORD[subFilter]);var lines=[title,''];submissions.filter(function(r){return subFilter==='all'||r.status===subFilter;}).forEach(function(r,i){var meta=submissionMeta(r);lines.push((i+1)+'. '+r.name+' — '+STATUS_WORD[r.status]+(meta?' ('+meta+')':''));});return lines.join('\n');}scanSubBtn.addEventListener('click',function(){var result=scanSubmissions();if(!result||result.listPage){submissions=[];renderSubmissions();msg(subMsg,'warn',result&&result.listPage?'أنت في صفحة «المهام الإلكترونية» (قائمة المهام)، وليس فيها جدول تسليمات طلبة فلم أقرأ شيئًا منها. افتح المهمة المطلوبة ثم صفحة مراقبة تسليماتها أو قائمة تسليماتها، واضغط «تصدير» في نور وأرفق ملف Excel أو CSV في أعلى هذا القسم فيُقرأ كل الطلبة دفعة واحدة.':'توقف آمن: لم أجد في هذه الصفحة جدول تسليمات معروف البنية، فلم أخمّن شيئًا. الطريق الرئيس: اضغط «تصدير» في صفحة مراقبة المهمة أو قائمة تسليماتها في نور وأرفق ملف Excel أو CSV في أعلى هذا القسم. أو الصق القائمة يدويًا (سطر لكل طالب: الاسم | سلّم/لم يسلّم/متأخر) ثم «اعتمد القائمة الملصقة». قراءة الصفحة من الصفوف الظاهرة فقط، والرقم المدني لا يُقرأ أبدًا.');return;}var rows=result.rows;submissions=rows;subFilter='all';renderSubmissions();var c={done:0,not:0,late:0,unknown:0};rows.forEach(function(r){c[r.status]++;});var source=result.structure==='monitor'?'صفحة مراقبة المهمة':result.structure==='submissions'?'قائمة تسليمات المهمة':'جدول التسليمات الظاهر';msg(subMsg,'ok','قُرئت '+rows.length+' من الصفوف الظاهرة فقط في '+source+(subMeta.title?' «'+subMeta.title+'»':'')+': سلّم '+c.done+'، لم يسلّم '+c.not+'، تأخر '+c.late+(c.unknown?'، وحالات غير معروفة '+c.unknown+' لا تدخل بطاقات لم يسلّموا وتظهر منفصلة للمراجعة':'')+'.'+(subMeta.deadlineText?' الموعد النهائي من رأس الصفحة: '+subMeta.deadlineText+'، وبه حُسب التأخر من وقت التسليم.':'')+(result.paginated?' تنبيه: وجدت ترقيم صفحات، فهذه الصفحة الظاهرة فقط وبقية الطلبة في صفحات أخرى؛ لقراءتهم كلهم دفعة واحدة صدّر التسليمات بزر «تصدير» في نور وأرفق الملف في أعلى هذا القسم.':' إن كان الجدول مقسمًا على صفحات فهذه الصفحة الظاهرة فقط؛ صدّر التسليمات بزر «تصدير» في نور وأرفق الملف لقراءة كل الطلبة دفعة واحدة.')+' الرقم المدني لم يُقرأ ولم يُعرض. راجع الأسماء والحالات قبل النسخ أو التذكير.');});pasteSubBtn.addEventListener('click',function(){var rows=parsePastedSubmissions();if(!rows.length){msg(subMsg,'warn','الصق أولًا قائمة التسليمات في الحقل أعلاه، سطرًا لكل طالب بصيغة: الاسم | سلّم أو لم يسلّم أو متأخر. أو أرفق ملف تصدير التسليمات من نور في أعلى القسم، وهو الطريق الرئيس.');return;}submissions=rows;subFilter='all';renderSubmissions();var unknownCount=rows.filter(function(r){return r.status==='unknown';}).length;msg(subMsg,'ok','اعتُمدت القائمة الملصقة: '+rows.length+' طالبًا.'+(unknownCount?' منها '+unknownCount+' حالة غير معروفة (بلا حالة ظاهرة أو مثل «قيد المراجعة») لا تُخمَّن ولا تدخل بطاقات لم يسلّموا، وتظهر منفصلة في «حالات غير معروفة تحتاج مراجعة» أسفل القائمة.':' كل الحالات مؤكدة.'));});deadlineInput.addEventListener('change',function(){if(submissions.length){applyDeadline(submissions);renderSubmissions();}});copySubBtn.addEventListener('click',function(){if(!submissions.length){msg(subMsg,'warn','أرفق ملف تصدير التسليمات من نور أولًا، أو اقرأ الصفحة أو الصق القائمة.');return;}copyText(submissionsText(),function(ok){msg(subMsg,ok?'ok':'bad',ok?'نُسخت القائمة المعروضة.':'تعذّر النسخ التلقائي في هذا المتصفح.');});});printSubBtn.addEventListener('click',function(){if(!submissions.length){msg(subMsg,'warn','أرفق ملف تصدير التسليمات من نور أولًا، أو اقرأ الصفحة أو الصق القائمة.');return;}if(!printText('متابعة تسليمات المهمة',submissionsText()))msg(subMsg,'warn','حجب المتصفح نافذة الطباعة؛ انسخ القائمة والصقها حيث تريد طباعتها.');});copyReminderBtn.addEventListener('click',function(){var names=submissions.filter(function(r){return r.status==='not';}).map(function(r){return r.name;});if(!names.length){msg(subMsg,'warn','لا طالب لم يسلّم في القائمة الحالية، فلا تذكير يلزم.');return;}var text=fillVars(reminderText.value,{'الأسماء':names.join('، ')});copyText(text,function(ok){msg(subMsg,ok?'ok':'bad',ok?'نُسخ التذكير بأسماء '+names.length+' طالبًا؛ الصقه في رسالة نور وأرسله أنت يدويًا.':'تعذّر النسخ التلقائي في هذا المتصفح.');});});var cardBox=el('div',null,'step');cardBox.appendChild(el('h3','بطاقات لم يسلّموا — بطاقة لكل شعبة'));cardBox.appendChild(el('p','بعد إرفاق ملف التسليمات (أو قراءة الصفحة أو اللصق) تُولَّد هنا بطاقة خاصة لكل شعبة فيها أسماء الطلبة الذين لم يسلّموا أو لم يحلّوا المهمة الإلكترونية فقط بحالة مؤكدة، مرتبة، بهوية القناة الخضراء والذهبية مع ض. الحالات غير المعروفة (مثل «قيد المراجعة») لا تدخل البطاقة ولا عددها ولا نص رسالتها ولا صورتها من أي مصدر، وتظهر منفصلة في «حالات غير معروفة تحتاج مراجعة» دون إدراج. نزّل البطاقة صورة PNG أو انسخ نص رسالتها أو اطبعها أو أدرج النص في حقل رسالة أو نقاش ظاهر في صفحة نور بعد تأكيدك، ثم أرسلها أنت إلى الصف أو ضعها في غرفة النقاش؛ الأداة لا ترسل ولا تنشر أبدًا. عنوان المهمة وموعد التسليم يُملآن من الملف أو الصفحة إن وجدا، وكل الحقول قابلة للتحرير وتتحدث البطاقات حيًّا.','small'));var cardTitleLabel=el('label','عنوان المهمة في البطاقة');var cardTitle=el('input');cardTitle.type='text';cardTitle.placeholder='يُملأ من ملف التسليمات أو رأس الصفحة إن وُجد، أو اكتبه هنا';cardTitleLabel.appendChild(cardTitle);cardBox.appendChild(cardTitleLabel);var cardGrid=el('div',null,'grid2');var cardDeadlineWrap=el('div');cardDeadlineWrap.appendChild(el('label','موعد التسليم في البطاقة'));var cardDeadline=el('input');cardDeadline.type='text';cardDeadline.placeholder='يُملأ من الملف أو الصفحة إن وُجد، أو اكتبه هنا';cardDeadlineWrap.appendChild(cardDeadline);cardGrid.appendChild(cardDeadlineWrap);var cardTeacherWrap=el('div');cardTeacherWrap.appendChild(el('label','اسم المعلم في البطاقة'));var cardTeacher=el('input');cardTeacher.type='text';cardTeacher.placeholder='اكتب الاسم كما يظهر أسفل البطاقة';cardTeacherWrap.appendChild(cardTeacher);cardGrid.appendChild(cardTeacherWrap);cardBox.appendChild(cardGrid);var cardRemindLabel=el('label','عبارة التذكير المهذبة في البطاقة والرسالة (قابلة للتحرير)');var cardRemind=el('textarea');cardRemind.rows=3;cardRemind.value='أبنائي الطلبة، تذكير لطيف بإكمال حل المهمة الإلكترونية وتسليمها في أقرب وقت ممكن، ومن واجه صعوبة فليخبرني في غرفة النقاش. بارك الله فيكم ووفقكم.';cardRemindLabel.appendChild(cardRemind);cardBox.appendChild(cardRemindLabel);var cardShowDoneLabel=el('label',null,'ack');var cardShowDone=el('input');cardShowDone.type='checkbox';cardShowDone.checked=true;cardShowDoneLabel.appendChild(cardShowDone);cardShowDoneLabel.appendChild(document.createTextNode('إظهار بطاقة «اكتمل التسليم» للشعب التي سلّم كل طلبتها (ألغِ التحديد لاستثنائها من البطاقات والتنزيل)'));cardBox.appendChild(cardShowDoneLabel);var cardFieldLabel=el('label','حقل الرسالة أو النقاش الظاهر في صفحة نور (لزر الإدراج في كل بطاقة)');var cardField=el('select');cardFieldLabel.appendChild(cardField);cardBox.appendChild(cardFieldLabel);var cardAckLabel=el('label',null,'ack');var cardAck=el('input');cardAck.type='checkbox';cardAckLabel.appendChild(cardAck);cardAckLabel.appendChild(document.createTextNode('راجعت البطاقة وأوافق على إدراج نص رسالتها في الحقل المختار دون إرسال أو نشر؛ سأرسلها بنفسي من نور.'));cardBox.appendChild(cardAckLabel);var cardAct=el('div',null,'act');var cardPdfBtn=el('button','تنزيل كل البطاقات PDF واحدًا','gold');var cardPngsBtn=el('button','تنزيل كل البطاقات صور PNG متتابعة','s');var cardFieldsBtn=el('button','تحديث حقول الرسالة/النقاش الظاهرة','s');var cardUndoBtn=el('button','تراجع عن الإدراج','s');[cardPdfBtn,cardPngsBtn,cardFieldsBtn,cardUndoBtn].forEach(function(b){b.type='button';cardAct.appendChild(b);});cardBox.appendChild(cardAct);var cardMsg=el('div','أرفق ملف تصدير التسليمات من نور في أعلى القسم، فتظهر هنا بطاقة لكل شعبة بأسماء من لم يسلّموا فقط.','info');cardBox.appendChild(cardMsg);var cardUnknownBox=el('div');cardBox.appendChild(cardUnknownBox);var cardList=el('div');cardBox.appendChild(cardList);subSec.appendChild(cardBox);var cardDirty={title:false,deadline:false};var cardFields=[];function cardTeacherStored(){try{var raw=JSON.parse(localStorage.getItem('khalil-tools-settings:v1')||'null');if(raw&&typeof raw.teacherName==='string')return raw.teacherName.slice(0,120);}catch(_){}return'';}cardTeacher.value=cardTeacherStored();function cardSaveTeacher(){try{var raw=JSON.parse(localStorage.getItem('khalil-tools-settings:v1')||'null');if(!raw||typeof raw!=='object')raw={};raw.teacherName=cardTeacher.value.trim().slice(0,120);localStorage.setItem('khalil-tools-settings:v1',JSON.stringify(raw));}catch(_){}}function cardSectionLabel(section,onlyGroup){if(section)return/^شعبة|^الصف/.test(section)?section:'الشعبة: '+section;return onlyGroup?'كل الطلبة':'دون شعبة محددة';}function cardGroups(){var map={},order=[];submissions.forEach(function(r){var key=String(r.section||'').replace(/\s+/g,' ').trim();if(!map[key]){map[key]={section:key,total:0,allTotal:0,not:[],unknown:0,unknownNames:[]};order.push(key);}map[key].allTotal++;if(r.status==='unknown'){map[key].unknown++;map[key].unknownNames.push({name:r.name,statusText:r.statusText||''});}else{map[key].total++;if(r.status==='not')map[key].not.push(r.name);}});function numOf(s){var m=western(s).match(/\d+/);return m?Number(m[0]):9999;}order.sort(function(a,b){if(!a&&b)return 1;if(a&&!b)return-1;var d=numOf(a)-numOf(b);if(d)return d;return a<b?-1:a>b?1:0;});return order.map(function(key){var g=map[key];function byName(a,b){try{return a.localeCompare(b,'ar');}catch(_){return a<b?-1:a>b?1:0;}}g.not.sort(byName);g.unknownNames.sort(function(a,b){return byName(a.name,b.name);});g.label=cardSectionLabel(g.section,order.length===1);g.complete=g.not.length===0&&g.unknown===0&&g.total>0;g.hasCard=g.not.length>0||g.complete;return g;});}function cardVisibleGroups(){var groups=cardGroups().filter(function(g){return g.hasCard;});if(!cardShowDone.checked)groups=groups.filter(function(g){return!g.complete;});return groups;}function cardMetaText(g){var parts=[g.label];if(g.complete)parts.push('اكتمل التسليم: سلّم جميع الطلبة ('+g.total+')');else parts.push('لم يسلّموا: '+g.not.length+' من '+g.total);var dl=cardDeadline.value.trim();if(dl)parts.push('موعد التسليم: '+dl);return parts.join(' · ');}function cardMessage(g){var title=cardTitle.value.trim();var dl=cardDeadline.value.trim();var teacher=cardTeacher.value.trim();var lines=['السلام عليكم ورحمة الله وبركاته'];if(g.complete){lines.push('بطاقة اكتمل التسليم — '+g.label);if(title)lines.push('المهمة الإلكترونية: «'+title+'»');lines.push('سلّم جميع طلبة الشعبة ('+g.total+' طالبًا) المهمة، بارك الله فيكم جميعًا وواصلوا على هذا الحرص.');}else{lines.push('بطاقة متابعة تسليم المهمة الإلكترونية — '+g.label);if(title)lines.push('المهمة: «'+title+'»');if(dl)lines.push('موعد التسليم: '+dl);lines.push('الطلبة الذين لم يسلّموا أو لم يحلّوا المهمة بعد ('+g.not.length+' من '+g.total+'):');g.not.forEach(function(name,i){lines.push((i+1)+'. '+name);});var remind=cardRemind.value.trim();if(remind)lines.push(remind);}if(teacher)lines.push('معلم المادة: '+teacher);return lines.join('\n');}function cardFileName(g,ext){var base='بطاقة-لم-يسلموا-'+(g.section||'كل-الطلبة');return base.replace(/[\\\/:*?"<>|]/g,'-')+'.'+ext;}function cardDownload(blob,name){var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download=name;document.documentElement.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},4000);}function cardWrap(ctx,text,maxW){var words=String(text||'').split(/\s+/).filter(Boolean);var lines=[],line='';words.forEach(function(w){var trial=line?line+' '+w:w;if(ctx.measureText(trial).width<=maxW||!line)line=trial;else{lines.push(line);line=w;}});if(line)lines.push(line);return lines;}function cardRoundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.arcTo(x+w,y,x+w,y+r,r);ctx.lineTo(x+w,y+h-r);ctx.arcTo(x+w,y+h,x+w-r,y+h,r);ctx.lineTo(x+r,y+h);ctx.arcTo(x,y+h,x,y+h-r,r);ctx.lineTo(x,y+r);ctx.arcTo(x,y,x+r,y,r);ctx.closePath();}function cardCanvas(g){var W=1600,P=90;var title=cardTitle.value.trim();var remind=g.complete?'':cardRemind.value.trim();var teacher=cardTeacher.value.trim();var probe=document.createElement('canvas').getContext('2d');var font=function(size,bold){return(bold?'bold ':'')+size+'px Tahoma,Arial,sans-serif';};probe.font=font(46,true);var titleLines=title?cardWrap(probe,'المهمة الإلكترونية: «'+title+'»',W-2*P-170):[];if(titleLines.length>2)titleLines=titleLines.slice(0,2);var headH=190+titleLines.length*62;var cols=g.not.length>12?2:1;var rows=Math.ceil(g.not.length/cols);var nameSize=cols===2?42:46;probe.font=font(nameSize,true);var colW=(W-2*P-(cols-1)*70)/cols;g.not.forEach(function(name){var w=probe.measureText(name).width+86;while(w>colW&&nameSize>30){nameSize-=2;probe.font=font(nameSize,true);w=probe.measureText(name).width+86;}});var rowH=nameSize+34;probe.font=font(40,false);var remindLines=remind?cardWrap(probe,remind,W-2*P-70):[];var bodyH=g.complete?430:rows*rowH+30;var remindH=remindLines.length?remindLines.length*60+56:0;var H=headH+118+bodyH+remindH+128;var canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;var ctx=canvas.getContext('2d');ctx.direction='rtl';ctx.fillStyle='#faf6ec';ctx.fillRect(0,0,W,H);ctx.save();ctx.globalAlpha=0.06;ctx.fillStyle='#0b4f4a';ctx.font=font(760,true);ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText('ض',-30,H+120);ctx.restore();ctx.strokeStyle='#b98a2f';ctx.lineWidth=6;ctx.strokeRect(14,14,W-28,H-28);ctx.strokeStyle='#d9b45c';ctx.lineWidth=2;ctx.strokeRect(30,30,W-60,H-60);ctx.fillStyle='#0b4f4a';ctx.fillRect(30,30,W-60,headH);ctx.fillStyle='#b98a2f';ctx.fillRect(30,30+headH,W-60,7);ctx.strokeStyle='#d9b45c';ctx.lineWidth=5;ctx.beginPath();ctx.arc(W-P-62,30+headH/2,62,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#d9b45c';ctx.font=font(74,true);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ض',W-P-62,34+headH/2);ctx.textAlign='right';ctx.fillStyle='#faf6ec';ctx.font=font(60,true);ctx.fillText(g.complete?'بطاقة اكتمل التسليم':'بطاقة متابعة تسليم المهمة',W-P-160,30+headH/2-(titleLines.length?titleLines.length*31+16:0));ctx.fillStyle='#e8d9ae';ctx.font=font(44,true);titleLines.forEach(function(line,i){ctx.fillText(line,W-P-160,30+headH/2+34+i*62-(titleLines.length-1)*31);});var y=30+headH+74;ctx.fillStyle='#0b4f4a';ctx.font=font(44,true);ctx.fillText(cardMetaText(g),W-P,y);y+=44;ctx.strokeStyle='#d9b45c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(P,y);ctx.lineTo(W-P,y);ctx.stroke();y+=26;if(g.complete){ctx.fillStyle='#0e6b62';ctx.beginPath();ctx.arc(W/2,y+104,84,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#d9b45c';ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#faf6ec';ctx.font=font(104,true);ctx.textAlign='center';ctx.fillText('✓',W/2,y+112);ctx.fillStyle='#0b4f4a';ctx.font=font(58,true);ctx.fillText('اكتمل التسليم',W/2,y+262);ctx.fillStyle='#1c2b2a';ctx.font=font(42,false);ctx.fillText('سلّم جميع طلبة الشعبة ('+g.total+' طالبًا) المهمة الإلكترونية، بارك الله فيكم.',W/2,y+338);ctx.textAlign='right';y+=430;}else{ctx.font=font(nameSize,true);ctx.fillStyle='#1c2b2a';g.not.forEach(function(name,i){var col=Math.floor(i/rows),row=i%rows;var x=W-P-col*(colW+70);var ry=y+row*rowH+rowH/2;ctx.fillStyle='#b98a2f';ctx.beginPath();ctx.arc(x-30,ry,27,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fffdf7';ctx.font=font(30,true);ctx.textAlign='center';ctx.fillText(String(i+1),x-30,ry+2);ctx.textAlign='right';ctx.fillStyle='#1c2b2a';ctx.font=font(nameSize,true);ctx.fillText(name,x-72,ry+2);});y+=rows*rowH+30;}if(remindLines.length){ctx.fillStyle='#fffdf7';cardRoundRect(ctx,P,y,W-2*P,remindH-24,26);ctx.fill();ctx.strokeStyle='#d9b45c';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#1c2b2a';ctx.font=font(40,false);remindLines.forEach(function(line,i){ctx.fillText(line,W-P-36,y+58+i*60);});y+=remindH;}ctx.strokeStyle='#b98a2f';ctx.lineWidth=2;ctx.setLineDash([14,10]);ctx.beginPath();ctx.moveTo(P,H-104);ctx.lineTo(W-P,H-104);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#5a6b68';ctx.font=font(36,true);ctx.fillText(teacher?'معلم المادة: '+teacher:'معلم المادة',W-P,H-52);ctx.textAlign='left';var today=new Date();ctx.fillText('أُعدّت في '+today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0'),P,H-52);return canvas;}function cardCanvasBlob(canvas,type,quality){return new Promise(function(resolve,reject){if(canvas.toBlob)canvas.toBlob(function(b){if(b)resolve(b);else reject(new Error('blob'));},type,quality);else reject(new Error('blob'));});}function cardsPdf(groups){var PW=595.28,PH=841.89,margin=28;var jobs=groups.map(function(g){var canvas=cardCanvas(g);return cardCanvasBlob(canvas,'image/jpeg',0.92).then(function(blob){return blob.arrayBuffer().then(function(buf){return{bytes:new Uint8Array(buf),w:canvas.width,h:canvas.height};});});});return Promise.all(jobs).then(function(images){var enc=new TextEncoder();var encS=function(s){return enc.encode(s);};var objects=[];var pageNums=images.map(function(_,i){return 3+i*3;});objects[0]=encS('<< /Type /Catalog /Pages 2 0 R >>');objects[1]=encS('<< /Type /Pages /Count '+images.length+' /Kids ['+pageNums.map(function(n){return n+' 0 R';}).join(' ')+'] >>');images.forEach(function(img,i){var pageNum=3+i*3,contentNum=pageNum+1,imageNum=pageNum+2;var scale=Math.min((PW-2*margin)/img.w,(PH-2*margin)/img.h);var dw=Math.round(img.w*scale*100)/100;var dh=Math.round(img.h*scale*100)/100;var dx=Math.round((PW-dw)/2*100)/100;var dy=Math.round((PH-dh)/2*100)/100;objects[pageNum-1]=encS('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << /Im0 '+imageNum+' 0 R >> >> /Contents '+contentNum+' 0 R >>');var content='q '+dw+' 0 0 '+dh+' '+dx+' '+dy+' cm /Im0 Do Q';objects[contentNum-1]=encS('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');var head=encS('<< /Type /XObject /Subtype /Image /Width '+img.w+' /Height '+img.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 '+'/Filter /DCTDecode /Length '+img.bytes.length+' >>\nstream\n');var tail=encS('\nendstream');var body=new Uint8Array(head.length+img.bytes.length+tail.length);body.set(head,0);body.set(img.bytes,head.length);body.set(tail,head.length+img.bytes.length);objects[imageNum-1]=body;});var chunks=[encS('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')];var offset=chunks[0].length,offsets=[];objects.forEach(function(body,i){offsets[i]=offset;var head=encS((i+1)+' 0 obj\n'),tail=encS('\nendobj\n');chunks.push(head,body,tail);offset+=head.length+body.length+tail.length;});var xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';offsets.forEach(function(off){xref+=String(off).padStart(10,'0')+' 00000 n \n';});xref+='trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\n'+'startxref\n'+offset+'\n%%EOF\n';chunks.push(encS(xref));var out=new Uint8Array(chunks.reduce(function(a,c){return a+c.length;},0));var p=0;chunks.forEach(function(c){out.set(c,p);p+=c.length;});return new Blob([out],{type:'application/pdf'});});}function printCard(g){var title=cardTitle.value.trim();var teacher=cardTeacher.value.trim();var namesHtml=g.complete?'<div class="done"><div class="tick">✓</div><b>اكتمل التسليم</b>'+'<p>سلّم جميع طلبة الشعبة ('+g.total+' طالبًا) المهمة الإلكترونية، بارك الله فيكم.</p></div>':'<ol class="'+(g.not.length>12?'two':'')+'">'+g.not.map(function(name){return'<li>'+esc(name)+'</li>';}).join('')+'</ol>';var remind=!g.complete&&cardRemind.value.trim()?'<p class="remind">'+esc(cardRemind.value.trim())+'</p>':'';var w=null;try{w=window.open('','_blank');}catch(_){}if(!w)return false;w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>'+esc('بطاقة لم يسلّموا — '+g.label)+'</title><style>'+'body{font-family:Tahoma,Arial,sans-serif;background:#faf6ec;color:#1c2b2a;'+'padding:24px;line-height:1.9}'+'.card{position:relative;overflow:hidden;max-width:760px;margin:auto;'+'background:#faf6ec;border:2px solid #b98a2f;border-radius:18px}'+'.head{display:flex;gap:14px;align-items:center;background:#0b4f4a;'+'color:#faf6ec;padding:16px 20px;border-bottom:3px solid #b98a2f}'+'.dad{flex:none;width:58px;height:58px;border:2px solid #d9b45c;'+'border-radius:50%;display:flex;align-items:center;justify-content:center;'+'font-size:34px;font-weight:900;color:#d9b45c}'+'.head b{display:block;font-size:21px}.head span{color:#e8d9ae}'+'.body{padding:16px 22px 18px}.meta{font-weight:800;color:#0b4f4a}'+'ol{line-height:2.05;font-size:17px}ol.two{columns:2;column-gap:40px}'+'.remind{background:#fff;border:1.5px solid #d9b45c;border-radius:12px;'+'padding:10px 14px;white-space:pre-line}'+'.done{text-align:center;padding:16px 8px}.done .tick{display:inline-flex;'+'width:72px;height:72px;border-radius:50%;background:#0e6b62;color:#faf6ec;'+'border:3px solid #d9b45c;align-items:center;justify-content:center;'+'font-size:40px;font-weight:900}.done b{display:block;font-size:24px;'+'color:#0b4f4a;margin-top:8px}'+'.foot{border-top:1px dashed #b98a2f;padding-top:8px;color:#5a6b68;'+'font-size:14px;display:flex;justify-content:space-between}'+'@media print{body{background:#fff;padding:0}}'+'</style></head><body><div class="card"><div class="head">'+'<div class="dad">ض</div><div><b>'+(g.complete?'بطاقة اكتمل التسليم':'بطاقة متابعة تسليم المهمة')+'</b>'+(title?'<span>المهمة الإلكترونية: «'+esc(title)+'»</span>':'')+'</div></div><div class="body"><p class="meta">'+esc(cardMetaText(g))+'</p>'+namesHtml+remind+'<div class="foot"><span>'+esc(teacher?'معلم المادة: '+teacher:'معلم المادة')+'</span><span>أُعدّت في '+new Date().toISOString().slice(0,10)+'</span></div></div></div></body></html>');w.document.close();w.focus();try{w.print();}catch(_){}return true;}function refreshCardFields(){cardFields=fillFieldSelect(cardField,/رسالة|نقاش|إعلان|تعليق|message|discussion|announcement|comment/i,'لا حقل رسالة أو نقاش ظاهر في هذه الصفحة');}function renderCards(){if(!cardDirty.title&&subMeta.title)cardTitle.value=subMeta.title;if(!cardDirty.deadline){var dl=subMeta.deadlineText||(subMeta.deadline?fmtDateTime(subMeta.deadline):'');if(!dl&&deadlineInput.value){var d=new Date(deadlineInput.value);if(!isNaN(d.getTime()))dl=fmtDateTime(d);}if(dl)cardDeadline.value=dl;}cardList.replaceChildren();cardUnknownBox.replaceChildren();if(!submissions.length){msg(cardMsg,'info','أرفق ملف تصدير التسليمات من نور في أعلى القسم، فتظهر هنا بطاقة لكل شعبة بأسماء من لم يسلّموا فقط.');return;}var groups=cardVisibleGroups();var allGroups=cardGroups();var notTotal=allGroups.reduce(function(a,g){return a+g.not.length;},0);var unknownTotal=allGroups.reduce(function(a,g){return a+g.unknown;},0);var completeCount=allGroups.filter(function(g){return g.complete;}).length;msg(cardMsg,groups.length?'ok':'warn',(groups.length?'وُلّدت '+groups.length+' بطاقة من '+allGroups.length+' شعبة: لم يسلّموا '+notTotal+' طالبًا بحالة مؤكدة':'لا بطاقة تُولَّد من هذه القائمة: لا غير مسلّم بحالة مؤكدة'+(completeCount&&!cardShowDone.checked?'، وشعب اكتمل التسليم مستثناة باختيارك':'')+(unknownTotal&&!completeCount?'، ولا شعبة مكتملة التسليم بيقين لوجود حالات غير معروفة':''))+(completeCount?'، و'+completeCount+' شعبة اكتمل تسليمها'+(cardShowDone.checked?' وبطاقتها ظاهرة':' وهي مستثناة باختيارك'):'')+(unknownTotal?'، و'+unknownTotal+' حالة غير معروفة لم تُدرج في أي بطاقة ولا عددها ولا نصها ولا صورتها، وتظهر منفصلة في «حالات غير معروفة تحتاج مراجعة» دون إدراج':'')+'. راجع الأسماء قبل التنزيل أو النسخ أو الإدراج، والإرسال يدوي دائمًا.');if(unknownTotal){var unknownPanel=el('div',null,'warn');unknownPanel.appendChild(el('h3','حالات غير معروفة تحتاج مراجعة'));unknownPanel.appendChild(el('p','هؤلاء لم تُعرف حالة تسليمهم يقينًا (مثل «قيد المراجعة»)، فلم يُدرجوا في أي بطاقة لم يسلّموا ولا في عددها ولا نص رسالتها ولا صورتها، ولا زر إدراج لهم هنا. راجع حالة كل منهم في نور أو في مصدر القائمة، ثم أعد القراءة بعد اتضاحها.','small'));var unknownRows=el('div',null,'rows');allGroups.forEach(function(g){g.unknownNames.forEach(function(u){var row=el('div',null,'row st-unknown');row.appendChild(el('b',u.name));row.appendChild(el('span',u.statusText||'غير معروف','tag'));row.appendChild(el('span',g.label,'meta'));unknownRows.appendChild(row);});});unknownPanel.appendChild(unknownRows);cardUnknownBox.appendChild(unknownPanel);}groups.forEach(function(g){var card=el('div',null,'ncard');card.appendChild(el('div','ض','wm'));var head=el('div',null,'ncard-head');head.appendChild(el('div','ض','ncard-dad'));var headText=el('div');headText.appendChild(el('b',g.complete?'بطاقة اكتمل التسليم':'بطاقة متابعة تسليم المهمة'));if(cardTitle.value.trim())headText.appendChild(el('span','المهمة الإلكترونية: «'+cardTitle.value.trim()+'»'));head.appendChild(headText);card.appendChild(head);var body=el('div',null,'ncard-body');body.appendChild(el('div',cardMetaText(g),'ncard-meta'));if(g.complete){var done=el('div',null,'ncard-done');done.appendChild(el('span','✓','tick'));done.appendChild(el('b','اكتمل التسليم'));done.appendChild(el('p','سلّم جميع طلبة الشعبة ('+g.total+' طالبًا) المهمة الإلكترونية، بارك الله فيكم.'));body.appendChild(done);}else{var ol=el('ol',null,'ncard-names'+(g.not.length>12?' two':''));g.not.forEach(function(name){ol.appendChild(el('li',name));});body.appendChild(ol);if(cardRemind.value.trim())body.appendChild(el('p',cardRemind.value.trim(),'ncard-remind'));}var foot=el('div',null,'ncard-foot');foot.appendChild(el('span',cardTeacher.value.trim()?'معلم المادة: '+cardTeacher.value.trim():'معلم المادة'));foot.appendChild(el('span','أُعدّت في '+new Date().toISOString().slice(0,10)));body.appendChild(foot);card.appendChild(body);cardList.appendChild(card);var act=el('div',null,'act');var pngBtn=el('button','تنزيل صورة PNG','gold');var copyBtn=el('button','نسخ نص الرسالة','s');var printBtn=el('button','طباعة البطاقة','s');var insertBtn=el('button','إدراج في حقل الرسالة/النقاش الظاهر','s');[pngBtn,copyBtn,printBtn,insertBtn].forEach(function(b){b.type='button';act.appendChild(b);});pngBtn.addEventListener('click',function(){cardCanvasBlob(cardCanvas(g),'image/png').then(function(blob){cardDownload(blob,cardFileName(g,'png'));msg(cardMsg,'ok','نُزّلت صورة بطاقة '+g.label+'؛ أرسلها إلى الصف أو ضعها في غرفة النقاش بنفسك.');}).catch(function(){msg(cardMsg,'bad','تعذّر توليد صورة البطاقة في هذا المتصفح؛ انسخ نص الرسالة أو اطبع البطاقة.');});});copyBtn.addEventListener('click',function(){copyText(cardMessage(g),function(ok){msg(cardMsg,ok?'ok':'bad',ok?'نُسخ نص رسالة بطاقة '+g.label+'؛ الصقه في رسالة الصف أو غرفة النقاش وأرسله بنفسك.':'تعذّر النسخ التلقائي في هذا المتصفح.');});});printBtn.addEventListener('click',function(){if(!printCard(g))msg(cardMsg,'warn','حجب المتصفح نافذة الطباعة؛ نزّل صورة PNG أو PDF كل البطاقات واطبعها.');});insertBtn.addEventListener('click',function(){if(!cardAck.checked){msg(cardMsg,'warn','علّم تأكيد مراجعة البطاقة أولًا؛ لا إدراج دون تأكيد، والإرسال يدوي دائمًا.');return;}var field=cardFields[Number(cardField.value)];if(!field){msg(cardMsg,'warn','لا حقل مختار؛ افتح صفحة رسائل الصف أو غرفة النقاش في نور ثم «تحديث حقول الرسالة/النقاش الظاهرة» واختر الحقل، أو انسخ نص الرسالة والصقه بنفسك.');return;}if(insertIntoField(field,cardMessage(g))){cardAck.checked=false;msg(cardMsg,'ok','أُدرج نص رسالة بطاقة '+g.label+' في الحقل المختار دون إرسال أو نشر؛ راجعه في نور وأرسله يدويًا، و«تراجع عن الإدراج» يعيد الحقل كما كان.');}});cardList.appendChild(act);});}cardTitle.addEventListener('input',function(){cardDirty.title=true;renderCards();});cardDeadline.addEventListener('input',function(){cardDirty.deadline=true;renderCards();});cardRemind.addEventListener('input',renderCards);cardTeacher.addEventListener('input',renderCards);cardTeacher.addEventListener('change',cardSaveTeacher);cardShowDone.addEventListener('change',renderCards);cardFieldsBtn.addEventListener('click',function(){refreshCardFields();msg(cardMsg,cardFields.length?'info':'warn',cardFields.length?'وجدت '+cardFields.length+' حقل كتابة ظاهرًا؛ اختر حقل الرسالة أو النقاش، ثم علّم التأكيد واضغط «إدراج» في بطاقة الشعبة المطلوبة.':'لا حقل كتابة ظاهر في هذه الصفحة. افتح صفحة رسائل الصف أو غرفة النقاش في نور ثم حدّث الحقول، أو انسخ نص الرسالة والصقه بنفسك.');});cardUndoBtn.addEventListener('click',function(){var done=undoInsert();msg(cardMsg,done?'ok':'warn',done?'تراجعت عن آخر إدراج وأعدت الحقل كما كان.':'لا إدراج حديث للتراجع عنه.');});cardPdfBtn.addEventListener('click',function(){var groups=cardVisibleGroups();if(!submissions.length||!groups.length){msg(cardMsg,'warn','لا بطاقة ظاهرة للتنزيل: أرفق ملف تصدير التسليمات أولًا، وتأكد أن في القائمة غير مسلّمين بحالة مؤكدة أو شعبًا مكتملة ظاهرة؛ الحالات غير المعروفة لا تُنزَّل في أي بطاقة.');return;}msg(cardMsg,'info','جارٍ توليد PDF ب'+groups.length+' بطاقة، كل بطاقة في صفحة…');cardsPdf(groups).then(function(blob){cardDownload(blob,'بطاقات-لم-يسلموا-كل-الشعب.pdf');msg(cardMsg,'ok','نُزّل PDF واحد فيه '+groups.length+' بطاقة، كل بطاقة في صفحة؛ أرسله أو اطبعه بنفسك.');}).catch(function(){msg(cardMsg,'bad','تعذّر توليد PDF في هذا المتصفح؛ نزّل البطاقات صور PNG متتابعة.');});});cardPngsBtn.addEventListener('click',function(){var groups=cardVisibleGroups();if(!submissions.length||!groups.length){msg(cardMsg,'warn','لا بطاقة ظاهرة للتنزيل: أرفق ملف تصدير التسليمات أولًا، وتأكد أن في القائمة غير مسلّمين بحالة مؤكدة أو شعبًا مكتملة ظاهرة؛ الحالات غير المعروفة لا تُنزَّل في أي بطاقة.');return;}msg(cardMsg,'info','جارٍ تنزيل '+groups.length+' صورة PNG متتابعة، وافق على التنزيلات المتعددة إن طلبها المتصفح…');groups.forEach(function(g,i){setTimeout(function(){cardCanvasBlob(cardCanvas(g),'image/png').then(function(blob){cardDownload(blob,cardFileName(g,'png'));if(i===groups.length-1)msg(cardMsg,'ok','نُزّلت '+groups.length+' صورة بطاقة متتابعة؛ أرسل كل بطاقة إلى شعبتها أو ضعها في غرفة نقاشها بنفسك.');}).catch(function(){msg(cardMsg,'bad','تعذّر توليد صورة بطاقة '+g.label+' في هذا المتصفح.');});},i*450);});});refreshCardFields();renderCards();var comSec=makeTab('comments','بنك التعليقات');comSec.appendChild(el('p','عبارات جاهزة مصنفة تُدرج بضغطة في حقل تعليق الطالب الظاهر في نور، مع اسم الطالب مكان {الاسم}. عاين العبارة وعدّلها قبل الإدراج، والتراجع متاح، والحفظ في نور يدوي. عباراتك الخاصة تُحفظ محليًا على هذا الجهاز ونطاق الصفحة.','small'));var COMMENT_BANK={'إتقان':['أحسنت يا {الاسم}، عمل متقن يدل على فهم عميق، واصل على هذا المستوى.','بارك الله فيك يا {الاسم}، إجاباتك دقيقة ومنظمة، فخور بك.','ممتاز يا {الاسم}، أتقنت المهارة المطلوبة إتقانًا تامًا.','عمل رائع يا {الاسم}، وضوح الفكرة وسلامة التعبير معًا.'],'تحسين الخط':['يا {الاسم}، فكرتك صحيحة، وخطك يحتاج إلى مزيد من الوضوح والتنظيم على السطر.','أحسنت يا {الاسم}، راعِ حجم الحروف والمسافات بين الكلمات ليكون خطك أجمل.','يا {الاسم}، اكتب بهدوء وتأنٍّ، فالخط الواضح يبرز جودة إجابتك.'],'إملاء':['يا {الاسم}، انتبه إلى الهمزات في كلماتك، وراجع قاعدة الهمزة المتوسطة قبل التسليم.','أحسنت يا {الاسم}، وراجع التاء المربوطة والهاء في آخر الكلمات.','يا {الاسم}، راجع الألف المقصورة والممدودة في أواخر الأفعال والأسماء.','يا {الاسم}، أعد قراءة ما كتبت ببطء لتصحيح الأخطاء الإملائية بنفسك.'],'تعبير':['يا {الاسم}، بداية موفقة، وأضف تفاصيل وأمثلة تجعل فكرتك أوضح وأجمل.','أحسنت يا {الاسم}، رتّب أفكارك في فقرات مترابطة بأدوات ربط مناسبة.','يا {الاسم}، نوّع مفرداتك وتجنب تكرار الكلمة نفسها في الجمل المتقاربة.','يا {الاسم}، خاتمتك تحتاج إلى جملة تلخص فكرتك وتترك أثرًا في القارئ.'],'تشجيع':['أرى تقدمًا واضحًا يا {الاسم}، استمر فأنت على الطريق الصحيح.','محاولة جيدة يا {الاسم}، والخطأ خطوة في التعلم، راجع وحاول من جديد.','ثق بنفسك يا {الاسم}، قدراتك أكبر مما تظن، وبالممارسة تصل إلى الإتقان.','بارك الله في جهدك يا {الاسم}، واصل وسترى ثمرة تعبك قريبًا.']};var customBank={};try{var rawBank=JSON.parse(localStorage.getItem('khalil-comment-bank:v1')||'null');if(rawBank&&typeof rawBank==='object')customBank=rawBank;}catch(_){}function saveCustomBank(){try{localStorage.setItem('khalil-comment-bank:v1',JSON.stringify(customBank));}catch(_){}}var comGrid=el('div',null,'grid2');var comNameWrap=el('div');comNameWrap.appendChild(el('label','اسم الطالب (يحل محل {الاسم})'));var comName=el('input');comName.type='text';comName.placeholder='مثال: أحمد';comNameWrap.appendChild(comName);var comCatWrap=el('div');comCatWrap.appendChild(el('label','تصنيف العبارات'));var comCat=el('select');Object.keys(COMMENT_BANK).forEach(function(cat){var o=el('option',cat);o.value=cat;comCat.appendChild(o);});comCatWrap.appendChild(comCat);comGrid.appendChild(comNameWrap);comGrid.appendChild(comCatWrap);comSec.appendChild(comGrid);var phraseList=el('div');comSec.appendChild(phraseList);var comPreviewLabel=el('label','معاينة العبارة قبل الإدراج (قابلة للتحرير)');var comPreview=el('textarea');comPreview.rows=3;comPreview.placeholder='اضغط عبارة من البنك أعلاه فتظهر هنا باسم الطالب، عدّلها إن شئت ثم أدرجها.';comPreviewLabel.appendChild(comPreview);comSec.appendChild(comPreviewLabel);var comFieldLabel=el('label','حقل التعليق الظاهر في الصفحة');var comField=el('select');comFieldLabel.appendChild(comField);comSec.appendChild(comFieldLabel);var comFields=[];var comAct=el('div',null,'act');var comRefreshBtn=el('button','تحديث الحقول الظاهرة','s');var comInsertBtn=el('button','إدراج في الحقل المختار');var comUndoBtn=el('button','تراجع عن الإدراج','s');var comCopyBtn=el('button','نسخ العبارة','gold');[comRefreshBtn,comInsertBtn,comUndoBtn,comCopyBtn].forEach(function(b){b.type='button';comAct.appendChild(b);});comSec.appendChild(comAct);var comMsg=el('div','اختر تصنيفًا واضغط عبارة، ثم عاينها وأدرجها في حقل التعليق.','info');comSec.appendChild(comMsg);var addPhraseBox=el('div',null,'step');addPhraseBox.appendChild(el('h3','أضف عبارتك الخاصة'));addPhraseBox.appendChild(el('p','تُحفظ محليًا في التصنيف المختار أعلاه، واستخدم {الاسم} ليحل محله اسم الطالب.','small'));var newPhrase=el('textarea');newPhrase.rows=2;newPhrase.placeholder='مثال: أحسنت يا {الاسم}، واصل القراءة الجهرية بهذا الأداء.';addPhraseBox.appendChild(newPhrase);var addPhraseBtn=el('button','حفظ العبارة في البنك','s');addPhraseBtn.type='button';var addAct=el('div',null,'act');addAct.appendChild(addPhraseBtn);addPhraseBox.appendChild(addAct);comSec.appendChild(addPhraseBox);function renderPhrases(){phraseList.replaceChildren();var cat=comCat.value;var own=Array.isArray(customBank[cat])?customBank[cat]:[];COMMENT_BANK[cat].concat(own).forEach(function(phrase,idx){var b=el('button',null,'phrase');b.type='button';b.appendChild(document.createTextNode(phrase));if(idx>=COMMENT_BANK[cat].length){var del=el('span','حذف عبارتي','del');del.setAttribute('role','button');del.addEventListener('click',function(ev){ev.stopPropagation();customBank[cat].splice(idx-COMMENT_BANK[cat].length,1);saveCustomBank();renderPhrases();msg(comMsg,'ok','حُذفت عبارتك الخاصة من تصنيف «'+cat+'».');});b.appendChild(del);}b.addEventListener('click',function(){var name=comName.value.trim();var text=phrase;if(name)text=fillVars(text,{'الاسم':name});else text=text.replace(/يا \{الاسم\}،\s*/g,'').split('{الاسم}').join('طالبنا العزيز');comPreview.value=text;msg(comMsg,'info','هذه معاينة العبارة'+(name?' باسم '+name:' دون اسم (اكتب اسم الطالب ليتخصص التعليق)')+'؛ عدّلها إن شئت ثم «إدراج في الحقل المختار».');});phraseList.appendChild(b);});}function refreshCommentFields(){comFields=fillFieldSelect(comField,/تعليق|تغذية|ملاحظة|comment|feedback/i,'لا حقل تعليق ظاهر في هذه الصفحة');}comCat.addEventListener('change',renderPhrases);comRefreshBtn.addEventListener('click',function(){refreshCommentFields();msg(comMsg,comFields.length?'info':'warn',comFields.length?'وجدت '+comFields.length+' حقل كتابة ظاهرًا؛ اختر حقل تعليق الطالب ثم أدرج.':'لا حقل كتابة ظاهر في هذه الصفحة. افتح صفحة تصحيح المهمة أو تعليق الطالب في نور ثم حدّث الحقول، أو انسخ العبارة والصقها بنفسك.');});comInsertBtn.addEventListener('click',function(){var text=comPreview.value.trim();if(!text){msg(comMsg,'warn','اضغط عبارة من البنك أولًا لمعاينتها هنا.');return;}var field=comFields[Number(comField.value)];if(!field){msg(comMsg,'warn','لا حقل مختار؛ حدّث الحقول الظاهرة واختر حقل التعليق، أو انسخ العبارة والصقها بنفسك.');return;}if(insertIntoField(field,text))msg(comMsg,'ok','أُدرجت العبارة في الحقل المختار دون حفظ؛ راجعها في نور واحفظ يدويًا، و«تراجع عن الإدراج» يعيد الحقل كما كان.');});comUndoBtn.addEventListener('click',function(){var done=undoInsert();msg(comMsg,done?'ok':'warn',done?'تراجعت عن آخر إدراج وأعدت الحقل كما كان.':'لا إدراج حديث للتراجع عنه.');});comCopyBtn.addEventListener('click',function(){var text=comPreview.value.trim();if(!text){msg(comMsg,'warn','اضغط عبارة من البنك أولًا لمعاينتها هنا.');return;}copyText(text,function(ok){msg(comMsg,ok?'ok':'bad',ok?'نُسخت العبارة؛ الصقها في تعليق الطالب بنفسك.':'تعذّر النسخ التلقائي في هذا المتصفح.');});});addPhraseBtn.addEventListener('click',function(){var text=newPhrase.value.trim();if(!text){msg(comMsg,'warn','اكتب عبارتك أولًا.');return;}var cat=comCat.value;if(!Array.isArray(customBank[cat]))customBank[cat]=[];customBank[cat].push(text.slice(0,600));saveCustomBank();newPhrase.value='';renderPhrases();msg(comMsg,'ok','حُفظت عبارتك محليًا في تصنيف «'+cat+'» وظهرت في آخر قائمته.');});renderPhrases();refreshCommentFields();var anaSec=makeTab('analysis','تحليل النتائج');anaSec.appendChild(el('p','الطريق الرئيس: صدّر تسليمات المهمة أو نتائجها من نور بزر «تصدير» وأرفق ملف Excel أو CSV هنا (أو في قسم التسليمات، فالملف نفسه يغذّي القسمين)، فتُحلَّل كل الأوراق والصفوف وكل الطلبة دفعة واحدة — لا الصفحة الظاهرة فقط، لأن نور يقسّم التسليمات على صفحات كثيرة. أصعب سؤال وأسهله، وإتقان كل مهارة إن وُسمت في عناوين الأسئلة مثل «س1 (إملاء)»، ومن يحتاج إعادة شرح دون عتبة تختارها. إن لم تتوفر بيانات الأسئلة صرّحت الأداة بذلك وحلّلت الدرجات فقط، والرقم المدني يُتجاهل تمامًا. قراءة الصفحة واللصق بديلان ثانويان.','small'));var anaMsg=el('div','صدّر التسليمات أو النتائج من نور بزر «تصدير» ثم أرفق الملف هنا، فيُحلَّل كل الطلبة دفعة واحدة.','info');var anaFileBox=el('div',null,'step');anaFileBox.appendChild(el('h3','أرفق ملف تصدير التسليمات/النتائج من نور (Excel أو CSV)'));anaFileBox.appendChild(el('p','صدّر من نور ثم أرفق هنا فيقرأ كل الطلبة دفعة واحدة بكل الأوراق والصفوف، ولو سبقت العناوينَ صفوفُ ترويسة. الملف نفسه يملأ قسم «تسليمات المهام» أيضًا بفلاتره وتذكيره.','small'));var anaFileLabel=el('label','ملف التسليمات/النتائج المصدَّر من نور');var anaFile=el('input');anaFile.type='file';anaFile.accept='.xlsx,.csv,.tsv,.txt,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv';anaFile.setAttribute('aria-label','إرفاق ملف تصدير تسليمات أو نتائج المهمة من نور Excel أو CSV');anaFileLabel.appendChild(anaFile);anaFileBox.appendChild(anaFileLabel);anaSec.appendChild(anaFileBox);var thrWrap=el('div');thrWrap.appendChild(el('label','عتبة إعادة الشرح (%) — دونها يحتاج الطالب إعادة شرح (تغييرها يعيد تحليل الملف المرفق)'));var anaThreshold=el('input');anaThreshold.type='number';anaThreshold.min='0';anaThreshold.max='100';anaThreshold.step='1';anaThreshold.value='60';thrWrap.appendChild(anaThreshold);anaSec.appendChild(thrWrap);var anaPaste=el('textarea');anaPaste.rows=5;anaPaste.spellcheck=false;anaPaste.placeholder='بديل ثانوي: الصق جدول النتائج هنا (من Excel مباشرة أو CSV):\nاسم الطالب,س1 (إملاء),س2 (نحو),س3 (قراءة)\nطالب,1,0,1';anaPaste.setAttribute('aria-label','لصق جدول نتائج المهمة');anaSec.appendChild(anaPaste);var anaAct=el('div',null,'act');var anaScanBtn=el('button','حلّل جدول النتائج الظاهر في الصفحة (الظاهر فقط)','s');var anaPasteBtn=el('button','حلّل الجدول الملصق','s');var anaCopyBtn=el('button','نسخ التقرير','gold');var anaPrintBtn=el('button','طباعة التقرير','s');[anaScanBtn,anaPasteBtn,anaCopyBtn,anaPrintBtn].forEach(function(b){b.type='button';anaAct.appendChild(b);});anaSec.appendChild(anaAct);anaSec.appendChild(anaMsg);var anaOut=el('div');anaSec.appendChild(anaOut);var lastReport='';function analyzeGrid(grid,threshold,meta){if(!grid||grid.length<2)return null;var headerIdx=findHeaderRow(grid,false);if(headerIdx<0){for(var i2=0;i2<Math.min(grid.length,5);i2++){if(grid[i2].filter(Boolean).length>=2){headerIdx=i2;break;}}}if(headerIdx>0&&!meta)meta=gridMeta(grid.slice(0,headerIdx));if(headerIdx>=0)grid=blankCivilCols(grid,headerIdx);if(headerIdx<0)return null;var headers=grid[headerIdx].map(function(h,j){return String(h||'').trim()||('عمود '+(j+1));});var nameCol=findNameCol(headers);if(nameCol<0)nameCol=0;var dataRows=grid.slice(headerIdx+1).filter(function(r){var nm=String(r[nameCol]||'').trim();return nm&&normHeader(nm)!==normHeader(headers[nameCol])&&!/^(الشعبة|الصف|المجموع|الإجمالي|المتوسط)(\s|\d|:|$)/.test(nm);});if(!dataRows.length)return null;var gradeCol=headerExact(headers,['درجة التسليم','الدرجة']);var pctCol=headerExact(headers,['النسبة المئوية','النسبة']);if(pctCol<0)pctCol=headerIndex(headers,/النسبة\s*المئوية/);var NON_QUESTION=['اسم المعلم','الصف','الشعبة','المرحلة','المدرسة','حالة التسليم','وقت التسليم','تم التسليم','تم التصحيح','اسم المهمة','زمن المهمة','تاريخ النشر','تاريخ التسليم','عمليات','الإجراء','العنوان','عدد المفردات'];var cols=[];headers.forEach(function(h,j){if(j===nameCol||j===pctCol)return;if(CIVIL_RE.test(h))return;if(NON_QUESTION.indexOf(normHeader(h))>=0)return;var vals=dataRows.map(function(r){return parseNum(r[j]);});var numeric=vals.filter(function(v){return v!=null;}).length;var isTotal=j===gradeCol||/المجموع|الدرجة\s*الكلية|الدرجة\s*النهائية|total/i.test(h);var isQuestion=/سؤال|مفردة|question|^q\s*\d/i.test(h)||(numeric>=Math.max(1,dataRows.length*0.5)&&!isTotal);if(!isTotal&&!isQuestion)return;var maxMatch=western(h).match(/\/\s*(\d+(?:\.\d+)?)/)||western(h).match(/من\s*(\d+(?:\.\d+)?)/);var observed=Math.max.apply(null,vals.filter(function(v){return v!=null;}).concat([0]));var max=maxMatch?Number(maxMatch[1]):(observed<=1?1:observed);var skill='';var sm=h.match(/\(([^)]+)\)/)||h.match(/[:：]\s*([^\d\/]+)$/);if(sm&&!/من\s*\d/.test(sm[1]))skill=sm[1].trim();cols.push({index:j,header:h,isTotal:isTotal,vals:vals,max:max,skill:skill,recorded:numeric});});var questions=cols.filter(function(c){return!c.isTotal;});var totalCol=cols.filter(function(c){return c.isTotal;})[0]||null;if(!questions.length&&!totalCol)return null;questions.forEach(function(q){var got=q.vals.filter(function(v){return v!=null;});q.avg=got.length?got.reduce(function(a,v){return a+v;},0)/got.length:null;q.pct=q.avg==null||!q.max?null:q.avg/q.max*100;});var sortedQ=questions.filter(function(q){return q.pct!=null;}).slice().sort(function(a,b){return a.pct-b.pct;});var skills={};questions.forEach(function(q){if(!q.skill)return;if(!skills[q.skill])skills[q.skill]={got:0,max:0,count:0};q.vals.forEach(function(v){if(v!=null){skills[q.skill].got+=v;skills[q.skill].max+=q.max;}});skills[q.skill].count++;});var skillRows=Object.keys(skills).map(function(name){var s=skills[name];return{name:name,pct:s.max?s.got/s.max*100:null,count:s.count};}).sort(function(a,b){return(a.pct||0)-(b.pct||0);});var students=dataRows.map(function(r,i){var pct=null,score=null,max=null;var pctVal=pctCol>=0?parseNum(r[pctCol]):null;if(totalCol&&totalCol.vals[i]!=null){score=totalCol.vals[i];if(pctVal!=null){pct=pctVal;max=pct>0?Math.round(score/(pct/100)*100)/100:(meta&&meta.maxGrade?meta.maxGrade:null);}else if(meta&&meta.maxGrade&&!questions.length){max=meta.maxGrade;pct=max?score/max*100:null;}else{max=totalCol.max;if(questions.length&&max<=Math.max.apply(null,totalCol.vals.filter(function(v){return v!=null;}).concat([0]))&&questions.reduce(function(a,q){return a+q.max;},0)>max)max=questions.reduce(function(a,q){return a+q.max;},0);pct=max?score/max*100:null;}}else if(pctVal!=null){pct=pctVal;}else if(questions.length){score=0;max=0;questions.forEach(function(q){if(q.vals[i]!=null){score+=q.vals[i];max+=q.max;}});pct=max?score/max*100:null;}var weakSkill='';if(skillRows.length){var per={};questions.forEach(function(q){if(!q.skill||q.vals[i]==null)return;if(!per[q.skill])per[q.skill]={got:0,max:0};per[q.skill].got+=q.vals[i];per[q.skill].max+=q.max;});var worst=null;Object.keys(per).forEach(function(name){var p=per[name].max?per[name].got/per[name].max*100:null;if(p!=null&&(!worst||p<worst.pct))worst={name:name,pct:p};});if(worst)weakSkill=worst.name+' ('+Math.round(worst.pct)+'%)';}return{name:String(r[nameCol]).trim(),score:score,max:max,pct:pct,weakSkill:weakSkill};});var need=students.filter(function(s){return s.pct!=null&&s.pct<threshold;}).sort(function(a,b){return a.pct-b.pct;});var pcts=students.map(function(s){return s.pct;}).filter(function(p){return p!=null;});return{students:students,questions:questions,sortedQ:sortedQ,skillRows:skillRows,need:need,threshold:threshold,hasQuestions:questions.length>0,hasSkills:skillRows.length>0,avgPct:pcts.length?pcts.reduce(function(a,p){return a+p;},0)/pcts.length:null};}function barRow(name,pct,valueText){var row=el('div',null,'bar-row');row.appendChild(el('span',name,'nm'));var bar=el('span',null,'bar');if(pct!=null&&pct>0){var fill=el('i');fill.style.width=Math.min(100,pct)+'%';fill.style.background=pct>=85?'#0e6b62':pct>=70?'#2e8b6e':pct>=50?'#b98a2f':'#c0392b';bar.appendChild(fill);}row.appendChild(bar);row.appendChild(el('span',valueText,'vl'));return row;}function renderAnalysis(a,sourceWord){anaOut.replaceChildren();var lines=['تحليل نتائج المهمة ('+sourceWord+')','الطلبة: '+a.students.length+' · متوسط النسبة: '+(a.avgPct==null?'—':Math.round(a.avgPct)+'%')+' · عتبة إعادة الشرح: دون '+a.threshold+'%',''];if(!a.hasQuestions){var note='تنبيه صريح: لا بيانات أسئلة مفصلة في هذا المصدر (لا أعمدة أسئلة)، فالتحليل التالي للدرجات الكلية فقط، ولا يمكن تحديد أصعب سؤال أو إتقان مهارة منه.';anaOut.appendChild(el('div',note,'warn'));lines.push(note,'');}else{var hardest=a.sortedQ[0],easiest=a.sortedQ[a.sortedQ.length-1];anaOut.appendChild(el('h3','الأسئلة من الأصعب إلى الأسهل'));a.sortedQ.forEach(function(q){anaOut.appendChild(barRow(q.header,q.pct,Math.round(q.pct)+'% · '+fmt(q.avg)+'/'+fmt(q.max)));});lines.push('أصعب سؤال: '+hardest.header+' ('+Math.round(hardest.pct)+'% إتقانًا)');lines.push('أسهل سؤال: '+easiest.header+' ('+Math.round(easiest.pct)+'% إتقانًا)');a.sortedQ.forEach(function(q){lines.push('- '+q.header+': '+Math.round(q.pct)+'% (متوسط '+fmt(q.avg)+' من '+fmt(q.max)+')');});lines.push('');if(a.hasSkills){anaOut.appendChild(el('h3','إتقان كل مهارة'));a.skillRows.forEach(function(s){anaOut.appendChild(barRow(s.name+' ('+s.count+' سؤالًا)',s.pct,Math.round(s.pct)+'%'));lines.push('مهارة '+s.name+': '+Math.round(s.pct)+'% إتقانًا ('+s.count+' سؤالًا)');});lines.push('');}else{var snote='لا وسوم مهارات في عناوين الأسئلة، فلا إتقان مهارات هنا. وسّم العنوان مثل «س1 (إملاء)» في ملفك لتظهر المهارات.';anaOut.appendChild(el('div',snote,'warn'));lines.push(snote,'');}}anaOut.appendChild(el('h3','من يحتاج إعادة شرح (دون '+a.threshold+'%): '+a.need.length));if(a.need.length){var rows=el('div',null,'rows');a.need.forEach(function(s){var row=el('div',null,'row st-not');row.appendChild(el('b',s.name+(s.weakSkill?' — أضعف مهارة: '+s.weakSkill:'')));row.appendChild(el('span',fmt(s.score)+'/'+fmt(s.max)+' · '+Math.round(s.pct)+'%','tag'));rows.appendChild(row);lines.push('يحتاج إعادة شرح: '+s.name+' — '+fmt(s.score)+'/'+fmt(s.max)+' ('+Math.round(s.pct)+'%)'+(s.weakSkill?' — أضعف مهارة: '+s.weakSkill:''));});anaOut.appendChild(rows);}else{anaOut.appendChild(el('div','لا طالب دون العتبة المختارة.','ok'));lines.push('لا طالب دون عتبة إعادة الشرح.');}lastReport=lines.join('\n');msg(anaMsg,'ok','اكتمل التحليل من '+sourceWord+': '+a.students.length+' طالبًا'+(a.hasQuestions?' و'+a.questions.length+' سؤالًا':' (درجات كلية فقط)')+'، ومن يحتاج إعادة شرح '+a.need.length+'. راجع التقرير ثم انسخه أو اطبعه.');}function thresholdValue(){var v=Number(anaThreshold.value);return isFinite(v)?Math.max(0,Math.min(100,v)):60;}anaScanBtn.addEventListener('click',function(){var tables=pageTables(),best=null;var meta=pageTaskMeta();tables.forEach(function(grid){if(isHomeworkListGrid(grid))return;var a=analyzeGrid(grid,thresholdValue(),meta);if(a&&(!best||a.students.length>best.students.length))best=a;});if(!best){var onList=(location&&location.pathname||'').indexOf('/teacher/homeworks/')>=0||tables.some(isHomeworkListGrid);msg(anaMsg,'warn',onList?'أنت في صفحة «المهام الإلكترونية» (قائمة المهام)، وليس فيها نتائج طلبة. افتح المهمة المطلوبة ثم صفحة مراقبة تسليماتها أو قائمة تسليماتها، واضغط «تصدير» في نور وأرفق ملف Excel أو CSV في أعلى هذا القسم فيُحلَّل كل الطلبة دفعة واحدة.':'توقف آمن: لم أجد في هذه الصفحة جدول نتائج معروفًا (أسماء ودرجات رقمية). الطريق الرئيس: اضغط «تصدير» في صفحة مراقبة المهمة أو قائمة تسليماتها في نور وأرفق ملف Excel أو CSV في أعلى هذا القسم، أو الصق الجدول. قراءة الصفحة من الصفوف الظاهرة فقط، والرقم المدني لا يُقرأ أبدًا.');return;}renderAnalysis(best,'جدول الصفحة الظاهر (الصفوف الظاهرة فقط؛ لقراءة كل الطلبة صدّر من نور وأرفق الملف)');});anaPasteBtn.addEventListener('click',function(){var a=analyzeGrid(splitDelimited(anaPaste.value),thresholdValue());if(!a){msg(anaMsg,'warn','تعذّر فهم الجدول الملصق؛ تأكد أن فيه صف عناوين (اسم الطالب ثم الأسئلة أو المجموع) وأن الدرجات أرقام، ووسّم المهارات مثل «س1 (إملاء)» إن أردتها. أو أرفق ملف تصدير نور في أعلى القسم، وهو الطريق الرئيس.');return;}renderAnalysis(a,'الجدول الملصق');});anaFile.addEventListener('change',function(){var file=anaFile.files&&anaFile.files[0];handleSpreadsheetFile(file);anaFile.value='';});anaThreshold.addEventListener('change',function(){if(lastFileSheets)applyFileSheets(lastFileSheets,lastFileName);});anaCopyBtn.addEventListener('click',function(){if(!lastReport){msg(anaMsg,'warn','حلّل النتائج أولًا.');return;}copyText(lastReport,function(ok){msg(anaMsg,ok?'ok':'bad',ok?'نُسخ تقرير تحليل النتائج.':'تعذّر النسخ التلقائي في هذا المتصفح.');});});anaPrintBtn.addEventListener('click',function(){if(!lastReport){msg(anaMsg,'warn','حلّل النتائج أولًا.');return;}if(!printText('تحليل نتائج المهمة',lastReport))msg(anaMsg,'warn','حجب المتصفح نافذة الطباعة؛ انسخ التقرير والصقه حيث تريد طباعته.');});var msgSec=makeTab('messages','رسائل نور');msgSec.appendChild(el('p','قوالب إعلان وتذكير وتشجيع ورسالة ولي أمر بمتغيرات {الاسم} و{الدرس} و{الموعد} تتحدث حيًّا في المعاينة. انسخ الرسالة، أو أدرجها في حقل رسالة ظاهر بعد تأكيدك الصريح؛ الإرسال يدوي دائمًا.','small'));var MESSAGE_TEMPLATES={'إعلان عام':'السلام عليكم ورحمة الله وبركاته، أبنائي الطلبة: نبدأ درس «{الدرس}» في {الموعد} بإذن الله، فاستعدوا بقراءة الدرس من الكتاب وإحضار أدواتكم. بارك الله فيكم.','تذكير مهمة':'السلام عليكم يا {الاسم}، تذكير لطيف بإكمال مهمة درس «{الدرس}» وتسليمها قبل {الموعد}. إن واجهت صعوبة فأخبرني، وبالتوفيق.','تشجيع طالب':'بارك الله فيك يا {الاسم}، لاحظت تقدمك الجميل في درس «{الدرس}» وأنا فخور بجهدك. واصل على هذا المستوى، وموعدنا القادم {الموعد}.','رسالة ولي أمر':'السلام عليكم ورحمة الله وبركاته، ولي أمر الطالب {الاسم} المحترم: أتابع تقدم ابنكم في مادة اللغة العربية، ودرسنا الحالي «{الدرس}». أرجو متابعة واجباته، وموعد لقائنا أو تسليم المهمة {الموعد}. شاكرًا تعاونكم.','تذكير اختبار':'السلام عليكم ورحمة الله وبركاته، أبنائي الطلبة: اختبار قصير في درس «{الدرس}» يوم {الموعد} بإذن الله. راجعوا الملخص وتدربوا على الأسئلة، وبالتوفيق للجميع.'};var tplLabel=el('label','قالب الرسالة');var tplSelect=el('select');Object.keys(MESSAGE_TEMPLATES).forEach(function(name){var o=el('option',name);o.value=name;tplSelect.appendChild(o);});tplLabel.appendChild(tplSelect);msgSec.appendChild(tplLabel);var varGrid=el('div',null,'grid2');function varField(labelText,placeholder){var wrap=el('div');wrap.appendChild(el('label',labelText));var input=el('input');input.type='text';input.placeholder=placeholder;wrap.appendChild(input);varGrid.appendChild(wrap);return input;}var varName=varField('الاسم {الاسم}','اسم الطالب');var varLesson=varField('الدرس {الدرس}','عنوان الدرس');var varWhen=varField('الموعد {الموعد}','مثال: الأحد القادم، الحصة الثانية');msgSec.appendChild(varGrid);var tplTextLabel=el('label','نص القالب (قابل للتحرير)');var tplText=el('textarea');tplText.rows=4;tplTextLabel.appendChild(tplText);msgSec.appendChild(tplTextLabel);var msgPreviewLabel=el('label','معاينة حية بالمتغيرات');var msgPreview=el('textarea');msgPreview.rows=4;msgPreview.readOnly=true;msgPreviewLabel.appendChild(msgPreview);msgSec.appendChild(msgPreviewLabel);var msgFieldLabel=el('label','حقل الرسالة الظاهر في الصفحة');var msgField=el('select');msgFieldLabel.appendChild(msgField);msgSec.appendChild(msgFieldLabel);var ackLabel=el('label',null,'ack');var ackBox=el('input');ackBox.type='checkbox';ackLabel.appendChild(ackBox);ackLabel.appendChild(document.createTextNode('راجعت المعاينة وأوافق على إدراج الرسالة في الحقل المختار دون إرسال؛ سأرسلها بنفسي من نور.'));msgSec.appendChild(ackLabel);var msgAct=el('div',null,'act');var msgRefreshBtn=el('button','تحديث الحقول الظاهرة','s');var msgInsertBtn=el('button','إدراج في الحقل المختار');var msgUndoBtn=el('button','تراجع عن الإدراج','s');var msgCopyBtn=el('button','نسخ الرسالة','gold');[msgRefreshBtn,msgInsertBtn,msgUndoBtn,msgCopyBtn].forEach(function(b){b.type='button';msgAct.appendChild(b);});msgInsertBtn.disabled=true;msgSec.appendChild(msgAct);var msgMsg=el('div','اختر قالبًا واملأ المتغيرات، فتتحدث المعاينة حيًّا.','info');msgSec.appendChild(msgMsg);var msgFields=[];function refreshMessagePreview(){msgPreview.value=fillVars(tplText.value,{'الاسم':varName.value.trim()||'{الاسم}','الدرس':varLesson.value.trim()||'{الدرس}','الموعد':varWhen.value.trim()||'{الموعد}'});}function refreshMessageFields(){msgFields=fillFieldSelect(msgField,/رسالة|إعلان|موضوع|message|announcement/i,'لا حقل رسالة ظاهر في هذه الصفحة');}tplSelect.addEventListener('change',function(){tplText.value=MESSAGE_TEMPLATES[tplSelect.value];refreshMessagePreview();});[tplText,varName,varLesson,varWhen].forEach(function(input){input.addEventListener('input',refreshMessagePreview);});ackBox.addEventListener('change',function(){msgInsertBtn.disabled=!ackBox.checked;});msgRefreshBtn.addEventListener('click',function(){refreshMessageFields();msg(msgMsg,msgFields.length?'info':'warn',msgFields.length?'وجدت '+msgFields.length+' حقل كتابة ظاهرًا؛ اختر حقل الرسالة أو الإعلان ثم علّم التأكيد وأدرج.':'لا حقل كتابة ظاهر في هذه الصفحة. افتح صفحة رسائل أو إعلانات نور ثم حدّث الحقول، أو انسخ الرسالة والصقها بنفسك.');});msgInsertBtn.addEventListener('click',function(){if(!ackBox.checked){msg(msgMsg,'warn','علّم تأكيد مراجعة المعاينة أولًا؛ لا إدراج دون تأكيد.');return;}var field=msgFields[Number(msgField.value)];if(!field){msg(msgMsg,'warn','لا حقل مختار؛ حدّث الحقول الظاهرة واختر حقل الرسالة، أو انسخ الرسالة والصقها بنفسك.');return;}if(insertIntoField(field,msgPreview.value)){ackBox.checked=false;msgInsertBtn.disabled=true;msg(msgMsg,'ok','أُدرجت الرسالة في الحقل المختار دون إرسال؛ راجعها في نور وأرسلها يدويًا، و«تراجع عن الإدراج» يعيد الحقل كما كان.');}});msgUndoBtn.addEventListener('click',function(){var done=undoInsert();msg(msgMsg,done?'ok':'warn',done?'تراجعت عن آخر إدراج وأعدت الحقل كما كان.':'لا إدراج حديث للتراجع عنه.');});msgCopyBtn.addEventListener('click',function(){copyText(msgPreview.value,function(ok){msg(msgMsg,ok?'ok':'bad',ok?'نُسخت الرسالة؛ الصقها في نور وأرسلها بنفسك.':'تعذّر النسخ التلقائي في هذا المتصفح.');});});tplText.value=MESSAGE_TEMPLATES[tplSelect.value];refreshMessagePreview();refreshMessageFields();showTab('submissions');})();(function khalilPanelChrome(id,title,noFile){var d=document,h=d.getElementById(id);if(!h||!h.shadowRoot)return;var r=h.shadowRoot,p=r.querySelector('.p'),top=r.querySelector('.top');if(!p||!top||top.dataset.ktChrome)return;top.dataset.ktChrome='1';function el(t,c,s){var e=d.createElement(t);if(c)e.className=c;if(s)e.style.cssText=s;return e;}p.style.maxHeight='92dvh';p.style.maxWidth='calc(100vw - 16px)';h.style.top=h.style.left='8px';var cs=getComputedStyle(p),pt=parseFloat(cs.paddingTop)+'px',ps=parseFloat(cs.paddingLeft)+'px';top.style.cssText='position:sticky;top:-'+pt+';margin:-'+pt+' -'+ps+' 10px;'+'padding:10px '+ps+';background:'+cs.backgroundColor+';z-index:30;display:flex;'+'justify-content:space-between;gap:10px;align-items:flex-start;'+'border-bottom:2px solid #b98a2f;border-radius:14px 14px 0 0';var old=top.querySelector('button');if(old)old.remove();function btn(txt,label,fn,style){var b=el('button','s',style||'min-width:48px;min-height:48px;padding:6px 12px;font-size:22px;line-height:1;flex:none');b.type='button';b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;}var init=new Map(),SEL='textarea,input[type=text],input[type=number],input[type=datetime-local]';function snap(scope){scope.querySelectorAll(SEL).forEach(function(f){if(!init.has(f))init.set(f,f.value);});}snap(p);if(window.MutationObserver)new window.MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(SEL)&&!init.has(n))init.set(n,n.value);if(n.querySelectorAll)snap(n);});});}).observe(p,{childList:true,subtree:true});function dirty(){if(!noFile){var files=p.querySelectorAll('input[type=file]');for(var i=0;i<files.length;i++)if(files[i].files&&files[i].files.length)return true;}if(p.querySelector('.ack input'))return true;var bad=false;p.querySelectorAll(SEL).forEach(function(f){if(f.id==='bulk'||f.classList.contains('student-search'))return;if(init.has(f)?f.value!==init.get(f):!!(f.value&&f.value.trim()))bad=true;});return bad;}var bar=el('div',null,'display:none;align-items:center;gap:10px;background:#0b4f4a;'+'color:#faf6ec;border:2px solid #b98a2f;border-radius:999px;padding:6px 8px 6px 16px;'+'font:700 15px Tahoma,Arial,sans-serif;box-shadow:0 12px 34px rgba(11,79,74,.35);direction:rtl');var name=el('span',null,'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap');name.textContent=title;bar.appendChild(name);var scroll=0,hostCss='';function minimize(){scroll=p.scrollTop;hostCss=h.style.cssText;p.style.display='none';bar.style.display='flex';h.style.cssText='position:fixed;left:10px;'+'bottom:calc(10px + env(safe-area-inset-bottom,0px));'+'z-index:2147483647;direction:rtl;max-width:calc(100vw - 20px)';}function restore(){h.style.cssText=hostCss;bar.style.display='none';p.style.display='';p.scrollTop=scroll;}var ov=el('div',null,'position:fixed;inset:0;z-index:2147483647;'+'background:rgba(11,79,74,.45);display:none;align-items:center;'+'justify-content:center;padding:16px;direction:rtl');ov.setAttribute('role','alertdialog');ov.setAttribute('aria-label','تأكيد إغلاق '+title);var card=el('div',null,'background:#fffdf7;color:#1c2b2a;border:2px solid #b98a2f;'+'border-radius:16px;padding:18px;max-width:min(430px,94vw);'+'font:15px/1.8 Tahoma,Arial,sans-serif;box-shadow:0 18px 50px rgba(11,79,74,.4)');var msg=el('p',null,'margin:0 0 14px');msg.textContent='عندك عمل داخل «'+title+'» قد يضيع بإغلاقها الآن: '+'ملف مرفق أو معاينة لم تُنفَّذ أو نص لم يُحفظ. صغّرها بـ«—» إن أردت إبقاءه.';var act=el('div',null,'display:flex;gap:8px;flex-wrap:wrap');var keep=btn('إبقاء اللوحة','إبقاء اللوحة',function(){ov.style.display='none';},'min-height:48px;padding:10px 16px');var yes=btn('إغلاق رغم ذلك','إغلاق رغم ذلك',function(){h.remove();},'min-height:48px;padding:10px 16px;background:#9c2b1e;color:#fff');act.append(keep,yes);card.append(msg,act);ov.appendChild(card);ov.addEventListener('click',function(e){if(e.target===ov)ov.style.display='none';});ov.addEventListener('keydown',function(e){if(e.key==='Escape')ov.style.display='none';});function close(){if(!dirty()){h.remove();return;}if(bar.style.display==='flex')restore();ov.style.display='flex';keep.focus();}var box=el('div',null,'display:flex;gap:8px;flex:none');box.append(btn('—','تصغير '+title,minimize),btn('×','إغلاق '+title,close));top.appendChild(box);bar.append(btn('استعادة','استعادة '+title,restore,'min-height:44px;padding:8px 16px;background:#b98a2f;color:#fff;border-radius:999px'),btn('×','إغلاق '+title,close,'min-width:44px;min-height:44px;padding:6px 10px;font-size:20px;line-height:1;border-radius:999px'));r.append(bar,ov);})('khalil-assistant-host','مساعد نور');
}
})();
