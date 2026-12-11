(function(){
  var c=window.ABYSS||{};
  document.querySelectorAll('[data-download]').forEach(function(a){if(c.downloadUrl)a.href=c.downloadUrl;});
  document.querySelectorAll('[data-version]').forEach(function(e){if(c.version)e.textContent=c.version;});
  document.querySelectorAll('[data-email]').forEach(function(e){if(c.email){e.textContent=c.email;e.href='mailto:'+c.email;}});
  document.querySelectorAll('[data-discord]').forEach(function(e){if(c.discord)e.href=c.discord;});
  document.getElementById('year').textContent=new Date().getFullYear();
})();
