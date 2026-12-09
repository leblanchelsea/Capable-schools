(function(){
  var $=function(id){return document.getElementById(id)};
  var PERSONA={
    teacher:"an experienced, practical K-12 instructional coach and curriculum specialist who helps busy classroom teachers",
    admin:"an experienced school administrator and operations consultant who helps busy school leaders"
  };
  var TASKS={
    teacher:[
      {id:"lesson",label:"plan a lesson",what:"plan a lesson",out:["A clear learning objective in student-friendly words","Materials needed","A short warm-up","Direct instruction or modeling, step by step","Guided practice","Independent practice","A quick check for understanding","Ways to support students who struggle and extend students who are ready","An exit ticket","Suggested time for each part"]},
      {id:"smallgroup",label:"plan small groups, differentiation or intervention",what:"plan differentiated small-group instruction and intervention",groups:true,out:["A quick 3 to 5 item check to confirm who belongs in each group","A rotation schedule with times for each group","A short mini-lesson for each group, with an example","A task for each non-teacher station that students can do without me","A day-by-day plan for the next 5 days that includes a way to monitor progress","What to try if a group is still stuck, including going back one prerequisite skill"]},
      {id:"intervention",label:"close a skill gap with a reteach or intervention plan",what:"plan a reteach or academic intervention for a skill gap",out:["The prerequisite skills to check first, working backward","A 4 to 6 week plan with a weekly focus","Short daily activities of 10 to 20 minutes","How to monitor progress each week","Clear signs a student is ready to move on","When to bring in my school's support team"]},
      {id:"feedback",label:"give feedback on student work",what:"give effective feedback on student work",out:["A simple feedback framework: one strength, one next step, one question","Sentence stems I can reuse","Two or three examples of specific, kind feedback for different performance levels","A 2-minute conference script","A fast way to give feedback to a whole class when time is short"],extra:"I will not paste student names or full student work. Ask me to describe the work or criteria if you need more."},
      {id:"rubric",label:"build a rubric or checklist",what:"create a rubric and checklist",out:["A 4-level rubric in a table with clear criteria","A student-friendly version in kid language","A short checklist students can use before turning work in","One example of each level"]},
      {id:"assessment",label:"create a quick quiz or assessment",what:"create a quick assessment",out:["A mix of question types","An answer key","A short scoring guide","What each missed question tells me about what to reteach"]},
      {id:"family",label:"write a message to families",what:"write a message to families",out:["A clear subject line","A short, warm message of 120 to 180 words","One clear call to action","A second, shorter version for a text or app message"]},
      {id:"update",label:"write a class newsletter or update",what:"write a class newsletter or weekly update",out:["A catchy title","Short sections for what we learned, what is coming up and reminders","A friendly closing","A version I can paste into an app or email"]}
    ],
    admin:[
      {id:"budget",label:"plan a budget or find funding",what:"plan a school budget and find funding sources",out:["A simple budget framework with categories and a one-page template I can fill in","Places a school like mine can often save or cut without hurting students","The types of funding to look into (grants, local foundations, fundraisers, business partnerships, state or federal programs) and what each usually requires","A realistic timeline and checklist for applying","A short script for asking a funder, donor or local business for support","A list of numbers and facts I must confirm myself"],extra:"Do not invent specific grant names, deadlines or award amounts. Tell me what kinds of funders to search for so I can verify details."},
      {id:"followup",label:"follow up on work without following behind people",what:"build a follow-up and accountability system so I can make sure work is done correctly without following behind people",out:["A clear way to set expectations: who owns what, by when, and what \"done correctly\" looks like","A simple tracker or checklist I can set up in a shared document or spreadsheet","A weekly 15-minute check-in format","Wording for a friendly reminder and for a firm but respectful conversation when something is missed","How to spot patterns, and when to coach, retrain or escalate","Ways to help staff catch their own mistakes before I have to"]},
      {id:"fires",label:"stop putting out fires and build systems",what:"move from constantly putting out fires to building systems and training that prevent them",out:["A way to sort the last month of fires into repeat problems and one-time events","The top 3 repeat problems to fix first, and why","For each one, a simple prevention system and a short staff training of 10 to 20 minutes","A weekly protected-time plan so I can work on systems, even if it is only 2 hours","What I can delegate, delay or stop doing","A 30-day plan with one small win each week","Words to explain to my team what I am changing and why"]},
      {id:"parentstaff",label:"balance parent demands and being there for teachers",what:"balance the demands of parents with being physically available for teachers",out:["A triage system for parent contacts: what needs a same-day reply, what can wait, and what a teacher should handle","A communication plan with response-time promises, preferred channels and office hours","A short message to families explaining how and when to reach us","A schedule that protects blocks of time to be visible for teachers, such as walkthroughs, drop-ins and planning support","Scripts for setting limits politely with a demanding parent","What to hand to office staff or teachers"]},
      {id:"discipline",label:"reform student discipline",what:"reform our student discipline system",out:["A plan to review our discipline data without student names: what to count and which patterns to look for","A tiered response system with consequences matched to the behavior, including restorative options and teaching replacement behaviors","How to use PBIS ideas: expectations, teaching routines and recognition","Clear guidelines for what teachers handle in class and what goes to the office","A family-facing explanation of the changes","A rollout plan with staff training and a way to check if it is working after 6 to 8 weeks","Special considerations for students with IEPs or 504 plans"],extra:"Do not use real student names or details. Follow my school's policies, state law and student-rights requirements, and flag where I should get legal or district review."},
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
  function syncGroups(){$('tpGroups').hidden=!current().groups}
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
  $('tpRole').addEventListener('change',fillTasks);
  $('tpTask').addEventListener('change',syncGroups);
  $('tpBuild').addEventListener('click',build);
  $('tpCopy').addEventListener('click',copy);
  fillTasks();
})();