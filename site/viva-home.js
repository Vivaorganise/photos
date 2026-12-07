/* Viva Plumbing homepage - custom element <viva-home>. Hosted on photos.vivaplumbing.com/site/ */
(function () {
  var M = 'https://static.wixstatic.com/media/';
  var IMG = {
    roots: M + 'c4e11c_4261104b18ca46d397aed52aaeb353c3~mv2.jpg',
    mud: M + 'c4e11c_90168618554e4481ac3fd5262f2667a9~mv2.jpg',
    trap: M + 'c4e11c_391faa70ad1c474386a860b429bc6e74~mv2.jpg',
    bucket: M + 'c4e11c_9836923c5df140718d56ee68207aff76~mv2.jpg',
    gully: M + 'c4e11c_7596bb5890b243358786e09445b60bd8~mv2.jpg',
    cable: M + 'c4e11c_9353df11b3a742f5ae3d24c81af81644~mv2.jpg',
    hand: M + 'c4e11c_31df1851f8d848cf90c50d02ffd87e54~mv2.jpg',
    shower: M + 'c4e11c_4a9f46a9b51d4092a4965f5ff768485b~mv2.jpg',
    taps: M + 'c4e11c_c7a0253664a3423b9d91e8f7875ef7cf~mv2.jpg'
  };
  var PHONE = '0475 521 500', TEL = 'tel:0475521500', SMS = 'sms:0475521500', MAIL = 'info@vivaplumbing.com';

  var CSS = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap');" +
  "viva-home{display:block;width:100%;background:#fff;text-align:left;font-family:Inter,system-ui,-apple-system,sans-serif;color:#0E1E28;-webkit-font-smoothing:antialiased;line-height:1.5}" +
  "viva-home *{box-sizing:border-box}" +
  "viva-home h1,viva-home h2,viva-home h3{font-family:'Space Grotesk',Inter,sans-serif;margin:0;letter-spacing:-.02em;line-height:1.08;color:inherit}" +
  "viva-home p{margin:0}viva-home a{color:inherit}" +
  ".vv-wrap{max-width:1200px;margin:0 auto;padding:0 24px}" +
  ".vv-sec{padding:84px 0}" +
  ".vv-eyebrow{font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0B6E91}" +
  ".vv-h2{font-size:clamp(30px,4vw,46px)}" +
  ".vv-lead{font-size:18px;color:#3D5260;max-width:640px}" +
  ".vv-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;border-radius:14px;font-weight:800;font-size:16px;text-decoration:none!important;cursor:pointer;border:0;transition:transform .15s,box-shadow .15s}" +
  ".vv-btn:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(14,30,40,.18)}" +
  ".vv-btn:focus-visible,.vv-chip:focus-visible{outline:3px solid #0E1E28;outline-offset:3px}" +
  ".vv-dark{background:#0E1E28;color:#fff!important}.vv-light{background:#fff;color:#0E1E28!important}.vv-ghost{background:transparent;color:#0E1E28!important;box-shadow:inset 0 0 0 2px #0E1E28}" +
  ".vv-blue{background:#45C6E5;color:#0E1E28!important}" +
  /* hero */
  ".vv-hero{background:#1DB9E4 url(https://photos.vivaplumbing.com/site/vivapiping.jpg) repeat;background-size:520px auto;position:relative;overflow:hidden}" +
  ".vv-hero:before{content:'';position:absolute;inset:0;background:linear-gradient(100deg,rgba(29,185,228,.55) 0%,rgba(29,185,228,.15) 60%,rgba(29,185,228,0) 100%);pointer-events:none}" +
  /* Audrey's sticker */
  ".vv-rwrap{position:relative;justify-self:end;width:100%;max-width:470px}.vv-sticker{position:absolute;right:-44px;top:-96px;width:176px;height:176px;border-radius:50%;background:#FFD23F;color:#0E1E28;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;transform:rotate(9deg);box-shadow:0 10px 26px rgba(14,30,40,.28);border:4px dashed #0E1E28;z-index:2}" +
  ".vv-sticker b{font-family:'Space Grotesk',Inter,sans-serif;font-size:13px;letter-spacing:.08em}.vv-sticker strong{font-family:'Space Grotesk',Inter,sans-serif;font-size:17px;line-height:1.05;margin:4px 0}.vv-sticker small{font-size:10.5px;line-height:1.2;font-weight:600}" +
  ".vv-herotext{position:relative}" +
  /* the job report card (the thing that makes us different) */
  ".vv-report{background:#fff;border-radius:24px;box-shadow:0 24px 60px rgba(14,30,40,.30);overflow:hidden;width:100%}" +
  ".vv-report .vv-rhead{background:#0E1E28;color:#fff;padding:14px 20px;display:flex;justify-content:flex-start;gap:12px;align-items:center;font-size:13px;font-weight:700}" +
  ".vv-report .vv-rhead span{color:#45C6E5;letter-spacing:.1em;text-transform:uppercase}" +
  ".vv-rphotos{display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:220px;gap:6px;padding:6px;height:232px;overflow:hidden}.vv-rphotos img{width:100%!important;height:220px!important;max-height:220px!important;min-height:0!important;object-fit:cover;border-radius:14px;display:block}" +
  ".vv-rbody{padding:16px 20px 20px;display:grid;gap:10px;font-size:14.5px}" +
  ".vv-rbody p{display:grid;grid-template-columns:96px 1fr;gap:10px}.vv-rbody p b{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#0B6E91;padding-top:2px}" +
  ".vv-rnote{font-size:12px;color:#5B6E79;padding:0 20px 16px}" +
  ".vv-hero .vv-wrap{position:relative;display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center;padding-top:76px;padding-bottom:80px}" +
  ".vv-hero h1{font-size:clamp(38px,5vw,62px);line-height:1.12;position:relative;z-index:0}" +
  ".vv-hero h1 em{font-style:normal;position:relative;z-index:-1;background:#fff;padding:0 .18em;border-radius:.18em;box-decoration-break:clone;-webkit-box-decoration-break:clone}" +
  ".vv-hero .vv-lead{color:#0E1E28;font-size:19px;margin:22px 0 28px}" +
  ".vv-ctas{display:flex;flex-wrap:wrap;gap:12px}" +
  ".vv-proof{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:28px;font-weight:700;font-size:14px}" +
  ".vv-proof span{display:inline-flex;align-items:center;gap:8px}" +
  ".vv-tick{width:20px;height:20px;border-radius:50%;background:#0E1E28;display:inline-grid;place-items:center;flex:none}" +
  ".vv-collage{display:grid;grid-template-columns:1fr 1fr;gap:14px;height:520px}" +
  ".vv-collage figure{margin:0;position:relative;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px rgba(14,30,40,.25)}" +
  ".vv-collage figure:first-child{grid-row:span 2}" +
  ".vv-collage img{width:100%;height:100%;object-fit:cover;display:block}" +
  ".vv-collage figcaption{position:absolute;left:10px;bottom:10px;right:10px;background:rgba(14,30,40,.86);color:#fff;font-size:13px;font-weight:600;padding:8px 12px;border-radius:10px}" +
  /* strip */
  ".vv-strip{background:#0E1E28;color:#fff}.vv-strip .vv-wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding-top:26px;padding-bottom:26px}" +
  ".vv-strip b{display:block;font-family:'Space Grotesk',Inter,sans-serif;font-size:20px;color:#45C6E5}.vv-strip span{font-size:14px;color:#C9D7DE}" +
  /* picker */
  ".vv-pick{background:#EAF8FC}.vv-pick .vv-wrap{display:grid;grid-template-columns:.9fr 1.1fr;gap:48px;align-items:start}" +
  ".vv-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}" +
  ".vv-chip{font:inherit;font-weight:700;font-size:15px;min-height:46px;padding:0 18px;border-radius:999px;border:2px solid #9FDDEE;background:#fff;color:#0E1E28;cursor:pointer}" +
  ".vv-chip[aria-pressed=true]{background:#0E1E28;border-color:#0E1E28;color:#fff}" +
  ".vv-answer{background:#fff;border-radius:22px;padding:30px;box-shadow:0 14px 34px rgba(14,30,40,.08);min-height:340px;display:flex;flex-direction:column;gap:14px}" +
  ".vv-answer h3{font-size:26px}.vv-answer ul{margin:0;padding-left:20px;color:#3D5260}.vv-answer li{margin:4px 0}" +
  ".vv-answer .vv-tip{background:#FFF6E0;border-radius:12px;padding:12px 14px;font-size:15px}" +
  /* services */
  ".vv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:36px}" +
  ".vv-card{border:1px solid #DCEBF0;border-radius:20px;padding:26px;background:#fff;display:flex;flex-direction:column;gap:10px;transition:border-color .15s,transform .15s}" +
  ".vv-card:hover{border-color:#45C6E5;transform:translateY(-3px)}" +
  ".vv-card h3{font-size:21px}.vv-card p{color:#3D5260;font-size:15px}" +
  ".vv-ico{width:46px;height:46px;border-radius:12px;background:#EAF8FC;display:grid;place-items:center}" +
  /* pm */
  ".vv-pm{background:#0E1E28;color:#fff}.vv-pm .vv-lead{color:#C9D7DE}.vv-pm .vv-eyebrow{color:#45C6E5}" +
  ".vv-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:40px;counter-reset:s}" +
  ".vv-step{background:#172C38;border-radius:18px;padding:24px;counter-increment:s}" +
  ".vv-step:before{content:counter(s);display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#45C6E5;color:#0E1E28;font-weight:800;margin-bottom:14px}" +
  ".vv-step h3{font-size:19px;margin-bottom:6px}.vv-step p{color:#C9D7DE;font-size:15px}" +
  ".vv-pmcta{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px;align-items:center}.vv-pmcta small{color:#C9D7DE;font-size:14px}" +
  /* jobs */
  ".vv-jobs{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:36px}" +
  ".vv-job{border-radius:20px;overflow:hidden;border:1px solid #DCEBF0;background:#fff;display:flex;flex-direction:column}" +
  ".vv-job img{width:100%;height:280px;object-fit:cover;display:block}" +
  ".vv-job div{padding:20px 22px 24px;display:flex;flex-direction:column;gap:8px}" +
  ".vv-job .vv-tag{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#0B6E91}" +
  ".vv-job h3{font-size:21px}.vv-job p{color:#3D5260;font-size:15px}" +
  ".vv-job .vv-found{font-size:14px;background:#EAF8FC;border-radius:10px;padding:10px 12px;color:#0E1E28}" +
  /* faq */
  ".vv-faq{display:grid;grid-template-columns:repeat(2,1fr);gap:14px 28px;margin-top:32px}" +
  ".vv-faq details{border-bottom:1px solid #DCEBF0;padding:14px 0}" +
  ".vv-faq summary{font-weight:700;font-size:17px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}" +
  ".vv-faq summary::-webkit-details-marker{display:none}.vv-faq summary:after{content:'+';font-size:22px;line-height:1;color:#0B6E91}" +
  ".vv-faq details[open] summary:after{content:'–'}.vv-faq details p{margin-top:8px;color:#3D5260}" +
  /* area + game */
  ".vv-two{display:grid;grid-template-columns:1.2fr .8fr;gap:28px;align-items:start}" +
  ".vv-area{border-radius:22px;background:#EAF8FC;padding:32px}" +
  ".vv-subs{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.vv-subs span{background:#fff;border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px}" +
  ".vv-game{border-radius:22px;background:#0E1E28;color:#fff;padding:32px;display:flex;flex-direction:column;gap:12px;position:relative;overflow:hidden}" +
  ".vv-game p{color:#C9D7DE}" +
  /* final cta */
  ".vv-final{background:#45C6E5}.vv-final .vv-wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:24px;padding-top:56px;padding-bottom:56px}" +
  ".vv-final h2{font-size:clamp(28px,3.6vw,42px)}" +
  ".vv-urgent{background:#0E1E28;color:#fff;font-size:14px}.vv-urgent .vv-wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 16px;padding-top:10px;padding-bottom:10px}.vv-urgent a{display:inline-flex;align-items:center;gap:8px;font-weight:800;color:#45C6E5!important;text-decoration:none!important;white-space:nowrap}.vv-doors{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:28px}.vv-door{display:flex;flex-direction:column;gap:8px;padding:26px;border-radius:20px;background:#fff;border:2px solid #DCEBF0;text-decoration:none!important;transition:border-color .15s,transform .15s}.vv-door:hover{border-color:#45C6E5;transform:translateY(-3px)}.vv-door h3{font-size:22px}.vv-door p{color:#3D5260;font-size:15px;flex:1}.vv-door b{color:#0B6E91}.vv-map{width:100%;height:auto;margin-top:18px;background:#fff;border-radius:16px}@media(max-width:900px){.vv-doors{grid-template-columns:1fr}}" +
  /* sticky mobile bar */
  ".vv-bar{display:none}" +
  "@media(max-width:900px){.vv-sticker{right:-8px;top:-62px;width:150px;height:150px;padding:12px}.vv-sticker strong{font-size:14px}.vv-sticker b{font-size:11px}.vv-sticker small{font-size:9px}.vv-rwrap{justify-self:stretch;max-width:none;margin-top:52px}.vv-hero .vv-wrap,.vv-pick .vv-wrap,.vv-two{grid-template-columns:1fr}.vv-collage{height:380px}.vv-grid,.vv-jobs{grid-template-columns:1fr 1fr}.vv-steps{grid-template-columns:1fr 1fr}.vv-strip .vv-wrap{grid-template-columns:1fr 1fr}.vv-faq{grid-template-columns:1fr}}" +
  "@media(max-width:600px){.vv-sec{padding:56px 0}.vv-grid,.vv-jobs,.vv-steps{grid-template-columns:1fr}.vv-collage{height:300px}.vv-btn{width:100%}" +
  ".vv-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9999;gap:8px;padding:10px;background:rgba(255,255,255,.97);box-shadow:0 -4px 18px rgba(14,30,40,.15)}.vv-bar a{flex:1}}";

  var tick = '<i class="vv-tick" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#45C6E5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg></i>';
  function ico(path) { return '<span class="vv-ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B6E91" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg></span>'; }
  var phoneIco = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';

  var PROBLEMS = {
    tap: { label: 'Leaking or dripping tap', h: 'A dripping tap or a tap that won’t turn off', likely: ['Worn washers or cartridges (the most common cause)', 'Worn tap seats in older tapware', 'Old tapware that’s past repairing'], we: 'We re-washer or re-seat where it’s worth it, and tell you straight when replacing the tap is the better value.', tip: 'Turn the tap off firmly but don’t force it. If it won’t stop, use the isolation valve under the sink or the main tap at the meter.' },
    toilet: { label: 'Toilet running or leaking', h: 'A toilet that keeps running or leaks', likely: ['A worn outlet valve or seal letting water into the bowl', 'An inlet valve that won’t shut off', 'A leaking pan connector or flexi hose'], we: 'Most running toilets are fixed in one visit with common parts we carry in the van.', tip: 'Turn the little tap behind the toilet off to stop the water until we arrive.' },
    drain: { label: 'Blocked drain or sink', h: 'A blocked drain, sink or shower', likely: ['Hair, soap and grease build-up close to the fixture', 'Tree roots in the line (common in older Brisbane drains)', 'Something that shouldn’t be there (we’ve pulled out socks)'], we: 'We clear it with the right machine for the pipe, full-width, and test every fixture before we leave. If roots are involved, we can show you the inside of the pipe with a camera.', tip: 'Stop using the fixture, and avoid drain chemicals: they rarely clear roots and make the job harder.' },
    hot: { label: 'No hot water', h: 'No hot water, or not enough', likely: ['A tripped switch or element fault (electric)', 'A pilot or ignition fault (gas)', 'A failed relief valve or a system at the end of its life'], we: 'We find the fault, repair it where that makes sense, and quote a replacement for the owner to approve if it doesn’t.', tip: 'Check the hot water switch at your switchboard. If water is pouring from the relief valve, turn the cold supply to the system off.' },
    leak: { label: 'Hidden leak or high water bill', h: 'A leak you can’t find, or a big water bill', likely: ['A leaking pipe in a wall or under the slab', 'A toilet slowly running into the bowl', 'A failed hose or fitting under a sink'], we: 'We run a leak investigation, find where the water is going, and photograph everything so the owner and agency can see it.', tip: 'Turn every tap off and watch the water meter for a few minutes. If it’s still moving, there’s a leak.' },
    gas: { label: 'Gas smell or gas appliance', h: 'Gas smell, cooktop or gas appliance', likely: ['A leaking connection or appliance', 'A faulty cooktop or hot water ignition'], we: 'Licensed gas fitting, repairs and appliance connections.', tip: 'Smell gas? Turn the gas off at the meter, open doors and windows, don’t use switches or flames, and call us or your gas supplier from outside.' }
  };

  function chips() {
    return Object.keys(PROBLEMS).map(function (k, i) { return '<button type="button" class="vv-chip" data-k="' + k + '" aria-pressed="' + (i === 0) + '">' + PROBLEMS[k].label + '</button>'; }).join('');
  }
  function answer(k) {
    var p = PROBLEMS[k];
    var body = encodeURIComponent('Hi Viva,\n\nProblem: ' + p.label + '\nAddress / suburb:\nBest phone number:\nAny access details (keys, pets, tenant name):\n\nI’ve attached a photo.\n');
    return '<h3>' + p.h + '</h3>' +
      '<p style="font-weight:700">Usually it’s one of these:</p><ul>' + p.likely.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p><b>What we do:</b> ' + p.we + '</p>' +
      '<p class="vv-tip"><b>Right now:</b> ' + p.tip + '</p>' +
      '<div class="vv-ctas"><a class="vv-btn vv-dark" href="mailto:' + MAIL + '?subject=' + encodeURIComponent('Booking: ' + p.label) + '&body=' + body + '">Email us a photo</a>' +
      '<a class="vv-btn vv-ghost" href="' + SMS + '">Text a photo</a><a class="vv-btn vv-ghost" href="' + TEL + '">' + phoneIco + 'Call</a></div>';
  }

  var SERVICES = [
    ['Leaking taps and toilets', 'Our most common jobs. Washers, cartridges, cisterns, running toilets and new tapware.', '<path d="M7 4h7v4H7z"/><path d="M10.5 8v3"/><path d="M5 11h11a3 3 0 0 1 3 3v1"/><path d="M19 18v.01"/><path d="M19 21v.01"/>', 'taps-and-toilets-brisbane'],
    ['Blocked drains and tree roots', 'Drain machines, root cutters and camera inspections to find the cause.', '<path d="M3 12h6l3-6 3 12 3-6h3"/>', 'blocked-drains-brisbane'],
    ['Hot water', 'Repairs and replacements for electric, gas and heat pump systems.', '<path d="M12 3c3 4 5 6.5 5 10a5 5 0 0 1-10 0c0-3.5 2-6 5-10z"/>', 'hot-water-brisbane'],
    ['Gas fitting', 'Cooktops, hot water connections, gas leaks and compliance work.', '<path d="M12 22c4-2 6-5.5 6-9 0-3-2-5-3-6 0 2-1 3-2.5 3.5C13 8 12 5 9 2c0 4-3 6.5-3 11 0 3.5 2 7 6 9z"/>', 'gas-fitting-brisbane'],
    ['Leak investigations', 'Finding the hidden leak behind the damp wall or the high water bill.', '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', 'leak-detection-brisbane'],
    ['Water compliance for rentals', 'Water efficiency checks and fixes for rental properties.', '<path d="M9 12l2 2 4-4"/><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>', 'water-efficiency-rentals-queensland']
  ];

  var FAQ = [
    ['Do you work with property managers?', 'Yes, it’s most of what we do. Email work orders to ' + MAIL + '. We arrange access with the tenant, stick to the owner’s approved scope and send a quote first for anything outside it.'],
    ['Will I see what you actually did?', 'Yes. Every job is photographed and comes with a plain-English write-up of what we found, what we fixed and anything we recommend.'],
    ['Can you collect keys from the agency?', 'Yes. We pick up and return keys, and record which tenant agreed to entry.'],
    ['Do you give free quotes?', 'Yes, when we can price the job from photos. Send us photos and a short description and we\u2019ll quote it free, with no visit needed. Some jobs can\u2019t be priced from photos, like a hidden leak or a fault we need to find first. Those need a paid visit, and we\u2019ll tell you before we book it.'],
    ['When are you open?', 'Monday to Friday, 7am to 5pm. Call ' + PHONE + ' or email ' + MAIL + ' and we’ll get back to you.'],
    ['Which areas do you cover?', 'Greater Brisbane, with lots of work across the western suburbs. Ask us if you’re not sure.'],
    ['What brands do you use?', 'Quality brands like Rheem, Thermann, Dorf and Caroma: materials we’d use in our own homes. If a cheaper part won’t last, we’ll tell you.']
  ];

  var SUBURBS = ['Toowong', 'Taringa', 'Indooroopilly', 'St Lucia', 'Kenmore', 'Chapel Hill', 'The Gap', 'Anstead', 'Pullenvale', 'Brookfield', 'Bellbowrie', 'Mount Gravatt East', 'Balmoral', 'Salisbury', 'Rocklea'];

  var PINS = [['Toowong',-27.485,152.992],['Taringa',-27.490,152.979,'l'],['Indooroopilly',-27.500,152.973,'b'],['St Lucia',-27.497,153.004],['Kenmore',-27.507,152.939,'bl'],['Chapel Hill',-27.497,152.951],['The Gap',-27.443,152.947],['Anstead',-27.540,152.862],['Pullenvale',-27.523,152.886],['Brookfield',-27.493,152.912,'l'],['Bellbowrie',-27.559,152.886],['Mt Gravatt East',-27.536,153.083],['Balmoral',-27.458,153.067],['Salisbury',-27.552,153.033],['Rocklea',-27.539,153.004]];
  function jobMap() {
    var x0 = 152.83, x1 = 153.14, y0 = -27.43, y1 = -27.57, W = 560, H = 300;
    function X(l) { return ((l - x0) / (x1 - x0) * W).toFixed(1); } function Y(l) { return ((l - y0) / (y1 - y0) * H).toFixed(1); }
    var r = '<svg class="vv-map" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Map dots showing suburbs where we have done recent jobs, west and south of the Brisbane CBD">';
    r += '<circle cx="' + X(153.025) + '" cy="' + Y(-27.469) + '" r="7" fill="#0E1E28"/><text x="' + (+X(153.025) + 11) + '" y="' + (+Y(-27.469) + 4) + '" font-size="12" font-weight="800" fill="#0E1E28">Brisbane CBD</text>';
    PINS.forEach(function (p) { var cx = X(p[2]), cy = Y(p[1]); var a = p[3] || '', tx = a.indexOf('l') > -1 ? +cx - 8 : +cx + 8, ty = a.indexOf('b') > -1 ? +cy + 17 : +cy - 7; r += '<g><circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#45C6E5" opacity=".35"/><circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0B6E91"/><text x="' + tx + '" y="' + ty + '"' + (a.indexOf('l') > -1 ? ' text-anchor="end"' : '') + ' font-size="11" font-weight="600" fill="#3D5260">' + p[0] + '</text></g>'; });
    return r + '</svg>';
  }

  function html() {
    return '' +
    '<div class="vv-urgent"><div class="vv-wrap"><span><b>Water that won\u2019t stop, or a gas smell?</b> Turn it off at the meter if you can, then call us now.</span><a href="' + TEL + '">' + phoneIco + PHONE + '</a></div></div>' +
    '<section class="vv-hero"><div class="vv-wrap"><div class="vv-herotext">' +
      '<p class="vv-eyebrow" style="color:#0E1E28">Brisbane plumbers · Homes and rental properties</p>' +
      '<h1 style="margin-top:14px">Plumbing fixed properly. <em>Photos to prove it.</em></h1>' +
      '<p class="vv-lead">Leaks, blocked drains, hot water and gas for homeowners, landlords and property managers. Every job comes back with photos and a plain-English write-up.</p>' +
      '<div class="vv-ctas"><a class="vv-btn vv-dark" href="' + TEL + '">' + phoneIco + 'Call ' + PHONE + '</a>' +
      '<a class="vv-btn vv-light" href="#vv-help">Book a job</a>' +
      '<a class="vv-btn vv-ghost" href="#vv-pm">I’m a property manager</a></div>' +
      '<div class="vv-proof"><span>' + tick + 'Photos on every job</span><span>' + tick + 'Free quotes from photos</span><span>' + tick + 'Owner approves before extra work</span></div>' +
    '</div><div class="vv-rwrap"><div class="vv-sticker" role="note" aria-label="A joke award: voted the best plumbers in the universe by Audrey, aged 5"><b>IT\u2019S OFFICIAL!</b><strong>Voted the best plumbers in the universe*</strong><small>*by Audrey, aged 5. Entirely unbiased, obviously.</small></div><div class="vv-report" aria-label="An example of the report we send after a job">' +
      '<div class="vv-rhead"><span>Job report</span>Anstead \u00b7 Blocked shower drain</div>' +
      '<div class="vv-rphotos"><img src="' + IMG.cable + '" alt="Tree roots wound around the drain cleaning cable" loading="eager"><img src="' + IMG.bucket + '" alt="Roots pulled out of the shower drain, in a bucket" loading="eager"></div>' +
      '<div class="vv-rbody"><p><b>Found</b><span>Shower backing up within seconds. Tree roots in the shower line, and a large root in the basin line.</span></p>' +
      '<p><b>Fixed</b><span>Big drain machine in from the gully. Shower and basin lines cleared full-width with a 4-inch root cutter.</span></p>' +
      '<p><b>Health check</b><span>Whilst on site, noted a seized basin waste. Owner notified.</span></p></div>' +
      '<p class="vv-rnote">A real report from a real job, address removed. This is what you get after every visit.</p></div>' +
    '</div></div></section>' +

    '<section class="vv-strip" aria-label="Why Viva"><div class="vv-wrap">' +
      '<div><b>Real photos</b><span>Every job documented, start to finish</span></div>' +
      '<div><b>Owner-first quotes</b><span>No surprise extras on your invoice</span></div>' +
      '<div><b>Agency-ready</b><span>Work orders, keys and tenant access handled</span></div>' +
      '<div><b>Greater Brisbane</b><span>Local plumbers, based in the west</span></div>' +
    '</div></section>' +

    '<section class="vv-sec" style="padding-bottom:64px"><div class="vv-wrap"><p class="vv-eyebrow">Start here</p><h2 class="vv-h2" style="margin-top:10px">Who are we helping today?</h2><div class="vv-doors">' +
      '<a class="vv-door" href="#vv-help"><span class="vv-eyebrow">Homeowner</span><h3>Something\u2019s leaking, blocked or cold</h3><p>Tell us what\u2019s wrong, send a photo and we\u2019ll book you in.</p><b>Find my problem \u2192</b></a>' +
      '<a class="vv-door" href="#vv-pm"><span class="vv-eyebrow">Property manager</span><h3>I\u2019ve got a work order</h3><p>Email it through. We book the tenant and send photos and a write-up when it\u2019s done.</p><b>How it works \u2192</b></a>' +
      '<a class="vv-door" href="mailto:' + MAIL + '?subject=' + encodeURIComponent('Rental property plumbing') + '"><span class="vv-eyebrow">Landlord</span><h3>I own a rental</h3><p>Water compliance, repairs between tenants, and honest advice on what\u2019s worth fixing.</p><b>Email us \u2192</b></a>' +
    '</div></div></section>' +
    '<section class="vv-pick vv-sec" id="vv-help"><div class="vv-wrap"><div>' +
      '<p class="vv-eyebrow">What’s wrong?</p><h2 class="vv-h2" style="margin-top:10px">Tell us the problem. We’ll tell you what it’s likely to be.</h2>' +
      '<p class="vv-lead" style="margin-top:16px">Pick the closest match, then send us a photo. It helps us bring the right parts first time.</p>' +
      '<div class="vv-chips" role="group" aria-label="Choose your problem">' + chips() + '</div>' +
    '</div><div class="vv-answer" aria-live="polite">' + answer('tap') + '</div></div></section>' +

    '<section class="vv-sec"><div class="vv-wrap"><p class="vv-eyebrow">Services</p><h2 class="vv-h2" style="margin-top:10px">What we fix</h2>' +
      '<div class="vv-grid">' + SERVICES.map(function (s) { return '<a class="vv-card" href="/plumbing/' + s[3] + '" style="text-decoration:none">' + ico(s[2]) + '<h3>' + s[0] + '</h3><p>' + s[1] + '</p></a>'; }).join('') + '</div>' +
    '</div></section>' +

    '<section class="vv-pm vv-sec" id="vv-pm"><div class="vv-wrap">' +
      '<p class="vv-eyebrow">For property managers</p><h2 class="vv-h2" style="margin-top:10px;max-width:820px">We get the balance between tenant, owner and you.</h2>' +
      '<p class="vv-lead" style="margin-top:16px">Most of our work comes from real estate agencies. We stick to the owner’s scope and limits, keep the tenant happy, and keep you in the loop without you chasing. <a href="/plumbing/property-managers-brisbane" style="font-weight:800;color:#0B6E91">How we work with agencies →</a></p>' +
      '<div class="vv-steps">' +
        '<div class="vv-step"><h3>Send the work order</h3><p>Email it to ' + MAIL + '. That’s all you need to do.</p></div>' +
        '<div class="vv-step"><h3>We book the tenant</h3><p>We arrange access, or collect keys from your office and note who agreed to entry.</p></div>' +
        '<div class="vv-step"><h3>Photos and a write-up</h3><p>You get a link to the job photos and a plain-English story of what we found and fixed.</p></div>' +
        '<div class="vv-step"><h3>Quote before extras</h3><p>Anything outside the approved scope comes back as a quote for the owner first.</p></div>' +
      '</div>' +
      '<div class="vv-pmcta"><a class="vv-btn vv-blue" href="mailto:' + MAIL + '?subject=' + encodeURIComponent('Work order') + '">Email a work order</a><a class="vv-btn vv-light" href="' + TEL + '">' + phoneIco + PHONE + '</a><small>Invoices go to the agency or owner the way your office prefers.</small></div>' +
    '</div></section>' +

    '<section class="vv-sec"><div class="vv-wrap"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px"><div><p class="vv-eyebrow">Recent jobs</p><h2 class="vv-h2" style="margin-top:10px">Real jobs, real photos</h2></div><a href="/blog" style="font-weight:800;color:#0B6E91">More job stories →</a></div>' +
      '<div class="vv-jobs">' +
        '<article class="vv-job"><img src="' + IMG.trap + '" alt="Laundry trap being cleared in Toowong" loading="lazy"><div><span class="vv-tag">Toowong · Blocked drains</span><h3>Tree roots, and a sock</h3><p>Kitchen and laundry drains blocked and overflowing at a rental.</p><p class="vv-found"><b>Found:</b> roots 20 to 26 m down the sewer line, plus mud and a sock in the laundry trap.</p></div></article>' +
        '<article class="vv-job"><img src="' + IMG.cable + '" alt="Roots on a drain cleaning cable in Anstead" loading="lazy"><div><span class="vv-tag">Anstead · Shower drain</span><h3>A shower that backed up in seconds</h3><p>Turn the shower on and the water had nowhere to go.</p><p class="vv-found"><b>Fixed:</b> big drain machine in, shower and basin lines cleared full-width with a 4-inch cutter.</p></div></article>' +
        '<article class="vv-job"><img src="' + IMG.shower + '" alt="Shower head running with the taps off in Kenmore" loading="lazy"><div><span class="vv-tag">Kenmore · Taps and drains</span><h3>A shower that wouldn’t stop</h3><p>Running shower head and a blocked shower in one visit.</p><p class="vv-found"><b>Fixed:</b> worn-out tapware replaced, and roots pulled from 3 m and 5 m down the waste.</p></div></article>' +
      '</div></div></section>' +

    '<section class="vv-sec" style="background:#F6FBFD"><div class="vv-wrap"><p class="vv-eyebrow">Good to know</p><h2 class="vv-h2" style="margin-top:10px">Common questions</h2><div class="vv-faq">' +
      FAQ.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') +
    '</div></div></section>' +

    '<section class="vv-sec"><div class="vv-wrap vv-two">' +
      '<div class="vv-area"><p class="vv-eyebrow">Where we work</p><h2 class="vv-h2" style="margin-top:10px;font-size:34px">Greater Brisbane</h2><p class="vv-lead" style="margin-top:12px">Based in Brisbane’s west and working right across the city. Recent jobs include:</p>' + jobMap() + '<div class="vv-subs">' + SUBURBS.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div><p style="margin-top:16px"><a href="/service-locations" style="font-weight:800;color:#0B6E91">All service locations →</a></p></div>' +
      '<div class="vv-game"><p class="vv-eyebrow" style="color:#45C6E5">Property manager’s break</p><h3 style="font-size:30px">Play Boperty Manager</h3><p>Bop angry tenants, keep the RTA out of reception and survive the exit inspection. Made for PMs, with a Viva flavour.</p><a class="vv-btn vv-blue" href="/boperty" style="align-self:flex-start">Play now</a></div>' +
    '</div></section>' +

    '<section class="vv-final"><div class="vv-wrap"><div><h2>Got a plumbing problem? Let’s sort it.</h2><p style="margin-top:8px;font-weight:600">Monday to Friday, 7am to 5pm · Greater Brisbane</p></div><div class="vv-ctas"><a class="vv-btn vv-dark" href="' + TEL + '">' + phoneIco + 'Call ' + PHONE + '</a><a class="vv-btn vv-light" href="mailto:' + MAIL + '">Email ' + MAIL + '</a></div></div></section>';
  }

  class VivaHome extends HTMLElement {
    connectedCallback() {
      if (this._done) return; this._done = true;
      if (!document.getElementById('vv-style')) { var st = document.createElement('style'); st.id = 'vv-style'; st.textContent = CSS; document.head.appendChild(st); }
      this.innerHTML = html();
      var self = this;
      // On the live Wix site the element sits in a fixed-height wrapper; size the wrapper to our content.
      var fit = function () {
        var p = self.parentElement, f = self.firstElementChild, l = self.lastElementChild;
        if (!p || !f || !l || !/^comp-/.test(p.id || '')) return;
        self.style.setProperty('min-height', '0', 'important'); self.style.setProperty('height', 'auto', 'important');
        var h = Math.ceil(l.getBoundingClientRect().bottom - f.getBoundingClientRect().top);
        if (h > 200 && Math.abs((parseFloat(p.style.height) || 0) - h) > 2) p.style.setProperty('height', h + 'px', 'important');
      };
      self._fit = fit;
      if (window.ResizeObserver) { var ro = new ResizeObserver(fit); Array.prototype.forEach.call(self.children, function (c) { ro.observe(c); }); }
      window.addEventListener('resize', fit);
      window.addEventListener('load', fit);
      setTimeout(fit, 0); setTimeout(fit, 800); setTimeout(fit, 2500);
      this.addEventListener('click', function (e) {
        var b = e.target.closest('.vv-chip'); if (b) {
          self.querySelectorAll('.vv-chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
          var ans = self.querySelector('.vv-answer'); ans.innerHTML = answer(b.getAttribute('data-k'));
          self._fit && self._fit();
          if (window.innerWidth < 900) ans.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        var a = e.target.closest('a[href^="#vv-"]'); if (a) {
          var t = self.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        }
      });
    }
  }
  if (!customElements.get('viva-home')) customElements.define('viva-home', VivaHome);
})();
