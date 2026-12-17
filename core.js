(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;root.MarketingAgency=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const divisions=[
['Executive Strategy','CMO office, growth model, portfolio choices',['Growth strategy','Market entry','Portfolio planning','OKR design','Budget governance','Scenario planning','Competitive response','M&A marketing','Board reporting','Agency operating model']],
['Market Research','Customers, competitors, category and demand evidence',['Customer interviews','Survey design','Segmentation','Jobs to be done','Competitor teardown','Category mapping','Demand sizing','Pricing research','Brand tracking','Social listening']],
['Consumer Psychology','Behavior, decision journeys and insight translation',['Decision journey','Motivation mapping','Friction audit','Choice architecture','Message framing','Trust signals','Habit loops','Objection analysis','Emotional benefits','Behavioral experiments']],
['Brand Strategy','Positioning, identity, architecture and equity',['Positioning','Value proposition','Brand architecture','Naming','Identity system','Voice and tone','Brand story','Distinctive assets','Brand guidelines','Reputation management']],
['Offer and Pricing','Offer design, packaging, price and promotion economics',['Offer design','Pricing architecture','Bundling','Guarantee design','Promotion planning','Discount governance','Price testing','Unit economics','Product launch','Merchandising']],
['Content Studio','Editorial systems and useful content',['Content strategy','Editorial calendar','Long-form writing','Video scripts','Podcast planning','Lead magnets','Case studies','White papers','Content repurposing','Editorial QA']],
['Social Media','Organic social, community and creator-led formats',['Channel strategy','Short-form video','Community management','Social listening','Live formats','Creator briefs','UGC program','Social SEO','Crisis response','Social analytics']],
['SEO and Discovery','Search, answer engines and discoverability',['Technical SEO','Keyword research','Search intent','On-page SEO','Digital PR links','Local SEO','Video SEO','AI answer visibility','Content clusters','SEO analytics']],
['Paid Media','Search, social, display, video and retail media',['Media planning','Search ads','Paid social','Display and programmatic','Video ads','Retail media','Audience strategy','Creative testing','Budget pacing','Incrementality']],
['Email and Lifecycle','CRM, email, SMS consent and retention journeys',['Lifecycle strategy','Welcome flows','Abandonment flows','Segmentation','Deliverability','Email copy','SMS consent','Win-back','Loyalty program','CRM hygiene']],
['Web and CRO','Landing pages, funnels and conversion research',['Landing page strategy','Offer page copy','Funnel audit','Heatmap analysis','Form optimization','Checkout optimization','Trust architecture','Accessibility','Page speed','CRO experiments']],
['Product Marketing','Go-to-market, launches and sales enablement',['Go-to-market','Launch planning','Persona messaging','Battlecards','Sales enablement','Product narrative','Feature adoption','Pricing page','Customer proof','Win-loss analysis']],
['Public Relations','Earned media, thought leadership and issues',['Media strategy','Press releases','Thought leadership','Founder visibility','Awards','Events PR','Crisis communications','Spokesperson prep','Media monitoring','Community relations']],
['Influencer and Partnerships','Creators, affiliates, co-marketing and alliances',['Creator selection','Partnership strategy','Affiliate program','Co-marketing','Sponsorship','Community partnerships','Creator contracts','Disclosure QA','Partner enablement','Partner analytics']],
['Analytics and Data','Measurement, attribution, dashboards and forecasting',['Measurement plan','Tracking plan','Dashboard design','Attribution','Marketing mix modeling','Forecasting','Cohort analysis','Funnel analytics','Data quality','Insight reporting']],
['Experimentation','A/B tests, causal thinking and learning velocity',['Hypothesis design','A/B testing','Sample sizing','Sequential testing','Creative experiments','Pricing experiments','Landing experiments','Holdouts','Test repository','Decision reviews']],
['Sales and Revenue','Pipeline, ABM, enablement and revenue alignment',['Demand generation','Account-based marketing','Lead scoring','Pipeline analytics','Sales sequences','Demo storytelling','Proposal support','Revenue forecasting','Customer expansion','Churn prevention']],
['Customer Experience','Onboarding, service, advocacy and loyalty',['Onboarding','Customer education','Support content','Review program','Referral program','Community building','Voice of customer','Service recovery','Loyalty design','Advocacy']],
['Compliance and Trust','Claims, privacy, accessibility and platform policy',['Claims review','Privacy marketing','Consent design','Ad policy','Influencer disclosure','Accessibility review','Brand safety','Data governance','Regulated marketing','Risk register']],
['Agency Operations','Planning, resourcing, QA and delivery management',['Campaign operations','Resource planning','Creative traffic','Client reporting','Quality assurance','Vendor management','Marketing automation','AI workflow design','Knowledge management','Retrospectives']]
];
const contexts=['awareness','consideration','conversion','retention','advocacy','launch','relaunch','seasonal peak','B2B pipeline','local market','global market','crisis recovery'];
const deliverables=['strategy brief','research plan','audience map','creative brief','campaign plan','content calendar','copy pack','experiment plan','dashboard spec','QA checklist','client report','playbook'];
const levels=['Lead','Senior Specialist','Specialist','Analyst','Producer','Reviewer'];
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function buildCatalog(){
 const roles=[],skills=[];
 divisions.forEach((d,di)=>{
  d[2].forEach((specialty,si)=>{
   const role={id:`role-${slug(d[0])}-${slug(specialty)}`,division:d[0],title:`${specialty} ${levels[(di+si)%levels.length]}`,mission:`Own ${specialty.toLowerCase()} decisions inside ${d[0]} with evidence, clear trade-offs and measurable outcomes.`,inputs:['client brief','audience evidence','brand guardrails','budget and deadline','performance baseline'],outputs:[deliverables[si%deliverables.length],deliverables[(si+5)%deliverables.length],'decision log'],quality:['source every factual claim','state assumptions','define success metric before execution','human approval before publishing or spending']};
   roles.push(role);
   contexts.forEach((context,ci)=>{
    const deliverable=deliverables[(si+ci)%deliverables.length];
    skills.push({id:`skill-${String(skills.length+1).padStart(4,'0')}`,name:`${specialty} for ${context}`,division:d[0],role:role.title,specialty,context,deliverable,
      workflow:[`Clarify the ${context} objective and audience`,`Gather evidence for ${specialty.toLowerCase()}`,`Compare at least two options and trade-offs`,`Produce the ${deliverable}`,`Check claims, consent, accessibility and brand fit`,`Define metric, owner and review date`],
      inputs:role.inputs,outputs:[deliverable,'assumptions and risks','measurement plan'],quality:role.quality,
      guardrails:['no spam or auto-DM','no fake reviews or fake urgency','no publishing, sending or ad spend without human approval']});
   });
  });
 });
 return {divisions:divisions.map(d=>({name:d[0],mission:d[1],specialties:d[2]})),roles,skills};
}
const catalog=buildCatalog();
function num(v){const n=Number(v);return Number.isFinite(n)?n:0;}
function safeDiv(a,b){return b===0?null:a/b;}
function economics(x={}){
 const spend=num(x.spend),clicks=num(x.clicks),leads=num(x.leads),customers=num(x.customers),revenue=num(x.revenue),grossMargin=num(x.grossMargin||70)/100,retention=num(x.retention||80)/100,arpa=num(x.arpa);
 const cac=safeDiv(spend,customers),cpl=safeDiv(spend,leads),cpc=safeDiv(spend,clicks),roas=safeDiv(revenue,spend);
 const ltv=retention>=1?null:(arpa*grossMargin)/(1-retention);
 return {cpc,cpl,cac,roas,ltv,ltvCac:cac&&ltv?ltv/cac:null,paybackMonths:cac&&arpa&&grossMargin?cac/(arpa*grossMargin):null,
  clickToLead:safeDiv(leads,clicks),leadToCustomer:safeDiv(customers,leads),grossProfit:revenue*grossMargin,contribution:revenue*grossMargin-spend};
}
function funnel(x={}){const stages=[['Visitors',num(x.visitors)],['Leads',num(x.leads)],['Qualified',num(x.qualified)],['Customers',num(x.customers)]];return stages.map((s,i)=>({stage:s[0],value:s[1],conversionFromPrevious:i===0?1:safeDiv(s[1],stages[i-1][1]),conversionFromStart:safeDiv(s[1],stages[0][1])}));}
function budgetAllocation(total,channels){
 const clean=(channels||[]).map(c=>({name:String(c.name||'Channel'),weight:Math.max(0,num(c.weight)),expectedCac:num(c.expectedCac)}));
 const sum=clean.reduce((a,c)=>a+c.weight,0)||1;
 return clean.map(c=>{const amount=num(total)*c.weight/sum;return {...c,share:c.weight/sum,amount,expectedCustomers:c.expectedCac?amount/c.expectedCac:null};});
}
// Normal approximation sample size per variant for two proportions.
function abSampleSize(baseline,mdeRelative,power=0.8,alpha=0.05){
 const p1=num(baseline)/100,p2=p1*(1+num(mdeRelative)/100);
 if(p1<=0||p1>=1||p2<=0||p2>=1||p1===p2)return null;
 const zA=alpha===0.01?2.576:1.96,zB=power>=0.9?1.282:0.842,p=(p1+p2)/2;
 return Math.ceil(2*Math.pow(zA+zB,2)*p*(1-p)/Math.pow(p2-p1,2));
}
function routeMission(text,limit=12){
 const q=String(text||'').toLowerCase();const words=q.split(/[^a-z0-9]+/).filter(w=>w.length>2);
 const scored=catalog.skills.map(s=>{const hay=`${s.name} ${s.division} ${s.role} ${s.deliverable}`.toLowerCase();let score=0;words.forEach(w=>{if(hay.includes(w))score+=w.length;});return {skill:s,score};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const picked=[],seen=new Set();
 for(const x of scored){const key=x.skill.division+'|'+x.skill.specialty;if(seen.has(key))continue;seen.add(key);picked.push(x.skill);if(picked.length>=limit)break;}
 if(!picked.length)return catalog.skills.filter(s=>['Executive Strategy','Market Research','Brand Strategy','Analytics and Data'].includes(s.division)).slice(0,limit);
 return picked;
}
function makePlan(brief={}){
 const b={company:brief.company||'Your company',offer:brief.offer||'your offer',audience:brief.audience||'your priority audience',goal:brief.goal||'qualified growth',budget:num(brief.budget),channels:brief.channels||['Content','Social','SEO','Email','Paid media']};
 const allocation=budgetAllocation(b.budget,b.channels.map((name,i)=>({name,weight:[25,20,20,15,20][i]||10})));
 return {brief:b,
  positioning:`For ${b.audience}, ${b.company} offers ${b.offer}. Prove the difference with specific evidence, not superlatives.`,
  strategy:[`Define one primary segment inside ${b.audience} and the job they hire ${b.offer} to do.`,`Audit competitors on promise, proof, price, distribution and creative codes.`,`Choose one memorable positioning and three proof points that can be substantiated.`,`Build one conversion path before scaling reach: landing page, offer, follow-up and measurement.`,`Run small experiments weekly; scale only what improves ${b.goal} at acceptable CAC.`],
  campaign:[{phase:'Days 1-7',work:'Research, tracking, landing page, creative brief, claims review'},{phase:'Days 8-21',work:'Publish cornerstone content, organic social proof, email capture, small paid tests'},{phase:'Days 22-45',work:'A/B test offer, headline, creative and audience; retarget engaged visitors with consent'},{phase:'Days 46-90',work:'Scale winners, partnerships/PR, lifecycle flows, cohort and LTV review'}],
  allocation,
  calendar:Array.from({length:12},(_,i)=>({week:i+1,theme:['Problem education','Customer proof','Offer demonstration','Objection handling'][i%4],deliverables:['1 cornerstone asset','3 short social posts','1 email','1 experiment review']})),
  metrics:['qualified conversion rate','CAC','payback period','LTV:CAC','retention','incremental lift where feasible'],
  approvals:['claims and legal review','budget approval','final creative approval','consent and privacy check']};
}
function exportPack(target,brief,skills){
 const plan=makePlan(brief);const selected=(skills&&skills.length?skills:routeMission(`${brief.goal||''} ${brief.offer||''} ${brief.audience||''}`,12));
 const header={claude:'# Claude Marketing Agency OS',chatgpt:'# ChatGPT Marketing Agency OS',gemini:'# Gemini Marketing Agency OS',muse:'# Muse Marketing Agency OS',cursor:'# Cursor Marketing Agency Rules'}[target]||'# Marketing Agency OS';
 return `${header}\n\nYou are a full marketing agency, not a single copywriter. Work through divisions, show evidence and assumptions, and never publish, send, spend or contact people without explicit human approval. Never use spam, auto-DM, fake reviews, fake scarcity or unsubstantiated claims.\n\n## Client brief\n- Company: ${plan.brief.company}\n- Offer: ${plan.brief.offer}\n- Audience: ${plan.brief.audience}\n- Goal: ${plan.brief.goal}\n- Budget: ${plan.brief.budget}\n\n## Positioning draft\n${plan.positioning}\n\n## Strategy\n${plan.strategy.map((s,i)=>`${i+1}. ${s}`).join('\n')}\n\n## Assigned agency skills\n${selected.map(s=>`- **${s.role} (${s.division})** — ${s.name}: produce ${s.deliverable}; workflow: ${s.workflow.join(' → ')}; quality: ${s.quality.join('; ')}.`).join('\n')}\n\n## School-informed operating lenses (original synthesis)\nUse general-management marketing, buyer behavior, brand value, analytics/experimentation, pricing, digital/customer networks, customer centricity and compliance. Public programme mapping: Harvard, Oxford Said, Cambridge Judge, MIT Sloan, Stanford GSB, Wharton, INSEAD, LBS, Kellogg, HEC Paris, ESSEC, Bocconi, IESE, IMD, Yale SOM, Columbia and Chicago Booth. Do not claim affiliation, a degree or copied course content.\n\n## Operating rules\n1. Research before recommendations; cite sources for market facts.\n2. Separate facts, assumptions and opinions.\n3. Define metric, baseline, owner and review date for every campaign.\n4. Prefer small experiments before scaling spend.\n5. Check claims, consent, accessibility, privacy and platform policy.\n6. Ask for approval before any external action.\n`;
}
// ---------- V2: schools, playbooks, generators, analytics, forecasting ----------
const schoolPrograms=[
{school:'Harvard Business School',program:'MBA Marketing + HBS Online marketing track',concepts:['buyer behavior','marketing mix','brand value','digital marketing and AI','entrepreneurial marketing','customer acquisition','retention','lifetime value'],divisions:['Executive Strategy','Consumer Psychology','Brand Strategy','Paid Media','Email and Lifecycle','Analytics and Data'],source:'https://www.hbs.edu/faculty/units/marketing/Pages/curriculum.aspx',coverage:'Public curriculum and online programme descriptions reviewed; no cases, slides or protected course content copied.'},
{school:'Oxford Saïd Business School',program:'Digital Marketing: Disruptive Strategy + MBA Marketing',concepts:['marketing psychology','value creation','precision targeting','programmatic','communities and influence','experimentation','measurement','future of marketing'],divisions:['Consumer Psychology','Offer and Pricing','Paid Media','Social Media','Influencer and Partnerships','Experimentation','Analytics and Data'],source:'https://www.sbs.ox.ac.uk/programmes/online-learning/oxford-digital-marketing-disruptive-strategy-programme',coverage:'Public programme outline reviewed; original synthesis only.'},
{school:'Cambridge Judge Business School',program:'Cambridge MBA Marketing Strategy + Marketing concentration',concepts:['marketing strategy','customer and competitor analysis','brand building','marketing modelling','consumer behaviour','innovation','unstructured data','behavioural decision-making'],divisions:['Executive Strategy','Market Research','Brand Strategy','Analytics and Data','Consumer Psychology','Product Marketing'],source:'https://www.jbs.cam.ac.uk/masters-degrees/mba/curriculum/',coverage:'Public curriculum and subject-group pages reviewed; no protected teaching material copied.'},
{school:'MIT Sloan',program:'15.810 Marketing Management + executive marketing',concepts:['5Cs','segmentation','positioning','marketing analytics','consumer behavior','product design','pricing','promotion','distribution','innovation'],divisions:['Market Research','Brand Strategy','Analytics and Data','Consumer Psychology','Offer and Pricing','Product Marketing','Paid Media'],source:'https://ocw.mit.edu/courses/15-810-marketing-management-analytics-frameworks-and-applications-fall-2015/pages/syllabus/',coverage:'Public OpenCourseWare syllabus outline reviewed; cases/readings not reproduced.'},
{school:'Stanford GSB',program:'Marketing academic area and electives',concepts:['consumer behavior','persuasion','customer acquisition','product launch','branding','pricing','advertising','channels','marketing research','resource allocation'],divisions:['Consumer Psychology','Sales and Revenue','Product Marketing','Brand Strategy','Offer and Pricing','Paid Media','Market Research','Analytics and Data'],source:'https://www.gsb.stanford.edu/faculty-research/faculty/academic-areas/marketing',coverage:'Public academic-area and course descriptions reviewed; original synthesis only.'},
{school:'Wharton',program:'Marketing concentration + executive marketing',concepts:['consumer behavior','data and analysis','experiments','digital and social media','e-commerce','pricing','models for marketing strategy','AI in marketing','retailing','ethics'],divisions:['Consumer Psychology','Analytics and Data','Experimentation','Social Media','Offer and Pricing','Compliance and Trust','Paid Media'],source:'https://marketing.wharton.upenn.edu/programs/undergraduate/marketing-concentration/',coverage:'Public concentration/course lists reviewed; no protected course content copied.'},
{school:'INSEAD',program:'MBA Marketing electives + Strategic Marketing Programme',concepts:['market-driving strategy','customer insights','brand management','digital and social media','strategic market intelligence','luxury value','B2B value','strategic pricing','distribution','sales force'],divisions:['Executive Strategy','Market Research','Brand Strategy','Social Media','Sales and Revenue','Offer and Pricing','Influencer and Partnerships'],source:'https://www.insead.edu/master-programmes/master-business-administration/marketing',coverage:'Public elective list reviewed; cases and protected materials not reproduced.'},
{school:'London Business School',program:'Mastering Digital Marketing in an AI World',concepts:['connect convert continuously engage','content marketing','SEO','paid search','marketplaces','mobile apps','freemium','social media','B2B','personalisation','loyalty','omnichannel'],divisions:['Content Studio','SEO and Discovery','Paid Media','Social Media','Email and Lifecycle','Customer Experience','Sales and Revenue'],source:'https://www.london.edu/lbs-online/mastering-digital-marketing-in-an-ai-world',coverage:'Public module outline reviewed; original synthesis only.'},
{school:'Kellogg School of Management',program:'Accelerated / Strategic Marketing Leadership',concepts:['customer centricity','customer value','competitive strategy','behavioral marketing','analytics quality','data visualization','automation and AI','brand design','touchpoints','loyalty','team leadership'],divisions:['Executive Strategy','Consumer Psychology','Analytics and Data','Agency Operations','Brand Strategy','Customer Experience'],source:'https://www.kellogg.northwestern.edu/executive-education/individual-programs/online-programs/kaml.aspx',coverage:'Public programme modules reviewed; no protected course content copied.'},
{school:'HEC Paris',program:'Master in Marketing + Marketing Specialization',concepts:['strategic brand management','consumer behavior','consumer intelligence','data analytics','digital marketing','product-led growth','pricing','retail','B2B','sustainable marketing','innovation'],divisions:['Brand Strategy','Consumer Psychology','Market Research','Analytics and Data','Product Marketing','Offer and Pricing','Compliance and Trust'],source:'https://www.hec.edu/en/masters-programs/specialized-masters/msc-marketing/course-content',coverage:'Public course portfolio reviewed; original synthesis only.'},
{school:'ESSEC Business School',program:'Marketing Management and Digital + Marketing Department',concepts:['brand management','consumer behavior','consumer culture','entrepreneurial marketing','integrated communication','machine learning','public policy','retailing','sales management','social media','luxury'],divisions:['Brand Strategy','Consumer Psychology','Content Studio','Analytics and Data','Compliance and Trust','Sales and Revenue','Social Media'],source:'https://essec.edu/en/pages/marketing-department/',coverage:'Public department/programme descriptions reviewed; no protected material copied.'},
{school:'Bocconi University',program:'MSc Marketing Management',concepts:['strategic marketing analytics','web analytics','SEO and SEA','conversational search','social listening','content and A/B testing','e-commerce','marketing automation','attribution','brand management','market research','forecasting','channel marketing','legal issues'],divisions:['Analytics and Data','SEO and Discovery','Social Media','Content Studio','Experimentation','Email and Lifecycle','Brand Strategy','Market Research','Compliance and Trust'],source:'https://didattica.unibocconi.eu/ts/tsn_anteprima.php?cod_ins=20839&anno=2027&IdPag=5863',coverage:'Public course/programme structure reviewed; slides/readings not reproduced.'},
{school:'IESE Business School',program:'Marketing Management and Implementation',concepts:['customer value','segmentation targeting positioning','marketing mix','B2B and B2C','pricing','brand communications','distribution','sales force','digital communication','customer analytics','customer orientation'],divisions:['Executive Strategy','Market Research','Brand Strategy','Offer and Pricing','Sales and Revenue','Content Studio','Analytics and Data','Customer Experience'],source:'https://www.iese.edu/faculty-research/academic-departments/marketing/',coverage:'Public department/course descriptions reviewed; cases not reproduced.'},
{school:'IMD',program:'Marketing Strategy in the Digital Age',concepts:['recreating customer value','customer experience','customer journey','digital products','partnerships','market access','customer insights','hyper-segmentation','AI personalization','content advocacy','marketing ROI'],divisions:['Customer Experience','Product Marketing','Influencer and Partnerships','Market Research','Analytics and Data','Content Studio','Executive Strategy'],source:'https://www.imd.org/marketing/msda/marketing-strategy-digital-age/',coverage:'Public learning journey reviewed; proprietary frameworks not reproduced beyond generic concepts.'},
{school:'Yale School of Management',program:'Marketing curriculum + Center for Customer Insights',concepts:['consumer behavior','behavioral science','brand management','pricing strategy','strategic market measurement','listening to the customer','customer insights','social media analytics','innovation','sustainability'],divisions:['Consumer Psychology','Brand Strategy','Offer and Pricing','Analytics and Data','Market Research','Social Media','Product Marketing'],source:'https://som.yale.edu/the-som-experience/interests-and-industries/marketing',coverage:'Public curriculum/sample courses reviewed; original synthesis only.'},
{school:'Columbia Business School',program:'Digital Marketing + Brand Management in the Digital Age',concepts:['customer networks','access engage customize connect collaborate','digital advertising','social networks','data analytics','measurement and ROI','segmentation','brand positioning','CRM','commercial strategy','innovation'],divisions:['Social Media','Paid Media','Analytics and Data','Market Research','Brand Strategy','Email and Lifecycle','Executive Strategy'],source:'https://execed.business.columbia.edu/programs/dmo',coverage:'Public programme modules reviewed; cases/simulations not reproduced.'},
{school:'Chicago Booth',program:'Marketing Management concentration + Pricing for Profitability',concepts:['marketing strategy','customer competition company analysis','pricing strategies','consumer behavior','data-driven marketing','digital footprint algorithms','innovation launch','value-based pricing','elasticity','conjoint','customer lifetime value'],divisions:['Executive Strategy','Market Research','Offer and Pricing','Consumer Psychology','Analytics and Data','Product Marketing','Paid Media'],source:'https://www.chicagobooth.edu/mba/academics/curriculum/concentrations/marketing-management',coverage:'Public concentration/programme descriptions reviewed; no protected course content copied.'}
];
function schoolMap(query=''){
 const q=String(query).toLowerCase();
 return schoolPrograms.filter(s=>!q||`${s.school} ${s.program} ${s.concepts.join(' ')} ${s.divisions.join(' ')}`.toLowerCase().includes(q)).map(s=>({
  ...s,
  roles:catalog.roles.filter(r=>s.divisions.includes(r.division)).slice(0,12).map(r=>r.title),
  skills:routeMission(s.concepts.join(' '),12).map(x=>({id:x.id,name:x.name,division:x.division,role:x.role,deliverable:x.deliverable}))
 }));
}

const sectorPlaybooks={
'SaaS':{channels:['SEO','LinkedIn/content','webinars','partner integrations','lifecycle email'],proof:['time saved','workflow before/after','security/privacy facts','customer outcome with permission'],risks:['long sales cycle','churn','feature-led messaging'],metrics:['activation','trial-to-paid','CAC payback','net revenue retention']},
'E-commerce':{channels:['search','paid social','creators','email/SMS consent','marketplaces'],proof:['real reviews','demonstration','delivery/returns facts','comparison table'],risks:['discount dependency','returns','inventory'],metrics:['conversion rate','AOV','contribution margin','repeat rate']},
'Local services':{channels:['local SEO','maps/reviews','community partnerships','referrals','geo ads'],proof:['local reviews','licences/insurance facts','before/after with consent','response time'],risks:['capacity','seasonality','review manipulation'],metrics:['calls','booked jobs','show rate','repeat bookings']},
'Creator / media':{channels:['short video','newsletter','community','collaborations','search'],proof:['consistent series','audience comments','transparent sponsorship'],risks:['platform dependency','burnout','undisclosed ads'],metrics:['retention','saves/shares','email subscribers','sponsor renewal']},
'B2B services':{channels:['account-based outreach with consent','LinkedIn','events','case studies','referrals'],proof:['measured client outcome','process','credentials','references'],risks:['long trust cycle','key-person dependency'],metrics:['qualified meetings','win rate','pipeline velocity','expansion']},
'Marketplace':{channels:['supply partnerships','local launch','referrals','search','community'],proof:['liquidity by segment','successful matches','trust/safety process'],risks:['cold start','disintermediation','quality variance'],metrics:['match rate','time to match','repeat transactions','take rate']},
'Education':{channels:['search','webinars','partners','email','community'],proof:['curriculum','learner work','completion data','teacher credentials'],risks:['outcome claims','completion drop-off'],metrics:['enrolment','completion','learner satisfaction','referrals']},
'Hospitality':{channels:['search/maps','direct booking','creators','email','partnerships'],proof:['real photos','guest reviews','location facts','flexible terms'],risks:['seasonality','platform fees','service inconsistency'],metrics:['direct booking share','occupancy','RevPAR','repeat guests']},
'Luxury / premium':{channels:['brand content','clienteling consent','events','selective creators','retail experience'],proof:['craft','provenance','service ritual','limited distribution facts'],risks:['discounting brand equity','counterfeit/grey market'],metrics:['full-price sell-through','client retention','brand search','margin']},
'Nonprofit':{channels:['story content','email consent','partners','events','search'],proof:['audited impact','beneficiary consent','transparent use of funds'],risks:['donor fatigue','sensitive stories'],metrics:['donor retention','monthly donors','cost per donor','programme outcomes']},
'Health / wellness':{channels:['education search','professionals','community','email consent'],proof:['qualified credentials','evidence limits','safety information'],risks:['medical claims','privacy','vulnerable audiences'],metrics:['qualified bookings','adherence','satisfaction','safety incidents']},
'Finance':{channels:['education','search','partners','webinars','email consent'],proof:['fees/risks disclosed','methodology','regulated status facts'],risks:['return claims','suitability','privacy'],metrics:['qualified applications','activation','retention','complaints']}
};
const objectivePlaybooks={
'Launch':['validate problem and segment','build waitlist/landing proof','seed creators/partners','launch in waves','capture objections daily'],
'Qualified leads':['define qualification','offer diagnostic/checklist','capture with consent','score and route fast','nurture non-ready leads'],
'Sales':['tighten offer and proof','remove checkout friction','retarget engaged audiences lawfully','test price/bundle','follow up abandoned intent with consent'],
'Awareness':['choose distinctive assets','repeat one memorable idea','earn distribution through useful content','measure branded search/recall'],
'Retention':['onboard to first value','educate by use case','detect risk signals','recover service failures','reward advocacy honestly'],
'Reactivation':['segment by recency/value','ask reason for leaving','offer relevant return path','respect opt-outs and frequency'],
'Expansion':['map adjacent segment/use case','localise proof and pricing','partner for distribution','test market entry small'],
'Crisis recovery':['pause risky claims','state verified facts','listen and respond','fix root cause','report corrective action']
};
function getPlaybook(sector='SaaS',objective='Launch',brief={}){
 const s=sectorPlaybooks[sector]||sectorPlaybooks.SaaS,o=objectivePlaybooks[objective]||objectivePlaybooks.Launch;
 return {sector,objective,brief:{company:brief.company||'Your company',offer:brief.offer||'your offer',audience:brief.audience||'your audience'},
  steps:o,channels:s.channels,proof:s.proof,risks:s.risks,metrics:s.metrics,
  first14Days:['Days 1-2: customer evidence + competitor teardown','Days 3-4: positioning, offer, claims/proof checklist','Days 5-7: landing + tracking + creative variants','Days 8-11: small channel tests','Days 12-14: funnel diagnosis, kill/scale decision, report'],
  approvals:['claims/proof','audience/consent','budget','final creative','privacy/accessibility']};
}

function cleanBrief(brief={}){return{company:brief.company||'Your company',offer:brief.offer||'your offer',audience:brief.audience||'your audience',pain:brief.pain||'the costly problem they want solved',proof:brief.proof||'[insert verified proof]',cta:brief.cta||'See how it works',goal:brief.goal||'qualified growth'};}
function generateCreative(brief={},type='hooks',count=8){
 const b=cleanBrief(brief),n=Math.max(1,Math.min(30,num(count)||8));
 const hooks=[`Still handling ${b.pain} the slow way?`,`What ${b.audience} check before choosing ${b.offer}`,`The hidden cost of ${b.pain}`,`A simpler way to get ${b.goal} without guessing`,`Before you buy ${b.offer}, verify these 3 things`,`We built ${b.company} for ${b.audience} who need proof, not hype`,`Stop optimising the wrong step in your funnel`,`One workflow change that makes ${b.goal} measurable`];
 const scripts=hooks.map((h,i)=>({title:`Script ${i+1}`,hook:h,beats:['0-3s: name the painful moment','3-12s: show the old workflow and cost','12-25s: demonstrate the offer step by step',`25-35s: proof — ${b.proof}`,'35-45s: objection + honest limit',`45-50s: CTA — ${b.cta}`],caption:`For ${b.audience}: ${b.offer}. Proof and limits in the comments.`,approval:'Verify every claim and obtain consent for people/reviews shown.'}));
 const posts=hooks.map((h,i)=>({title:`Post ${i+1}`,text:`${h}\n\nFor ${b.audience}, the issue is rarely effort. It is ${b.pain}.\n\n${b.company} offers ${b.offer}. Proof: ${b.proof}.\n\n${b.cta}. What would you test first?`,format:['short video','carousel','text post','poll + follow-up'][i%4]}));
 const emails=[['Welcome','Start with the first useful win',`Welcome. Here is the fastest way to evaluate ${b.offer}: 1) define your baseline, 2) run one small test, 3) compare result and cost. ${b.cta}.`],['Problem','The step most people skip',`Most ${b.audience} jump to tactics before measuring ${b.pain}. Start with the bottleneck, then choose the channel.`],['Proof','What to verify before you decide',`Do not take our word for it. Check this proof: ${b.proof}. Then compare total cost, limits and support.`],['Objection','When this is not a fit',`Honest fit check: if you do not have the problem, budget or time to implement, ${b.offer} may not be right yet.`],['Offer','A small next step',`Try the smallest useful step toward ${b.goal}. Clear price, clear limits, no fake deadline. ${b.cta}.`]].map((e,i)=>({title:`Email ${i+1}: ${e[0]}`,subject:e[1],body:e[2],footer:'Send only with valid consent/legal basis, sender identity and working opt-out.'}));
 const landing=[{title:'Landing page blueprint',headline:`${b.offer} for ${b.audience}`,subhead:`Reduce ${b.pain} with a measurable workflow. Proof: ${b.proof}.`,sections:['Hero + CTA','Problem cost','How it works in 3 steps','Verified proof','Comparison / alternatives','Price and total cost','FAQ and honest limits','Final CTA'],cta:b.cta,checks:['mobile speed','accessible contrast/forms','privacy/consent','claims evidence']}];
 const ads=hooks.map((h,i)=>({title:`Ad ${i+1}`,primaryText:`${h} ${b.company} helps ${b.audience} with ${b.offer}.`,headline:b.offer,description:`Proof: ${b.proof}`,cta:b.cta,angle:['pain','proof','comparison','workflow','objection','offer','identity','measurement'][i%8]}));
 const map={hooks:hooks.map((h,i)=>({title:`Hook ${i+1}`,text:h})),scripts,posts,emails,landing,ads};
 return (map[type]||map.hooks).slice(0,n);
}

function parseCSV(text){
 const rows=[];let row=[],cell='',quoted=false;const s=String(text||'').replace(/^\uFEFF/,'');
 for(let i=0;i<s.length;i++){const c=s[i],next=s[i+1];
  if(quoted){if(c==='"'&&next==='"'){cell+='"';i++;}else if(c==='"')quoted=false;else cell+=c;}
  else if(c==='"')quoted=true;
  else if(c===','||c===';'){row.push(cell.trim());cell='';}
  else if(c==='\n'){row.push(cell.trim());if(row.some(Boolean))rows.push(row);row=[];cell='';}
  else if(c!=='\r')cell+=c;
 }
 row.push(cell.trim());if(row.some(Boolean))rows.push(row);
 if(rows.length<2)return{headers:rows[0]||[],rows:[],errors:['CSV needs a header row and at least one data row.']};
 const headers=rows[0].map(h=>h.trim());
 return{headers,rows:rows.slice(1).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??'']))),errors:[]};
}
const metricAliases={date:['date','day','week','month'],channel:['channel','source','medium','platform','network'],campaign:['campaign','campaign name','ad group','adset'],spend:['spend','cost','amount spent','media cost'],impressions:['impressions','impr.','views'],clicks:['clicks','link clicks'],visitors:['visitors','sessions','users','landing page views'],leads:['leads','signups','registrations','conversions'],qualified:['qualified','mql','sql','qualified leads'],customers:['customers','purchases','orders','sales','paid customers'],revenue:['revenue','sales value','purchase value','conversion value']};
function pickMetric(row,key){const entries=Object.entries(row);for(const alias of metricAliases[key]){const found=entries.find(([h])=>h.toLowerCase().trim()===alias);if(found)return found[1];}return'';}
function parseMetric(v){if(v===null||v===undefined)return 0;const cleaned=String(v).replace(/[%€$£\s]/g,'').replace(/,(?=\d{3}\b)/g,'').replace(',','.');const n=Number(cleaned);return Number.isFinite(n)?n:0;}
function importAnalyticsCSV(text){
 const parsed=parseCSV(text);if(parsed.errors.length)return{...parsed,records:[],totals:null,byChannel:[]};
 const records=parsed.rows.map(r=>({date:pickMetric(r,'date'),channel:pickMetric(r,'channel')||'Unknown',campaign:pickMetric(r,'campaign'),spend:parseMetric(pickMetric(r,'spend')),impressions:parseMetric(pickMetric(r,'impressions')),clicks:parseMetric(pickMetric(r,'clicks')),visitors:parseMetric(pickMetric(r,'visitors')),leads:parseMetric(pickMetric(r,'leads')),qualified:parseMetric(pickMetric(r,'qualified')),customers:parseMetric(pickMetric(r,'customers')),revenue:parseMetric(pickMetric(r,'revenue'))}));
 const sum=key=>records.reduce((a,r)=>a+r[key],0);
 const totals={spend:sum('spend'),impressions:sum('impressions'),clicks:sum('clicks'),visitors:sum('visitors'),leads:sum('leads'),qualified:sum('qualified'),customers:sum('customers'),revenue:sum('revenue')};
 totals.ctr=safeDiv(totals.clicks,totals.impressions);totals.cpc=safeDiv(totals.spend,totals.clicks);totals.cpl=safeDiv(totals.spend,totals.leads);totals.cac=safeDiv(totals.spend,totals.customers);totals.roas=safeDiv(totals.revenue,totals.spend);
 const groups={};records.forEach(r=>{groups[r.channel]=groups[r.channel]||{channel:r.channel,spend:0,clicks:0,leads:0,customers:0,revenue:0};['spend','clicks','leads','customers','revenue'].forEach(k=>groups[r.channel][k]+=r[k]);});
 const byChannel=Object.values(groups).map(g=>({...g,cac:safeDiv(g.spend,g.customers),roas:safeDiv(g.revenue,g.spend)})).sort((a,b)=>b.spend-a.spend);
 return{headers:parsed.headers,records,totals,byChannel,errors:[]};
}
function diagnoseFunnel(input={}){
 const t=input.totals||input;const visitors=num(t.visitors||t.clicks),leads=num(t.leads),qualified=num(t.qualified),customers=num(t.customers),spend=num(t.spend),revenue=num(t.revenue);
 const rates={clickThrough:safeDiv(num(t.clicks),num(t.impressions)),visitorToLead:safeDiv(leads,visitors),leadToQualified:safeDiv(qualified,leads),qualifiedToCustomer:safeDiv(customers,qualified),leadToCustomer:safeDiv(customers,leads),roas:safeDiv(revenue,spend),cac:safeDiv(spend,customers)};
 const findings=[];
 const add=(severity,area,evidence,action)=>findings.push({severity,area,evidence,action});
 if(rates.clickThrough!==null&&rates.clickThrough<0.005)add('high','Ad / audience fit',`CTR ${(rates.clickThrough*100).toFixed(2)}%`,'Test hook, audience and offer match before increasing budget.');
 if(rates.visitorToLead!==null&&rates.visitorToLead<0.02)add('high','Landing / offer',`Visitor→lead ${(rates.visitorToLead*100).toFixed(2)}%`,'Clarify headline, proof, price/total cost, form friction and mobile speed.');
 if(leads&&!qualified)add('medium','Qualification data','Qualified count is missing or zero','Track qualification separately; do not optimise only for cheap leads.');
 if(rates.leadToQualified!==null&&qualified&&rates.leadToQualified<0.25)add('high','Lead quality',`Lead→qualified ${(rates.leadToQualified*100).toFixed(1)}%`,'Tighten targeting, qualification questions and sales feedback loop.');
 if(rates.qualifiedToCustomer!==null&&customers&&rates.qualifiedToCustomer<0.15)add('medium','Sales / offer close',`Qualified→customer ${(rates.qualifiedToCustomer*100).toFixed(1)}%`,'Audit objections, price, proof, response time and follow-up.');
 if(rates.roas!==null&&rates.roas<1)add('high','Economics',`ROAS ${rates.roas.toFixed(2)}`,'Pause scaling; check margin, attribution window, incrementality and CAC payback.');
 if(!findings.length)add('low','No obvious bottleneck','Rates are not below the built-in warning thresholds','Keep testing incrementality, cohort quality and retention; thresholds are heuristics, not benchmarks.');
 return{rates,findings,nextExperiments:['One-variable landing headline/proof test','Audience or hook test with qualified conversion as primary metric','Follow-up speed / lifecycle test','Holdout or geo test where feasible']};
}
function forecastScenarios(x={}){
 const months=Math.max(1,Math.min(36,num(x.months)||12)),baseTraffic=num(x.monthlyVisitors||10000),conv=num(x.conversionRate||2)/100,aov=num(x.averageOrderValue||80),cac=num(x.cac||60),retention=Math.min(0.99,num(x.monthlyRetention||85)/100),margin=num(x.grossMargin||70)/100,growth=num(x.monthlyGrowth||3)/100;
 const scenarios={conservative:{traffic:0.7,conv:0.75,aov:0.9,cac:1.35,growth:growth*0.4},base:{traffic:1,conv:1,aov:1,cac:1,growth},upside:{traffic:1.35,conv:1.3,aov:1.12,cac:0.8,growth:growth*1.7}};
 return Object.fromEntries(Object.entries(scenarios).map(([name,m])=>{
  let active=0,totalRevenue=0,totalSpend=0;const rows=[];
  for(let month=1;month<=months;month++){const visitors=baseTraffic*m.traffic*Math.pow(1+m.growth,month-1);const newCustomers=visitors*conv*m.conv;active=active*retention+newCustomers;const revenue=active*aov*m.aov;const spend=newCustomers*cac*m.cac;totalRevenue+=revenue;totalSpend+=spend;rows.push({month,visitors:Math.round(visitors),newCustomers:Math.round(newCustomers),activeCustomers:Math.round(active),revenue:Math.round(revenue),spend:Math.round(spend),contribution:Math.round(revenue*margin-spend)});}
  return[name,{rows,totalRevenue:Math.round(totalRevenue),totalSpend:Math.round(totalSpend),contribution:Math.round(totalRevenue*margin-totalSpend),assumptions:m}];
 }));
}
function calendarExports(plan,startDate='2026-01-05'){
 const start=new Date(`${startDate}T09:00:00Z`);const events=[];
 (plan.calendar||[]).forEach((week,i)=>{week.deliverables.forEach((d,j)=>{const date=new Date(start);date.setUTCDate(start.getUTCDate()+i*7+j);events.push({date:date.toISOString().slice(0,10),title:`Week ${week.week}: ${week.theme} — ${d}`,description:`Owner: assign. Approval: claims, consent, budget and final creative before publishing.`});});});
 const csv=['date,title,description',...events.map(e=>[e.date,e.title,e.description].map(v=>`"${String(v).replace(/"/g,'""')}"`).join(','))].join('\n');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Marketing Agency OS//EN',...events.flatMap((e,i)=>['BEGIN:VEVENT',`UID:marketing-agency-${i}@local`,`DTSTART:${e.date.replace(/-/g,'')}T090000Z`,`SUMMARY:${e.title.replace(/,/g,'\\,')}`,`DESCRIPTION:${e.description.replace(/,/g,'\\,')}`,'END:VEVENT']),'END:VCALENDAR'].join('\r\n');
 return{events,csv,ics};
}

const templateCategories=['Strategy','Research','Brand','Content','Social','SEO','Paid media','Email','Landing/CRO','PR/Partnerships','Analytics','Compliance'];
const templates=templateCategories.flatMap((category,ci)=>['Brief','Checklist','Prompt','Report'].map((kind,ki)=>({
 id:`template-${ci+1}-${ki+1}`,category,kind,title:`${category} ${kind}`,
 body:`# ${category} ${kind}\n\nObjective:\nAudience:\nEvidence / sources:\nAssumptions:\nDeliverable:\nMetric + baseline:\nOwner + deadline:\nRisks / compliance:\nApproval required before external action:\n\nPrompt: Act as the ${category} division. Separate facts, assumptions and opinions. Propose options with trade-offs, define the metric before execution, and flag claims/consent/privacy/accessibility issues. Do not publish, send, spend or contact anyone without explicit human approval.`
})));
function searchTemplates(query='',category=''){const q=String(query).toLowerCase();return templates.filter(t=>(!category||t.category===category)&&(!q||`${t.title} ${t.body}`.toLowerCase().includes(q)));}

function scoreCreative(text='',brief={}){
 const s=String(text),lower=s.toLowerCase(),b=cleanBrief(brief);const flags=[];
 const hasNumber=/\d/.test(s),hasProof=/(proof|evidence|case study|review|result|data|verified|source)/i.test(s),hasCTA=/(book|buy|start|see|try|download|join|request|compare|learn|sign up)/i.test(s),audienceHit=b.audience&&lower.includes(b.audience.toLowerCase().split(' ')[0]);
 const risky=[['guaranteed','Guarantee claim needs strong substantiation and legal review'],['best','Superlative needs comparative evidence'],['#1','Ranking claim needs source/date/method'],['only today','Urgency must be real and documented'],['limited time','Urgency must be real and documented'],['miracle','Health/performance claim risk'],['free','Check total cost and conditions'],['everyone','Universal claim is rarely substantiated']];
 risky.forEach(([word,msg])=>{if(lower.includes(word))flags.push({word,message:msg});});
 const dimensions={clarity:Math.min(100,35+(s.length>40?20:0)+(hasCTA?20:0)+(audienceHit?15:0)+(s.split(/[.!?]/).filter(Boolean).length<=4?10:0)),specificity:Math.min(100,25+(hasNumber?30:0)+(hasProof?25:0)+(audienceHit?20:0)),proof:Math.min(100,15+(hasProof?45:0)+(hasNumber?25:0)+(/source|verified/i.test(s)?15:0)),cta:hasCTA?90:25,compliance:Math.max(0,100-flags.length*22-(hasProof?0:10))};
 const overall=Math.round(Object.values(dimensions).reduce((a,v)=>a+v,0)/Object.keys(dimensions).length);
 return{overall,dimensions,flags,recommendations:[!hasProof&&'Add verified proof or remove performance claims.',!hasCTA&&'Add one clear next step.',!hasNumber&&'Add a specific, substantiated detail where honest.',flags.length&&'Resolve flagged claims before approval.','Check consent, disclosure, accessibility and platform policy.'].filter(Boolean)};
}

const examples=[
{name:'Local coaching app launch',sector:'SaaS',objective:'Launch',brief:{company:'Example Studio',offer:'a booking app for local coaches',audience:'independent coaches',pain:'lost bookings in messages',proof:'[insert pilot result with permission]',cta:'Book a demo',budget:3000}},
{name:'Premium skincare e-commerce',sector:'E-commerce',objective:'Sales',brief:{company:'Example Skin',offer:'a fragrance-free moisturiser',audience:'sensitive-skin shoppers',pain:'confusing ingredient claims',proof:'[insert verified review count and method]',cta:'Compare ingredients',budget:5000}},
{name:'B2B consultancy pipeline',sector:'B2B services',objective:'Qualified leads',brief:{company:'Example Advisory',offer:'operations diagnostic',audience:'COO teams in mid-size firms',pain:'slow handoffs between teams',proof:'[insert client outcome with permission]',cta:'Request diagnostic',budget:8000}}
];
function createProject(input={}){
 const now=input.createdAt||new Date().toISOString();
 return{id:input.id||`project-${Date.now()}`,name:input.name||input.company||'Untitled client',sector:input.sector||'SaaS',objective:input.objective||'Launch',brief:cleanBrief(input.brief||input),budget:num(input.budget||input.brief?.budget),status:input.status||'draft',createdAt:now,updatedAt:now,notes:input.notes||'',analytics:input.analytics||null};
}
function projectReport(project,analytics=null){
 const p=createProject(project);const plan=makePlan({...p.brief,budget:p.budget});const playbook=getPlaybook(p.sector,p.objective,p.brief);
 const diag=analytics?diagnoseFunnel(analytics):null;
 return `# ${p.name} — Marketing Agency Report\n\nStatus: ${p.status}\nSector: ${p.sector}\nObjective: ${p.objective}\nBudget: ${p.budget}\n\n## Positioning\n${plan.positioning}\n\n## Playbook\nSteps: ${playbook.steps.join(' → ')}\nChannels: ${playbook.channels.join(', ')}\nProof to earn/use: ${playbook.proof.join(', ')}\nRisks: ${playbook.risks.join(', ')}\nMetrics: ${playbook.metrics.join(', ')}\n\n## 90-day campaign\n${plan.campaign.map(c=>`- ${c.phase}: ${c.work}`).join('\n')}\n\n## Budget allocation\n${plan.allocation.map(c=>`- ${c.name}: ${Math.round(c.amount)} (${Math.round(c.share*100)}%)`).join('\n')}\n${diag?`\n## Funnel diagnosis\n${diag.findings.map(f=>`- [${f.severity}] ${f.area}: ${f.evidence}. ${f.action}`).join('\n')}\n`:''}\n## Approvals\n${plan.approvals.map(a=>`- ${a}`).join('\n')}\n\nNo publishing, sending, spending or contacting people without explicit human approval.`;
}

return {version:'2.0.0',divisions:catalog.divisions,roles:catalog.roles,skills:catalog.skills,economics,funnel,budgetAllocation,abSampleSize,routeMission,makePlan,exportPack,schoolPrograms,schoolMap,sectorPlaybooks,objectivePlaybooks,getPlaybook,generateCreative,parseCSV,importAnalyticsCSV,diagnoseFunnel,forecastScenarios,calendarExports,templates,searchTemplates,scoreCreative,examples,createProject,projectReport};
});
