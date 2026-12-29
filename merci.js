/* Page merci : pixel Meta (PageView), lien WhatsApp (s'il est réglé dans reglages.js),
   vidéo de Thomas au clic, vidéos YouTube chargées seulement au clic. */
(function(){
  if (PIXEL_META){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_META); fbq('track', 'PageView');
  }
  var w = document.querySelector('.m-whatsapp');
  if (w && WHATSAPP){ w.href = WHATSAPP; w.hidden = false; }

  var v = document.querySelector('#apres'), lancer = document.querySelector('.m-lancer');
  if (v && lancer) lancer.addEventListener('click', function(){
    v.controls = true; lancer.hidden = true; v.play().catch(function(){});
  });

  Array.prototype.forEach.call(document.querySelectorAll('.yt'), function(b){
    b.addEventListener('click', function(){
      if (v) v.pause();
      var cadre = b.querySelector('.vignette'), f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute('data-yt')) + '?autoplay=1&rel=0';
      f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
      f.title = b.querySelector('.yt-titre').textContent;
      cadre.innerHTML = ''; cadre.appendChild(f);
    });
  });
})();
