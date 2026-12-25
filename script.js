(function(){
  document.documentElement.classList.add('js');

  // スマホメニュー
  var btn=document.getElementById('menu_button');
  btn.addEventListener('click',function(){
    var open=document.body.classList.toggle('menu_open');
    btn.setAttribute('aria-expanded',open);
    btn.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  });
  document.querySelectorAll('#global_menu a').forEach(function(a){
    a.addEventListener('click',function(){document.body.classList.remove('menu_open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','メニューを開く');});
  });

  document.querySelectorAll('.services-nav').forEach(function(menu){
    document.addEventListener('click',function(e){
      if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false;
    });
    document.addEventListener('focusin',function(e){if(!menu.contains(e.target))menu.open=false;});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}
    });
  });
  var trigger=document.getElementById('service-toggle');
  var panel=document.getElementById('service-panel'),host=trigger.parentElement;
  var desktop=matchMedia('(min-width:901px) and (hover:hover)');
  var pinned=false;
  function show(open){
    if(open && panel.hidden)panel.scrollTop=0;
    panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));
    if(!open)pinned=false;
  }
  host.addEventListener('mouseenter',function(){if(desktop.matches)show(true);});
  host.addEventListener('mouseleave',function(){if(desktop.matches&&!panel.contains(document.activeElement))show(false);});
  trigger.addEventListener('click',function(){pinned=panel.hidden || (desktop.matches&&!pinned);show(pinned);});
  document.addEventListener('click',function(e){if(!host.contains(e.target)||e.target.closest('a'))show(false);});
  document.addEventListener('focusin',function(e){if(!host.contains(e.target))show(false);});
  btn.addEventListener('click',function(){document.getElementById('global_menu').scrollTop=0;});
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;
    if(!panel.hidden){show(false);trigger.focus();}
    else if(document.body.classList.contains('menu_open')){btn.click();btn.focus();}
  });
  // スクロールで表示（GENESISの inview）
  var items=document.querySelectorAll('.inview');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('animate');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px'});
    items.forEach(function(el){io.observe(el);});
  }else{items.forEach(function(el){el.classList.add('animate');});}

  var params=new URLSearchParams(location.search);
  // ページトップ＋メニューの現在地（トップページのみ）
  var top=document.getElementById('return_top');
  var links=[].slice.call(document.querySelectorAll('#global_menu a[href^="#"]'));
  function onScroll(){
    top.classList.toggle('show',window.scrollY>600);
    if(!links.length)return;
    var y=window.scrollY+120,cur=null;
    links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.offsetTop<=y)cur=a;});
    links.forEach(function(a){a.classList.toggle('current',a===cur);});
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // お問い合わせ：メールソフトを開く
  var form=document.getElementById('contact_form');
  if(!form)return;
  var categoryIndex={'logo': 0, 'cards': 1, 'novelty': 3, 'leaflet': 2, 'brochure': 2, 'sign': 3, 'exhibition': 3, 'website': 4, 'photography': 5, 'video': 5}[params.get('service')];
  if(Number.isInteger(categoryIndex))form.elements.type.selectedIndex=categoryIndex;
  var note=document.getElementById('form_note');
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var f=form.elements;
    if(!f.name.value.trim()||!f.email.value.trim()||!f.message.value.trim()){
      note.textContent='※ お名前・メールアドレス・メッセージを入力してください。';note.style.color='#a2566f';return;
    }
    var lines=['お名前：'+f.name.value];
    if(f.company.value.trim())lines.push('会社名・店舗名：'+f.company.value);
    lines.push('メールアドレス：'+f.email.value);
    if(f.tel.value.trim())lines.push('電話番号：'+f.tel.value);
    lines.push('ご相談の内容：'+f.type.value,'ご予算：'+f.budget.value);
    if(f.deadline.value.trim())lines.push('ご希望の納期：'+f.deadline.value);
    var body=lines.join('\n')+'\n\n'+f.message.value;
    location.href='mailto:info@lacoeur-inc.com?subject='+encodeURIComponent('【お問い合わせ】'+f.type.value)+'&body='+encodeURIComponent(body);
    note.textContent='※ メールソフトが開きます。内容を確認して送信してください。';note.style.color='';
  });
})();
