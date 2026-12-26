/* Consolidated script.js for carparkingmultiplayer.co.za (v5) */

// 2. Lightweight GPU-composited animations (zero scroll-listener lag)
(function() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('DOMContentLoaded', function() {
    var targets = document.querySelectorAll('section, article, .card, .account-box, .account, .faq-item, .feature-card, .hero');
    if (!targets.length) return;
    targets.forEach(function(el) { el.classList.add('cpm-reveal'); });
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function(el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -30px 0px', threshold: 0.06 });
    targets.forEach(function(el) { io.observe(el); });
  });
})();


// 3. Accounts-List.html isolated script
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('accountsList')) return;
    try {
/* Mobile Nav Toggle & Active Link */
(function() {
  const btn = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if (btn) btn.addEventListener('click', () => nav.classList.toggle('open'));
})();

/* CPM Accounts */
const accounts = [
  { email: "Tee01@yzcalo.com", password: "337755" },
  { email: "Tee02@yzcalo.com", password: "991166" },
  { email: "Tee03@yzcalo.com", password: "774422" },
  { email: "Tee04@yzcalo.com", password: "994477" },
  { email: "Tee05@yzcalo.com", password: "338855" },
  { email: "Tee06@yzcalo.com", password: "123456" },
  { email: "Tee07@yzcalo.com", password: "885533" },
  { email: "Tee08@yzcalo.com", password: "772266" },
  { email: "Tee09@yzcalo.com", password: "664499" },
  { email: "Tee10@yzcalo.com", password: "992233" },
  { email: "Tee11@yzcalo.com", password: "665588" },
  { email: "Tee012@yzcalo.com", password: "448877" },
  { email: "Tee013@yzcalo.com", password: "669944" },
  { email: "Tee014@yzcalo.com", password: "997733" },
  { email: "Tee025@gmail.com", password: "662288" },
  { email: "Tee026@gmail.com", password: "887755" },
  { email: "Tee027@gmail.com", password: "998855" },
  { email: "Tee028@gmail.com", password: "884411" },
  { email: "Tee029@gmail.com", password: "883366" },
  { email: "Tee030@gmail.com", password: "774422" },
  { email: "Tee031@gmail.com", password: "997755" },
  { email: "Tee032@gmail.com", password: "229911" },
  { email: "Tee033@gmail.com", password: "557733" },
  { email: "Tee034@gmail.com", password: "667744" },
  { email: "Tee035@gmail.com", password: "667788" },
  { email: "Tee036@gmail.com", password: "557766" },
  { email: "Tee037@gmail.com", password: "991155" },
  { email: "Tee038@gmail.com", password: "554488" },
  { email: "Tee039@gmail.com", password: "772288" },
  { email: "Tee040@gmail.com", password: "114466" },
  { email: "Tee041@gmail.com", password: "113322" },
  { email: "Tee042@gmail.com", password: "778855" },
  { email: "Tee043@gmail.com", password: "224433" },
  { email: "Tee044@gmail.com", password: "993366" },
  { email: "Tee045@yzcalo.com", password: "447722" },
  { email: "Tee046@yzcalo.com", password: "662244" },
  { email: "Tee047@yzcalo.com", password: "554499" },
  { email: "Tee048@yzcalo.com", password: "551199" },
  { email: "Tee049@yzcalo.com", password: "227744" },
  { email: "Tee050@yzcalo.com", password: "992244" },
  { email: "Tee051@yzcalo.com", password: "992244" },
  { email: "Tee052@yzcalo.com", password: "998811" },
  { email: "Tee053@yzcalo.com", password: "551199" },
  { email: "Tee054@yzcalo.com", password: "661177" },
  { email: "Tee055@yzcalo.com", password: "883311" },
  { email: "Tee56@yzcalo.com", password: "885511✅" },
  { email: "Tee057@yzcalo.com", password: "449922" },
  { email: "Tee058@yzcalo.com", password: "772255" },
  { email: "Tee059@yzcalo.com", password: "661188" },
  { email: "Tee060@yzcalo.com", password: "997744" }, 
  { email: "Tee061@yzcalo.com", password: "997733" },
  { email: "Tee062@yzcalo.com", password: "118844" },
  { email: "Tee063@yzcalo.com", password: "663399" },
  { email: "Tee064@yzcalo.com", password: "227744" },
  { email: "Tee065@yzcalo.com", password: "883311" },
  { email: "Tee066@yzcalo.com", password: "552277" },
  { email: "Tee067@yzcalo.com", password: "447733" },
  { email: "Tee068@yzcalo.com", password: "771144" },
  { email: "Tee069@yzcalo.com", password: "886611" },
  { email: "Tee070@yzcalo.com", password: "114466" },
  { email: "Tee071@yzcalo.com", password: "775511" },
  { email: "Tee072@yzcalo.com", password: "773355" },
  { email: "Tee073@yzcalo.com", password: "225588" },
  { email: "Tee074@yzcalo.com", password: "332277" },
  { email: "Tee075@yzcalo.com", password: "991144" },
  { email: "Tee076@yzcalo.com", password: "334499" },
  { email: "Tee077@yzcalo.com", password: "551177✅" },
  { email: "Tee078@yzcalo.com", password: "442288" },
  { email: "Tee079@yzcalo.com", password: "119988" },
  { email: "Tee080@yzcalo.com", password: "335511" },
  { email: "Tee081@yzcalo.com", password: "554466" },
  { email: "Tee082@yzcalo.com", password: "224488" },
  { email: "Tee083@yzcalo.com", password: "995511" },
  { email: "Tee084@yzcalo.com", password: "882244" },
  { email: "Tee085@yzcalo.com", password: "998822" },
  { email: "Tee086@yzcalo.com", password: "554433" },
  { email: "Tee087@yzcalo.com", password: "445577" },
  { email: "Tee088@yzcalo.com", password: "661177" },
  { email: "Tee089@yzcalo.com", password: "554433" },
  { email: "Tee090@yzcalo.com", password: "554433" },
  { email: "Tee091@yzcalo.com", password: "554433" },
  { email: "Tee092@yzcalo.com", password: "554433" },
  { email: "Tee093@yzcalo.com", password: "441177✅" },
  { email: "Tee094@yzcalo.com", password: "993366" },
  { email: "Tee095@yzcalo.com", password: "228855✅" },
  { email: "Tee096@yzcalo.com", password: "445511" },
  { email: "Tee097@yzcalo.com", password: "227744" },
  { email: "Tee098@yzcalo.com", password: "663377" },
  { email: "Tee099@yzcalo.com", password: "442288" },
  { email: "Tee100@yzcalo.com", password: "995577" },
  { email: "Tee101@yzcalo.com", password: "334477" },
  { email: "Tee102@yzcalo.com", password: "771144" },
  { email: "Tee103@yzcalo.com", password: "446655" },
  { email: "Tee104@yzcalo.com", password: "117755" },
  { email: "Tee105@yzcalo.com", password: "554411" },
  { email: "Tee106@yzcalo.com", password: "338855" },
  { email: "Tee107@yzcalo.com", password: "882277" },
  { email: "Tee108@yzcalo.com", password: "997733" },
  { email: "Tee109@yzcalo.com", password: "224488" },
  { email: "Tee101@yzcalo.com", password: "448833" }
    
];

const accountsList = document.getElementById("accountsList");
const showMoreBtn = document.getElementById("showMoreBtn");
const toast = document.createElement('div');
toast.className = 'toast';
document.body.appendChild(toast);

let visibleCount = 10;

function renderAccounts() {
  accountsList.innerHTML = "";
  accounts.slice(0, visibleCount).forEach((acc,index)=>{
    const div = document.createElement('div');
    div.className='account';
    div.innerHTML=`
      <div class="email-box" onclick="togglePassword(${index})">
        <span class="email">${acc.email}</span>
        <button class="copy-btn" onclick="copyText('${acc.email}'); event.stopPropagation();">Copy</button>
      </div>
      <div class="password-box">
        <span class="password" id="pass-${index}">${acc.password}</span>
        <button class="copy-btn" id="pass-btn-${index}" style="display:none;" onclick="copyText('${acc.password}')">Copy</button>
      </div>
    `;
    accountsList.appendChild(div);
  });
  showMoreBtn.style.display = visibleCount >= accounts.length ? 'none' : 'block';
}

function togglePassword(index) {
  document.querySelectorAll(".password").forEach(p=>p.style.display='none');
  document.querySelectorAll(".copy-btn[id^='pass-btn-']").forEach(b=>b.style.display='none');
  const passEl=document.getElementById(`pass-${index}`);
  const passBtn=document.getElementById(`pass-btn-${index}`);
  if(passEl){ passEl.style.display='inline-block'; passBtn.style.display='inline-block'; }
}

function copyText(text){
  navigator.clipboard.writeText(text);
  toast.textContent='Copied!';
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),2000);
}

showMoreBtn.addEventListener('click',()=>{ visibleCount+=10; renderAccounts(); });
renderAccounts();
    } catch (err) {
      console.warn('Accounts-List init skipped:', err);
    }
  });
})();


// 4. cpm-free-accounts.html isolated script
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('accounts-container')) return;
    try {
/* ACCOUNT SYSTEM */
const accountsList = [
    { email: "EMAIL: Teenest160@gmail.com #160", password: "552244" },
    { email: "EMAIL: Teenest161@gmail.com #161", password: "883322" },
    { email: "EMAIL: Teenest162@gmail.com #162", password: "779911" },
    { email: "EMAIL: Teenest163@gmail.com #163", password: "443377" },
    { email: "EMAIL: Teenest164@gmail.com #164", password: "442299" },
    { email: "EMAIL: Teenest165@gmail.com #165", password: "772244" },
    { email: "EMAIL: Teenest166@gmail.com #166", password: "337744" },
    { email: "EMAIL: Teenest167@yzcalo.com #167", password: "996622" },
    { email: "EMAIL: Teenest168@yzcalo.com #168", password: "114499" },
    { email: "EMAIL: Teenest169@yzcalo.com #169", password: "778833" },
    { email: "EMAIL: Teenest170@yzcalo.com #170", password: "334477" },
    { email: "EMAIL: Teenest171@yzcalo.com #171", password: "886622" },
    { email: "EMAIL: Teenest172@yzcalo.com #172", password: "558844" },
    { email: "EMAIL: Teenest173@yzcalo.com #173", password: "995533" },
    { email: "EMAIL: Teenest174@yzcalo.com #174", password: "664499" },
    { email: "EMAIL: Teenest175@yzcalo.com #175", password: "554411" },
    { email: "EMAIL: Teenest1@yzcalo.com #1", password: "554422" },
    { email: "EMAIL: Teenest2@yzcalo.com #2", password: "995522" },
    { email: "EMAIL: Teenest3@yzcalo.com #3", password: "778844" }
    
];

let loaded = 0;
const batchSize = 5;
const container = document.getElementById("accounts-container");

function loadAccounts() {
    for (let i = loaded; i < loaded + batchSize && i < accountsList.length; i++) {
        const acc = accountsList[i];
        const div = document.createElement("div");
        div.className = "account-box";
        div.innerHTML = `
            <div class="email">📧 ${acc.email} </div>
            <div class="password"><strong>Password:</strong> ${acc.password}</div>
            <div class="password-btn" onclick="showPassword(this)">Show Password</div>
        `;
        container.appendChild(div);
    }
    loaded += batchSize;
    if (loaded >= accountsList.length) {
        document.getElementById("showMoreBtn").style.display = "none";
    }
}

// Load first 5 on page load
loadAccounts();

// Show only one password at a time
function showPassword(button) {
    document.querySelectorAll('.password').forEach(p => p.style.display = 'none');
    button.previousElementSibling.style.display = 'block';
}

document.getElementById("showMoreBtn").addEventListener("click", loadAccounts);
      // Expose showPassword globally for inline onclick
      if (typeof showPassword === 'function') {
        window.showPassword = showPassword;
      }
    } catch (err) {
      console.warn('cpm-free-accounts init skipped:', err);
    }
  });
})();


// 5. From Accounts-List.html
(function() {
  try {
(function(s){s.dataset.zone='9648025',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
  } catch (err) {
    console.warn('Script from Accounts-List.html skipped:', err);
  }
})();


// 6. From Accounts-List.html
(function() {
  try {
(function(s){s.dataset.zone='10586412',s.src='https://gizokraijaw.net/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
  } catch (err) {
    console.warn('Script from Accounts-List.html skipped:', err);
  }
})();


// 7. From Accounts-List.html
(function() {
  try {
(function() {
    var adScript = document.createElement('script');
    adScript.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
    adScript.async = true;

    adScript.onload = function() {
        console.log("Ad library loaded ✅ No AdBlock detected");
    };

    adScript.onerror = function() {
        console.log("AdBlock detected ❌");
        var overlay = document.createElement('div');
        overlay.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.95);color:#fff;display:flex;justify-content:center;align-items:center;text-align:center;flex-direction:column;z-index:9999;";
        overlay.innerHTML = "<h1 style='font-size:40px;margin-bottom:20px;'>AdBlock Detected!</h1><p style='font-size:20px;'>Please disable your AdBlocker to continue using this website.</p>";
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
    };

    document.head.appendChild(adScript);
})();
  } catch (err) {
    console.warn('Script from Accounts-List.html skipped:', err);
  }
})();


// 8. From Accounts-List.html
(function() {
  try {
window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-PDBJK5R8HN');
  } catch (err) {
    console.warn('Script from Accounts-List.html skipped:', err);
  }
})();


// 9. From Accounts-List.html
(function() {
  try {
function toggleMenu(){
document.getElementById("nav").classList.toggle("open");
}

// mobile dropdown toggle
document.querySelectorAll('.dropdown > a').forEach(btn=>{
btn.addEventListener('click',e=>{
if(window.innerWidth<768){
e.preventDefault();
btn.nextElementSibling.classList.toggle('open');
}
});
});
  } catch (err) {
    console.warn('Script from Accounts-List.html skipped:', err);
  }
})();


// 10. From Accounts-List.html
(function() {
  try {
document.addEventListener("click", function(e) {
  const nav = document.getElementById("nav");
  const menuBtn = document.querySelector(".menu-btn");

  // If click is NOT inside nav or button → close menu
  if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
    nav.classList.remove("open");
  }
});
  } catch (err) {
    console.warn('Script from Accounts-List.html skipped:', err);
  }
})();


// 11. From about-us.html
(function() {
  try {
(function(s){s.dataset.zone='11081411',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
  } catch (err) {
    console.warn('Script from about-us.html skipped:', err);
  }
})();


// 12. From cpm-apk-downloads.html
(function() {
  try {
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});
  } catch (err) {
    console.warn('Script from cpm-apk-downloads.html skipped:', err);
  }
})();


// 13. From cpm-apk-downloads.html
(function() {
  try {
const floatingBtn = document.getElementById("floating-btn");
  const floatingMenu = document.getElementById("floating-menu");
  floatingBtn.addEventListener("click", () => {
    floatingMenu.style.display = floatingMenu.style.display === "flex" ? "none" : "flex";
  });

  function copyInstagramLink() {
    const url = "https://carparkingmultiplayer.co.za/cpm-free-accounts.html";
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied! Paste it in Instagram to share.");
    });
  }
  } catch (err) {
    console.warn('Script from cpm-apk-downloads.html skipped:', err);
  }
})();


// 14. From car-parking-multiplayer-scripts.html
(function() {
  try {
(function() {
    // Try loading a fake ad library
    var adScript = document.createElement('script');
    adScript.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
    adScript.async = true;

    adScript.onload = function() {
        console.log("Ad library loaded ✅ No AdBlock detected");
    };

    adScript.onerror = function() {
        console.log("AdBlock detected ❌");
        // Show overlay
        var overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0,0,0,0.95)';
        overlay.style.color = '#fff';
        overlay.style.zIndex = '9999';
        overlay.style.display = 'flex';
        overlay.style.flexDirection = 'column';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.textAlign = 'center';
        overlay.innerHTML = "<h1 style='font-size:40px;margin-bottom:20px;'>AdBlock Detected!</h1><p style='font-size:20px;'>Please disable your AdBlocker to continue using this website.</p>";
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
    };

    document.head.appendChild(adScript);
})();
  } catch (err) {
    console.warn('Script from car-parking-multiplayer-scripts.html skipped:', err);
  }
})();


// 15. From car-parking-multiplayer-scripts.html
(function() {
  try {
$.getJSON("//proxycheck.io/v3/?key=public-62642b-4w0052-599291", function( json ) {
    if ((json.status == "warning" || json.status == "ok") && json[json.ip].detections.anonymous == true ) {
      document.body.innerHTML = 'Please deactivate your proxy to access this page.';
    }
 });
  } catch (err) {
    console.warn('Script from car-parking-multiplayer-scripts.html skipped:', err);
  }
})();


// 16. From car-parking-multiplayer-scripts.html
(function() {
  try {
document.querySelectorAll(".faq-question").forEach(q => {
    q.addEventListener("click", () => {
        let a = q.nextElementSibling;
        a.style.display = a.style.display === "block" ? "none" : "block";
    });
});
  } catch (err) {
    console.warn('Script from car-parking-multiplayer-scripts.html skipped:', err);
  }
})();


// 17. From car-parking-multiplayer-scripts.html
(function() {
  try {
const floatingBtn = document.getElementById("floating-btn");
  const floatingMenu = document.getElementById("floating-menu");
  floatingBtn.addEventListener("click", () => {
    floatingMenu.style.display = floatingMenu.style.display === "flex" ? "none" : "flex";
  });

  function copyInstagramLink() {
    const url = "https://carparkingmultiplayer.co.za/car-parking-multiplayer-scripts.html";
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied! Paste it in Instagram to share.");
    });
  }
  } catch (err) {
    console.warn('Script from car-parking-multiplayer-scripts.html skipped:', err);
  }
})();


// 18. From car-parking-multiplayer-scripts.html
(function() {
  try {
const btn = document.querySelector('.mobile-toggle');
btn && btn.addEventListener('click', ()=> nav.classList.toggle('open'));
  } catch (err) {
    console.warn('Script from car-parking-multiplayer-scripts.html skipped:', err);
  }
})();


// 19. From game-guardian-virtual.html
(function() {
  try {
function loadVideo() {
  document.querySelector('.video-placeholder').innerHTML =
    '<iframe src="https://www.youtube-nocookie.com/embed/nexFmt29cdI?autoplay=1" title="TeenestCPM Video" width="480" height="360" frameborder="0" allowfullscreen loading="lazy"></iframe>';
}
  } catch (err) {
    console.warn('Script from game-guardian-virtual.html skipped:', err);
  }
})();


// 20. From game-guardian-virtual.html
(function() {
  try {
document.querySelectorAll(".faq-question").forEach(question => {
    question.addEventListener("click", () => {
        const answer = question.nextElementSibling;

        document.querySelectorAll(".faq-answer").forEach(item => {
            if (item !== answer) {
                item.style.display = "none";
            }
        });

        answer.style.display =
            answer.style.display === "block" ? "none" : "block";
    });
});
  } catch (err) {
    console.warn('Script from game-guardian-virtual.html skipped:', err);
  }
})();


// 21. From game-guardian-virtual.html
(function() {
  try {
const floatingBtn = document.getElementById("floating-btn");
  const floatingMenu = document.getElementById("floating-menu");
  floatingBtn.addEventListener("click", () => {
    floatingMenu.style.display = floatingMenu.style.display === "flex" ? "none" : "flex";
  });

  function copyInstagramLink() {
    const url = "https://carparkingmultiplayer.co.za/game-guardian-virtual.html";
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied! Paste it in Instagram to share.");
    });
  }
  } catch (err) {
    console.warn('Script from game-guardian-virtual.html skipped:', err);
  }
})();


// 22. From game-guardian-virtual.html
(function() {
  try {
function toggleMenu(){
  document.getElementById("nav").classList.toggle("open");
}
  } catch (err) {
    console.warn('Script from game-guardian-virtual.html skipped:', err);
  }
})();


// 23. From index.html
(function() {
  try {
const floatingBtn = document.getElementById("floating-btn");
  const floatingMenu = document.getElementById("floating-menu");
  floatingBtn.addEventListener("click", () => {
    floatingMenu.style.display = floatingMenu.style.display === "flex" ? "none" : "flex";
  });

  function copyInstagramLink() {
    const url = "https://carparkingmultiplayer.co.za/";
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied! Paste it in Instagram to share.");
    });
  }
  } catch (err) {
    console.warn('Script from index.html skipped:', err);
  }
})();



/* === v6 Floating Theme Toggle (Default: dark) + Unified Nav + Car Filter === */
(function() {
  var storageKey = 'teenest-theme-v7';
  var root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(storageKey); } catch (e) {}
  // Default main color is DARK
  var initial = (saved === 'light' || saved === 'dark') ? saved : 'dark';
  applyTheme(initial);

  document.addEventListener('DOMContentLoaded', function() {
    // Create single floating theme button
    var btn = document.getElementById('themeToggleBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'themeToggleBtn';
      btn.type = 'button';
      btn.className = 'theme-toggle-btn';
      document.body.appendChild(btn);
    }
    btn.onclick = function() {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, next); } catch (e) {}
      applyTheme(next);
    };
    applyTheme(root.getAttribute('data-theme') || initial);

    // Unified header mobile toggle
    var menuBtn = document.querySelector('.tn-menu-btn');
    var nav = document.getElementById('tnNav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function() {
        var open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Dropdown toggle for mobile/click
    document.querySelectorAll('.tn-drop-btn').forEach(function(db) {
      db.addEventListener('click', function(e) {
        e.preventDefault();
        var parent = db.closest('.tn-dropdown');
        if (parent) {
          var isOpen = parent.classList.toggle('open');
          db.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
      });
    });

    // Close navigation menu and dropdowns when clicking outside or pressing Escape
    document.addEventListener('click', function(e) {
      if (nav && menuBtn && nav.classList.contains('open')) {
        if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      }
      document.querySelectorAll('.tn-dropdown.open').forEach(function(dd) {
        if (!dd.contains(e.target)) {
          dd.classList.remove('open');
          var dropBtn = dd.querySelector('.tn-drop-btn');
          if (dropBtn) dropBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('keydown', function(e) {
      if (e.key !== 'Escape') return;
      if (nav && menuBtn && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
      document.querySelectorAll('.tn-dropdown.open').forEach(function(dd) {
        dd.classList.remove('open');
        var dropBtn = dd.querySelector('.tn-drop-btn');
        if (dropBtn) dropBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Highlight active nav link
    var currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('#tnNav a').forEach(function(a) {
      var href = (a.getAttribute('href') || '').toLowerCase();
      if (href === currentFile) a.classList.add('active');
    });

    // Filter for cpm-new-cars.html / premium-cars.html
    var search = document.getElementById('carSearch');
    var cat = document.getElementById('carCategory');
    var rows = document.querySelectorAll('tbody tr[data-cat]');
    function filterTable() {
      if (!rows.length) return;
      var q = (search ? search.value : '').trim().toLowerCase();
      var c = cat ? cat.value : 'all';
      rows.forEach(function(r) {
        var okCat = (c === 'all' || r.getAttribute('data-cat') === c);
        var okTxt = (!q || r.textContent.toLowerCase().indexOf(q) !== -1);
        r.style.display = (okCat && okTxt) ? '' : 'none';
      });
    }
    if (search) search.addEventListener('input', filterTable);
    if (cat) cat.addEventListener('change', filterTable);
  });
})();


/* === v7 Single Authoritative Theme Toggle (ALWAYS starts DARK) + Share Copy === */
(function() {
  var storageKey = 'teenest-theme-v7';
  var root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(storageKey); } catch (e) {}
  // Always start on DARK mode unless user explicitly clicks Light Mode
  var initial = (saved === 'light' || saved === 'dark') ? saved : 'dark';
  applyTheme(initial);

  document.addEventListener('DOMContentLoaded', function() {
    var btn = document.getElementById('themeToggleBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'themeToggleBtn';
      btn.type = 'button';
      btn.className = 'theme-toggle-btn';
      document.body.appendChild(btn);
    }
    btn.onclick = function() {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, next); } catch (e) {}
      applyTheme(next);
    };
    applyTheme(root.getAttribute('data-theme') || initial);

    // Share Copy Link buttons
    document.querySelectorAll('[data-share-copy]').forEach(function(b) {
      b.addEventListener('click', function() {
        var url = b.getAttribute('data-share-copy') || window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function() {
            var old = b.textContent;
            b.textContent = 'Copied!';
            setTimeout(function() { b.textContent = old; }, 1500);
          });
        }
      });
    });
  });
})();


/* === v8 Floating Share Drawer Toggle === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.tn-float-share-toggle').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var wrap = btn.closest('.tn-float-share');
        if (!wrap) return;
        var open = wrap.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    document.addEventListener('click', function() {
      document.querySelectorAll('.tn-float-share.open').forEach(function(wrap) {
        wrap.classList.remove('open');
        var b = wrap.querySelector('.tn-float-share-toggle');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    });
  });
})();


/* === v9 Original Floating Share + Guaranteed Single-Handler FAQ Fix === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    // 1. Original #floating-share button toggle (bottom-right)
    var fBtn = document.getElementById('floating-btn');
    var fMenu = document.getElementById('floating-menu');
    if (fBtn && fMenu) {
      fBtn.onclick = function(e) {
        e.stopPropagation();
        var isOpen = fMenu.style.display === 'flex';
        fMenu.style.display = isOpen ? 'none' : 'flex';
        fBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      };
      document.addEventListener('click', function(e) {
        if (!e.target.closest || !e.target.closest('#floating-share')) {
          fMenu.style.display = 'none';
          fBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Instagram copy link handler
    document.querySelectorAll('[data-copy-ig]').forEach(function(el) {
      el.addEventListener('click', function(e) {
        e.preventDefault();
        var url = el.getAttribute('data-copy-ig') || window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function() {
            alert('Link copied! Paste it in Instagram to share.');
          });
        } else {
          prompt('Copy this link for Instagram:', url);
        }
      });
    });

    // 2. Clean FAQ accordion (clones node to remove any duplicate old listeners that broke toggling)
    document.querySelectorAll('.faq-question').forEach(function(q) {
      var cleanQ = q.cloneNode(true);
      q.parentNode.replaceChild(cleanQ, q);
      cleanQ.addEventListener('click', function() {
        var item = cleanQ.closest('.faq-item');
        if (!item) return;
        item.classList.toggle('active');
      });
    });
  });
})();


/* === v10 CPM Store Package Selector & Offer Link Redirect === */
(function() {
  var OFFER_STORAGE_KEY = 'teenest-cpm-offer-url';
  var DEFAULT_OFFER_URL = 'https://carparkingmultiplayer.co.za/contact-us.html';

  document.addEventListener('DOMContentLoaded', function() {
    var grid = document.getElementById('storeGrid');
    if (!grid) return;

    var filterBtns = document.querySelectorAll('.store-filter-btn');
    var cards = grid.querySelectorAll('.store-card');
    var checkboxes = grid.querySelectorAll('input[type="checkbox"][data-offer-id]');
    var summaryCount = document.getElementById('storeSelectedCount');
    var summaryTotal = document.getElementById('storeSelectedTotal');
    var summaryList = document.getElementById('storeSelectedList');
    var offerInput = document.getElementById('offerLinkInput');
    var goBtn = document.getElementById('goToOfferBtn');

    // Load custom offer link if previously saved by owner
    if (offerInput) {
      try {
        var savedOffer = localStorage.getItem(OFFER_STORAGE_KEY);
        if (savedOffer) offerInput.value = savedOffer;
      } catch (e) {}
      offerInput.addEventListener('input', function() {
        try { localStorage.setItem(OFFER_STORAGE_KEY, offerInput.value.trim()); } catch (e) {}
      });
    }

    // Category filtering
    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        cards.forEach(function(card) {
          var show = (cat === 'all' || card.getAttribute('data-category') === cat);
          card.style.display = show ? '' : 'none';
        });
      });
    });

    function updateSummary() {
      var selected = [];
      var total = 0;
      checkboxes.forEach(function(cb) {
        var card = cb.closest('.store-card');
        if (cb.checked) {
          selected.push({
            id: cb.getAttribute('data-offer-id'),
            name: cb.getAttribute('data-name'),
            price: parseFloat(cb.getAttribute('data-price') || '0'),
            url: cb.getAttribute('data-offer-url') || ''
          });
          total += parseFloat(cb.getAttribute('data-price') || '0');
          if (card) card.classList.add('selected');
        } else {
          if (card) card.classList.remove('selected');
        }
      });

      if (summaryCount) summaryCount.textContent = selected.length + (selected.length === 1 ? ' item selected' : ' items selected');
      if (summaryTotal) summaryTotal.textContent = 'Estimated Total: $' + total.toFixed(2);
      if (summaryList) {
        summaryList.textContent = selected.length
          ? 'Selected: ' + selected.map(function(s) { return s.name; }).join(', ')
          : 'Select one or more items above (Cars, Premium Cars, Accounts, Coins, or Game Money).';
      }
      if (goBtn) {
        goBtn.setAttribute('aria-disabled', selected.length === 0 ? 'true' : 'false');
      }
      return selected;
    }

    checkboxes.forEach(function(cb) {
      cb.addEventListener('change', updateSummary);
    });

    cards.forEach(function(card) {
      card.addEventListener('click', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL' || e.target.tagName === 'A') return;
        var cb = card.querySelector('input[type="checkbox"]');
        if (cb) {
          cb.checked = !cb.checked;
          updateSummary();
        }
      });
    });

    if (goBtn) {
      goBtn.addEventListener('click', function(e) {
        var selected = updateSummary();
        if (!selected.length) {
          e.preventDefault();
          alert('Please select at least one CPM package first.');
          return;
        }
        var customUrl = offerInput ? offerInput.value.trim() : '';
        var baseOffer = customUrl || selected[0].url || DEFAULT_OFFER_URL;
        var sep = baseOffer.indexOf('?') === -1 ? '?' : '&';
        var itemsParam = encodeURIComponent(selected.map(function(s) { return s.id; }).join(','));
        var totalParam = encodeURIComponent(selected.reduce(function(acc, s) { return acc + s.price; }, 0).toFixed(2));
        goBtn.href = baseOffer + sep + 'items=' + itemsParam + '&total=' + totalParam;
      });
    }

    updateSummary();
  });
})();


/* === v11 Gumroad Offer Config + cpm-offer.html Hydrator === */
(function() {
  var GUMROAD_MAP_KEY = 'teenest-gumroad-links-v11';
  var DEFAULT_GUMROAD = {
    'car-tuner': 'https://gumroad.com/',
    'car-premium': 'https://gumroad.com/',
    'acc-private': 'https://gumroad.com/',
    'coins-pack': 'https://gumroad.com/',
    'cash-boost': 'https://gumroad.com/'
  };

  var OFFERS = {
    'car-tuner': {
      badge: 'Cars • Existing Account',
      title: 'Custom Tuner / Drift Car Delivery (CPM V4.10.0)',
      price: '$4.99',
      summary: 'Delivered to your existing Car Parking Multiplayer V4.10.0 garage with a clean stance and test-tuned setup.',
      bullets: [
        'Works for players who already have an account and do not need free logins.',
        'Includes gearbox & suspension baseline notes for highway or drift testing.',
        'Instant checkout redirect to Gumroad.'
      ]
    },
    'car-premium': {
      badge: 'Premium Cars',
      title: 'W16 / Rare Livery Showcase Build',
      price: '$9.99',
      summary: 'High-demand premium build with detailed livery work for car meets and World Sale showcases.',
      bullets: [
        'Designed for collectors and players wanting stand-out garage presentation.',
        'Compatible with V4.10.0 garage workflows.',
        'Opens directly on Gumroad when you click Buy.'
      ]
    },
    'acc-private': {
      badge: 'CPM Accounts',
      title: 'Private Ready-to-Play CPM Account',
      price: '$14.99',
      summary: 'Dedicated account bundle for buyers who want a fresh garage instead of shared free accounts.',
      bullets: [
        'Separate from the free shared list on cpm-free-accounts.html.',
        'Includes post-login save check guidance.',
        'Purchased via Gumroad.'
      ]
    },
    'coins-pack': {
      badge: 'Coins • Top-Up',
      title: 'CPM Coins Pack (Existing Account)',
      price: '$6.99',
      summary: 'Coin top-up package for unlocking coin slots, badges, and garage upgrades on your account.',
      bullets: [
        'Best for players who already own their account.',
        'Clear delivery instructions provided on the Gumroad offer.',
        'No shared login hunting required.'
      ]
    },
    'cash-boost': {
      badge: 'Game Money • Top-Up',
      title: 'In-Game Cash Boost (Existing Account)',
      price: '$5.99',
      summary: 'Cash boost option for multiplayer swaps, tuning parts, and buying builds without grinding.',
      bullets: [
        'Applied to an existing CPM profile per offer instructions.',
        'Pairs well with cpm-new-cars.html and premium-cars.html builds.',
        'Checked out through Gumroad.'
      ]
    }
  };

  function getGumroadLinks() {
    try {
      var raw = localStorage.getItem(GUMROAD_MAP_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return Object.assign({}, DEFAULT_GUMROAD, parsed);
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_GUMROAD);
  }

  document.addEventListener('DOMContentLoaded', function() {
    var links = getGumroadLinks();

    // Wire per-item Gumroad links on cpm-store.html
    document.querySelectorAll('[data-gumroad-id]').forEach(function(el) {
      var id = el.getAttribute('data-gumroad-id');
      if (links[id]) el.setAttribute('href', links[id]);
    });

    // Optional owner Gumroad URL editor on cpm-store.html
    var editorSelect = document.getElementById('gumroadItemSelect');
    var editorInput = document.getElementById('gumroadUrlInput');
    var saveBtn = document.getElementById('saveGumroadUrlBtn');
    if (editorSelect && editorInput && saveBtn) {
      function syncInput() {
        editorInput.value = links[editorSelect.value] || 'https://gumroad.com/';
      }
      editorSelect.addEventListener('change', syncInput);
      syncInput();
      saveBtn.addEventListener('click', function() {
        links[editorSelect.value] = (editorInput.value || 'https://gumroad.com/').trim();
        try { localStorage.setItem(GUMROAD_MAP_KEY, JSON.stringify(links)); } catch (e) {}
        document.querySelectorAll('[data-gumroad-id="' + editorSelect.value + '"]').forEach(function(a) {
          a.setAttribute('href', links[editorSelect.value]);
        });
        saveBtn.textContent = 'Saved!';
        setTimeout(function() { saveBtn.textContent = 'Save Gumroad Link'; }, 1400);
      });
    }

    // Hydrate cpm-offer.html
    var offerRoot = document.getElementById('offerDetailRoot');
    if (offerRoot) {
      var params = new URLSearchParams(window.location.search);
      var id = params.get('offer') || 'car-tuner';
      var item = OFFERS[id] || OFFERS['car-tuner'];
      var gUrl = links[id] || DEFAULT_GUMROAD[id] || 'https://gumroad.com/';

      var badgeEl = document.getElementById('offerBadge');
      var titleEl = document.getElementById('offerTitle');
      var priceEl = document.getElementById('offerPrice');
      var summaryEl = document.getElementById('offerSummary');
      var bulletsEl = document.getElementById('offerBullets');
      var buyLink = document.getElementById('offerGumroadBtn');

      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (priceEl) priceEl.textContent = item.price;
      if (summaryEl) summaryEl.textContent = item.summary;
      if (bulletsEl) {
        bulletsEl.innerHTML = item.bullets.map(function(b) { return '<li>' + b + '</li>'; }).join('');
      }
      if (buyLink) buyLink.setAttribute('href', gUrl);
    }
  });
})();


/* === v12 Offer Page Image Hydrator === */
(function() {
  var OFFER_IMGS = {
    'car-tuner': { src: 'images/car-parking-1.webp', alt: 'Custom Tuner and Drift Car Delivery' },
    'car-premium': { src: 'images/CPM1.webp', alt: 'W16 and Rare Livery Showcase Build' },
    'acc-private': { src: 'images/teenest-cover-banner.webp', alt: 'Private Ready-to-Play CPM Account' },
    'coins-pack': { src: 'images/Open World Experience.webp', alt: 'CPM Coins Pack Top-Up' },
    'cash-boost': { src: 'images/TeeNest Cover.webp', alt: 'In-Game Cash Boost Top-Up' }
  };
  document.addEventListener('DOMContentLoaded', function() {
    var imgEl = document.getElementById('offerHeroImg');
    if (!imgEl) return;
    var params = new URLSearchParams(window.location.search);
    var id = params.get('offer') || 'car-tuner';
    var meta = OFFER_IMGS[id] || OFFER_IMGS['car-tuner'];
    imgEl.src = meta.src;
    imgEl.alt = meta.alt;
  });
})();


/* === v14 Premium Cars Filter & Search === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var grid = document.getElementById('premiumCarsGrid');
    if (!grid) return;
    var pills = document.querySelectorAll('.prem-filter-btn');
    var search = document.getElementById('premSearch');
    var cards = grid.querySelectorAll('.prem-card');
    var activeCat = 'all';

    function applyFilter() {
      var q = (search ? search.value : '').trim().toLowerCase();
      cards.forEach(function(card) {
        var cat = card.getAttribute('data-category') || '';
        var okCat = (activeCat === 'all' || cat === activeCat);
        var okTxt = (!q || card.textContent.toLowerCase().indexOf(q) !== -1);
        card.style.display = (okCat && okTxt) ? '' : 'none';
      });
    }

    pills.forEach(function(btn) {
      btn.addEventListener('click', function() {
        activeCat = btn.getAttribute('data-cat') || 'all';
        pills.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        applyFilter();
      });
    });

    if (search) search.addEventListener('input', applyFilter);
  });
})();


/* === v15 CPM Store Inquiry Form Handler === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('cpmStoreInquiryForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = (document.getElementById('inqName').value || '').trim();
      var item = (document.getElementById('inqItem').value || '').trim();
      var msg = (document.getElementById('inqMsg').value || '').trim();
      var status = document.getElementById('inqStatus');
      var subject = encodeURIComponent('CPM Store Inquiry: ' + item);
      var body = encodeURIComponent('Name: ' + name + '\nItem: ' + item + '\n\nMessage:\n' + msg);
      if (status) {
        status.textContent = 'Opening your email app with your message... You can also tap Facebook or Instagram below.';
      }
      window.location.href = 'mailto:teenestcpm@gmail.com?subject=' + subject + '&body=' + body;
    });
  });
})();


/* === v17 New Cars Version Search + Show 3 More Pagination === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var grid = document.getElementById('ncGrid');
    var search = document.getElementById('ncVersionSearch');
    var moreBtn = document.getElementById('ncShowMoreBtn');
    if (!grid || !moreBtn) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.nc-card'));
    var step = 3;
    var visibleLimit = 3;

    function updateView() {
      var q = (search ? search.value : '').trim().toLowerCase();
      var matched = cards.filter(function(card) {
        if (!q) return true;
        var ver = (card.getAttribute('data-version') || '').toLowerCase();
        var txt = card.textContent.toLowerCase();
        return ver.indexOf(q) !== -1 || txt.indexOf(q) !== -1;
      });

      var shown = 0;
      cards.forEach(function(card) { card.style.display = 'none'; });

      matched.forEach(function(card, idx) {
        if (idx < visibleLimit) {
          card.style.display = '';
          shown += 1;
        }
      });

      if (matched.length > shown) {
        moreBtn.style.display = 'inline-flex';
        moreBtn.textContent = 'Show More (' + (matched.length - shown) + ' remaining)';
      } else {
        moreBtn.style.display = 'none';
      }
    }

    if (search) {
      search.addEventListener('input', function() {
        visibleLimit = step;
        updateView();
      });
    }

    moreBtn.addEventListener('click', function() {
      visibleLimit += step;
      updateView();
    });

    updateView();
  });
})();


/* === v19 Version Search + Show 3 More Version Items === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var stack = document.getElementById('verCardsStack');
    var search = document.getElementById('ncVersionSearch');
    var moreBtn = document.getElementById('ncShowMoreBtn');
    if (!stack || !moreBtn) return;

    var items = Array.prototype.slice.call(stack.querySelectorAll('.ver-item-card'));
    var step = 3;
    var visibleLimit = 3;

    function render() {
      var q = (search ? search.value : '').trim().toLowerCase();
      var matched = items.filter(function(item) {
        if (!q) return true;
        var ver = (item.getAttribute('data-version') || '').toLowerCase();
        var txt = item.textContent.toLowerCase();
        return ver.indexOf(q) !== -1 || txt.indexOf(q) !== -1;
      });

      items.forEach(function(item) { item.style.display = 'none'; });
      var shown = 0;
      matched.forEach(function(item, idx) {
        if (idx < visibleLimit) {
          item.style.display = '';
          shown += 1;
        }
      });

      if (matched.length > shown) {
        moreBtn.style.display = 'inline-flex';
        moreBtn.textContent = 'Show More (' + (matched.length - shown) + ' more versions)';
      } else {
        moreBtn.style.display = 'none';
      }
    }

    if (search) {
      search.addEventListener('input', function() {
        visibleLimit = step;
        render();
      });
    }
    moreBtn.addEventListener('click', function() {
      visibleLimit += step;
      render();
    });
    render();
  });
})();


/* === v20 Full-Image Lightbox with Prev / Next (cpm-store, cpm-new-cars, premium-cars) === */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var imgs = Array.prototype.slice.call(
      document.querySelectorAll('.store-card-img, .ver-car-img, .nc-img')
    );
    if (!imgs.length) return;

    var lb = document.createElement('div');
    lb.className = 'tn-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Full image viewer');
    lb.innerHTML =
      '<button class="tn-lb-close" type="button" aria-label="Close">&times;</button>' +
      '<div class="tn-lb-img-wrap"><img class="tn-lb-img" src="" alt=""></div>' +
      '<div class="tn-lb-caption"></div>' +
      '<div class="tn-lb-counter"></div>' +
      '<div class="tn-lb-controls">' +
        '<button class="tn-lb-nav-btn tn-lb-prev" type="button">&lsaquo; Prev</button>' +
        '<button class="tn-lb-nav-btn tn-lb-next" type="button">Next &rsaquo;</button>' +
      '</div>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('.tn-lb-img');
    var lbCap = lb.querySelector('.tn-lb-caption');
    var lbCounter = lb.querySelector('.tn-lb-counter');
    var btnClose = lb.querySelector('.tn-lb-close');
    var btnPrev = lb.querySelector('.tn-lb-prev');
    var btnNext = lb.querySelector('.tn-lb-next');

    var currentIndex = 0;

    function getVisibleImgs() {
      return imgs.filter(function(img) {
        var card = img.closest('.store-card, .ver-item-card, .nc-card');
        if (card && card.style.display === 'none') return false;
        return true;
      });
    }

    function showAt(idx) {
      var list = getVisibleImgs();
      if (!list.length) return;
      currentIndex = (idx + list.length) % list.length;
      var target = list[currentIndex];
      lbImg.src = target.currentSrc || target.src;
      lbImg.alt = target.alt || 'Car image';
      lbCap.textContent = target.alt || '';
      lbCounter.textContent = (currentIndex + 1) + ' / ' + list.length;
    }

    function openFor(img) {
      var list = getVisibleImgs();
      var idx = list.indexOf(img);
      if (idx === -1) idx = 0;
      showAt(idx);
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLb() {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }

    imgs.forEach(function(img) {
      img.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        openFor(img);
      });
    });

    btnClose.addEventListener('click', closeLb);
    btnPrev.addEventListener('click', function(e) {
      e.stopPropagation();
      showAt(currentIndex - 1);
    });
    btnNext.addEventListener('click', function(e) {
      e.stopPropagation();
      showAt(currentIndex + 1);
    });
    lb.addEventListener('click', function(e) {
      if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', function(e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowRight') showAt(currentIndex + 1);
      else if (e.key === 'ArrowLeft') showAt(currentIndex - 1);
    });
  });
})();
