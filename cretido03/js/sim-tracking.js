/* sim-tracking.js — tracking REMOVIDO (TikTok desativado). Stub no-op p/ nao quebrar chamadas. */
(function(){
  window.ttq = window.ttq || {page:function(){},track:function(){},identify:function(){},load:function(){},on:function(){},off:function(){},once:function(){},ready:function(f){try{f&&f()}catch(e){}},instance:function(){return window.ttq;}};
  window.simTrack = { event:function(){}, identifyFromStorage:function(){ return Promise.resolve(false); } };
})();
