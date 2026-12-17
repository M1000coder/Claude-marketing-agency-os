const A=window.MarketingAgency,$=id=>document.getElementById(id);
const fmt=(v,d=2)=>v===null||v===undefined||!Number.isFinite(v)?'—':Number(v).toLocaleString(undefined,{maximumFractionDigits:d});
divisionCount.textContent=A.divisions.length;roleCount.textContent=A.roles.length;skillCount.textContent=A.skills.length.toLocaleString();
A.divisions.forEach(d=>{const o=document.createElement('option');o.value=o.textContent=d.name;divisionFilter.appendChild(o);});
function brief(){return{company:company.value,offer:offer.value,audience:audience.value,goal:goal.value,budget:Number(budget.value),pain:pain.value,proof:proof.value,cta:cta.value};}
function renderPlan(){const p=A.makePlan(brief());planOut.textContent=`POSITIONING\n${p.positioning}\n\nSTRATEGY\n${p.strategy.map((s,i)=>`${i+1}. ${s}`).join('\n')}\n\n90-DAY CAMPAIGN\n${p.campaign.map(c=>`${c.phase}: ${c.work}`).join('\n')}\n\nBUDGET\n${p.allocation.map(c=>`${c.name}: ${fmt(c.amount,0)} (${fmt(c.share*100,0)}%)`).join('\n')}\n\n12-WEEK CALENDAR\n${p.calendar.map(c=>`Week ${c.week} — ${c.theme}: ${c.deliverables.join(', ')}`).join('\n')}\n\nMETRICS: ${p.metrics.join(', ')}\nAPPROVALS: ${p.approvals.join(', ')}`;}
planBtn.onclick=renderPlan;renderPlan();
exportBtn.onclick=()=>{const blob=new Blob([A.exportPack(target.value,brief())],{type:'text/markdown'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`marketing-agency-${target.value}.md`;a.click();URL.revokeObjectURL(a.href);};
function skillCard(s){return`<article class="mini"><small>${s.division}</small><h3>${s.name}</h3><p><b>${s.role}</b></p><p>Deliverable: ${s.deliverable}</p><p>${s.workflow.join(' → ')}</p></article>`;}
function renderRoute(){routeOut.innerHTML=A.routeMission(mission.value,12).map(skillCard).join('');}
routeBtn.onclick=renderRoute;renderRoute();
function renderCalc(){const e=A.economics({spend:spend.value,clicks:clicks.value,leads:leads.value,customers:customers.value,revenue:revenue.value,arpa:arpa.value,grossMargin:margin.value,retention:retention.value});
 const rows=[['CPC',e.cpc],['Cost / lead',e.cpl],['CAC',e.cac],['ROAS',e.roas],['LTV',e.ltv],['LTV:CAC',e.ltvCac],['Payback (months)',e.paybackMonths],['Click → lead %',e.clickToLead*100],['Lead → customer %',e.leadToCustomer*100],['Contribution',e.contribution]];
 calcOut.innerHTML=rows.map(r=>`<article class="mini"><small>${r[0]}</small><h3>${fmt(r[1])}</h3></article>`).join('');}
calcBtn.onclick=renderCalc;renderCalc();
function renderAB(){const n=A.abSampleSize(baseline.value,mde.value);abOut.textContent=n?`Approximately ${n.toLocaleString()} visitors per variant (80% power, 5% alpha, normal approximation). Pre-register the primary metric and stopping rule.`:'Enter a valid baseline and lift.';}
abBtn.onclick=renderAB;renderAB();
function renderCatalog(){const q=search.value.toLowerCase(),d=divisionFilter.value;const found=A.skills.filter(s=>(!d||s.division===d)&&(!q||`${s.name} ${s.division} ${s.role} ${s.deliverable}`.toLowerCase().includes(q)));
 catalogMeta.textContent=`${found.length.toLocaleString()} matching skills — showing first 24.`;catalogOut.innerHTML=found.slice(0,24).map(skillCard).join('');}
search.oninput=divisionFilter.onchange=renderCatalog;renderCatalog();
aiBtn.onclick=async()=>{aiOut.textContent='Working…';try{const headers={'Content-Type':'application/json'};if(aiKey.value)headers.Authorization=`Bearer ${aiKey.value}`;
 const r=await fetch(aiEndpoint.value,{method:'POST',headers,body:JSON.stringify({model:aiModel.value,messages:[{role:'system',content:'Critique this marketing plan. Separate facts, assumptions and risks. Do not invent proof.'},{role:'user',content:planOut.textContent}]})});
 const j=await r.json();aiOut.textContent=j.choices?.[0]?.message?.content||JSON.stringify(j,null,2);}catch(e){aiOut.textContent=`AI endpoint error: ${e.message}. Check CORS, endpoint and model.`;}};

// ---------- V2 UI ----------
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const download=(name,content,type='text/plain')=>{const blob=new Blob([content],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);};
schoolCount.textContent=A.schoolPrograms.length;templateCount.textContent=A.templates.length;
Object.keys(A.sectorPlaybooks).forEach(x=>{const o=document.createElement('option');o.value=o.textContent=x;sector.appendChild(o);});
Object.keys(A.objectivePlaybooks).forEach(x=>{const o=document.createElement('option');o.value=o.textContent=x;objective.appendChild(o);});
[...new Set(A.templates.map(t=>t.category))].forEach(x=>{const o=document.createElement('option');o.value=o.textContent=x;templateCategory.appendChild(o);});

function renderSchools(){const found=A.schoolMap(schoolSearch.value);schoolMeta.textContent=`${found.length} school programme maps — showing first 9.`;
 schoolOut.innerHTML=found.slice(0,9).map(s=>`<article class="mini"><small>${esc(s.program)}</small><h3>${esc(s.school)}</h3><p><b>Concepts:</b> ${esc(s.concepts.join(', '))}</p><p><b>Divisions:</b> ${esc(s.divisions.join(', '))}</p><p><b>Example roles:</b> ${esc(s.roles.slice(0,4).join(', '))}</p><p><b>Example skills:</b> ${esc(s.skills.slice(0,4).map(x=>x.name).join(' • '))}</p><p>${esc(s.coverage)}</p><p><a href="${esc(s.source)}" target="_blank" rel="noopener">Official public source</a></p></article>`).join('');}
schoolSearch.oninput=renderSchools;renderSchools();

function renderPlaybook(){const p=A.getPlaybook(sector.value,objective.value,brief());
 playbookOut.textContent=`${p.sector} — ${p.objective}\n\nSTEPS\n${p.steps.map((x,i)=>`${i+1}. ${x}`).join('\n')}\n\nCHANNELS: ${p.channels.join(', ')}\nPROOF: ${p.proof.join(', ')}\nRISKS: ${p.risks.join(', ')}\nMETRICS: ${p.metrics.join(', ')}\n\nFIRST 14 DAYS\n${p.first14Days.join('\n')}\n\nAPPROVALS: ${p.approvals.join(', ')}`;}
playbookBtn.onclick=renderPlaybook;sector.onchange=objective.onchange=renderPlaybook;renderPlaybook();

function creativeText(item){if(item.text)return item.text;if(item.beats)return `${item.hook}\n${item.beats.join('\n')}\nCaption: ${item.caption}\n${item.approval}`;if(item.subject)return `Subject: ${item.subject}\n\n${item.body}\n\n${item.footer}`;if(item.headline)return `${item.headline}\n${item.subhead||item.description||''}\n${(item.sections||[]).join(' → ')}\nCTA: ${item.cta}`;if(item.primaryText)return `${item.primaryText}\nHeadline: ${item.headline}\n${item.description}\nCTA: ${item.cta}\nAngle: ${item.angle}`;return JSON.stringify(item,null,2);}
function renderCreative(){const items=A.generateCreative(brief(),creativeType.value,Number(creativeCount.value));
 creativeOut.innerHTML=items.map(item=>`<article class="mini"><h3>${esc(item.title)}</h3><p>${esc(creativeText(item)).replace(/\n/g,'<br>')}</p><button class="secondary score-generated" data-copy="${esc(creativeText(item))}">Score this</button></article>`).join('');
 document.querySelectorAll('.score-generated').forEach(btn=>btn.onclick=()=>{scoreText.value=btn.dataset.copy;renderScore();scoreText.scrollIntoView({behavior:'smooth'});});}
creativeBtn.onclick=renderCreative;creativeType.onchange=renderCreative;renderCreative();
function renderScore(){const r=A.scoreCreative(scoreText.value,brief());
 scoreOut.textContent=`OVERALL: ${r.overall}/100\n${Object.entries(r.dimensions).map(([k,v])=>`${k}: ${v}/100`).join('\n')}\n\nFLAGS\n${r.flags.length?r.flags.map(f=>`- ${f.word}: ${f.message}`).join('\n'):'- none detected by simple rules'}\n\nRECOMMENDATIONS\n${r.recommendations.map(x=>`- ${x}`).join('\n')}`;}
scoreBtn.onclick=renderScore;renderScore();

let lastAnalytics=null;
function renderAnalytics(){const imported=A.importAnalyticsCSV(csvText.value);lastAnalytics=imported;
 if(imported.errors.length){analyticsOut.innerHTML='';diagnosisOut.textContent=imported.errors.join('\n');return;}
 const t=imported.totals,d=A.diagnoseFunnel(imported);
 const cards=[['Rows',imported.records.length],['Spend',t.spend],['Clicks',t.clicks],['Leads',t.leads],['Qualified',t.qualified],['Customers',t.customers],['Revenue',t.revenue],['CTR %',t.ctr===null?null:t.ctr*100],['CPC',t.cpc],['CPL',t.cpl],['CAC',t.cac],['ROAS',t.roas]];
 analyticsOut.innerHTML=cards.map(([k,v])=>`<article class="mini"><small>${esc(k)}</small><h3>${fmt(v)}</h3></article>`).join('')+imported.byChannel.map(g=>`<article class="mini"><small>Channel</small><h3>${esc(g.channel)}</h3><p>Spend ${fmt(g.spend,0)} • Leads ${fmt(g.leads,0)} • Customers ${fmt(g.customers,0)} • CAC ${fmt(g.cac)} • ROAS ${fmt(g.roas)}</p></article>`).join('');
 diagnosisOut.textContent=`FUNNEL DIAGNOSIS\n${d.findings.map(f=>`[${f.severity}] ${f.area}: ${f.evidence}\n→ ${f.action}`).join('\n\n')}\n\nNEXT EXPERIMENTS\n${d.nextExperiments.map(x=>`- ${x}`).join('\n')}`;}
csvBtn.onclick=renderAnalytics;renderAnalytics();
csvFile.onchange=async()=>{const file=csvFile.files[0];if(!file)return;csvText.value=await file.text();renderAnalytics();};

function renderForecast(){const f=A.forecastScenarios({monthlyVisitors:fcVisitors.value,conversionRate:fcConv.value,averageOrderValue:fcAov.value,cac:fcCac.value,monthlyRetention:fcRetention.value,grossMargin:fcMargin.value,monthlyGrowth:fcGrowth.value,months:fcMonths.value});
 forecastOut.innerHTML=Object.entries(f).map(([name,s])=>{const last=s.rows[s.rows.length-1];return`<article class="mini"><small>${esc(name)}</small><h3>${fmt(s.contribution,0)} contribution</h3><p>Revenue ${fmt(s.totalRevenue,0)} • Spend ${fmt(s.totalSpend,0)}</p><p>Final month: ${fmt(last.visitors,0)} visitors, ${fmt(last.newCustomers,0)} new customers, ${fmt(last.activeCustomers,0)} active.</p></article>`;}).join('');}
forecastBtn.onclick=renderForecast;renderForecast();

function renderTemplates(){const found=A.searchTemplates(templateSearch.value,templateCategory.value);templateMeta.textContent=`${found.length} templates — showing first 12.`;
 templateOut.innerHTML=found.slice(0,12).map(t=>`<article class="mini"><small>${esc(t.category)} • ${esc(t.kind)}</small><h3>${esc(t.title)}</h3><p>${esc(t.body.slice(0,260))}…</p><button class="secondary download-template" data-id="${esc(t.id)}">Download</button></article>`).join('');
 document.querySelectorAll('.download-template').forEach(btn=>btn.onclick=()=>{const t=A.templates.find(x=>x.id===btn.dataset.id);download(`${t.id}.md`,t.body,'text/markdown');});}
templateSearch.oninput=templateCategory.onchange=renderTemplates;renderTemplates();

const projectKey='marketing-agency-os-projects-v2';
const loadProjects=()=>{try{return JSON.parse(localStorage.getItem(projectKey)||'[]');}catch{return[];}};
const storeProjects=projects=>localStorage.setItem(projectKey,JSON.stringify(projects));
function currentProject(){return A.createProject({name:projectName.value,sector:sector.value,objective:objective.value,brief:brief(),budget:Number(budget.value),analytics:lastAnalytics?lastAnalytics.totals:null});}
function renderProjects(){const projects=loadProjects();
 projectOut.innerHTML=projects.length?projects.map(p=>`<article class="mini"><small>${esc(p.sector)} • ${esc(p.objective)} • ${esc(p.status)}</small><h3>${esc(p.name)}</h3><p>${esc(p.brief.company)} — ${esc(p.brief.offer)}</p><button class="secondary load-project" data-id="${esc(p.id)}">Load</button><button class="secondary report-project" data-id="${esc(p.id)}">Report</button><button class="secondary delete-project" data-id="${esc(p.id)}">Delete</button></article>`).join(''):'<p>No saved projects yet.</p>';
 document.querySelectorAll('.load-project').forEach(btn=>btn.onclick=()=>{const p=loadProjects().find(x=>x.id===btn.dataset.id);if(!p)return;projectName.value=p.name;sector.value=p.sector;objective.value=p.objective;company.value=p.brief.company;offer.value=p.brief.offer;audience.value=p.brief.audience;pain.value=p.brief.pain;proof.value=p.brief.proof;cta.value=p.brief.cta;goal.value=p.brief.goal;budget.value=p.budget;renderPlan();renderPlaybook();renderCreative();});
 document.querySelectorAll('.report-project').forEach(btn=>btn.onclick=()=>{const p=loadProjects().find(x=>x.id===btn.dataset.id);projectReportOut.textContent=A.projectReport(p,p.analytics);});
 document.querySelectorAll('.delete-project').forEach(btn=>btn.onclick=()=>{storeProjects(loadProjects().filter(x=>x.id!==btn.dataset.id));renderProjects();});}
saveProjectBtn.onclick=()=>{const projects=loadProjects();projects.unshift(currentProject());storeProjects(projects.slice(0,50));renderProjects();projectReportOut.textContent='Saved locally in this browser.';};
reportBtn.onclick=()=>{const report=A.projectReport(currentProject(),lastAnalytics);projectReportOut.textContent=report;download('marketing-agency-report.md',report,'text/markdown');};
calendarCsvBtn.onclick=()=>download('marketing-calendar.csv',A.calendarExports(A.makePlan(brief()),calendarStart.value).csv,'text/csv');
calendarIcsBtn.onclick=()=>download('marketing-calendar.ics',A.calendarExports(A.makePlan(brief()),calendarStart.value).ics,'text/calendar');
exampleOut.innerHTML=A.examples.map((e,i)=>`<article class="mini"><small>${esc(e.sector)} • ${esc(e.objective)}</small><h3>${esc(e.name)}</h3><p>${esc(e.brief.company)} — ${esc(e.brief.offer)} for ${esc(e.brief.audience)}.</p><button class="secondary load-example" data-index="${i}">Load example</button></article>`).join('');
document.querySelectorAll('.load-example').forEach(btn=>btn.onclick=()=>{const e=A.examples[Number(btn.dataset.index)];projectName.value=e.name;sector.value=e.sector;objective.value=e.objective;company.value=e.brief.company;offer.value=e.brief.offer;audience.value=e.brief.audience;pain.value=e.brief.pain;proof.value=e.brief.proof;cta.value=e.brief.cta;budget.value=e.brief.budget;renderPlan();renderPlaybook();renderCreative();window.scrollTo({top:0,behavior:'smooth'});});
renderProjects();
