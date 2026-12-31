import('./main.js').catch(error=>{
 console.error('Sunny Farm startup failed',error);
 const overlay=document.getElementById('overlay'),dialog=document.getElementById('dialog');
 overlay.hidden=false;dialog.classList.remove('wide','cargo-dialog');
 const title=document.createElement('h1'),message=document.createElement('p'),retry=document.createElement('button');
 title.textContent='Unable to start Sunny Farm';message.textContent='The game could not load. Reload to try again.';retry.textContent='Reload';retry.onclick=()=>location.reload();
 dialog.replaceChildren(title,message,retry);
});