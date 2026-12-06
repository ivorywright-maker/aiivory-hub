/* A.I. Ivory Hub — easy mode. Reads options from <body data-easy-home data-easy-title data-easy-qr>.
   Adds: bottom bar (Home · Free tools · Bigger text · Share), share sheet with QR, read-aloud buttons on [data-read]. */
(function(){
  var b = document.body, d = document;
  var home = b.getAttribute("data-easy-home") || "./";
  var tools = b.getAttribute("data-easy-tools") || (home + "#free");
  var title = b.getAttribute("data-easy-title") || d.title;
  var qr = b.getAttribute("data-easy-qr") || "";
  var url = b.getAttribute("data-easy-share-url") || (location.href.split("#")[0]);
  var homeLabel = b.getAttribute("data-easy-home-label") || "Course";
  var ICON = {
    home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8c-2-4-6-4-6-1s4 1 6 1c2 0 6 2 6-1s-4-3-6 1"/></svg>',
    text:'<svg viewBox="0 0 24 24"><path d="M4 18L9 6l5 12M5.8 14h6.4"/><path d="M15 18l3-7 3 7M15.9 16h4.2"/></svg>',
    share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    msg:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    link:'<svg viewBox="0 0 24 24"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    speaker:'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    dl:'<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>'
  };
  function el(tag, cls, html){ var e = d.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; } /* html here is only our own constant icon markup */
  function toast(msg){ var t = d.querySelector(".easy-toast"); if(!t){ t = el("div","easy-toast"); d.body.appendChild(t);} t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function(){ t.classList.remove("on"); }, 2600); }

  /* ---- text size: 3 steps, remembered on this device ---- */
  var sizes = [1, 1.15, 1.3], names = ["Normal text", "Bigger text", "Biggest text"], si = 0;
  try { si = Math.max(0, Math.min(2, parseInt(localStorage.getItem("easy-size") || "0", 10) || 0)); } catch(e){}
  function applySize(){ d.documentElement.style.zoom = sizes[si] === 1 ? "" : String(sizes[si]); }
  applySize();
  function cycleSize(){ si = (si + 1) % 3; applySize(); try { localStorage.setItem("easy-size", String(si)); } catch(e){} toast(names[si]); }

  /* ---- copy helper ---- */
  function copy(text, done){
    function fallback(){ var ta = el("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.top = "-1000px"; d.body.appendChild(ta); ta.select(); var ok = false; try { ok = d.execCommand("copy"); } catch(e){} ta.remove(); toast(ok ? done : "Press and hold to copy"); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){ toast(done); }, fallback); else fallback();
  }
  window.EasyCopy = copy; window.EasyToast = toast;

  /* ---- share sheet ---- */
  var bg = el("div","easy-sheet-bg"); bg.setAttribute("role","dialog"); bg.setAttribute("aria-modal","true"); bg.setAttribute("aria-label","Share this page");
  var sheet = el("div","easy-sheet"); bg.appendChild(sheet);
  var close = el("button","easy-close"); close.type = "button"; close.setAttribute("aria-label","Close"); close.textContent = "×";
  var h = el("h2"); h.textContent = "Share this page";
  var p = el("p"); p.textContent = "Send it to a friend or family member. It's free.";
  sheet.appendChild(close); sheet.appendChild(h); sheet.appendChild(p);
  function btn(icon, label, cls, onClick, href){
    var x = el(href ? "a" : "button", "easy-btn" + (cls ? " " + cls : ""), ICON[icon]);
    var s = el("span"); s.textContent = label; x.appendChild(s);
    if (href) { x.href = href; } else { x.type = "button"; x.addEventListener("click", onClick); }
    sheet.appendChild(x); return x;
  }
  var msg = title + " — free from A.I. Ivory: " + url;
  if (navigator.share) btn("share","Share with an app on this phone","primary",function(){ navigator.share({title:title, text:title + " — free from A.I. Ivory", url:url}).catch(function(){}); });
  btn("msg","Send as a text message",null,null,"sms:?&body=" + encodeURIComponent(msg));
  btn("mail","Send by email",null,null,"mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(msg));
  btn("link","Copy the link",null,function(){ copy(url, "Link copied. Paste it anywhere."); });
  if (qr) {
    var box = el("div","easy-qr"); var img = el("img"); img.src = qr; img.alt = "QR code for this page"; img.width = 120; img.height = 120;
    var t = el("div"); var tb = el("b"); tb.textContent = "Show this code"; t.appendChild(tb);
    t.appendChild(d.createTextNode(" — someone can point their phone camera at it to open this page."));
    var dl = el("a","", ""); dl.href = qr.replace(/\.svg$/, ".png"); dl.setAttribute("download",""); dl.textContent = "Download the code to print"; dl.style.display = "block"; dl.style.marginTop = "6px"; dl.style.color = "#0b3d91"; t.appendChild(dl);
    box.appendChild(img); box.appendChild(t); sheet.appendChild(box);
  }
  d.body.appendChild(bg);
  function openShare(){ bg.classList.add("on"); close.focus(); }
  function closeShare(){ bg.classList.remove("on"); }
  close.addEventListener("click", closeShare);
  bg.addEventListener("click", function(e){ if (e.target === bg) closeShare(); });
  d.addEventListener("keydown", function(e){ if (e.key === "Escape") closeShare(); });
  d.querySelectorAll("[data-easy-share]").forEach(function(x){ x.addEventListener("click", function(e){ e.preventDefault(); openShare(); }); });

  /* ---- bottom bar ---- */
  var bar = el("nav","easy-bar"); bar.setAttribute("aria-label","Quick menu");
  function item(icon, label, href, onClick){
    var x = el(href ? "a" : "button", "", ICON[icon]); var s = el("span"); s.textContent = label; x.appendChild(s);
    if (href) x.href = href; else { x.type = "button"; x.addEventListener("click", onClick); }
    bar.appendChild(x); return x;
  }
  item("home", homeLabel, home);
  item("gift","Free tools", tools);
  item("text","Text size", null, cycleSize).setAttribute("aria-label","Change text size");
  item("share","Share", null, openShare);
  d.body.appendChild(bar); d.body.classList.add("has-easy-bar");

  /* ---- back to top: appears once you've scrolled down ---- */
  var up = el("button","easy-top",'<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>');
  up.type = "button"; up.setAttribute("aria-label","Back to the top of this page");
  var upTxt = el("span"); upTxt.textContent = "Top"; up.appendChild(upTxt);
  up.addEventListener("click", function(){ window.scrollTo({top:0, behavior:"smooth"}); var h = d.querySelector("h1"); if (h) { h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); } });
  d.body.appendChild(up);
  function onScroll(){ up.classList.toggle("on", window.scrollY > 600); }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

  /* ---- read aloud on [data-read] ---- */
  if ("speechSynthesis" in window) {
    var current = null;
    d.querySelectorAll("[data-read]").forEach(function(sec){
      var r = el("button","easy-read", ICON.speaker); r.type = "button"; var s = el("span"); s.textContent = "Read this to me"; r.appendChild(s);
      r.addEventListener("click", function(){
        var speaking = window.speechSynthesis.speaking;
        window.speechSynthesis.cancel();
        if (current) { current.classList.remove("on"); current.lastChild.textContent = "Read this to me"; }
        if (speaking && current === r) { current = null; return; }
        var src = sec.getAttribute("data-read") ? d.getElementById(sec.getAttribute("data-read")) : sec;
        var clone = (src || sec).cloneNode(true); clone.querySelectorAll(".easy-read,button,textarea,input,script,style").forEach(function(n){ n.remove(); });
        var u = new SpeechSynthesisUtterance(clone.textContent.replace(/\s+/g," ").trim()); u.rate = 0.9;
        u.onend = function(){ r.classList.remove("on"); s.textContent = "Read this to me"; if (current === r) current = null; };
        current = r; r.classList.add("on"); s.textContent = "Stop reading";
        window.speechSynthesis.speak(u);
      });
      var anchor = sec.querySelector("h2, h3"); if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(r, anchor.nextSibling); else sec.insertBefore(r, sec.firstChild);
    });
  }
})();
