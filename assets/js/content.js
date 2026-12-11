/* Pages CMS: load content from JSON, preserve static fallback for file://. */
(async()=>{
 if(location.protocol==='file:') return;
 const sections=['hero','services','projects','about','process','contact'];
 const data=Object.fromEntries(await Promise.all(sections.map(async name=>{try{const r=await fetch(new URL(`content/${name}.json`,document.baseURI));if(!r.ok)throw Error(r.status);return [name,await r.json()]}catch(e){console.warn('CMS fallback:',name,e);return [name,{}]}})));
 const attrs={'data-cms':null,'data-cms-lines':null,'data-cms-src':'src','data-cms-alt':'alt','data-cms-data-desc':'data-desc'};
 for(const [binding,attr] of Object.entries(attrs))for(const el of document.querySelectorAll(`[${binding}]`)){
  const [section,key]=el.getAttribute(binding).split('.');const value=data[section]?.[key];if(typeof value!=='string')continue;
  if(attr==='src'){const path=value.replace(/^\/+/, '');if(!path.startsWith('assets/images/')||path.split('/').includes('..'))continue;const url=new URL(path,document.baseURI);if(url.origin!==location.origin)continue;el.src=url.href;}
  else if(attr)el.setAttribute(attr,value);
  else if(binding==='data-cms-lines'){el.replaceChildren();value.split(/\r?\n/).forEach((line,i)=>{if(i)el.append(document.createElement('br'));el.append(document.createTextNode(line))})}
  else el.textContent=value;
 }
 const brand=data.hero?.brand;if(typeof brand==='string'){document.querySelector('.footer .brandname').textContent=brand;document.title=brand+' — '+(data.hero.subtitle||'Stavebná spoločnosť')}
})();
