/* candor.works motion. The page is complete without this file: it only marks things as they come into view. */
(function(){
  var d = document, root = d.documentElement;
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
