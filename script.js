const mappings = [
  {btnId: 'btn-tech', panelId: 'panel-tech'},
  {btnId: 'btn-desc', panelId: 'panel-desc'},
  {btnId: 'btn-goals', panelId: 'panel-goals'}
];

mappings.forEach(({btnId,panelId})=>{
  const btn = document.getElementById(btnId);
  const panel = document.getElementById(panelId);

  function togglePanel(){
    const isOpen = panel.classList.contains('open');
    if(isOpen){
      panel.classList.remove('open');
      btn.dataset.open = 'false';
    } else {
      mappings.forEach(m=>{
        document.getElementById(m.panelId).classList.remove('open');
        document.getElementById(m.btnId).dataset.open = 'false';
      });
      panel.classList.add('open');
      btn.dataset.open = 'true';
      setTimeout(()=>{panel.scrollIntoView({behavior:'smooth',block:'nearest'});},100);
    }
  }

  btn.addEventListener('click', togglePanel);
});
