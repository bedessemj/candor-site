/* candor.works motion and one small help. The page is complete without this file. */
(function(){
  var d = document, root = d.documentElement;

  /* E-mail links still open the visitor's mail program. The address is also copied and a short note says so,
     because on a computer with no mail program set up the link alone does nothing. */
  var note, timer;
  d.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
    if(!a || !navigator.clipboard || !navigator.clipboard.writeText) return;
    var address = a.getAttribute('href').slice(7).split('?')[0];
    navigator.clipboard.writeText(address).then(function(){
      if(!note){
        note = d.createElement('div');
        note.className = 'copied';
        note.setAttribute('role', 'status');
        d.body.appendChild(note);
        void note.offsetWidth;
      }
      note.textContent = address + ' is copied. If your email did not open, paste it into a new message.';
      note.classList.add('on');
      clearTimeout(timer);
      timer = setTimeout(function(){ note.classList.remove('on'); }, 7000);
    }, function(){});
  });

  /* motion: things are marked as they come into view */
  if(!('IntersectionObserver' in window) || !root.classList) return;
  root.classList.add('js');

  function ready(){
    var seen = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); seen.unobserve(e.target); }
      });
    }, {rootMargin: '0px 0px -8% 0px', threshold: 0.08});
    [].forEach.call(d.querySelectorAll('.rv, .draw'), function(el){ seen.observe(el); });

    /* the header turns white once the opening screen has passed under it */
    var hd = d.getElementById('hd'), hero = d.getElementById('top');
    if(hd && hero){
      new IntersectionObserver(function(entries){
        if(entries[0].isIntersecting) hd.classList.remove('is-light'); else hd.classList.add('is-light');
      }, {rootMargin: '-76px 0px 0px 0px'}).observe(hero);
    }
  }
  if(d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ready); else ready();
})();
