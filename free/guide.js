(function(){
  var yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
  var p = document.querySelector("[data-print]"); if (p) p.addEventListener("click", function(){ window.print(); });
  function flash(b, t){ var o = b.textContent; b.textContent = t; setTimeout(function(){ b.textContent = o; }, 1600); }
  document.querySelectorAll(".copy").forEach(function(b){
    b.addEventListener("click", function(){
      var pre = b.closest(".prompt").querySelector("pre"); var t = pre ? pre.textContent : "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(function(){ flash(b, "Copied"); }, function(){ select(pre); flash(b, "Press Ctrl/⌘+C"); });
      } else { select(pre); flash(b, "Press Ctrl/⌘+C"); }
    });
  });
  function select(el){ var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
})();
