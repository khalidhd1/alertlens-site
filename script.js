
(function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});}
  var v=document.getElementById('demo-video'),m=document.getElementById('video-missing');
  if(v&&m){var s=v.querySelector('source');s.addEventListener('error',function(){v.hidden=true;m.hidden=false;});}
  var f=document.getElementById('contact-form'),st=document.getElementById('form-status');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!f.checkValidity()){st.textContent='Please fill in your name, a valid email and a message.';return;}
    if(f.action.indexOf('YOUR_FORM_ID')>-1){window.location.href='mailto:info@alertlens.dev?subject='+encodeURIComponent('AlertLens enquiry from '+f.name.value)+'&body='+encodeURIComponent(f.message.value+'\n\n'+f.name.value+' ('+f.email.value+')');return;}
    st.textContent='Sending...';
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}}).then(function(r){
      if(r.ok){f.reset();st.textContent='Thank you. We will reply soon.';}else{st.textContent='Could not send. Please email info@alertlens.dev.';}
    }).catch(function(){st.textContent='Could not send. Please email info@alertlens.dev.';});
  });}
})();
