const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];const WA='919929562585';
const images={
plate:'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=2200',
table:'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=2200',
curry:'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=2200',
chef:'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=2200',
cafe:'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=2200',
dessert:'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=2200',
bread:'https://images.pexels.com/photos/1565982/pexels-photo-1565982.jpeg?auto=compress&cs=tinysrgb&w=2200',
drink:'https://images.pexels.com/photos/1194030/pexels-photo-1194030.jpeg?auto=compress&cs=tinysrgb&w=2200',
fine:'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=2200',
foodflat:'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=2200',
pasta:'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1800',
salad:'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=1800'
};
const colors=[{name:'Copper',hex:'#b97842'},{name:'Saffron',hex:'#c88930'},{name:'Forest',hex:'#4f7656'},{name:'Wine',hex:'#8f4051'},{name:'Olive',hex:'#737448'},{name:'Indigo',hex:'#4d5f7e'},{name:'Rose',hex:'#b45d64'},{name:'Stone',hex:'#81766d'}];
const texts=[
{name:'Seasonal',k:'Seasonal Plates · Warm Hospitality',t:'Food Worth Slowing Down For.',p:'Modern Indian cooking shaped by season, place and memory.'},
{name:'Chef',k:'Kitchen · Craft · Ingredient',t:'Let the Ingredient Lead.',p:'Confident cooking with a quieter hand.'},
{name:'Dining',k:'Lunch · Dinner · Private Tables',t:'Come for Dinner. Stay for the Evening.',p:'A warm room, thoughtful service and food with character.'},
{name:'Vegetarian',k:'Vegetables · Grain · Spice',t:'Vegetarian Food With Its Own Point of View.',p:'Season-led plates without the usual compromises.'},
{name:'Cafe',k:'Coffee · Brunch · Slow Afternoons',t:'A Better Reason to Linger.',p:'Easy plates, good coffee and room to pause.'},
{name:'Tasting',k:'Seasonal Tasting Menu',t:'One Evening. Six Thoughtful Courses.',p:'A paced kitchen-led journey through the season.'},
{name:'Private',k:'Celebrations · Private Dining',t:'Gather Around Something Memorable.',p:'Menus and spaces shaped around the occasion.'}
];
const heroStyles=[
{name:'Signature Plate',className:'hero-01',photo:images.plate,position:'center',color:'#b97842',text:0},
{name:'Dining Room Cinema',className:'hero-02',photo:images.table,position:'center',color:'#8f4051',text:2},
{name:'Curry Portrait',className:'hero-03',photo:images.curry,position:'center',color:'#c88930',text:3},
{name:'Chef at Work',className:'hero-04',photo:images.chef,position:'center',color:'#81766d',text:1},
{name:'Ivory Café',className:'hero-05',photo:images.cafe,position:'center',color:'#4d5f7e',text:4},
{name:'Dessert Glass',className:'hero-06',photo:images.dessert,position:'center',color:'#b45d64',text:5},
{name:'Bread Morning',className:'hero-07',photo:images.bread,position:'center',color:'#737448',text:4},
{name:'Cocktail Evening',className:'hero-08',photo:images.drink,position:'center',color:'#8f4051',text:2},
{name:'Private Table',className:'hero-09',photo:images.fine,position:'center',color:'#4f7656',text:6},
{name:'Seasonal Spread',className:'hero-10',photo:images.foodflat,position:'center',color:'#b97842',text:0}
];
const dishes=[
{id:1,name:'Charred Corn Chaat',course:'Small Plates',price:420,badge:'Popular',image:images.plate,desc:'Sweet corn, smoked yoghurt, tamarind and crisp millet.',tags:['Vegetarian','Gluten-aware']},
{id:2,name:'Roasted Pumpkin Kebab',course:'Small Plates',price:480,badge:'Seasonal',image:images.salad,desc:'Roasted pumpkin, seed chutney and pickled onion.',tags:['Vegan','Contains Nuts']},
{id:3,name:'Tandoori River Fish',course:'Small Plates',price:760,badge:'Kitchen Pick',image:images.curry,desc:'Mustard, chilli, charred lime and herb salad.',tags:['Gluten-aware']},
{id:4,name:'Forest Mushroom Curry',course:'Mains',price:690,badge:'Vegetarian',image:images.curry,desc:'Roasted mushroom, black cardamom and cashew gravy.',tags:['Vegetarian','Contains Nuts']},
{id:5,name:'Slow-Cooked Lamb',course:'Mains',price:980,badge:'Signature',image:images.fine,desc:'Braised lamb, smoked tomato and warm spices.',tags:['Gluten-aware']},
{id:6,name:'Market Vegetable Plate',course:'Mains',price:640,badge:'Seasonal',image:images.foodflat,desc:'Today’s vegetables, lentil cream and herb oil.',tags:['Vegetarian','Gluten-aware']},
{id:7,name:'Saffron Rice Pot',course:'Rice & Bread',price:560,badge:'For Two',image:images.foodflat,desc:'Aromatic rice, roasted vegetables and fried onion.',tags:['Vegetarian','Gluten-aware']},
{id:8,name:'Fermented Millet Roti',course:'Rice & Bread',price:180,badge:'House Bread',image:images.bread,desc:'Warm millet flatbread with cultured butter.',tags:['Vegetarian']},
{id:9,name:'Burnt Milk Kulfi',course:'Desserts',price:360,badge:'Signature',image:images.dessert,desc:'Caramelised milk, pistachio and sea salt.',tags:['Vegetarian','Contains Nuts']},
{id:10,name:'Cocoa & Jaggery Tart',course:'Desserts',price:420,badge:'New',image:images.dessert,desc:'Dark cocoa, jaggery caramel and cultured cream.',tags:['Vegetarian']},
{id:11,name:'Spiced Kokum Cooler',course:'Beverages',price:260,badge:'Zero Proof',image:images.drink,desc:'Kokum, toasted cumin, lime and soda.',tags:['Vegan','Gluten-aware']},
{id:12,name:'House Filter Coffee',course:'Beverages',price:220,badge:'Classic',image:images.cafe,desc:'Strong South Indian filter coffee, hot or iced.',tags:['Vegetarian']}
];
const gallery=[
{label:'Seasonal Plate',image:images.plate},{label:'Dining Room',image:images.table},{label:'From the Kitchen',image:images.chef},{label:'Modern Indian',image:images.curry},{label:'Dessert',image:images.dessert},{label:'Private Dining',image:images.fine}
];
let state={style:0,color:0,text:0,colorLocked:false,textLocked:false,fontLocked:false,auto:true,currentDish:null},styleTimer,colorTimer,textTimer;

function formatINR(n){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)}
function rgb(hex){hex=hex.replace('#','');const n=parseInt(hex,16);return[(n>>16)&255,(n>>8)&255,n&255].join(',')}
function save(){localStorage.setItem('aranya-settings',JSON.stringify({style:state.style,color:state.color,text:state.text,colorLocked:state.colorLocked,textLocked:state.textLocked,theme:document.documentElement.dataset.theme,font:document.documentElement.style.getPropertyValue('--font')}))}
function restore(){try{const s=JSON.parse(localStorage.getItem('aranya-settings')||'{}');if(Number.isInteger(s.style))state.style=s.style;if(Number.isInteger(s.color))state.color=s.color;if(Number.isInteger(s.text))state.text=s.text;state.colorLocked=!!s.colorLocked;state.textLocked=!!s.textLocked;if(s.theme)document.documentElement.dataset.theme=s.theme;if(s.font)document.documentElement.style.setProperty('--font',s.font)}catch{}}
function setColor(hex,index=null){document.documentElement.style.setProperty('--accent',hex);document.documentElement.style.setProperty('--accent-rgb',rgb(hex));$('#colorPicker').value=hex;if(index!==null)state.color=index;save()}
function setText(i){state.text=(i+texts.length)%texts.length;const x=texts[state.text];$('#heroKicker').textContent=x.k;$('#heroTitle').textContent=x.t;$('#heroText').textContent=x.p;$$('#textList button').forEach((b,n)=>b.classList.toggle('active',n===state.text));save()}
function setStyle(i,user=false){state.style=(i+heroStyles.length)%heroStyles.length;const x=heroStyles[state.style];$('.hero').className=`hero ${x.className}`;$('#heroImage').style.backgroundImage=`url("${x.photo}")`;$('#heroImage').style.backgroundPosition=x.position;$('#styleName').textContent=`${String(state.style+1).padStart(2,'0')} · ${x.name}`;$$('#styleDots button').forEach((b,n)=>b.classList.toggle('active',n===state.style));$$('#styleList button').forEach((b,n)=>b.classList.toggle('active',n===state.style));if(!state.colorLocked)setColor(x.color,colors.findIndex(c=>c.hex===x.color));if(!state.textLocked)setText(x.text);save();if(user)restartAuto()}
function restartAuto(){clearInterval(styleTimer);clearInterval(colorTimer);clearInterval(textTimer);if(!state.auto)return;styleTimer=setInterval(()=>setStyle(state.style+1),60000);colorTimer=setInterval(()=>{if(!state.colorLocked){state.color=(state.color+1)%colors.length;setColor(colors[state.color].hex,state.color)}},18000);textTimer=setInterval(()=>{if(!state.textLocked)setText(state.text+1)},24000)}

heroStyles.forEach((x,i)=>{const d=document.createElement('button');d.textContent=String(i+1).padStart(2,'0');d.onclick=()=>setStyle(i,true);$('#styleDots').appendChild(d);const b=document.createElement('button');b.textContent=x.name;b.onclick=()=>setStyle(i,true);$('#styleList').appendChild(b)});
colors.forEach((c,i)=>{const b=document.createElement('button');b.style.background=c.hex;b.title=c.name;b.onclick=()=>setColor(c.hex,i);$('#colorList').appendChild(b)});
texts.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x.name;b.onclick=()=>setText(i);$('#textList').appendChild(b)});

function getFilteredDishes(){const q=$('#menuSearch').value.trim().toLowerCase(),course=$('#courseFilter').value,diet=$('#dietFilter').value,sort=$('#menuSort').value;let list=dishes.filter(d=>(!q||`${d.name} ${d.desc} ${d.tags.join(' ')}`.toLowerCase().includes(q))&&(course==='All'||d.course===course)&&(diet==='All'||d.tags.includes(diet)));if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));return list}
function renderDishes(){const list=getFilteredDishes();$('#dishGrid').innerHTML=list.map(d=>`<article class="dish-card reveal visible"><div class="dish-image" style="background-image:url('${d.image}')"><span class="dish-badge">${d.badge}</span></div><div class="dish-body"><span class="eyebrow">${d.course}</span><h3>${d.name}</h3><p>${d.desc}</p><div class="dish-tags">${d.tags.map(x=>`<span>${x}</span>`).join('')}</div><div class="dish-footer"><strong>${formatINR(d.price)}</strong><button data-dish="${d.id}">View Dish →</button></div></div></article>`).join('');$('#dishCount').textContent=`${list.length} ${list.length===1?'dish':'dishes'}`;$$('[data-dish]').forEach(b=>b.onclick=()=>openDish(+b.dataset.dish))}
['menuSearch','courseFilter','dietFilter','menuSort'].forEach(id=>$('#'+id).addEventListener(id==='menuSearch'?'input':'change',renderDishes));
$('#clearMenuFilters').onclick=()=>{$('#menuSearch').value='';$('#courseFilter').value='All';$('#dietFilter').value='All';$('#menuSort').value='featured';renderDishes()};

function openDish(id){const d=dishes.find(x=>x.id===id);state.currentDish=d;$('#dishModalImage').style.backgroundImage=`url("${d.image}")`;$('#dishModalCourse').textContent=d.course;$('#dishModalTitle').textContent=d.name;$('#dishModalDesc').textContent=d.desc;$('#dishModalTags').innerHTML=d.tags.map(x=>`<span>${x}</span>`).join('');$('#dishModalPrice').textContent=formatINR(d.price);$('#dishModal').classList.add('open');document.body.classList.add('no-scroll')}
function closeDish(){$('#dishModal').classList.remove('open');document.body.classList.remove('no-scroll')}
$('#dishModalClose').onclick=closeDish;$('#dishModal').onclick=e=>{if(e.target.id==='dishModal')closeDish()};$('#dishEnquiryButton').onclick=()=>{wa(`Menu enquiry\nDish: ${state.currentDish.name}\nPlease confirm current availability, ingredients and dietary information.`);closeDish()};

gallery.forEach(g=>$('#galleryGrid').insertAdjacentHTML('beforeend',`<div class="gallery-item reveal visible" style="background-image:url('${g.image}')"><span>${g.label}</span></div>`));
$$('[data-event]').forEach(b=>b.onclick=()=>wa(`Restaurant event enquiry\nExperience: ${b.dataset.event}\nPlease share verified capacity, menu format, minimum spend, timings and cancellation terms.`));

function wa(message){window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`,'_blank')}
$('#takeawayForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Restaurant food enquiry\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nRequest: ${f.get('type')}\nGuests: ${f.get('guests')}\nDate: ${f.get('date')}\nTime: ${f.get('time')}\nPreferences: ${f.get('notes')}`)};
$('#reservationForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Restaurant reservation request\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nDate: ${f.get('date')}\nParty: ${f.get('party')}\nPreferred time: ${f.get('time')}\nOccasion: ${f.get('occasion')}\nNotes: ${f.get('notes')}\nPlease confirm availability.`)};
$('#contactForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Restaurant website enquiry\nName: ${f.get('name')}\nBusiness: ${f.get('business')}\nPhone: ${f.get('phone')}\nBusiness type: ${f.get('type')}\nRequirement: ${f.get('message')}`)};

$('#noticeClose').onclick=()=>$('.notice-bar')?.remove();$('#previousStyle').onclick=()=>setStyle(state.style-1,true);$('#nextStyle').onclick=()=>setStyle(state.style+1,true);$('#customizerToggle').onclick=()=>$('#customizerPanel').classList.toggle('open');$('#autoToggle').onclick=e=>{state.auto=!state.auto;e.target.textContent=state.auto?'Pause Auto':'Play Auto';restartAuto()};$('#colorPicker').oninput=e=>setColor(e.target.value);$('#colorSearch').onchange=e=>{const v=e.target.value.trim().toLowerCase(),found=colors.find(c=>c.name.toLowerCase().includes(v));if(found)setColor(found.hex,colors.indexOf(found));else if(/^#[0-9a-f]{6}$/i.test(v))setColor(v)};$('#lockColor').onclick=e=>{state.colorLocked=!state.colorLocked;e.target.classList.toggle('locked',state.colorLocked);e.target.textContent=state.colorLocked?'Color Locked':'Lock Color';save()};$('#lockText').onclick=e=>{state.textLocked=!state.textLocked;e.target.classList.toggle('locked',state.textLocked);e.target.textContent=state.textLocked?'Text Locked':'Lock Text';save()};$('#fontSelect').onchange=e=>{document.documentElement.style.setProperty('--font',e.target.value);save()};$('#fontSearch').onchange=e=>{const v=e.target.value.trim();if(v){document.documentElement.style.setProperty('--font',`${v}, Arial, sans-serif`);save()}};$('#lockFont').onclick=e=>{state.fontLocked=!state.fontLocked;e.target.classList.toggle('locked',state.fontLocked);e.target.textContent=state.fontLocked?'Font Locked':'Lock Font'};$('#themeToggle').onclick=e=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';e.target.textContent=dark?'Light Mode':'Dark Mode';save()};$('#menuButton').onclick=()=>{const n=$('#navLinks');n.classList.toggle('open');$('#menuButton').setAttribute('aria-expanded',n.classList.contains('open'))};$$('#navLinks a').forEach(a=>a.onclick=()=>$('#navLinks').classList.remove('open'));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDish()});
const observer=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('visible')}),{threshold:.1});$$('.reveal').forEach(x=>observer.observe(x));

restore();renderDishes();setStyle(state.style);if(state.colorLocked)setColor(colors[state.color]?.hex||colors[0].hex,state.color);if(state.textLocked)setText(state.text);$('#lockColor').classList.toggle('locked',state.colorLocked);$('#lockColor').textContent=state.colorLocked?'Color Locked':'Lock Color';$('#lockText').classList.toggle('locked',state.textLocked);$('#lockText').textContent=state.textLocked?'Text Locked':'Lock Text';restartAuto();