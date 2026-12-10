(function(){
  var $=function(id){return document.getElementById(id)};
  var PERSONA={
    teacher:"an experienced, practical K-12 instructional coach and curriculum specialist who helps busy classroom teachers",
    admin:"an experienced school administrator and operations consultant who helps busy school leaders"
  };
  var TASKS={
    teacher:[
      {id:"lesson",label:"plan a lesson",what:"plan a lesson",q:{key:"Standard or skill, and a common mistake",label:"The standard or skill, and a mistake students often make (optional)",ph:"Example: add fractions with unlike denominators; students add the denominators"},verify:["Check the standard wording and any examples or answers for accuracy.","Say the timing out loud. Does each part fit your block?"],out:["A clear learning objective in student-friendly words","Materials needed","A short warm-up","Direct instruction or modeling, step by step","Guided practice","Independent practice","Two questions to ask while students work, and the most common mistake with what to say when I see it","A quick check for understanding","Ways to support students who struggle and extend students who are ready","An exit ticket","Suggested time for each part"]},
      {id:"smallgroup",label:"plan small groups, differentiation or intervention",what:"plan differentiated small-group instruction and intervention",groups:true,out:["A quick 3 to 5 item check to confirm who belongs in each group","A rotation schedule with times for each group","A short mini-lesson for each group, with an example","A task for each non-teacher station that students can do without me","A day-by-day plan for the next 5 days that includes a way to monitor progress","What to try if a group is still stuck, including going back one prerequisite skill"]},
      {id:"intervention",label:"close a skill gap with a reteach or intervention plan",what:"plan a reteach or academic intervention for a skill gap",out:["The prerequisite skills to check first, working backward","A 4 to 6 week plan with a weekly focus","Short daily activities of 10 to 20 minutes","How to monitor progress each week","Clear signs a student is ready to move on","When to bring in my school's support team"]},
      {id:"feedback",label:"give feedback on student work",what:"give effective feedback on student work",out:["A simple feedback framework: one strength, one next step, one question","Sentence stems I can reuse","Two or three examples of specific, kind feedback for different performance levels","A 2-minute conference script","A fast way to give feedback to a whole class when time is short"],extra:"I will not paste student names or full student work. Ask me to describe the work or criteria if you need more."},
      {id:"rubric",label:"build a rubric or checklist",what:"create a rubric and checklist",out:["A 4-level rubric in a table with clear criteria","A student-friendly version in kid language","A short checklist students can use before turning work in","One example of each level"]},
      {id:"assessment",label:"create a quick quiz or assessment",what:"create a quick assessment",out:["A mix of question types","An answer key","A short scoring guide","What each missed question tells me about what to reteach"]},
      {id:"behavior",label:"plan for a behavior that keeps happening",what:"plan for one behavior that keeps happening in my classroom",q:{key:"How often it happens, and when",label:"How often it happens, and when (time of day, activity) (optional)",ph:"Example: calling out during whole-group math, about 10 times a day"},verify:["Check your plan against any IEP or behavior plan. Follow those first.","Run it by your school's support team before you start.","Track it for two weeks so you know whether it works."],out:["A plain description of the behavior in words I could see and hear, with no labels","Likely triggers to check: time of day, activity, transitions, attention, or avoiding work","Prevention: a pre-correction I can say before the tricky moment, one routine change, and one seating or grouping idea","What to say and do in the moment, in three short steps","How to teach and praise the replacement behavior, with behavior-specific praise examples","A simple tally sheet to track it for two weeks","When to bring in my school's support team"],extra:"Treat this as a classroom plan, not a diagnosis. If a student has an IEP or behavior plan, follow it."},
      {id:"deescalate",label:"calm a tense moment with a student",what:"calm a tense moment with a student and reset",verify:["Practice the words out loud first so they sound like you.","If anyone is in danger, follow your school's safety procedures and get help first."],out:["Calm, short words I can say in the first 10 seconds","Body language, voice and space tips","What not to say","Two face-saving choices I can offer","How to reconnect and reset after the moment","When and how to get help right away for safety"],extra:"If anyone is in danger, tell me to follow my school's safety procedures and call for help first."},
      {id:"subplan",label:"write sub plans",what:"write plans a substitute can follow",verify:["Replace every placeholder with real names, rooms and phone numbers.","Ask a colleague to read it as if they were the sub."],out:["A one-page overview: schedule, routines, and where things are","A block-by-block plan with times","Simple, self-running activities with directions a sub can follow","Behavior expectations and who to call for help, using placeholders","Early-finisher tasks","A short note for the sub to leave me at the end of the day"]},
      {id:"family",label:"write a message to families",what:"write a message to families",out:["A clear subject line","A short, warm message of 120 to 180 words","One clear call to action","A second, shorter version for a text or app message"]},
      {id:"familybehavior",label:"write to a parent about a behavior concern",what:"write a message to a family about a behavior concern",verify:["Read it as the parent would. Remove jargon and anything that sounds like blame.","Check dates, details and what you promised to do."],out:["A clear subject line","A short message of 120 to 180 words that starts with something positive","A factual description of what happened, with no labels","What we are doing at school","One small thing the family can do to help","An invitation to talk, with times"]},
      {id:"update",label:"write a class newsletter or update",what:"write a class newsletter or weekly update",out:["A catchy title","Short sections for what we learned, what is coming up and reminders","A friendly closing","A version I can paste into an app or email"]}
    ],
    admin:[
      {id:"budget",label:"plan a budget or find funding",what:"plan a school budget and find funding sources",out:["A simple budget framework with categories and a one-page template I can fill in","Places a school like mine can often save or cut without hurting students","The types of funding to look into (grants, local foundations, fundraisers, business partnerships, state or federal programs) and what each usually requires","A realistic timeline and checklist for applying","A short script for asking a funder, donor or local business for support","A list of numbers and facts I must confirm myself"],extra:"Do not invent specific grant names, deadlines or award amounts. Tell me what kinds of funders to search for so I can verify details."},
      {id:"followup",label:"follow up on work without following behind people",what:"build a follow-up and accountability system so I can make sure work is done correctly without following behind people",out:["A clear way to set expectations: who owns what, by when, and what \"done correctly\" looks like","A simple tracker or checklist I can set up in a shared document or spreadsheet","A weekly 15-minute check-in format","Wording for a friendly reminder and for a firm but respectful conversation when something is missed","How to spot patterns, and when to coach, retrain or escalate","Ways to help staff catch their own mistakes before I have to"]},
      {id:"fires",label:"stop putting out fires and build systems",what:"move from constantly putting out fires to building systems and training that prevent them",out:["A way to sort the last month of fires into repeat problems and one-time events","The top 3 repeat problems to fix first, and why","For each one, a simple prevention system and a short staff training of 10 to 20 minutes","A weekly protected-time plan so I can work on systems, even if it is only 2 hours","What I can delegate, delay or stop doing","A 30-day plan with one small win each week","Words to explain to my team what I am changing and why"]},
      {id:"parentstaff",label:"balance parent demands and being there for teachers",what:"balance the demands of parents with being physically available for teachers",out:["A triage system for parent contacts: what needs a same-day reply, what can wait, and what a teacher should handle","A communication plan with response-time promises, preferred channels and office hours","A short message to families explaining how and when to reach us","A schedule that protects blocks of time to be visible for teachers, such as walkthroughs, drop-ins and planning support","Scripts for setting limits politely with a demanding parent","What to hand to office staff or teachers"]},
      {id:"discipline",label:"reform student discipline",what:"reform our student discipline system",out:["A plan to review our discipline data without student names: what to count and which patterns to look for","A tiered response system with consequences matched to the behavior, including restorative options and teaching replacement behaviors","How to use PBIS ideas: expectations, teaching routines and recognition","Clear guidelines for what teachers handle in class and what goes to the office","A family-facing explanation of the changes","A rollout plan with staff training and a way to check if it is working after 6 to 8 weeks","Special considerations for students with IEPs or 504 plans"],extra:"Do not use real student names or details. Follow my school's policies, state law and student-rights requirements, and flag where I should get legal or district review."},
      {id:"aipolicy",label:"write AI-use guidance for staff",what:"write simple AI-use guidance for my staff",verify:["Have your attorney, district or board review it before you adopt it.","Check it against student-privacy rules and your technology policy.","Ask two teachers whether they could follow it on a busy day."],out:["A one-page, plain-language policy: purpose, who it applies to, and what staff may and may not do","A short list of what must never go into an AI tool, such as student names or records","A way for staff to check AI work before they use it","A one-page cheat sheet for staff","Questions leadership, the district or an attorney should decide before adopting it","A short staff training and a 30-day rollout plan"],extra:"This is not legal advice. Flag anything that needs legal, district or board review."},
      {id:"memo",label:"write a staff memo or announcement",what:"write a staff memo or announcement",out:["A clear subject line","A short opening that says what this is and why it matters","The key details in bullets: what, who, when, what staff must do","A supportive, respectful close","A one-sentence version for a quick message"]},
      {id:"familycomm",label:"write a family or community communication",what:"write a communication to families or the community",out:["A clear subject line","A calm, clear message of 150 to 250 words","The next step families should take, if any","A shorter text-message version","A short list of questions families might ask and suggested answers"]},
      {id:"agenda",label:"plan a meeting agenda",what:"plan a meeting agenda",out:["The meeting purpose and desired outcomes","A timed agenda","Who leads each item","A short list of decisions to make","A follow-up message with action items and owners"]},
      {id:"policy",label:"draft a policy or handbook section",what:"draft a policy or handbook section",out:["A plain-language draft with headings","The purpose, who it applies to, and the procedure in steps","Questions my leadership team should decide before adopting it","A list of anything that needs legal or district review"]},
      {id:"schedule",label:"build a schedule, duty or coverage plan",what:"plan a schedule, duty or coverage plan",out:["A proposed schedule in a table","Notes on conflicts and tight spots","A fair way to rotate duties","A short message to staff explaining the plan"]},
      {id:"pd",label:"plan a staff training or PD session",what:"plan a staff professional development session",out:["Learning goals for staff","A timed agenda","An opening activity and a practice activity","A way to check what staff learned","A follow-up plan for the next 4 weeks"]},
      {id:"observe",label:"prepare walkthrough or observation feedback",what:"prepare supportive classroom walkthrough or observation feedback",out:["A simple feedback structure: strength, question, next step","Sample wording that is specific and kind","A short coaching conversation script","A follow-up plan"],extra:"I will not name any teacher or student."},
      {id:"grant",label:"outline a grant narrative or funding request",what:"outline a grant narrative or funding request",out:["A statement of need written in plain language","Goals and measurable outcomes","Activities and a timeline","A simple evaluation plan","A list of facts and numbers I must fill in myself"]}
    ]
  };
  function el(tag,text){var e=document.createElement(tag);if(text!=null)e.textContent=text;return e}
  function current(){var list=TASKS[$('tpRole').value];for(var i=0;i<list.length;i++){if(list[i].id===$('tpTask').value)return list[i]}return list[0]}
  function fillTasks(){
    var list=TASKS[$('tpRole').value],sel=$('tpTask');
    sel.textContent="";
    list.forEach(function(t){var o=el('option',t.label);o.value=t.id;sel.appendChild(o)});
    syncGroups();
  }
  function syncGroups(){$('tpGroups').hidden=!current().groups;var t=current(),w=$('tpExtraWrap');if(w){w.hidden=!t.q;if(t.q){$('tpExtraLabel').textContent=t.q.label;$('tpExtra').placeholder=t.q.ph}}}
  function num(id){var v=parseInt($(id).value,10);return isNaN(v)||v<0?0:v}
  function val(id){return $(id).value.trim()}
  function build(){
    var goal=val('tpGoal'),status=$('tpStatus');
    if(!goal){status.textContent="Tell me what you need in the box above, and I will build the prompt.";$('tpResult').hidden=true;$('tpCopy').hidden=true;$('tpGoal').focus();return}
    status.textContent="";
    var role=$('tpRole').value,t=current(),L=[];
    L.push("You are "+PERSONA[role]+".","");
    L.push("TASK","Help me "+t.what+".","");
    L.push("ABOUT MY SITUATION");
    L.push("- My role: "+(role==="teacher"?"classroom teacher":"school administrator"));
    if($('tpLevel').value!=="Not grade-specific")L.push("- Level: "+$('tpLevel').value);
    if(val('tpArea'))L.push("- Subject or area: "+val('tpArea'));
    L.push("- What I need: "+goal);
    if(t.groups){
      var c={below:num('tpBelow'),on:num('tpOn'),above:num('tpAbove')},mins=parseInt($('tpMin').value,10)||45;
      var n=['below','on','above'].filter(function(k){return c[k]>0}).length||1;
      L.push("- My groups: "+c.below+" students below level, "+c.on+" on level, "+c.above+" above level");
      L.push("- Time: a "+mins+" minute block, about "+Math.floor(mins/n)+" minutes per rotation with "+n+" group"+(n>1?"s":""));
    }
    if(val('tpAudience'))L.push("- Audience: "+val('tpAudience'));
    if(val('tpContext'))L.push("- Background or already tried: "+val('tpContext'));
    if(t.q&&val('tpExtra'))L.push("- "+t.q.key+": "+val('tpExtra'));
    if(val('tpMust'))L.push("- Must include: "+val('tpMust'));
    L.push("","WHAT I WANT BACK");
    t.out.forEach(function(x,i){L.push((i+1)+". "+x)});
    L.push("","STYLE");
    L.push("- Tone: "+$('tpTone').value);
    L.push("- Length: "+$('tpLength').value);
    L.push("- Use clear headings, short paragraphs and bullets so I can copy and use it right away.","");
    L.push("RULES");
    L.push("- Do not ask for or use real names or personal details about students, families or staff. Use placeholders such as [Student A], [Parent] or [Staff Member].");
    L.push("- Do not diagnose or label students or staff.");
    if(role==="teacher")L.push("- For students with an IEP or 504 plan, remind me to follow the plan and talk with my school's support team.");
    else L.push("- This is not legal advice. Flag anything that needs legal, district or board review.");
    L.push("- Base ideas on widely used, research-supported practices. Do not invent studies, statistics, laws or exact standard wording. If you are unsure, say so and tell me what to verify.");
    if(t.extra)L.push("- "+t.extra);
    L.push("- Treat everything as a draft for my professional judgment.","");
    L.push("BEFORE YOU ANSWER","If something essential is missing, make a reasonable assumption, state it in one line at the top, and keep going. Do not stop to ask me a long list of questions.");
    $('tpPrompt').value=L.join("\n");
    var vl=$('tpVerify');if(vl){vl.textContent="";(t.verify||["Check facts, standards and policies against your own sources.","Replace placeholders such as [Student A] yourself."]).forEach(function(x){vl.appendChild(el('li',x))})}
    $('tpResult').hidden=false;$('tpCopy').hidden=false;
    $('tpResult').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function copy(){
    var text=$('tpPrompt').value,st=$('tpStatus');
    var ok=function(){st.textContent="Prompt copied. Paste it into your AI tool, and review the answer before using it."};
    var fallback=function(){
      var ta=$('tpPrompt');ta.focus();ta.select();
      try{document.execCommand('copy');ok()}catch(e){st.textContent="Copy did not work. Select the prompt and copy it by hand."}
    };
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok,fallback)}else{fallback()}
  }
  var FU=document.querySelectorAll('.tp-fu');
  Array.prototype.forEach.call(FU,function(b){b.addEventListener('click',function(){
    var text=b.getAttribute('data-text'),st=$('tpStatus');
    var ok=function(){st.textContent='Copied: "'+text+'". Paste it as your next message in the same AI chat.'};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok,function(){st.textContent='Copy did not work. Type it into your AI chat: '+text})}else{st.textContent='Type it into your AI chat: '+text}
  })});
  $('tpRole').addEventListener('change',fillTasks);
  $('tpTask').addEventListener('change',syncGroups);
  $('tpBuild').addEventListener('click',build);
  $('tpCopy').addEventListener('click',copy);
  fillTasks();
})();