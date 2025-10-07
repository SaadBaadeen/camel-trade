// Highlight active nav link based on current path
(function(){
  var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var links = document.querySelectorAll('.nav-links a');
  for (var i = 0; i < links.length; i++) {
    var href = (links[i].getAttribute('href') || '').toLowerCase();
    if (href === path) {
      links[i].setAttribute('aria-current', 'page');
    }
  }
})();

// Highlight active nav link based on current path
(function(){
  try {
    var path = location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.nav-links a');
    for (var i=0;i<links.length;i++){
      var href = links[i].getAttribute('href');
      if (href === path) {
        links[i].style.color = '#2c5f7c';
        links[i].style.fontWeight = '700';
      }
    }
  } catch(e) {}
})();


