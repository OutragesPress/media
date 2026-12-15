/* Outrages Press – Tabletop Battle Diary play-test review page.
   Loaded by the Big Cartel page at outragespress.uk/player-feedback; edit this file, not the page. */
(function(){
  var root=document.getElementById('opbd-root');
  if(!root) return;
  root.innerHTML="<div class=\"opbd\" id=\"opbd\">\n  <style>\n    .opbd{--ink:#1d1c18;--paper:#f6f1e4;--moss:#4d5a2c;--moss-d:#3a4421;--ochre:#c48a1d;--line:#d9cfb6;\n      color:var(--ink);font-family:Georgia,\"Times New Roman\",serif;line-height:1.5;max-width:960px;margin:0 auto;padding:0 4px 40px}\n    .opbd *{box-sizing:border-box}\n    .opbd h2,.opbd h3{font-family:Georgia,serif;font-weight:700;letter-spacing:.01em;margin:0}\n    .opbd .opbd-intro{border-bottom:2px solid var(--ink);padding-bottom:18px;margin-bottom:24px}\n    .opbd .opbd-kicker{font:600 12px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--moss)}\n    .opbd .opbd-intro h2{font-size:clamp(28px,5vw,42px);margin:8px 0 10px}\n    .opbd .opbd-intro p{margin:0 0 8px;max-width:62ch}\n    .opbd .opbd-step{font:700 13px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;margin:28px 0 12px;display:flex;align-items:center;gap:10px}\n    .opbd .opbd-intro,.opbd .opbd-intro h2,.opbd .opbd-intro p,.opbd .opbd-step,.opbd .opbd-foot{color:#fff} .opbd .opbd-intro{border-bottom-color:#fff} .opbd .opbd-kicker{color:#e0a93a} .opbd .opbd-step span{background:#fff;color:#1d1c18} /* edition picker */\n    .opbd .opbd-eds{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}\n    .opbd .opbd-ed{all:unset;cursor:pointer;display:block;border:1.5px solid var(--ink);background:#fff;padding:12px 14px;position:relative;transition:transform .12s,box-shadow .12s}\n    .opbd .opbd-ed:hover{transform:translate(-2px,-2px);box-shadow:3px 3px 0 var(--ink)}\n    .opbd .opbd-ed:focus-visible{outline:3px solid var(--ochre);outline-offset:2px}\n    .opbd .opbd-ed[aria-pressed=\"true\"]{background:var(--ink);color:var(--paper);box-shadow:3px 3px 0 var(--ochre);transform:translate(-2px,-2px)}\n    .opbd .opbd-ed strong{display:block;font-size:18px}\n    .opbd .opbd-ed small{display:block;font:13px/1.35 system-ui,sans-serif;opacity:.8;margin-top:2px}\n    .opbd .opbd-tag{display:inline-block;margin-top:8px;font:600 11px/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:4px 6px;border:1px solid currentColor}\n    .opbd .opbd-tag.ready{background:var(--moss);border-color:var(--moss);color:#fff}\n    .opbd .opbd-tag.draft{background:var(--ochre);border-color:var(--ochre);color:var(--ink)}\n    /* viewer */\n    .opbd .opbd-viewer{background:var(--paper);border:1.5px solid var(--ink);padding:18px}\n    .opbd .opbd-vhead{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px}\n    .opbd .opbd-vhead h3{font-size:22px}\n    .opbd .opbd-count{font:14px system-ui,sans-serif}\n    .opbd .opbd-stage{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px}\n    .opbd .opbd-page{position:relative;margin:0 auto;width:100%;max-width:440px;aspect-ratio:148/210;background:#fff;border:1px solid var(--line);box-shadow:0 2px 0 rgba(0,0,0,.06),0 10px 24px -10px rgba(0,0,0,.35);overflow:hidden;touch-action:pan-y}\n    .opbd .opbd-page img{width:100%;height:100%;object-fit:contain;display:block;cursor:zoom-in}\n    .opbd .opbd-nav{all:unset;cursor:pointer;width:44px;height:44px;display:grid;place-items:center;border:1.5px solid var(--ink);background:#fff;font:22px/1 system-ui,sans-serif}\n    .opbd .opbd-nav:hover:not(:disabled){background:var(--ink);color:var(--paper)}\n    .opbd .opbd-nav:disabled{opacity:.3;cursor:default}\n    .opbd .opbd-nav:focus-visible{outline:3px solid var(--ochre);outline-offset:2px}\n    .opbd .opbd-pname{text-align:center;margin:12px 0 4px;font-weight:700}\n    .opbd .opbd-thumbs{display:flex;gap:8px;overflow-x:auto;padding:10px 2px 4px;justify-content:center;flex-wrap:wrap}\n    .opbd .opbd-thumb{all:unset;cursor:pointer;width:52px;aspect-ratio:148/210;border:1.5px solid var(--line);background:#fff center/cover no-repeat;position:relative;font:600 11px system-ui,sans-serif}\n    .opbd .opbd-thumb span{position:absolute;bottom:2px;right:3px;background:rgba(255,255,255,.85);padding:0 3px}\n    .opbd .opbd-thumb[aria-current=\"true\"]{border-color:var(--ochre);box-shadow:0 0 0 2px var(--ochre)}\n    .opbd .opbd-thumb:focus-visible{outline:3px solid var(--moss);outline-offset:2px}\n    .opbd .opbd-hint{text-align:center;font:13px system-ui,sans-serif;opacity:.7;margin:6px 0 0}\n    .opbd .opbd-note{background:#fff;border-left:4px solid var(--ochre);padding:10px 14px;margin:0 0 14px;font-size:15px}\n    /* form */\n    .opbd form{display:grid;gap:16px;background:#fff;border:1.5px solid var(--ink);padding:18px}\n    .opbd label{display:block;font:600 14px system-ui,sans-serif;margin-bottom:6px}\n    .opbd .opbd-help{font:400 13px system-ui,sans-serif;opacity:.75;margin:-2px 0 6px}\n    .opbd input[type=text],.opbd input[type=email],.opbd select,.opbd textarea{width:100%;font:16px Georgia,serif;padding:10px 12px;border:1.5px solid var(--ink);background:var(--paper);color:var(--ink);border-radius:0}\n    .opbd textarea{min-height:160px;resize:vertical}\n    .opbd input:focus,.opbd select:focus,.opbd textarea:focus{outline:3px solid var(--ochre);outline-offset:0}\n    .opbd .opbd-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n    .opbd .opbd-check{display:flex;gap:10px;align-items:flex-start;font:15px system-ui,sans-serif}\n    .opbd .opbd-check input{width:20px;height:20px;margin-top:1px;accent-color:var(--moss)}\n    .opbd .opbd-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}\n    .opbd .opbd-submit{all:unset;cursor:pointer;justify-self:start;background:var(--moss);color:#fff;font:700 16px system-ui,sans-serif;padding:12px 22px;border:1.5px solid var(--ink);box-shadow:3px 3px 0 var(--ink)}\n    .opbd .opbd-submit:hover{background:var(--moss-d)}\n    .opbd .opbd-submit:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink)}\n    .opbd .opbd-submit:disabled{opacity:.6;cursor:wait}\n    .opbd .opbd-submit:focus-visible{outline:3px solid var(--ochre);outline-offset:3px}\n    .opbd .opbd-status{font:15px system-ui,sans-serif;min-height:1.5em}\n    .opbd .opbd-status.ok{color:var(--moss);font-weight:600}\n    .opbd .opbd-status.err{color:#9b2c1c;font-weight:600}\n  .opbd .opbd-check input{-webkit-appearance:auto;appearance:auto} #opbd .opbd-intro h2{color:#fff!important} #opbd .opbd-step span{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#1d1c18;letter-spacing:0} #opbd .opbd-foot{font:13px system-ui,sans-serif;opacity:.75;margin-top:18px}/* zoom */ .opbd-zoom{position:fixed;inset:0;background:rgba(20,20,16,.92);display:none;align-items:center;justify-content:center;z-index:99999;padding:16px;cursor:zoom-out}\n    .opbd-zoom.open{display:flex}\n    .opbd-zoom img{max-width:100%;max-height:100%;background:#fff}\n    @media (max-width:640px){\n      .opbd .opbd-row{grid-template-columns:1fr}\n      .opbd .opbd-stage{grid-template-columns:1fr}\n      .opbd .opbd-nav{display:none}\n      .opbd .opbd-viewer{padding:12px}\n    }\n  </style>\n\n  <div class=\"opbd-intro\">\n    <div class=\"opbd-kicker\">Outrages Press \u00b7 Play-test</div>\n    <h2>Tabletop Battle Diary: help shape it</h2>\n    <p>These are draft pages for a hand-stitched A5 battle log: rosters, battle reports, campaign ledgers, heroes and rivalries, and a ledger of grudges. Pick an edition, flick through the pages and tell me what works, what doesn't, and what's missing.</p>\n    <p>I've tried to make them compatible with as many game systems as possible, so tell me if yours needs something that isn't here.</p>\n    <p>Leave your name and you'll be credited as a <strong>play tester</strong> in the finished book.</p>\n  </div>\n\n  <div class=\"opbd-step\"><span>1</span>Pick an edition</div>\n  <div class=\"opbd-eds\" id=\"opbd-eds\" role=\"group\" aria-label=\"Editions\"></div>\n\n  <div class=\"opbd-step\"><span>2</span>Flick through the pages</div>\n  <section class=\"opbd-viewer\" aria-live=\"polite\">\n    <div class=\"opbd-vhead\"><h3 id=\"opbd-title\"></h3><div class=\"opbd-count\" id=\"opbd-count\"></div></div>\n    <div class=\"opbd-note\" id=\"opbd-note\" hidden></div>\n    <div class=\"opbd-stage\">\n      <button type=\"button\" class=\"opbd-nav\" id=\"opbd-prev\" aria-label=\"Previous page\">&larr;</button>\n      <div class=\"opbd-page\" id=\"opbd-page\"><img id=\"opbd-img\" alt=\"\"></div>\n      <button type=\"button\" class=\"opbd-nav\" id=\"opbd-next\" aria-label=\"Next page\">&rarr;</button>\n    </div>\n    <div class=\"opbd-pname\" id=\"opbd-pname\"></div>\n    <div class=\"opbd-thumbs\" id=\"opbd-thumbs\"></div>\n    <p class=\"opbd-hint\">Swipe or use the arrow keys \u00b7 tap a page to see it full size</p>\n  </section>\n\n  <div class=\"opbd-step\"><span>3</span>Tell me what you think</div>\n  <form id=\"opbd-form\" novalidate>\n    <div>\n      <label for=\"opbd-about\">Which page is this about?</label>\n      <select id=\"opbd-about\" name=\"page\"></select>\n    </div>\n    <div>\n      <label for=\"opbd-comment\">Your comments</label>\n      <p class=\"opbd-help\">Anything goes: layout, missing boxes, too little writing space, wording, what you need and what you'd like recorded from your game. You can send as many as you like.</p>\n      <textarea id=\"opbd-comment\" name=\"comment\" required></textarea>\n    </div>\n    <div class=\"opbd-row\">\n      <div>\n        <label for=\"opbd-name\">Your name (for the credits)</label>\n        <p class=\"opbd-help\">As you'd like it printed. A nickname is fine.</p>\n        <input type=\"text\" id=\"opbd-name\" name=\"name\" autocomplete=\"name\" maxlength=\"80\">\n      </div>\n      <div>\n        <label for=\"opbd-email\">Email (optional)</label>\n        <p class=\"opbd-help\">Only if you're happy for me to reply.</p>\n        <input type=\"email\" id=\"opbd-email\" name=\"email\" autocomplete=\"email\" maxlength=\"120\">\n      </div>\n    </div>\n    <label class=\"opbd-check\"><input type=\"checkbox\" id=\"opbd-credit\" name=\"credit\" checked> Credit me as a play tester in the finished Battle Diary</label>\n    <div class=\"opbd-hp\" aria-hidden=\"true\"><label>Leave this empty <input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n    <button type=\"submit\" class=\"opbd-submit\" id=\"opbd-send\">Send feedback</button>\n    <div class=\"opbd-status\" id=\"opbd-status\" role=\"status\"></div>\n  </form>\n  <p class=\"opbd-foot\">Your comments and name go straight to Krist at Outrages Press. Names are only used for the play-tester credits; nothing goes on a mailing list.</p>\n\n  <div class=\"opbd-zoom\" id=\"opbd-zoom\" role=\"dialog\" aria-label=\"Full-size page\"><img id=\"opbd-zimg\" alt=\"\"></div>\n\n</div>";

  (function(){
    /* ====== SETTINGS ====== */
    var FEEDBACK_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx57t3LtCUyWWsoHAYcCDACikqlwWaZAA0jIc93M_HfTxbeHSWt0CC2oUqS_njCnziMaw/exec';   // Google Apps Script web-app URL; '' = open the reader's email app
    var FALLBACK_EMAIL = 'info@outragespress.uk';
    var IMAGE_BASE = 'https://outragespress.github.io/media/battle-diary/';          // e.g. 'https://YOURNAME.github.io/battle-diary/'
    var IMAGE_EXT = '.jpg?v=3';

    var CORE = ['Battle report (left)','Battle report (right)','Campaign ledger','Chronicle of heroes & rivalries','Ledger of grudges'];
    /* status: 'ready' | 'draft' | 'soon'.  images: true once the files are uploaded. */
    var EDITIONS = [
      {id:'fantasy',          name:'Fantasy',          games:'Massed battles in a fantasy world',           status:'ready', images:true,  pages:['Cover','Battle report','The course of battle','Army roster','Campaign ledger','Chronicle of deeds','Ledger of grudges']},
      {id:'fantasy-skirmish', name:'Fantasy Skirmish', games:'Warbands and small-scale fights',             status:'ready', images:true,  pages:['Cover','Battle report','The course of battle','Heroes of the warband','Henchmen & stash','Campaign ledger','Chronicle of deeds','Ledger of grudges']},
      {id:'fantasy-fleet',    name:'Fantasy Fleet',    games:'Naval battles under sail and sorcery',        status:'ready', images:true,  pages:['Cover','Battle at sea','Log of the engagement','Fleet register','Voyage ledger','Tales of the deep','Ledger of grudges']},
      {id:'sci-fi',           name:'Sci-Fi',           games:'Massed battles in the far future',            status:'ready', images:true,  pages:['Cover','Record of engagement','Account of hostilities','Muster roll','Register of campaigns','Roll of honour','Register of vendettas']},
      {id:'sci-fi-skirmish',  name:'Sci-Fi Skirmish',  games:'Kill teams, gangs and small-scale fights',    status:'ready', images:true,  pages:['Cover','Firefight report','Turn by turn','Crew roster','More of the crew','Campaign log','Crew record','Feud log']},
      {id:'sci-fi-fleet',     name:'Sci-Fi Fleet',     games:'Void battles between starships',              status:'ready', images:true,  pages:['Cover','Void engagement','Turn sequence log','Fleet registry','Ships of the line','Squadrons & battlegroups','Campaign log','Service record','Register of vendettas']}
    ];
    var STATUS = {ready:['ready','Ready to review'], draft:['draft','First draft'], soon:['','Coming soon']};
    /* ====================== */

    var $ = function(id){return document.getElementById(id)};
    var ed = EDITIONS[0], idx = 0, cache = {};

    function pad(n){return (n<10?'0':'')+n}
    function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function src(e,i){
      if (e.images && IMAGE_BASE) return IMAGE_BASE.replace(/\/?$/,'/') + e.id + '/' + (i===0 ? 'cover' : pad(i)) + IMAGE_EXT;
      var k=e.id+i; if (cache[k]) return cache[k];
      return cache[k] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(placeholder(e,i));
    }
    function placeholder(e,i){
      var t=e.pages[i], lines='';
      for (var y=58;y<190;y+=9) lines+='<line x1="16" x2="132" y1="'+y+'" y2="'+y+'" stroke="#bbb" stroke-width=".35"/>';
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 148 210"><rect width="148" height="210" fill="#fff"/>'+
        '<rect x="7" y="7" width="134" height="196" fill="none" stroke="#1d1c18" stroke-width="1.2"/>'+
        '<rect x="9.5" y="9.5" width="129" height="191" fill="none" stroke="#1d1c18" stroke-width=".4"/>'+
        '<text x="74" y="26" text-anchor="middle" font-family="Georgia,serif" font-size="6" font-weight="700" fill="#1d1c18">'+esc(e.name).toUpperCase()+'</text>'+
        '<text x="74" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="7.5" fill="#1d1c18">'+esc(t)+'</text>'+
        '<line x1="30" x2="118" y1="44" y2="44" stroke="#1d1c18" stroke-width=".5"/>'+lines+
        '<rect x="34" y="96" width="80" height="22" fill="#fff" stroke="#c48a1d" stroke-width=".6"/>'+
        '<text x="74" y="106" text-anchor="middle" font-family="system-ui,sans-serif" font-size="4.4" fill="#1d1c18">Page artwork coming soon</text>'+
        '<text x="74" y="113" text-anchor="middle" font-family="system-ui,sans-serif" font-size="3.6" fill="#666">Comments on the plan still welcome</text>'+
        '<text x="74" y="198" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="#666">'+(i+1)+'</text></svg>';
    }

    function renderEditions(){
      $('opbd-eds').innerHTML = EDITIONS.map(function(e,i){
        var s=STATUS[e.status]||STATUS.soon;
        return '<button type="button" class="opbd-ed" data-i="'+i+'" aria-pressed="'+(e===ed)+'"><strong>'+esc(e.name)+'</strong><small>'+esc(e.games)+'</small><span class="opbd-tag '+s[0]+'">'+s[1]+'</span></button>';
      }).join('');
    }
    function choose(i){
      ed = EDITIONS[i]; idx = 0;
      renderEditions(); renderThumbs(); renderAbout(); show();
      try{ history.replaceState(null,'','#'+ed.id); }catch(_){}
    }
    function renderThumbs(){
      $('opbd-thumbs').innerHTML = ed.pages.map(function(p,i){
        return '<button type="button" class="opbd-thumb" data-p="'+i+'" aria-label="Page '+(i+1)+': '+esc(p)+'" style="background-image:url(&quot;'+src(ed,i)+'&quot;)"><span>'+(i+1)+'</span></button>';
      }).join('');
    }
    function renderAbout(){
      $('opbd-about').innerHTML = '<option value="General">The '+esc(ed.name)+' edition as a whole</option>' +
        ed.pages.map(function(p,i){return '<option value="Page '+(i+1)+': '+esc(p)+'">Page '+(i+1)+': '+esc(p)+'</option>'}).join('');
    }
    function show(){
      var n = ed.pages.length;
      $('opbd-title').textContent = ed.name + ' edition';
      $('opbd-count').textContent = 'Page ' + (idx+1) + ' of ' + n;
      $('opbd-img').src = src(ed,idx);
      $('opbd-img').alt = ed.name + ', page ' + (idx+1) + ': ' + ed.pages[idx];
      $('opbd-pname').textContent = ed.pages[idx];
      $('opbd-prev').disabled = idx===0; $('opbd-next').disabled = idx===n-1;
      [].forEach.call($('opbd-thumbs').children,function(b,i){b.setAttribute('aria-current', i===idx)});
      var note = $('opbd-note');
      if (ed.status==='soon'){ note.hidden=false; note.textContent='The '+ed.name+' pages are still being designed. They follow the same plan as the other editions, so tell me what you\'d want on them.'; }
      else if (ed.status==='draft'){ note.hidden=false; note.textContent='This is a first draft, so rough edges are expected. Big-picture comments are especially useful here.'; }
      else note.hidden=true;
      $('opbd-about').selectedIndex = idx+1;
    }
    function go(d){ var j=idx+d; if (j>=0 && j<ed.pages.length){ idx=j; show(); } }

    $('opbd-eds').addEventListener('click',function(ev){var b=ev.target.closest('.opbd-ed'); if(b) choose(+b.dataset.i)});
    $('opbd-thumbs').addEventListener('click',function(ev){var b=ev.target.closest('.opbd-thumb'); if(b){idx=+b.dataset.p; show(); $('opbd-about').selectedIndex=idx+1;}});
    $('opbd-prev').onclick=function(){go(-1)}; $('opbd-next').onclick=function(){go(1)};
    document.addEventListener('keydown',function(ev){
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      if (ev.key==='Escape') $('opbd-zoom').classList.remove('open');
      if (ev.key==='ArrowLeft') go(-1); if (ev.key==='ArrowRight') go(1);
    });
    var x0=null;
    $('opbd-page').addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    $('opbd-page').addEventListener('touchend',function(e){ if(x0===null)return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>40) go(dx<0?1:-1); x0=null; });
    $('opbd-img').onclick=function(){ $('opbd-zimg').src=this.src; $('opbd-zimg').alt=this.alt; $('opbd-zoom').classList.add('open'); };
    $('opbd-zoom').onclick=function(){ this.classList.remove('open'); };

    try{ var saved=localStorage.getItem('opbd-name'); if(saved) $('opbd-name').value=saved; }catch(_){}

    $('opbd-form').addEventListener('submit',function(ev){
      ev.preventDefault();
      var f=this, st=$('opbd-status');
      if (f.website.value) return;                       // bot
      var comment=f.comment.value.trim();
      if (!comment){ st.className='opbd-status err'; st.textContent='Add a comment first.'; f.comment.focus(); return; }
      var data={ edition:ed.name, page:f.page.value, comment:comment, name:$('opbd-name').value.trim(),
                 email:f.email.value.trim(), credit:f.credit.checked?'Yes':'No', sent:new Date().toISOString() };
      try{ localStorage.setItem('opbd-name',data.name); }catch(_){}

      if (!FEEDBACK_ENDPOINT){
        var body='Edition: '+data.edition+'\nAbout: '+data.page+'\n\n'+data.comment+'\n\nName: '+(data.name||'(not given)')+'\nCredit as play tester: '+data.credit;
        location.href='mailto:'+FALLBACK_EMAIL+'?subject='+encodeURIComponent('Battle Diary feedback: '+data.edition+' – '+data.page)+'&body='+encodeURIComponent(body);
        st.className='opbd-status ok'; st.textContent='Your email app should open with your comments filled in. Just press send.';
        return;
      }
      $('opbd-send').disabled=true; st.className='opbd-status'; st.textContent='Sending…';
      fetch(FEEDBACK_ENDPOINT,{method:'POST',mode:'no-cors',body:new URLSearchParams(data)})
        .then(function(){
          st.className='opbd-status ok';
          st.textContent='Thanks'+(data.name?', '+data.name:'')+'! Got it. Send another any time.';
          f.comment.value='';
        })
        .catch(function(){
          st.className='opbd-status err';
          st.innerHTML='That didn\'t send. Please try again, or email <a href="mailto:'+FALLBACK_EMAIL+'">'+FALLBACK_EMAIL+'</a>.';
        })
        .then(function(){ $('opbd-send').disabled=false; });
    });

    var start = 0, h = (location.hash||'').slice(1);
    EDITIONS.forEach(function(e,i){ if(e.id===h) start=i; });
    choose(start);
  })();

})();
