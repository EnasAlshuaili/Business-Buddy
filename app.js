/* ===== 1. النصوص | i18n ===== */
const L={ar:{app:'المدير الافتراضي',n_dash:'الرئيسية',n_mgr:'المدير',n_tasks:'المهام',n_cal:'التقويم',n_auto:'الأتمتة',n_set:'الإعدادات',
brief:'إيجاز اليوم',hi:'مرحباً{n}.',b:'{hi} اليوم: {a} مهمة، {c} موعد، و{b} مهمة متأخرة.{next}{calm}',b_next:' أقرب موعد: {e} يوم {d} الساعة {t}.',b_calm:' كل شيء تحت السيطرة.',
read:'🔊 اقرأ',attn:'يحتاج انتباهك',upc:'المواعيد القادمة',none:'لا يوجد شيء هنا بعد.',clearN:'مسح التذكيرات',
newTask:'مهمة جديدة',newEvent:'موعد جديد',newRule:'قاعدة جديدة',title:'العنوان',due:'تاريخ الاستحقاق',prio:'الأولوية',proj:'المشروع (اختياري)',high:'عالية',medium:'متوسطة',low:'منخفضة',
filter:'عرض',f_all:'الكل',f_open:'المفتوحة',f_done:'المنجزة',f_overdue:'المتأخرة',f_high:'العالية',s_done:'منجزة',s_overdue:'متأخرة',s_today:'اليوم',s_soon:'قريباً',s_open:'مفتوحة',
finish:'إنجاز',reopen:'إعادة فتح',edit:'تعديل',del:'حذف',sure:'اضغط للتأكيد',save:'حفظ',cancel:'إلغاء',req:'هذا الحقل مطلوب',
start:'وقت الموعد',lead:'التذكير',l0:'عند الموعد',l30:'قبل 30 دقيقة',l60:'قبل ساعة',l1440:'قبل يوم',notes:'ملاحظات (اختياري)',
r_name:'اسم القاعدة',r_trig:'عندما',tr_soon:'يقترب موعد مهمة',tr_add:'تضاف مهمة جديدة',tr_ev:'يضاف موعد جديد',r_days:'عدد الأيام للاقتراب',r_cond:'وإذا كانت',c_any:'أي أولوية',c_high:'الأولوية عالية',r_act:'إذن',a_notify:'إظهار تذكير',a_task:'إنشاء مهمة متابعة',
r_prev:'عندما: {t} | وإذا: {c} | إذن: {a}',auto_p:'قواعد «عندما، وإذا، إذن» تعمل داخل جهازك، وتنشئ تذكيرات ومهاماً فقط. لا ترسل شيئاً للخارج.',on:'مفعّلة',off:'معطّلة',log:'سجل التشغيل',ok:'نجحت',
ruleN:'القاعدة «{r}»: {m}',due_msg:'المهمة «{k}» تستحق قريباً',ran:'نُفذت على: {k}',fu:'متابعة: {k}',rem:'تذكير: {e} الساعة {t}',
m_lbl:'اكتب طلبك',m_ph:'مثال: أضف مهمة إرسال العرض غداً عاجل',m_send:'أرسل',m_sugg:'جرّب',m_hi:'أنا مديرك الافتراضي. اطلب مني إضافة مهمة أو موعد، أو إيجاز اليوم.',m_time:'في أي ساعة؟ مثال: 3 م أو 15:30',m_unk:'لم أفهم الطلب. جرّب أحد الأمثلة أدناه.',m_done:'تم التنفيذ.',m_over:'المهام المتأخرة: {l}',m_none:'لا توجد مهام متأخرة.',
p_task:'سأضيف مهمة «{k}» تستحق {d} بأولوية {p}. هل أنفذ؟',p_event:'سأضيف موعد «{k}» يوم {d} الساعة {tm} مع تذكير قبل ساعة. هل أنفذ؟',m_conf:'تأكيد',
sg1:'أضف مهمة إرسال العرض غداً عاجل',sg2:'موعد اجتماع مع العميل غداً',sg3:'إيجاز اليوم',sg4:'المهام المتأخرة',
s_name:'اسمك',s_type:'نوع مساحة العمل',ty_personal:'شخصي',ty_student:'طالب',ty_freelancer:'مستقل',ty_business:'نشاط تجاري',s_lang:'اللغة',s_size:'حجم الخط',s_theme:'الوضع الداكن',s_cvd:'ألوان مناسبة لعمى الألوان',s_reset:'مسح كل البيانات',s_welcome:'عرض الدليل',
s_priv:'البيانات تُحفظ في متصفحك فقط، فلا تدخل بيانات حساسة حقيقية. التذكيرات تعمل والصفحة مفتوحة.',s_keys:'الاختصارات: 1 إلى 9 للتنقل، N مهمة جديدة، M المدير.',
w_t:'مرحباً في Business Buddy',w_p:'مدير افتراضي يجمع مهامك ومواعيدك في مكان واحد، ويذكّرك، وينفذ عنك الأمور المتكررة بقواعد تضعها أنت.',w_1:'أضف مهمة أو موعداً.',w_2:'اطلب من المدير بجملة عادية.',w_3:'أنشئ قاعدة أتمتة.',w_go:'ابدأ',
saved:'تم الحفظ',bell:'التذكيرات',},
en:{app:'Virtual Manager',n_dash:'Home',n_mgr:'Manager',n_tasks:'Tasks',n_cal:'Calendar',n_auto:'Automation',n_set:'Settings',
brief:'Today\'s briefing',hi:'Hello{n}.',b:'{hi} Today: {a} tasks, {c} events, and {b} overdue.{next}{calm}',b_next:' Next event: {e} on {d} at {t}.',b_calm:' Everything is under control.',
read:'🔊 Read',attn:'Needs your attention',upc:'Upcoming events',none:'Nothing here yet.',clearN:'Clear reminders',
newTask:'New task',newEvent:'New event',newRule:'New rule',title:'Title',due:'Due date',prio:'Priority',proj:'Project (optional)',high:'High',medium:'Medium',low:'Low',
filter:'Show',f_all:'All',f_open:'Open',f_done:'Done',f_overdue:'Overdue',f_high:'High priority',s_done:'Done',s_overdue:'Overdue',s_today:'Today',s_soon:'Due soon',s_open:'Open',
finish:'Complete',reopen:'Reopen',edit:'Edit',del:'Delete',sure:'Press to confirm',save:'Save',cancel:'Cancel',req:'This field is required',
start:'Event time',lead:'Reminder',l0:'At event time',l30:'30 minutes before',l60:'1 hour before',l1440:'1 day before',notes:'Notes (optional)',
r_name:'Rule name',r_trig:'When',tr_soon:'a task is approaching',tr_add:'a task is added',tr_ev:'an event is added',r_days:'Days ahead',r_cond:'If priority is',c_any:'any',c_high:'high',r_act:'Then',a_notify:'show a reminder',a_task:'create a follow-up task',
r_prev:'When: {t} | If: {c} | Then: {a}',auto_p:'"When, If, Then" rules run on your device and only create reminders and tasks. Nothing is sent outside.',on:'On',off:'Off',log:'Run history',ok:'Success',
ruleN:'Rule "{r}": {m}',due_msg:'Task "{k}" is due soon',ran:'Ran on: {k}',fu:'Follow up: {k}',rem:'Reminder: {e} at {t}',
m_lbl:'Type your request',m_ph:'e.g. add task send proposal tomorrow urgent',m_send:'Send',m_sugg:'Try',m_hi:'I am your virtual manager. Ask me to add a task or an event, or for today\'s briefing.',m_time:'At what time? e.g. 3 pm or 15:30',m_unk:'I did not understand. Try one of the examples below.',m_done:'Done.',m_over:'Overdue tasks: {l}',m_none:'No overdue tasks.',
p_task:'I will add the task "{k}" due {d} with {p} priority. Proceed?',p_event:'I will add the event "{k}" on {d} at {tm} with a 1-hour reminder. Proceed?',m_conf:'Confirm',
sg1:'add task send proposal tomorrow urgent',sg2:'meeting with client tomorrow',sg3:'today\'s briefing',sg4:'overdue tasks',
s_name:'Your name',s_type:'Workspace type',ty_personal:'Personal',ty_student:'Student',ty_freelancer:'Freelancer',ty_business:'Business',s_lang:'Language',s_size:'Text size',s_theme:'Dark mode',s_cvd:'Color-blind friendly colors',s_reset:'Erase all data',s_welcome:'Show guide',
s_priv:'Data is stored in your browser only, so do not enter real sensitive data. Reminders work while the page is open.',s_keys:'Shortcuts: 1-9 navigate, N new task, M manager.',
w_t:'Welcome to Business Buddy',w_p:'A virtual manager that gathers your tasks and appointments in one place, reminds you, and handles repetitive work with rules you set.',w_1:'Add a task or an event.',w_2:'Ask the manager in plain words.',w_3:'Create an automation rule.',w_go:'Start',
saved:'Saved',bell:'Reminders',}};

Object.assign(L.ar,{n_mgr:'المدير الافتراضي',n_tasks:'العمل والمشاريع',n_clients:'العملاء',n_fin:'المالية',n_auto:'مركز الأتمتة',n_rep:'التقارير',tag:'مديرك الشخصي والتجاري',sep:'، ',
gm:'صباح الخير',ga:'طاب يومك',ge:'مساء الخير',k_pend:'مهام معلّقة',k_over:'متأخرة',k_week:'مواعيد الأسبوع',k_bal:'الرصيد',pri:'أولويات اليوم',fin_o:'نظرة مالية',act:'آخر النشاط',wk:'الإنتاجية الأسبوعية',wk_s:'مهام منجزة خلال 7 أيام',inc:'الدخل',exp:'المصروفات',bal:'الرصيد',outs:'فواتير مستحقة',prog:'منجز',ask_ph:'اسأل Buddy...',
ins_over:'لديك {n} مهام متأخرة. أقترح مراجعتها الآن.',ins_ev:'لديك {n} مواعيد هذا الأسبوع. أنا جاهز لترتيب الباقي.',ins_ok:'كل شيء منظم. جرّب أن تطلب مني جدولة موعد.',
m_role:'شريكك التنفيذي',quick:'إجراءات سريعة',preview:'معاينة قبل التنفيذ',pv_task:'مهمة جديدة',pv_event:'موعد جديد',pv_when:'الموعد',sug:'اقتراح أتمتة',sug_d:'نبّهني قبل المهام العاجلة بيوم',sug_b:'إعداد القاعدة',proj_none:'بدون مشروع',
newClient:'عميل جديد',cname:'الاسم',corg:'الجهة (اختياري)',cphone:'الهاتف أو البريد',cfu:'موعد المتابعة',fu_task:'مهمة متابعة',newRec:'سجل جديد',ftype:'النوع',ft_income:'دخل',ft_expense:'مصروف',ft_invoice:'فاتورة مستحقة',amt:'المبلغ',cat:'التصنيف',fdate:'التاريخ',pay:'تم الدفع',inv:'قيمة غير صالحة',
r_tbl:'جدول الأرقام',r_day:'اليوم',r_n:'المهام المنجزة',r_rate:'نسبة الإنجاز',
e_tasks_t:'لا مهام هنا',e_tasks:'أضف مهمتك الأولى أو اطلب من Buddy بجملة عادية.',e_ev_t:'لا مواعيد قادمة',e_ev:'جدول موعداً مع تذكير كي لا تنساه.',e_rule_t:'لا قواعد بعد',e_rule:'أنشئ قاعدة تنبّهك أو تنشئ المهام نيابة عنك.',e_act_t:'لا نشاط بعد',e_act:'ستظهر هنا آخر إجراءاتك.',e_cl_t:'لا عملاء بعد',e_cl:'أضف عميلك الأول لتتابعه في الوقت المناسب.',e_fin_t:'لا سجلات مالية',e_fin:'سجّل أول دخل أو مصروف لترى رصيدك.',e_chart_t:'لا بيانات بعد',e_chart:'أنجز مهمة ليظهر الرسم هنا.',
a_task:'أُضيفت مهمة: {k}',a_done:'أُنجزت: {k}',a_ev:'جُدول موعد: {k}',a_cl:'أُضيف عميل: {k}',a_fin:'سُجّل: {k}',
});
Object.assign(L.en,{n_mgr:'Virtual Manager',n_tasks:'Work & Projects',n_clients:'Clients',n_fin:'Finance',n_auto:'Automation Center',n_rep:'Reports',tag:'Your Personal & Business Manager',sep:', ',
gm:'Good morning',ga:'Good afternoon',ge:'Good evening',k_pend:'Pending tasks',k_over:'Overdue',k_week:'Events this week',k_bal:'Balance',pri:'Today\'s priorities',fin_o:'Financial overview',act:'Recent activity',wk:'Weekly productivity',wk_s:'Tasks completed in 7 days',inc:'Income',exp:'Expenses',bal:'Balance',outs:'Outstanding invoices',prog:'done',ask_ph:'Ask Buddy...',
ins_over:'You have {n} overdue tasks. I suggest reviewing them now.',ins_ev:'You have {n} events this week. I am ready to organize the rest.',ins_ok:'Everything is organized. Try asking me to schedule an event.',
m_role:'Your executive partner',quick:'Quick actions',preview:'Preview before I act',pv_task:'New task',pv_event:'New event',pv_when:'When',sug:'Automation suggestion',sug_d:'Alert me a day before urgent tasks',sug_b:'Set up the rule',proj_none:'No project',
newClient:'New client',cname:'Name',corg:'Organization (optional)',cphone:'Phone or email',cfu:'Follow-up date',fu_task:'Follow-up task',newRec:'New record',ftype:'Type',ft_income:'Income',ft_expense:'Expense',ft_invoice:'Outstanding invoice',amt:'Amount',cat:'Category',fdate:'Date',pay:'Mark paid',inv:'Invalid value or event time is in the past',
r_tbl:'Data table',r_day:'Day',r_n:'Tasks completed',r_rate:'Completion rate',
e_tasks_t:'No tasks here',e_tasks:'Add your first task or ask Buddy in plain words.',e_ev_t:'No upcoming events',e_ev:'Schedule an event with a reminder so you never miss it.',e_rule_t:'No rules yet',e_rule:'Create a rule that alerts you or creates tasks for you.',e_act_t:'No activity yet',e_act:'Your latest actions will appear here.',e_cl_t:'No clients yet',e_cl:'Add your first client to follow up on time.',e_fin_t:'No financial records',e_fin:'Record your first income or expense to see your balance.',e_chart_t:'No data yet',e_chart:'Complete a task and the chart will appear here.',
a_task:'Task added: {k}',a_done:'Completed: {k}',a_ev:'Event scheduled: {k}',a_cl:'Client added: {k}',a_fin:'Recorded: {k}',
});

Object.assign(L.ar,{s_theme:'المظهر',s_cvd:'وضع عمى الألوان',th_dark:'داكن',th_light:'فاتح',th_hc:'تباين عالي',sw:'معاينة ألوان الحالات',
cvd_off:'إيقاف',cvd_rg:'عمى الأحمر والأخضر',cvd_by:'عمى الأزرق والأصفر',cvd_mono:'عمى الألوان الكلي (رمادي)',
cvd_d_off:'الألوان الافتراضية.',cvd_d_rg:'يناسب البروتانوبيا والديوترانوبيا: أزرق وأصفر وأحمر فاتح بدل الأخضر والأحمر.',cvd_d_by:'يناسب التريتانوبيا: أخضر وأصفر وأحمر متباعدة.',cvd_d_mono:'تدرج رمادي كامل مع فروق في السطوع.',
s_keys:'الاختصارات: 1 إلى 9 للتنقل، N مهمة جديدة، M المدير، R قراءة صوتية، S إيقاف القراءة، T المظهر، V وضع عمى الألوان.',no_voice:'لا يوجد صوت عربي في جهازك، فقد تُقرأ الصفحة بصوت آخر.',stopped:'تم إيقاف القراءة'});
Object.assign(L.en,{s_theme:'Appearance',s_cvd:'Color-blind mode',th_dark:'Dark',th_light:'Light',th_hc:'High contrast',sw:'Status color preview',
cvd_off:'Off',cvd_rg:'Red-green color blindness',cvd_by:'Blue-yellow color blindness',cvd_mono:'Total color blindness (gray)',
cvd_d_off:'Default colors.',cvd_d_rg:'For protanopia and deuteranopia: blue, yellow and light red instead of green and red.',cvd_d_by:'For tritanopia: well-separated green, yellow and red.',cvd_d_mono:'Full grayscale with lightness differences.',
s_keys:'Shortcuts: 1-9 navigate, N new task, M manager, R read aloud, S stop reading, T appearance, V color-blind mode.',no_voice:'No Arabic voice is installed on your device, so another voice may read the page.',stopped:'Reading stopped'});

/* ===== 2. الحالة والتخزين | State ===== */
const KEY='bb.v1',TYPES=['personal','student','freelancer','business'];
const load=()=>{const base={profile:{name:'',type:'freelancer',lang:'ar',theme:'dark',size:17,cvd:'off',welcomed:false},tasks:[],events:[],rules:[],clients:[],fin:[],notes:[],log:[],fired:[],ran:[]};
  try{const s=JSON.parse(localStorage.getItem(KEY)||'{}');const pr={...base.profile,...s.profile};if(pr.cvd===true)pr.cvd='rg';if(!pr.cvd)pr.cvd='off';if(!['dark','light','hc'].includes(pr.theme))pr.theme='dark';return{...base,...s,profile:pr}}catch{return base}};
let S=load();['tasks','events','rules','clients','fin'].forEach(k=>S[k]=S[k].filter(x=>!x.sample)); // حذف بيانات تجريبية قديمة محفوظة في المتصفح
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const P=()=>S.profile,ui={view:'dash',filter:'all'};let dirty=false,chat=[],pending=null,prop=null,lastFocus=null;
const t=(k,p={})=>(L[P().lang][k]??L.en[k]??k).replace(/\{(\w+)\}/g,(_,x)=>p[x]??'');
const $=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,9),pad=n=>String(n).padStart(2,'0');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== 3. التواريخ | Dates ===== */
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d},today=()=>ymd(new Date());
const dayDiff=s=>Math.round((new Date(s+'T00:00')-new Date(today()+'T00:00'))/864e5),loc=()=>P().lang==='ar'?'ar-OM':'en-GB';
const fmtDate=s=>new Date(s+'T00:00').toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
const fmtTime=i=>new Date(i).toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit'});
const taskState=k=>{const d=dayDiff(k.due);return k.done?'done':d<0?'overdue':d===0?'today':d<=2?'soon':'open'};
const upcoming=()=>S.events.filter(e=>{const ts=new Date(e.start).getTime();return Number.isFinite(ts)&&ts>Date.now()}).sort((a,b)=>a.start.localeCompare(b.start));

/* ===== 4. المنطق | Business logic ===== */
function addTask(o,quiet){const k={id:uid(),title:o.title,due:o.due,priority:o.priority||'medium',project:o.project||'',done:false,sample:o.sample};S.tasks.push(k);if(!quiet){runRules('taskAdd',k);runRules('soon',k)}if(!quiet&&!o.sample)logAct('a_task',{k:k.title});save();return k}
function addEvent(o){const e={id:uid(),title:o.title,start:o.start,lead:+o.lead,notes:o.notes||'',sample:o.sample};S.events.push(e);runRules('evAdd',e);if(!o.sample)logAct('a_ev',{k:e.title});save();return e}
function logAct(k,v,rule){S.log=[{at:Date.now(),k,v,text:rule?k:'',rule},...S.log].slice(0,40)}
const msg=n=>n.k==='ruleN'?t('ruleN',{r:n.v.r,m:t(n.v.mk,{k:n.v.k})}):n.k==='rem'?t('rem',{e:n.v.e,t:fmtTime(n.v.start)}):n.k?t(n.k,n.v):n.text;
const logMsg=l=>l.rule?l.text:l.k?t(l.k,l.v):l.text;
function addClient(o){const c={id:uid(),name:o.name,org:o.org||'',contact:o.contact||'',next:o.next||'',sample:o.sample};S.clients.push(c);if(!o.sample)logAct('a_cl',{k:c.name});save();return c}
function addFin(o){const r={id:uid(),type:o.type,amount:+o.amount,cat:o.cat||'',desc:o.desc||'',date:o.date,sample:o.sample};S.fin.push(r);if(!o.sample)logAct('a_fin',{k:r.desc||r.cat});save();return r}
function notify(k,v){const n={id:uid(),k,v};S.notes.unshift(n);S.notes=S.notes.slice(0,30);dirty=true;save();toast(msg(n));bell()}
function toast(x){const el=document.createElement('div');el.className='toast';el.innerHTML=ico('bell')+'<span>'+esc(x)+'</span>';$('#toasts').append(el);setTimeout(()=>el.remove(),7000)}
const TRIG={soon:'tr_soon',taskAdd:'tr_add',evAdd:'tr_ev'};
const rulePv=r=>t('r_prev',{t:t(TRIG[r.trigger])+(r.trigger==='soon'?` (${r.days||1})`:''),c:t('c_'+r.cond),a:t('a_'+r.action)});
function runRules(trig,item){ // محرك القواعد: عندما، وإذا، إذن
  S.rules.filter(r=>r.on&&r.trigger===trig).forEach(r=>{
    const key=r.id+':'+item.id;
    if(S.ran.includes(key)||(r.cond==='high'&&item.priority&&item.priority!=='high'))return;
    if(trig==='soon'&&!(dayDiff(item.due)>=0&&dayDiff(item.due)<=+r.days))return;
    S.ran.push(key);
    if(r.action==='task')addTask({title:t('fu',{k:item.title}),due:ymd(addDays(1))},true);
    else notify('ruleN',{r:r.name,mk:trig==='soon'?'due_msg':'ran',k:item.title});
    logAct(`${r.name}: ${item.title}`,null,1);save();
  });}
function tick(){const now=Date.now();
  S.events.forEach(e=>{const st=new Date(e.start).getTime(),k=`${e.id}:${e.lead}:${e.start}`;
    if(now>=st-e.lead*6e4&&now<st&&!S.fired.includes(k)){S.fired.push(k);notify('rem',{e:e.title,start:e.start})}});
  S.tasks.filter(k=>!k.done).forEach(k=>runRules('soon',k));save();
  if(dirty&&ui.view==='dash'&&!$('dialog[open]')){dirty=false;render()}}
function briefing(){const open=S.tasks.filter(k=>!k.done),a=open.filter(k=>dayDiff(k.due)===0).length,b=open.filter(k=>dayDiff(k.due)<0).length,ev=upcoming(),c=ev.filter(e=>e.start.startsWith(today())).length,n=ev[0];
  return t('b',{hi:t('hi',{n:P().name?' '+P().name:''}),a,b,c,next:n?t('b_next',{e:n.title,d:fmtDate(n.start.slice(0,10)),t:fmtTime(n.start)}):'',calm:b?'':t('b_calm')})}

/* ===== 5. المدير الافتراضي (نوايا محددة) | Command parser ===== */
const TIME=/(\d{1,2}):(\d{2})\s*(am|pm|ص|م)?|(\d{1,2})\s*(am|pm|ص|م)(?=\s|$)/i;
const digits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function parseTime(s){
  s=digits(String(s??'').trim());
  const m=s.match(TIME);
  if(!m){
    if(!/^\\d{1,2}$/.test(s))return null;
    const h=+s;
    return h>=0&&h<=23?`${pad(h)}:00`:null;
  }
  let h=+(m[1]??m[4]),minute=+(m[2]??0);
  const ap=(m[3]??m[5]??'').toLowerCase();
  if(minute<0||minute>59)return null;
  if(ap){
    if(h<1||h>12)return null;
    if(/pm|م/.test(ap)&&h<12)h+=12;
    if(/am|ص/.test(ap)&&h===12)h=0;
  }else if(h<0||h>23)return null;
  return `${pad(h)}:${pad(minute)}`;
}
function parse(raw){const s=digits(raw).trim();
  if(/briefing|summary|إيجاز|ملخص/i.test(s))return{kind:'brief'};
  if(/overdue|متأخر/i.test(s))return{kind:'over'};
  const date=/tomorrow|غدا|غداً|بكرة/i.test(s)?ymd(addDays(1)):/today|اليوم/i.test(s)?today():today();
  const title=s.replace(TIME,' ').replace(/add task|schedule|meeting|appointment|task|tomorrow|today|urgent|high|أضف مهمة|أضف|مهمة|موعد|اجتماع|غداً|غدا|بكرة|اليوم|عاجل/gi,' ').replace(/\s+/g,' ').trim();
  if(!title)return{kind:'?'};
  if(/meeting|appointment|schedule|موعد|اجتماع/i.test(s))return{kind:'event',title,date,time:parseTime(s)};
  if(/task|مهمة|add|أضف/i.test(s))return{kind:'task',title,due:date,priority:/urgent|high|عاجل/i.test(s)?'high':'medium'};
  return{kind:'?'}}
const propText=p=>p.kind==='task'?t('p_task',{k:p.title,d:fmtDate(p.due),p:t(p.priority)}):t('p_event',{k:p.title,d:fmtDate(p.date),tm:p.time});
function ask(raw){chat.push({w:'cu',x:raw});
  if(pending){const tm=parseTime(raw);if(tm){prop={...pending,time:tm};pending=null;chat.push({w:'cb',x:propText(prop)})}else chat.push({w:'cb',x:t('m_time')})}
  else{const p=parse(raw);
    if(p.kind==='brief')chat.push({w:'cb',x:briefing()});
    else if(p.kind==='over'){const l=S.tasks.filter(k=>taskState(k)==='overdue').map(k=>k.title).join('، ');chat.push({w:'cb',x:l?t('m_over',{l}):t('m_none')})}
    else if(p.kind==='event'&&!p.time){pending=p;chat.push({w:'cb',x:t('m_time')})}
    else if(p.kind==='?')chat.push({w:'cb',x:t('m_unk')});
    else{prop=p;chat.push({w:'cb',x:propText(p)})}}
  render();$('#mi')?.focus()}

/* ===== 6. مكونات الواجهة | UI components ===== */
const ICON={done:'✓',overdue:'✕',today:'●',soon:'⚠',open:'○',high:'▲',medium:'■',low:'▽',income:'＋',expense:'－',invoice:'◔'};
const badge=(k,x)=>`<span class="b ${k}"><span aria-hidden="true">${ICON[k]}</span> ${esc(x)}</span>`;
const row=(main,sub,bd,acts)=>`<li class="row"><div class="rm"><strong>${main}</strong>${sub?`<small>${sub}</small>`:''}</div><div class="rb">${bd}</div><div class="ra">${acts}</div></li>`;
const btn=(a,id,x)=>`<button class="btn" data-act="${a}" data-id="${id}">${x}</button>`;
const mini=k=>{const s=taskState(k);return row(esc(k.title),fmtDate(k.due),badge(s,t('s_'+s))+badge(k.priority,t(k.priority)),'')};
const taskRow=k=>{const s=taskState(k);return row(`<span class="${k.done?'dn':''}">${esc(k.title)}</span>`,(k.project?esc(k.project)+' · ':'')+fmtDate(k.due),badge(s,t('s_'+s))+badge(k.priority,t(k.priority)),btn('tg',k.id,t(k.done?'reopen':'finish'))+btn('et',k.id,t('edit'))+btn('dt',k.id,t('del')))};
const evRow=(e,full)=>row(esc(e.title),`${fmtDate(e.start.slice(0,10))} · ${fmtTime(e.start)} · ${t('lead')}: ${t('l'+e.lead)}`,'',full?btn('ee',e.id,t('edit'))+btn('de',e.id,t('del')):'');
function formDialog({title,fields,values={},preview,onSave}){const d=$('#dlg');lastFocus=document.activeElement;d.className='';
  d.innerHTML=`<form novalidate><h2 id="dlgt">${esc(title)}</h2>${fields.map(f=>`<label>${t(f.l)}${f.sel?`<select name="${f.k}">${f.sel.map(([v,l])=>`<option value="${v}">${t(l)}</option>`).join('')}</select>`:`<input name="${f.k}" type="${f.type||'text'}"${f.type==='number'?` min="${f.min??0}" max="${f.max??1e9}" step="any"`:''}>`}<span class="err" role="alert"></span></label>`).join('')}${preview?'<p class="lbl" id="pv" aria-live="polite"></p>':''}<div class="acts"><button class="btn pri">${t('save')}</button><button type="button" class="btn" data-act="x">${t('cancel')}</button></div></form>`;
  const f=d.querySelector('form'),get=()=>Object.fromEntries(new FormData(f));
  fields.forEach(x=>{f.elements[x.k].value=values[x.k]??x.def??''});
  const pv=()=>{if(preview)$('#pv').textContent=preview(get())};pv();f.oninput=pv;
  if(f.elements.trigger&&f.elements.cond){
    const syncRuleCondition=()=>{const high=f.elements.cond.querySelector('option[value="high"]');if(f.elements.trigger.value==='evAdd'){f.elements.cond.value='any';if(high)high.disabled=true}else if(high)high.disabled=false;pv()};
    f.elements.trigger.addEventListener('change',syncRuleCondition);syncRuleCondition();
  }
  f.onsubmit=e=>{e.preventDefault();let bad=null;
    fields.forEach(x=>{const el=f.elements[x.k],miss=(x.req&&!el.value.trim())||(x.type==='number'&&el.value!==''&&(+el.value<(x.min??0)||+el.value>(x.max??1e9)));el.parentElement.querySelector('.err').textContent=miss?t(el.value.trim()?'inv':'req'):'';el.setAttribute('aria-invalid',!!miss);if(miss&&!bad)bad=el});
    if(bad)return bad.focus();onSave(get());d.close();render();toast(t('saved'))};
  d.showModal()}
const TF=[{k:'title',l:'title',req:1},{k:'due',l:'due',type:'date',req:1,def:today()},{k:'priority',l:'prio',sel:[['high','high'],['medium','medium'],['low','low']],def:'medium'},{k:'project',l:'proj'}];
const EF=[{k:'title',l:'title',req:1},{k:'start',l:'start',type:'datetime-local',req:1},{k:'lead',l:'lead',sel:[[0,'l0'],[30,'l30'],[60,'l60'],[1440,'l1440']],def:60},{k:'notes',l:'notes'}];
const RF=[{k:'name',l:'r_name',req:1},{k:'trigger',l:'r_trig',sel:[['soon','tr_soon'],['taskAdd','tr_add'],['evAdd','tr_ev']]},{k:'days',l:'r_days',type:'number',def:1,min:1,max:30},{k:'cond',l:'r_cond',sel:[['any','c_any'],['high','c_high']]},{k:'action',l:'r_act',sel:[['notify','a_notify'],['task','a_task']]}];
const sure=(b,fn)=>{if(b.dataset.sure)fn();else{b.dataset.sure=1;b.textContent=t('sure')}};

/* ===== 7. المكونات والصفحات | Components and views ===== */
const IC={dash:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
mgr:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
tasks:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
clients:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M18 14.5a5 5 0 013.5 5"/>',
fin:'<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
auto:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
rep:'<path d="M4 20V4M4 20h16"/><rect x="8" y="11" width="3" height="6" rx=".8"/><rect x="13.5" y="7" width="3" height="10" rx=".8"/>',
set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
theme:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 010 16z" fill="currentColor"/>',bell:'<path d="M6 17v-6a6 6 0 1112 0v6l1.5 2h-15z"/><path d="M10 21h4"/>',send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'};
const ico=n=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const money=n=>n.toLocaleString(loc(),{style:'currency',currency:'OMR'});
const finSum=()=>{const f=x=>S.fin.filter(r=>r.type===x).reduce((s,r)=>s+r.amount,0);return{inc:f('income'),exp:f('expense'),out:f('invoice')}};
const initials=n=>(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const av=n=>`<span class="av sm" aria-hidden="true">${esc(initials(n))}</span>`;
const empty=(i,k,a='')=>`<div class="empty"><span class="ei">${ico(i)}</span><b>${t('e_'+k+'_t')}</b><p>${t('e_'+k)}</p>${a}</div>`;
const ib=(a,id,i,l)=>`<button class="btn ib" data-act="${a}" data-id="${id}" aria-label="${esc(l)}" title="${esc(l)}">${ico(i)}</button>`;
const kpi=(i,l,v,bad)=>`<div class="card kpi${bad?' bad':''}"><span class="ki">${ico(i)}</span><small>${l}</small><b class="num${String(v).length>7?' sm':''}">${v}</b></div>`;
const weekData=()=>Array.from({length:7},(_,i)=>{const d=ymd(addDays(i-6));return{d,n:S.tasks.filter(k=>k.doneAt&&ymd(new Date(k.doneAt))===d).length,l:new Date(d+'T00:00').toLocaleDateString(loc(),{weekday:'short'})}});
const barChart=(data,h=140)=>{const w=data.length*52,max=Math.max(1,...data.map(x=>x.n));
  return `<svg class="chart" viewBox="0 0 ${w} ${h+30}" role="img" aria-label="${esc(t('wk_s')+': '+data.map(x=>x.l+' '+x.n).join('، '))}">${[0,.5,1].map(f=>`<line x1="0" x2="${w}" y1="${h-h*f}" y2="${h-h*f}" class="gl"/>`).join('')}${data.map((x,i)=>{const bh=Math.max(x.n?10:3,x.n/max*(h-20)),cx=i*52+26;return `<rect x="${cx-16}" y="${h-bh}" width="32" height="${bh}" rx="8" fill="${i===data.length-1?'var(--cy)':'url(#gg)'}" opacity="${x.n?1:.3}"/><text x="${cx}" y="${h-bh-6}" text-anchor="middle" class="v">${x.n||''}</text><text x="${cx}" y="${h+20}" text-anchor="middle">${x.l}</text>`}).join('')}</svg>`};
const ring=pct=>`<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="${pct}% ${t('prog')}"><circle cx="50" cy="50" r="42" class="rt"/><circle cx="50" cy="50" r="42" class="rp" stroke-dasharray="${pct*2.64} 264" transform="rotate(-90 50 50)"/><text x="50" y="50" text-anchor="middle" dy=".35em">${pct}%</text></svg>`;
const actList=n=>S.log.slice(0,n).map(l=>`<li class="act"><span class="dot"></span><div>${esc(logMsg(l))}<small>${new Date(l.at).toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit'})}</small></div></li>`).join('');
const previewCard=p=>`<div class="pvc" role="group" aria-label="${t('preview')}"><b>${ico(p.kind==='task'?'tasks':'cal')} ${t(p.kind==='task'?'pv_task':'pv_event')}</b><dl><dt>${t('title')}</dt><dd>${esc(p.title)}</dd><dt>${t(p.kind==='task'?'due':'pv_when')}</dt><dd>${p.kind==='task'?fmtDate(p.due):fmtDate(p.date)+' · '+esc(p.time)}</dd>${p.kind==='task'?`<dt>${t('prio')}</dt><dd>${t(p.priority)}</dd>`:`<dt>${t('lead')}</dt><dd>${t('l60')}</dd>`}</dl><div class="acts"><button class="btn pri" data-act="cf">${t('m_conf')}</button><button class="btn" data-act="xf">${t('cancel')}</button></div></div>`;
const CF=[{k:'name',l:'cname',req:1},{k:'org',l:'corg'},{k:'contact',l:'cphone'},{k:'next',l:'cfu',type:'date'}];
const FF=[{k:'type',l:'ftype',sel:[['income','ft_income'],['expense','ft_expense'],['invoice','ft_invoice']]},{k:'amount',l:'amt',type:'number',req:1,min:0.001},{k:'desc',l:'title',req:1},{k:'cat',l:'cat'},{k:'date',l:'fdate',type:'date',req:1,def:today()}];
const V={
dash(){const p=P(),hr=new Date().getHours(),open=S.tasks.filter(k=>!k.done),over=open.filter(k=>taskState(k)==='overdue').length,
  pri=open.filter(k=>['overdue','today'].includes(taskState(k))||k.priority==='high').sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5),
  wk=upcoming().filter(e=>dayDiff(e.start.slice(0,10))<7),f=finSum(),bal=f.inc-f.exp,share=f.inc+f.exp?Math.round(f.inc/(f.inc+f.exp)*100):0,
  pct=S.tasks.length?Math.round(S.tasks.filter(k=>k.done).length/S.tasks.length*100):0,ins=over?t('ins_over',{n:over}):wk.length?t('ins_ev',{n:wk.length}):t('ins_ok');
  return `<div class="g">
  <section class="card hero c8"><div><h2>${t(hr<12?'gm':hr<18?'ga':'ge')}${p.name?t('sep')+esc(p.name):''}</h2><p class="big">${esc(briefing())}</p><div class="acts"><button class="btn pri" data-act="nt">+ ${t('newTask')}</button><button class="btn" data-act="ne">+ ${t('newEvent')}</button><button class="btn" data-act="read">${t('read')}</button></div></div>${ring(pct)}</section>
  <section class="card assist c4 r2" aria-label="Buddy"><div class="ah"><span class="orb" aria-hidden="true"></span><div><b>Buddy</b><small>${t('m_role')}</small></div></div><p class="bub">${esc(ins)}</p>
   <div class="chips">${[1,3,4].map(i=>`<button class="btn chip" data-act="chipgo" data-q="${esc(t('sg'+i))}">${esc(t('sg'+i))}</button>`).join('')}</div>
   <div class="qgrid">${[['nt','tasks','newTask'],['ne','cal','newEvent'],['nc','clients','newClient'],['nf','fin','newRec']].map(([a,i,k])=>`<button class="btn" data-act="${a}">${ico(i)}<span>${t(k)}</span></button>`).join('')}</div>
   <form id="df" class="ask"><label class="sr" for="di">${t('m_lbl')}</label><input id="di" autocomplete="off" placeholder="${esc(t('ask_ph'))}"><button class="btn pri ib" aria-label="${t('m_send')}">${ico('send')}</button></form></section>
  <div class="kpis c8">${kpi('tasks',t('k_pend'),open.length)}${kpi('alert',t('k_over'),over,over>0)}${kpi('cal',t('k_week'),wk.length)}${kpi('fin',t('k_bal'),money(bal))}</div>
  <section class="card c4 pri"><h2>${t('pri')}</h2><ul class="l">${pri.map(k=>{const s=taskState(k);return row(esc(k.title),fmtDate(k.due),badge(s,t('s_'+s))+ib('tg',k.id,'check',t('finish')),'')}).join('')||empty('tasks','tasks')}</ul></section>
  <section class="card c4 upc"><h2>${t('upc')}</h2><ul class="l">${wk.slice(0,4).map(e=>evRow(e)).join('')||empty('cal','ev',`<button class="btn" data-act="ne">+ ${t('newEvent')}</button>`)}</ul></section>
  <section class="card c4 finc"><h2>${t('fin_o')}</h2>${S.fin.length?`<small class="lbl">${t('bal')}</small><div class="num">${money(bal)}</div><div class="split" role="img" aria-label="${t('inc')} ${share}%"><i style="width:${share}%"></i></div><dl class="kv"><dt>${t('inc')}</dt><dd>${money(f.inc)}</dd><dt>${t('exp')}</dt><dd>${money(f.exp)}</dd><dt>${t('outs')}</dt><dd>${money(f.out)}</dd></dl>`:empty('fin','fin')}</section>
  <section class="card c8"><h2>${t('wk')}<small>${t('wk_s')}</small></h2>${S.tasks.some(k=>k.doneAt)?barChart(weekData()):empty('rep','chart')}</section>
  <section class="card c4 actc"><h2>${t('act')}</h2>${S.notes.slice(0,3).map(n=>`<div class="nt">${ico('bell')}<span>${esc(msg(n))}</span></div>`).join('')}${S.notes.length?`<button class="btn" data-act="clr">${t('clearN')}</button>`:''}<ul class="l">${actList(5)||(S.notes.length?'':empty('rep','act'))}</ul></section></div>`},
mgr(){if(!chat.length)chat.push({w:'cb',x:t('m_hi')});
  return `<div class="mgrg"><section class="card assist"><div class="ah"><span class="orb" aria-hidden="true"></span><div><b>Buddy</b><small>${t('m_role')}</small></div></div>
  <ol class="chat" aria-live="polite">${chat.map(c=>`<li class="${c.w}">${esc(c.x)}</li>`).join('')}</ol>${prop?previewCard(prop):''}
  <form id="mf" class="ask"><label class="sr" for="mi">${t('m_lbl')}</label><input id="mi" autocomplete="off" placeholder="${esc(t('m_ph'))}"><button class="btn pri ib" aria-label="${t('m_send')}">${ico('send')}</button></form></section>
  <div class="stack"><section class="card"><h2>${t('quick')}</h2><div class="qa"><button class="btn" data-act="nt">+ ${t('newTask')}</button><button class="btn" data-act="ne">+ ${t('newEvent')}</button></div></section>
  <section class="card"><h2>${t('m_sugg')}</h2><div class="chips">${[1,2,3,4].map(i=>`<button class="btn chip" data-act="chip" data-q="${esc(t('sg'+i))}">${esc(t('sg'+i))}</button>`).join('')}</div></section>
  ${S.rules.some(r=>r.trigger==='soon')?'':`<section class="card sug"><h2>${ico('auto')} ${t('sug')}</h2><p class="lbl">${t('sug_d')}</p><button class="btn pri" data-act="sugr">${t('sug_b')}</button></section>`}</div></div>`},
tasks(){const F={all:()=>1,open:k=>!k.done,done:k=>k.done,overdue:k=>taskState(k)==='overdue',high:k=>!k.done&&k.priority==='high'},g={};
  S.tasks.filter(F[ui.filter]).sort((a,b)=>a.due.localeCompare(b.due)).forEach(k=>(g[k.project||'']??=[]).push(k));
  return `<div class="acts"><button class="btn pri" data-act="nt">+ ${t('newTask')}</button><label class="inl">${t('filter')} <select data-flt>${Object.keys(F).map(x=>`<option value="${x}"${x===ui.filter?' selected':''}>${t('f_'+x)}</option>`).join('')}</select></label></div>
  <div class="stack">${Object.entries(g).map(([n,l])=>{const all=S.tasks.filter(k=>(k.project||'')===n),d=all.filter(k=>k.done).length,pc=Math.round(d/all.length*100);
   return `<section class="card"><div class="gh"><h2>${esc(n)||t('proj_none')}</h2><span>${d}/${all.length}</span></div><div class="bar" role="img" aria-label="${pc}% ${t('prog')}"><i style="width:${pc}%"></i></div><ul class="l">${l.map(taskRow).join('')}</ul></section>`}).join('')||`<section class="card">${empty('tasks','tasks')}</section>`}</div>`},
cal(){const days={};upcoming().forEach(e=>(days[e.start.slice(0,10)]??=[]).push(e));
  const strip=Array.from({length:7},(_,i)=>{const d=ymd(addDays(i)),n=S.events.filter(e=>e.start.startsWith(d)).length;return `<div class="day${i?'':' now'}" role="group" aria-label="${fmtDate(d)}: ${n}"><small>${new Date(d+'T00:00').toLocaleDateString(loc(),{weekday:'short'})}</small><b>${d.slice(8)}</b><span>${n?'● '+n:'&nbsp;'}</span></div>`}).join('');
  return `<div class="strip">${strip}</div><div class="acts"><button class="btn pri" data-act="ne">+ ${t('newEvent')}</button></div><div class="stack">${Object.entries(days).map(([d,l])=>`<section class="card"><h2>${fmtDate(d)}</h2><ul class="l">${l.map(e=>evRow(e,1)).join('')}</ul></section>`).join('')||`<section class="card">${empty('cal','ev')}</section>`}</div>`},
clients(){return `<div class="acts"><button class="btn pri" data-act="nc">+ ${t('newClient')}</button></div><section class="card"><ul class="l">${S.clients.map(c=>{const s=c.next?taskState({due:c.next}):'';
  return row(av(c.name)+esc(c.name),[c.org,c.contact].filter(Boolean).map(esc).join(' · '),c.next?badge(s,fmtDate(c.next)):'',btn('cft',c.id,t('fu_task'))+btn('ec',c.id,t('edit'))+btn('dc',c.id,t('del')))}).join('')||empty('clients','cl')}</ul></section>`},
fin(){const f=finSum();return `<div class="acts"><button class="btn pri" data-act="nf">+ ${t('newRec')}</button></div><div class="fg">${kpi('fin',t('inc'),money(f.inc))}${kpi('alert',t('exp'),money(f.exp))}${kpi('rep',t('bal'),money(f.inc-f.exp))}${kpi('cal',t('outs'),money(f.out))}</div>
  <section class="card"><ul class="l">${[...S.fin].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>row(esc(r.desc||r.cat),(r.cat?esc(r.cat)+' · ':'')+fmtDate(r.date),badge(r.type,t('ft_'+r.type))+`<strong>${money(r.amount)}</strong>`,(r.type==='invoice'?btn('pay',r.id,t('pay')):'')+btn('ef',r.id,t('edit'))+btn('df2',r.id,t('del')))).join('')||empty('fin','fin')}</ul></section>`},
auto(){return `<p class="lbl">${t('auto_p')}</p><div class="acts"><button class="btn pri" data-act="nr">+ ${t('newRule')}</button></div><div class="stack"><section class="card"><ul class="l">${S.rules.map(r=>row(esc(r.name),esc(rulePv(r)),'',`<button class="btn" data-act="tr" data-id="${r.id}" aria-pressed="${r.on}">${t(r.on?'on':'off')}</button>${btn('er',r.id,t('edit'))}${btn('dr',r.id,t('del'))}`)).join('')||empty('auto','rule')}</ul></section>
  <section class="card"><h2>${t('log')}</h2><ul class="l">${S.log.filter(l=>l.rule).slice(0,8).map(l=>row(esc(logMsg(l)),new Date(l.at).toLocaleString(loc()),badge('done',t('ok')),'')).join('')||empty('rep','act')}</ul></section></div>`},
rep(){const w=weekData(),tot=w.reduce((s,x)=>s+x.n,0),pc=S.tasks.length?Math.round(S.tasks.filter(k=>k.done).length/S.tasks.length*100):0,f=finSum();
  return `<div class="fg">${kpi('check',t('r_n'),tot)}${kpi('tasks',t('r_rate'),pc+'%')}${kpi('alert',t('k_over'),S.tasks.filter(k=>taskState(k)==='overdue').length)}${kpi('fin',t('outs'),money(f.out))}</div>
  <section class="card"><h2>${t('wk')}<small>${t('wk_s')}</small></h2>${tot?barChart(w,180):empty('rep','chart')}</section>
  <section class="card" style="margin-top:1rem"><h2>${t('r_tbl')}</h2><table class="kv" style="width:100%"><caption class="sr">${t('wk_s')}</caption><thead><tr><th scope="col" style="text-align:start">${t('r_day')}</th><th scope="col" style="text-align:end">${t('r_n')}</th></tr></thead><tbody>${w.map(x=>`<tr><td>${fmtDate(x.d)}</td><td style="text-align:end"><b>${x.n}</b></td></tr>`).join('')}</tbody></table></section>`},
set(){const p=P();return `<section class="card"><label>${t('s_name')}<input data-set="name" value="${esc(p.name)}" autocomplete="off"></label>
  <label>${t('s_type')}<select data-set="type">${TYPES.map(x=>`<option value="${x}"${x===p.type?' selected':''}>${t('ty_'+x)}</option>`).join('')}</select></label>
  <label>${t('s_lang')}<select data-set="lang"><option value="ar"${p.lang==='ar'?' selected':''}>العربية</option><option value="en"${p.lang==='en'?' selected':''}>English</option></select></label>
  <label>${t('s_size')}<input type="range" min="14" max="26" value="${p.size}" data-set="size"></label>
  <label>${t('s_theme')}<select data-set="theme">${['dark','light','hc'].map(x=>`<option value="${x}"${x===p.theme?' selected':''}>${t('th_'+x)}</option>`).join('')}</select></label>
  <label>${t('s_cvd')}<select data-set="cvd" aria-describedby="cvdd">${['off','rg','by','mono'].map(x=>`<option value="${x}"${x===p.cvd?' selected':''}>${t('cvd_'+x)}</option>`).join('')}</select></label>
  <p class="lbl" id="cvdd">${t('cvd_d_'+p.cvd)}</p><p class="lbl">${t('sw')}</p><div class="acts">${badge('done',t('s_done'))}${badge('soon',t('s_soon'))}${badge('overdue',t('s_overdue'))}${badge('high',t('high'))}${badge('low',t('low'))}</div>
  <div class="acts"><button class="btn" data-act="wl">${t('s_welcome')}</button><button class="btn" data-act="rs">${t('s_reset')}</button></div><p class="lbl">${t('s_priv')}</p><p class="lbl">${t('s_keys')}</p></section>`}};

/* ===== 8. الإطار والأحداث | Shell and events ===== */
const NAV=['dash','mgr','tasks','cal','clients','fin','auto','rep','set'];
function bell(){$('#bl').innerHTML=ico('bell')+`<span id="bn">${S.notes.length}</span>`;$('#bl').setAttribute('aria-label',`${t('bell')}: ${S.notes.length}`)}
function chrome(){const p=P(),r=document.documentElement;r.lang=p.lang;r.dir=p.lang==='ar'?'rtl':'ltr';r.dataset.theme=p.theme;p.cvd&&p.cvd!=='off'?r.dataset.cvd=p.cvd:delete r.dataset.cvd;r.style.fontSize=p.size+'px';
  document.title='Business Buddy | '+t('app');$('#tg').textContent=t('tag');
  $('#nav').innerHTML=NAV.map(v=>`<button data-act="nav" data-id="${v}"${ui.view===v?' aria-current="page"':''}>${ico(v)}<span>${t('n_'+v)}</span></button>`).join('');
  $('#me').innerHTML=`<span class="av" aria-hidden="true">${esc(initials(p.name||'B'))}</span><div><b>${esc(p.name||'Business Buddy')}</b><small>${t('ty_'+p.type)}</small></div>`;
  const lg=$('[data-act=lang]');lg.textContent=p.lang==='ar'?'EN':'عربي';lg.lang=p.lang==='ar'?'en':'ar';lg.setAttribute('aria-label',p.lang==='ar'?'English':'العربية');
  $('#help').setAttribute('aria-label',p.lang==='ar'?'مركز المساعدة':'Help Center');$('#helptxt').textContent=p.lang==='ar'?'مساعدة':'Help';$('#readtxt').textContent=p.lang==='ar'?'استمع للصفحة':'Read aloud';$('#readPage').setAttribute('aria-label',p.lang==='ar'?'اقرأ محتوى الصفحة صوتياً':'Read page content aloud');$('#stopRead').setAttribute('aria-label',p.lang==='ar'?'إيقاف القراءة الصوتية':'Stop reading aloud');$('#th').innerHTML=ico('theme');$('#th').setAttribute('aria-label',t('s_theme')+': '+t('th_'+p.theme));$('#cv').setAttribute('aria-label',t('s_cvd')+': '+t('cvd_'+p.cvd));$('#cv').title=t('s_cvd')+': '+t('cvd_'+p.cvd);$('#sm').setAttribute('aria-label',t('s_size')+' −');$('#bg').setAttribute('aria-label',t('s_size')+' +');bell()}
function render(){$('#h').textContent=t('n_'+ui.view);$('#sub').textContent=new Date().toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'});$('#main').innerHTML=V[ui.view]();document.title='Business Buddy | '+t('n_'+ui.view)}
function go(v){if('speechSynthesis'in window)speechSynthesis.cancel();ui.view=v;chrome();render();$('#h').focus();if(v==='mgr')$('#mi').focus()}
function welcome(){const p=P(),d=$('#dlg'),keep=$('#dlg [name=name]')?.value??p.name;lastFocus=document.activeElement;d.className='w';
  d.innerHTML=`<form><h2 id="dlgt">${t('w_t')}</h2><p>${t('w_p')}</p><ol><li>${t('w_1')}</li><li>${t('w_2')}</li><li>${t('w_3')}</li></ol><button type="button" class="btn" data-act="lang">${p.lang==='ar'?'English':'العربية'}</button>
  <label>${t('s_name')}<input name="name" value="${esc(keep)}" autocomplete="off"></label><fieldset><legend>${t('s_type')}</legend>${TYPES.map(x=>`<label class="rd"><input type="radio" name="type" value="${x}"${x===p.type?' checked':''}> ${t('ty_'+x)}</label>`).join('')}</fieldset>
  <div class="acts"><button class="btn pri">${t('w_go')}</button></div></form>`;
  d.querySelector('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);p.name=f.get('name').trim();p.type=f.get('type');
    p.welcomed=true;save();d.close();render();tick();startGuide()};
  if(!d.open)d.showModal()}
let guideStep=0;
function guideContent(){const ar=P().lang==='ar';return ar?[
 {i:'👋',h:'مرحباً بك في Business Buddy',p:'خلّنا نأخذ جولة سريعة لتتعرف على مديرك الافتراضي وكيف ينظم عملك.',tip:'يمكنك تخطي الجولة والرجوع إليها من زر Help في أي وقت.'},
 {i:'📊',h:'لوحة التحكم',p:'ابدأ من الرئيسية لمشاهدة ملخص مهامك، مواعيدك، أولويات اليوم، ونظرتك المالية.',tip:'أضف بياناتك من الأقسام المختلفة لتظهر هنا.'},
 {i:'🤖',h:'المدير الافتراضي Buddy',p:'اكتب طلبك بلغة طبيعية، مثل: «أضف مهمة إرسال العرض غداً عاجل» أو «إيجاز اليوم».',tip:'قبل تنفيذ المهمة أو الموعد، يعرض Buddy معاينة ويطلب تأكيدك.'},
 {i:'🗂️',h:'العمل والمشاريع والعملاء',p:'أضف مهامك وحدد الأولوية وتاريخ الاستحقاق، وتابع المواعيد والعملاء من أقسامهم.',tip:'استخدم التعديل لتحديث البيانات، وزر الإنجاز لإغلاق المهمة.'},
 {i:'📅',h:'التقويم والتذكيرات',p:'سجّل مواعيدك وحدد متى تريد التذكير بها. ستظهر التذكيرات داخل التطبيق.',tip:'التذكيرات تعمل عندما تكون صفحة التطبيق مفتوحة.'},
 {i:'⚡',h:'مركز الأتمتة',p:'أنشئ قواعد «عندما يحدث شيء، وإذا تحقق شرط، نفّذ إجراءً» مثل تذكيرك بالمهام العاجلة.',tip:'الأتمتة الحالية تنشئ تذكيرات أو مهام متابعة داخل التطبيق فقط.'},
 {i:'💰',h:'المالية والتقارير والإعدادات',p:'سجّل الدخل والمصروفات والفواتير، وراجع تقارير الإنجاز. ومن الإعدادات غيّر اللغة والمظهر.',tip:'بياناتك محفوظة محلياً في هذا المتصفح فقط.'}
]:[
 {i:'👋',h:'Welcome to Business Buddy',p:'Let’s take a quick tour to show you how your virtual manager helps organize your work.',tip:'You can skip this tour and reopen it anytime from Help.'},
 {i:'📊',h:'Executive Dashboard',p:'Start at Home to see a snapshot of tasks, appointments, today’s priorities, and your financial overview.',tip:'Add information in the different sections to populate your dashboard.'},
 {i:'🤖',h:'Your Virtual Manager, Buddy',p:'Type a plain-language request, such as “Add a task to send the proposal tomorrow, high priority” or “Daily briefing.”',tip:'Buddy previews tasks and appointments and asks for your confirmation before adding them.'},
 {i:'🗂️',h:'Work, Projects & Clients',p:'Create tasks, set priorities and due dates, and manage your clients from their sections.',tip:'Use Edit to update a record and the completion action to close a task.'},
 {i:'📅',h:'Calendar & Reminders',p:'Add appointments and choose when you want to be reminded. Reminders appear inside the app.',tip:'Reminders work while the app page is open.'},
 {i:'⚡',h:'Automation Center',p:'Create “When, If, Then” rules, such as reminding you about high-priority tasks.',tip:'Current automations create in-app reminders or follow-up tasks only.'},
 {i:'💰',h:'Finance, Reports & Settings',p:'Record income, expenses, and invoices; review productivity reports; and change language or appearance in Settings.',tip:'Your data is stored locally in this browser only.'}
]}
function showGuide(){const d=$('#dlg'),p=guideContent(),x=p[guideStep],ar=P().lang==='ar';lastFocus=document.activeElement;d.className='w';d.innerHTML=`<h2 id="dlgt">${ar?'دليل الاستخدام':'Quick Start Guide'}</h2><div class="guide-steps" aria-label="${guideStep+1}/${p.length}">${p.map((_,i)=>`<i class="${i<=guideStep?'on':''}"></i>`).join('')}</div><section class="guide-panel"><div class="gi" aria-hidden="true">${x.i}</div><h3>${x.h}</h3><p>${x.p}</p><p class="lbl">💡 ${x.tip}</p></section><p class="lbl">${guideStep+1} / ${p.length}</p><div class="guide-actions"><button class="btn" data-act="guideSkip">${ar?'إنهاء الجولة':'Finish tour'}</button><div class="ctl">${guideStep?`<button class="btn" data-act="guidePrev">${ar?'السابق':'Back'}</button>`:''}<button class="btn pri" data-act="guideNext">${guideStep===p.length-1?(ar?'ابدأ الاستخدام':'Get started'):(ar?'التالي':'Next')}</button></div></div>`;if(!d.open)d.showModal()}
function startGuide(){guideStep=0;showGuide()}
function help(){const ar=P().lang==='ar',d=$('#dlg');lastFocus=document.activeElement;d.className='w';const items=ar?[
 ['📊 الرئيسية','ملخص سريع لأداء يومك ومؤشرات العمل.'],['🤖 المدير الافتراضي','اكتب طلباً واضحاً، راجع المعاينة، ثم أكّد التنفيذ.'],['🗂️ العمل والمشاريع','أنشئ المهام وحدد الأولوية وتاريخ الاستحقاق.'],['📅 التقويم','أضف المواعيد واضبط التذكيرات.'],['👥 العملاء','احفظ بيانات العملاء ومواعيد المتابعة.'],['💰 المالية','سجّل الدخل والمصروفات والفواتير المستحقة.'],['⚡ الأتمتة','أنشئ قواعد للتذكير أو إنشاء مهام متابعة.'],['📈 التقارير','تابع المهام المنجزة ومعدل الإنجاز.'],['⚙️ الإعدادات','غيّر اللغة والمظهر وحجم الخط.']
]:[['📊 Dashboard','A snapshot of your day and business indicators.'],['🤖 Virtual Manager','Write a clear request, review the preview, and confirm.'],['🗂️ Work & Projects','Create tasks and set priorities and due dates.'],['📅 Calendar','Add appointments and configure reminders.'],['👥 Clients','Keep client details and follow-up dates.'],['💰 Finance','Record income, expenses, and outstanding invoices.'],['⚡ Automation','Create rules for reminders or follow-up tasks.'],['📈 Reports','Track completed tasks and productivity.'],['⚙️ Settings','Change language, appearance, and text size.']];d.innerHTML=`<h2 id="dlgt">${ar?'مركز المساعدة':'Help Center'}</h2><p>${ar?'دليل سريع لفهم أقسام Business Buddy.':'A quick explanation of the Business Buddy sections.'}</p><div class="help-grid">${items.map(x=>`<div class="help-item"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div><p class="lbl">${ar?'ملاحظة: البيانات محفوظة في المتصفح، والتذكيرات تعمل أثناء بقاء الصفحة مفتوحة.':'Note: Data is stored in this browser, and reminders work while the page remains open.'}</p><div class="acts"><button class="btn pri" data-act="wl">${ar?'ابدأ الجولة التعريفية':'Start guided tour'}</button><button class="btn" data-act="x">${ar?'إغلاق':'Close'}</button></div>`;if(!d.open)d.showModal()}
function readVisible(){
  const ar=P().lang==='ar';
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){toast(ar?'المتصفح لا يدعم القراءة الصوتية. جرّبي متصفحاً حديثاً.':'Your browser does not support text-to-speech. Try a modern browser.');return}
  const root=$('#dlg[open]')||$('#main');
  const textContent=(root?.innerText||root?.textContent||'').replace(/\s+/g,' ').trim();
  if(!textContent){toast(ar?'لا يوجد محتوى لقراءته':'There is no content to read');return}
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(textContent);
  utterance.lang=ar?'ar-SA':'en-US';utterance.rate=0.95;utterance.pitch=1;
  const voices=speechSynthesis.getVoices();
  const voice=voices.find(v=>ar?/^ar(-|$)/i.test(v.lang):/^en(-|$)/i.test(v.lang));
  if(voice)utterance.voice=voice;else if(ar&&voices.length)toast(t('no_voice'));
  speechSynthesis.speak(utterance);
}

const A={ // الإجراءات
nav:id=>go(id),
lang(){const p=P();p.lang=p.lang==='ar'?'en':'ar';save();chrome();render();if($('#dlg.w[open]'))welcome()},
th(){const m=['dark','light','hc'];P().theme=m[(m.indexOf(P().theme)+1)%3];save();chrome();toast(t('th_'+P().theme));if(ui.view==='set')render()},
cv(){const m=['off','rg','by','mono'];P().cvd=m[(m.indexOf(P().cvd)+1)%4];save();chrome();toast(t('cvd_'+P().cvd));if(ui.view==='set')render()},
sm(){P().size=Math.max(14,P().size-2);save();chrome()},bg(){P().size=Math.min(26,P().size+2);save();chrome()},
read(){readVisible()},readPage(){readVisible()},stopRead(){if('speechSynthesis'in window)speechSynthesis.cancel();toast(t('stopped'))},
x(){$('#dlg').close()},
nt(){formDialog({title:t('newTask'),fields:TF,onSave:v=>addTask(v)})},
et(id){const k=S.tasks.find(x=>x.id===id);formDialog({title:t('edit'),fields:TF,values:k,onSave:v=>{Object.assign(k,v);if(!k.done)runRules('soon',k);save()}})},
tg(id){const k=S.tasks.find(x=>x.id===id);k.done=!k.done;save();render()},
dt(id,b){sure(b,()=>{S.tasks=S.tasks.filter(x=>x.id!==id);save();render()})},
ne(){formDialog({title:t('newEvent'),fields:EF,values:{start:ymd(addDays(1))+'T09:00'},onSave:v=>addEvent(v)})},
ee(id){const e=S.events.find(x=>x.id===id);formDialog({title:t('edit'),fields:EF,values:e,onSave:v=>{Object.assign(e,v,{lead:+v.lead});save()}})},
de(id,b){sure(b,()=>{S.events=S.events.filter(x=>x.id!==id);save();render()})},
nr(){formDialog({title:t('newRule'),fields:RF,values:{trigger:'soon',cond:'high',action:'notify'},preview:rulePv,onSave:v=>{S.rules.push({id:uid(),on:true,...v,days:+v.days||1});save()}})},
er(id){const r=S.rules.find(x=>x.id===id);formDialog({title:t('edit'),fields:RF,values:r,preview:rulePv,onSave:v=>{Object.assign(r,v,{days:+v.days||1});save()}})},
tr(id){const r=S.rules.find(x=>x.id===id);r.on=!r.on;save();render()},
dr(id,b){sure(b,()=>{S.rules=S.rules.filter(x=>x.id!==id);save();render()})},
clr(){S.notes=[];save();bell();render()},
chip:(id,b)=>ask(b.dataset.q),
cf(){const p=prop;prop=null;if(p.kind==='task')addTask(p);else addEvent({title:p.title,start:`${p.date}T${p.time}`,lead:60});chat.push({w:'cb',x:t('m_done')});save();render();$('#mi').focus()},
xf(){prop=null;pending=null;render()},
wl(){startGuide()},
guideNext(){const total=guideContent().length;if(guideStep<total-1){guideStep++;showGuide()}else $('#dlg').close()},
guidePrev(){guideStep=Math.max(0,guideStep-1);showGuide()},
guideSkip(){ $('#dlg').close() },
help(){help()},
rs(id,b){sure(b,()=>{localStorage.removeItem(KEY);S=load();chat=[];chrome();render();welcome()})}};
Object.assign(A,{
tg(id){const k=S.tasks.find(x=>x.id===id);k.done=!k.done;k.doneAt=k.done?Date.now():null;if(k.done)logAct('a_done',{k:k.title});save();render()},
chipgo(id,b){go('mgr');ask(b.dataset.q)},
nr(id,b,pre={}){formDialog({title:t('newRule'),fields:RF,values:{trigger:'soon',cond:'high',action:'notify',days:1,...pre},preview:rulePv,onSave:v=>{S.rules.push({id:uid(),on:true,...v,days:+v.days||1});save()}})},
sugr(){A.nr(0,0,{name:t('sug_d')})},
nc(){formDialog({title:t('newClient'),fields:CF,onSave:v=>addClient(v)})},
ec(id){const c=S.clients.find(x=>x.id===id);formDialog({title:t('edit'),fields:CF,values:c,onSave:v=>{Object.assign(c,v);save()}})},
dc(id,b){sure(b,()=>{S.clients=S.clients.filter(x=>x.id!==id);save();render()})},
cft(id){const c=S.clients.find(x=>x.id===id);addTask({title:t('fu',{k:c.name}),due:c.next||ymd(addDays(1)),project:c.name});toast(t('saved'));render()},
nf(){formDialog({title:t('newRec'),fields:FF,onSave:v=>addFin(v)})},
ef(id){const r=S.fin.find(x=>x.id===id);formDialog({title:t('edit'),fields:FF,values:r,onSave:v=>{Object.assign(r,v,{amount:+v.amount});save()}})},
df2(id,b){sure(b,()=>{S.fin=S.fin.filter(x=>x.id!==id);save();render()})},
pay(id){const r=S.fin.find(x=>x.id===id);r.type='income';logAct('a_fin',{k:r.desc});save();render()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)A[b.dataset.act]?.(b.dataset.id,b)});
document.addEventListener('submit',e=>{if(e.target.id==='df'){e.preventDefault();const v=$('#di').value.trim();if(v){go('mgr');ask(v)}}if(e.target.id==='mf'){e.preventDefault();const v=$('#mi').value.trim();if(v)ask(v)}});
document.addEventListener('change',e=>{const el=e.target;
  if(el.dataset.flt!==undefined){ui.filter=el.value;render();$('[data-flt]').focus()}
  if(el.dataset.set){const k=el.dataset.set;P()[k]=k==='size'?+el.value:el.type==='checkbox'?el.checked:el.value;save();chrome();if(['lang','type','theme','cvd'].includes(k)){render();$('[data-set='+k+']').focus();if(k==='cvd')toast(t('cvd_'+P().cvd))}}});
$('#dlg').addEventListener('close',()=>lastFocus?.focus?.());
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,select,textarea,button,a')&&e.key==='Enter'||e.target.closest?.('input,select,textarea')||$('dialog[open]'))return;
  const n='123456789'.indexOf(e.key);if(n>=0)go(NAV[n]);else if(e.code==='KeyN')A.nt();else if(e.code==='KeyM')go('mgr');else if(e.code==='KeyR')A.readPage();else if(e.code==='KeyS')A.stopRead();else if(e.code==='KeyT')A.th();else if(e.code==='KeyV')A.cv()});
chrome();render();if(!P().welcomed)welcome();else tick();
setInterval(tick,20000);
