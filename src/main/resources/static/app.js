const api = "/api/properties";
const $ = id => document.getElementById(id);
const page = document.body.dataset.page;
const money = new Intl.NumberFormat("en-IN", {maximumFractionDigits:2});
const photoPools = {
  "APARTMENT": [
    [
      "apartment1.jpg",
      "Contemporary apartment building with balconies"
    ],
    [
      "apartment2.jpg",
      "High-rise residential block"
    ],
    [
      "apartment3.jpg",
      "Residential glass skyscraper"
    ],
    [
      "apartment4.jpg",
      "Modern high-rise façade"
    ],
    [
      "apartment5.jpg",
      "Bold residential architecture"
    ]
  ],
  "VILLA": [
    [
      "villa1.jpg",
      "Luxury residence entrance illuminated at night"
    ],
    [
      "villa2.jpg",
      "Modern villa with infinity pool"
    ],
    [
      "villa3.jpg",
      "Villa and pool at sunset"
    ],
    [
      "villa4.jpg",
      "Villa with arched windows"
    ]
  ],
  "PLOT": [
    [
      "plot1.jpg",
      "Aerial view of open fields"
    ],
    [
      "plot2.jpg",
      "Fields alongside a rural road"
    ],
    [
      "plot3.jpg",
      "Rolling green fields"
    ],
    [
      "plot4.jpg",
      "An open meadow edged by trees"
    ]
  ]
};
const credits = [
  [
    "Contemporary villa illuminated at dusk",
    "https://www.pexels.com/photo/13752348/"
  ],
  [
    "Modern glass skyscrapers",
    "https://www.pexels.com/photo/19335810/"
  ],
  [
    "Minimalist façade with glass balconies",
    "https://www.pexels.com/photo/35085361/"
  ],
  [
    "Contemporary apartment building with balconies",
    "https://www.pexels.com/photo/33278508/"
  ],
  [
    "High-rise residential block",
    "https://www.pexels.com/photo/9152294/"
  ],
  [
    "Residential glass skyscraper",
    "https://www.pexels.com/photo/17347992/"
  ],
  [
    "Modern high-rise façade",
    "https://www.pexels.com/photo/27675475/"
  ],
  [
    "Bold residential architecture",
    "https://www.pexels.com/photo/18938110/"
  ],
  [
    "Luxury residence entrance illuminated at night",
    "https://www.pexels.com/photo/31737861/"
  ],
  [
    "Modern villa with infinity pool",
    "https://www.pexels.com/photo/31817157/"
  ],
  [
    "Villa and pool at sunset",
    "https://www.pexels.com/photo/28586227/"
  ],
  [
    "Villa with arched windows",
    "https://www.pexels.com/photo/38875037/"
  ],
  [
    "Aerial view of open fields",
    "https://www.pexels.com/photo/8967790/"
  ],
  [
    "Fields alongside a rural road",
    "https://www.pexels.com/photo/3514375/"
  ],
  [
    "Rolling green fields",
    "https://www.pexels.com/photo/10662967/"
  ],
  [
    "An open meadow edged by trees",
    "https://www.pexels.com/photo/12574782/"
  ]
];
let assignedPhotos = new Map();
function assignPhotos(listings) {
  const counts = {};
  assignedPhotos = new Map();
  for (const listing of [...listings].sort((a,b)=>Number(a.id)-Number(b.id))) {
    const type=listing.type;
    const i=counts[type]||0;
    const pool=photoPools[type]||[];
    if(i<pool.length)assignedPhotos.set(String(listing.id),pool[i]);
    counts[type]=i+1;
  }
}
const photo = listing => assignedPhotos.get(String(listing.id)) || [null,"No photo available"];
const price = listing => "₹" + money.format(Number(listing.priceLakhs)) + " lakh";
const typeName = type => ({APARTMENT:"Apartment",VILLA:"Villa",PLOT:"Plot"}[type] || type);
const detailsPath = id => "/details.html?id=" + encodeURIComponent(id);
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function link(text, href, cls) { const node=el("a",text,cls); node.href=href; return node; }
function button(text, cls) { const node=el("button",text,cls); node.type="button"; return node; }
function currentId() {
  const value = new URLSearchParams(location.search).get("id");
  return value && /^[1-9]\d{0,15}$/.test(value) ? value : null;
}
async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    if (response.status === 404) throw new Error("This property could not be found.");
    if (response.status === 400) throw new Error("Check the fields and try again.");
    throw new Error("Couldn't load or save data. Check that Spring Boot is running.");
  }
  return response.status === 204 ? null : response.json();
}
function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem("havenlane-saved-v2") || "[]");
    return new Set(Array.isArray(ids) ? ids.map(String) : []);
  } catch { return new Set(); }
}
const saved = loadSaved();
function wireSave(control, listing, after) {
  const id = String(listing.id);
  const sync = () => {
    control.textContent = saved.has(id) ? "Saved" : "Save";
    control.setAttribute("aria-label","Save " + listing.title);
    control.setAttribute("aria-pressed",String(saved.has(id)));
  };
  sync();
  control.addEventListener("click", () => {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    try { localStorage.setItem("havenlane-saved-v2",JSON.stringify([...saved])); } catch {}
    sync();
    if (after) after();
  });
}
function card(listing, afterSave) {
  const article = el("article",undefined,"card");
  const [name,alt] = photo(listing);
  const media = link(undefined, detailsPath(listing.id),"card-media");
  media.setAttribute("aria-label","View " + listing.title);
  const image = el("img"); if(name) image.src="/images/"+name; image.alt=alt; image.loading="lazy"; image.width=600; image.height=360;
  if(name) media.append(image, el("span","Illustrative photo","image-label"));
  else {media.append(el("span","Photo coming soon","photo-placeholder"));}
  const copy = el("div",undefined,"card-copy");
  const title = el("h3",listing.title);
  const costs = price(listing) + (listing.type!=="PLOT" && listing.bedrooms ? " · "+listing.bedrooms+" BHK" : "");
  const actions = el("div",undefined,"actions");
  const save = button("Save","secondary");
  wireSave(save,listing,afterSave);
  actions.append(link("View details",detailsPath(listing.id),"button"),save);
  copy.append(el("p",listing.locality+" · "+typeName(listing.type),"eyebrow"),title,el("p",costs,"price"),el("p",listing.description,"card-description"),actions);
  article.append(media,copy);
  return article;
}
async function home() {
  const strip=$("featured"), status=$("featured-status"), previous=$("previous"), next=$("next");
  function syncButtons() {
    previous.disabled = strip.scrollLeft < 2;
    next.disabled = strip.scrollWidth - strip.clientWidth - strip.scrollLeft < 3;
  }
  function move(n) {
    const first=strip.firstElementChild;
    if (!first) return;
    strip.scrollBy({left:n*(first.getBoundingClientRect().width+15),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  previous.onclick=()=>move(-1); next.onclick=()=>move(1);
  strip.addEventListener("scroll",syncButtons,{passive:true});
  strip.addEventListener("keydown",event=>{
    if(event.target===strip && ["ArrowLeft","ArrowRight"].includes(event.key)){
      event.preventDefault(); move(event.key==="ArrowLeft"?-1:1);
    }
  });
  window.addEventListener("resize",syncButtons);
  syncButtons();
  status.textContent="Loading featured properties…";
  try {
    const all=await request(api);
    assignPhotos(all);
    strip.replaceChildren(...all.slice(0,6).map(item=>card(item)));
    status.textContent=all.length?"":"No listings yet. Add one from Manage.";
    syncButtons();
  } catch (error) { status.textContent=error.message; }
}
function listPage() {
  const form=$("filters"), status=$("list-status"), results=$("list-results"), toggle=$("saved-only");
  const inputKeys=["locality","type","maxPrice"];
  const initial=new URLSearchParams(location.search);
  inputKeys.forEach(key=>form.elements.namedItem(key).value=initial.get(key)||"");
  let sequence=0, cached=[], savedOnly=false;
  function render() {
    const visible = savedOnly ? cached.filter(p=>saved.has(String(p.id))) : cached;
    results.replaceChildren(...visible.map(item=>card(item,()=>{if(savedOnly){render();toggle.focus();}})));
    status.textContent=visible.length
      ? visible.length+(visible.length===1?" property":" properties")
      : savedOnly?"No saved properties match.":"No properties match. Try clearing the filters.";
  }
  async function load() {
    const n=++sequence;
    const query=new URLSearchParams();
    for(const [key,value] of new FormData(form)){if(value.trim())query.set(key,value.trim());}
    const suffix=query.size?"?"+query:"";
    history.replaceState(null,"",location.pathname+suffix);
    status.textContent="Loading properties…";
    try {
      const all=await request(api);
      const found=suffix?await request(api+suffix):all;
      if(n!==sequence)return;
      assignPhotos(all);
      cached=found;
      render();
    } catch (error) { if(n===sequence){cached=[]; results.replaceChildren(); status.textContent=error.message;} }
  }
  form.addEventListener("submit",event=>{event.preventDefault();load();});
  $("clear").onclick=()=>{form.reset();load();};
  toggle.onclick=()=>{savedOnly=!savedOnly;toggle.setAttribute("aria-pressed",String(savedOnly));toggle.textContent=savedOnly?"Show all":"Show saved only";render();};
  load();
}
async function detailPage() {
  const status=$("detail-status"), id=currentId();
  if (!id) { status.textContent="Choose a property from the listings first.";return; }
  status.textContent="Loading property…";
  try {
    const [item,all]=await Promise.all([request(api+"/"+id),request(api)]); assignPhotos(all); const [file,alt]=photo(item);
    const image=$("detail-photo"); image.hidden=!file;
    if(file){image.src="/images/"+file;image.alt=alt;}
    else {image.parentElement.prepend(el("div","Photo coming soon","photo-placeholder"));image.parentElement.querySelector("figcaption").hidden=true;}
    $("detail-locality").textContent=item.locality+" · "+typeName(item.type);
    $("detail-title").textContent=item.title; $("detail-price").textContent=price(item);
    $("detail-description").textContent=item.description;
    $("fact-locality").textContent=item.locality; $("fact-type").textContent=typeName(item.type);
    $("fact-bedrooms").textContent=item.bedrooms;
    $("bedrooms-fact").hidden=item.type==="PLOT";
    $("detail-edit").href="/manage.html?id="+id;
    wireSave($("detail-save"),item);
    status.textContent="";$("detail").hidden=false;
    document.title=item.title+" | Haven Lane";
  } catch(error) { status.textContent=error.message; }
}
function managePage() {
  const form=$("property"), status=$("form-status"), list=$("manage-list"), listStatus=$("manage-status"), submit=$("submit");
  const field=k=>form.elements.namedItem(k);
  let editing=null;
  function bedrooms() {
    const plot=field("type").value==="PLOT";
    field("bedrooms").disabled=plot;
    $("bedrooms-label").hidden=plot;
    if(plot)field("bedrooms").value=0;
  }
  function edit(item, focus=false) {
    editing=item?item.id:null;
    form.reset();
    if(item)for(const key of ["title","locality","type","bedrooms","priceLakhs","description"])field(key).value=item[key];
    bedrooms();
    $("editor-title").textContent=item?"Edit listing":"Add a listing";
    $("cancel").hidden=!item;
    status.textContent="";
    if(focus){$("editor").scrollIntoView();field("title").focus();}
  }
  async function reload() {
    try {
      const items=await request(api);
      list.replaceChildren();
      listStatus.textContent=items.length?"":"No listings yet.";
      for(const item of items) {
        const row=el("article",undefined,"manage-row"), summary=el("div"), actions=el("div",undefined,"actions");
        summary.append(link(item.title,detailsPath(item.id)),el("p",item.locality+" · "+price(item)));
        const change=button("Edit","secondary"), remove=button("Delete","secondary");
        change.onclick=()=>edit(item,true);
        remove.onclick=async()=>{
          if(!confirm("Delete "+item.title+"?"))return;
          try{await request(api+"/"+item.id,{method:"DELETE"});if(editing===item.id)edit(null);await reload();}
          catch(error){listStatus.textContent=error.message;}
        };
        actions.append(change,remove);row.append(summary,actions);list.append(row);
      }
    } catch(error) { listStatus.textContent=error.message; }
  }
  field("type").addEventListener("change",bedrooms);
  $("cancel").onclick=()=>{edit(null);history.replaceState(null,"",location.pathname);};
  form.addEventListener("submit",async event=>{
    event.preventDefault();
    const id=editing;
    const body=Object.fromEntries(new FormData(form));
    body.bedrooms=body.type==="PLOT"?0:Number(body.bedrooms);
    body.priceLakhs=Number(body.priceLakhs);
    submit.disabled=true;status.textContent="Saving…";
    try {
      const item=await request(id?api+"/"+id:api,{method:id?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      edit(null);
      status.append(document.createTextNode("Listing saved. "),link("View property",detailsPath(item.id),"text-link"));
      history.replaceState(null,"",location.pathname);
      await reload();
    } catch(error) { status.textContent=error.message; }
    finally { submit.disabled=false; }
  });
  const id=currentId();
  if(id)request(api+"/"+id).then(item=>edit(item)).catch(error=>{status.textContent=error.message;});
  bedrooms();
  reload();
}
if(page==="home")home();
if(page==="listings")listPage();
if(page==="details")detailPage();
if(page==="manage")managePage();
if(page==="about")for(const [name,url] of credits){const item=el("li");item.append(link(name,url));$("credit-list").append(item);}
// Reveal content once as it enters the viewport, with no continuous animation.
if("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}}},{threshold:.12});
 document.querySelectorAll(".reveal").forEach(node=>{node.classList.add("reveal-ready");observer.observe(node);});
}
