(()=>{
"use strict";
window.ENDULUS_APP_BUILD="6.2.99";
document.documentElement.dataset.appBuild=window.ENDULUS_APP_BUILD;
if(typeof D==="undefined") return;
const KEY="endulusStateV6";
const CANCELLED_TRAINS={"train-cordoba-sevilla":{status:"cancelled",time:"",total:"45",verified:"2026-12-20"},"train":{status:"exchanged",time:"",total:"",verified:"2026-12-17"}};
const CORDOBA_NEW={status:"booked",time:"08:14–09:48",total:"45.32",verified:"2026-12-20"};
const MADRID_NEW={status:"booked",time:"10:02–12:41",total:"51",verified:"2026-12-17"};
const isCancelledTrain=id=>Object.hasOwn(CANCELLED_TRAINS,id);
const STATUS={
 required:["Rezervasyon gerekli","required"],
 waiting:["Satış / saat bekleniyor","waiting"],
 later:["Tarih yaklaşınca kontrol","later"],
 booked:["Booked","booked"], cancelled:["İptal · iade talep edildi, bekleniyor","cancelled"], refunded:["İptal · iade/değişiklik tamamlandı","refunded"], exchanged:["Ücretsiz değiştirildi","exchanged"]
};
const bookedStayData={
 "Toulouse":{
  name:"Première Classe Toulouse - Blagnac Aéroport",price:56,provider:"Booking.com",
  area:"Blagnac · Toulouse-Blagnac Havalimanı çevresi",
  url:"https://www.booking.com/hotel/fr/hotelpremiereclassedetoulouseblagnac.de.html",
  mapQuery:"Première Classe Toulouse Blagnac Aéroport",
  note:"22–23 Aralık · 1 gece · €56 toplam."
 },
 "Málaga":{
  name:"Malaga Vibes Apartment",price:214,provider:"Booking.com",
  area:"Málaga Centro · Calle de San Quintín 52",
  url:"https://www.booking.com/Share-TxihQt",
  mapQuery:"Calle de San Quintín 52, Málaga, Spain",
  note:"23–25 Aralık · 2 gece · 3 kişi · €214 toplam · rezervasyon ekranında ücretsiz iptal."
 },
 "Granada":{
  name:"Aljibe de San Miguel Bajo",price:227.70,provider:"Booking.com",
  area:"Albaicín · C. Cascajal 2",
  url:"https://www.booking.com/hotel/es/aljibe-de-san-miguel-bajo.html?aid=2438770&checkin=2026-12-25&checkout=2026-12-27&no_rooms=1&group_adults=3&selected_currency=EUR",
  mapQuery:"Calle Cascajal 2, Granada, Spain",
  note:"25–27 Aralık · 2 gece · 3 kişi · €227,70 toplam · rezervasyon ekranında ücretsiz iptal. Albaicín dar, taş döşeli ve yokuşlu: otogardan 33 → Catedral → C31 → San Miguel Bajo (1024), kısa yürüyüş; valizle taksi daha rahat."
 },
 "Córdoba":{
  name:"Limehome Cordoba Calle Pozanco",price:166.75,provider:"Booking.com",
  area:"Centro · C. Pozanco 9",
  url:"https://www.booking.com/hotel/es/los-patios-de-san-agustin.html?aid=2438770&checkin=2026-12-27&checkout=2026-12-29&no_rooms=1&group_adults=3&selected_currency=EUR",
  mapQuery:"Calle Pozanco 9, Córdoba, Spain",
  note:"27–29 Aralık · 2 gece · 3 kişi · €166,75 ödenen rezervasyon fiyatı · rezervasyon ekranında ücretsiz iptal."
 },
 "Sevilla":{
  name:"Airbnb · Calle Atanasio Barrón 8",price:265,provider:"Airbnb",
  area:"Calle Atanasio Barrón 8 · Sevilla",
  url:"https://www.airbnb.de/rooms/649130724648390816?unique_share_id=7e37299c-c575-4fe5-81a7-5cd3117f247f&viralityEntryPoint=1&s=76",
  mapQuery:"Calle Atanasio Barrón 8, Sevilla, Spain",
  note:"29–31 Aralık · 2 gece · €265 toplam. Check-in 29 Aralık 15:00, check-out 31 Aralık 11:00."
 },
 "Madrid":{
  name:"Capsule Inn Madrid",price:164.40,provider:"Booking.com",
  area:"Centro · Travesía de las Beatas 3",
  url:"https://www.booking.com/hotel/es/urban-inn-madrid.html?aid=2438770&checkin=2026-12-31&checkout=2027-01-01&no_rooms=1&group_adults=3&selected_currency=EUR",
  mapQuery:"Travesía de las Beatas 3, Madrid, Spain",
  note:"31 Aralık–1 Ocak · 1 gece · 3 kişi · €164,40 ödenen rezervasyon fiyatı · rezervasyon ekranında ücretsiz iptal."
 },
 "Montpellier":{
  name:"Campanile PRIME - Montpellier Centre St Roch",price:167,provider:"Booking.com",
  area:"Centre · Gare Saint-Roch · 11 rue Pagezy",
  url:"https://www.booking.com/hotel/fr/campanile-montpellier-centre-gare-saint-roch.html?aid=2438770&checkin=2027-01-01&checkout=2027-01-03&no_rooms=1&group_adults=2&selected_currency=EUR",
  mapQuery:"Campanile PRIME Montpellier Centre St Roch",
  note:"1–3 Ocak · 2 gece · 2 kişi · €167 toplam · kahvaltı dahil."
 }
};
const stayDefaults={};
D.stays.forEach(s=>{
 const b=bookedStayData[s[0]];
 stayDefaults[s[0]]={
  status:b?"booked":"todo",
  name:b?.name||"",
  price:b?String(b.price):"",
  checkin:s[1].split("–")[0]||"",
  checkout:s[1].split("–")[1]||"",
  area:b?.area||s[3]
 };
});
const reservationDefaults={};
D.bookings.forEach(b=>reservationDefaults[b[0]]={status:["alhambra","train"].includes(b[0])?"booked":"required",time:b[0]==="alhambra"?"14:00":(b[0]==="train"?"07:13–09:52":""),total:b[0]==="train"?"51":"",verified:b[0]==="alhambra"?"2026-09-29":(b[0]==="train"?"2026-10-03":"")});
Object.assign(reservationDefaults,CANCELLED_TRAINS,{"train-madrid-replacement":MADRID_NEW,"train-cordoba-sevilla-replacement":CORDOBA_NEW});
Object.assign(reservationDefaults,{"alcazar":{status:"booked",time:"10:00",total:"46.50",verified:"2026-11-09"}});
const alsaDefaults={
 "bus-malaga-granada":{status:"booked",time:"09:25–11:00",total:"42.36",verified:"2026-10-29"},
 "bus-granada-cordoba":{status:"booked",time:"08:30–11:15",total:"54.99",verified:"2026-10-29"}
};
Object.assign(reservationDefaults,alsaDefaults);
const RONDA_BOOKED={status:"booked",time:"08:30",total:"87",verified:"2026-12-20"};
Object.assign(reservationDefaults,{"ronda-tour":RONDA_BOOKED});
const MEZQUITA_BOOKED={status:"booked",time:"10:00",total:"45",verified:"2026-12-20"};
Object.assign(reservationDefaults,{mezquita:MEZQUITA_BOOKED});
const TRAVEL_KEY="endulusTravelV61";
const readJSON=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch(error){return fallback}};
const plain=value=>value&&typeof value==="object"&&!Array.isArray(value);
function normalise(raw){
 const result={version:6,stays:{},reservations:{},expenses:{flights:"336",intercity:"",local:"",food:"",other:"",montpellier:""},notes:{},dailyExpenses:[],questionDone:{}};
 for(const [id,defaultValue] of Object.entries(stayDefaults)){
  const v=plain(raw?.stays?.[id])?raw.stays[id]:{};
  result.stays[id]={...defaultValue};
  for(const k of ["name","price","checkin","checkout","area"])if(typeof v[k]==="string"||typeof v[k]==="number")result.stays[id][k]=String(v[k]);
  if(["booked","todo"].includes(v.status))result.stays[id].status=v.status;
 }
 for(const [id,defaultValue] of Object.entries(reservationDefaults)){
  const v=plain(raw?.reservations?.[id])?raw.reservations[id]:{};
  result.reservations[id]={...defaultValue};
  for(const k of ["time","total","verified"])if(typeof v[k]==="string"||typeof v[k]==="number")result.reservations[id][k]=String(v[k]);
  if(Object.hasOwn(STATUS,v.status))result.reservations[id].status=v.status;
   if(isCancelledTrain(id))result.reservations[id]={...CANCELLED_TRAINS[id],status:id==="train"?"exchanged":v.status==="refunded"?"refunded":"cancelled"};
   if(id==="train-cordoba-sevilla-replacement"&&(!v.verified||v.verified<"2026-12-20"))result.reservations[id]={...CORDOBA_NEW};
   if(id==="train-cordoba-sevilla-replacement"&&v.verified==="2026-12-20"&&v.status==="booked"&&v.time==="08:14–09:48"&&Number(v.total)===45)result.reservations[id].total="45.32";
   if(id==="train-madrid-replacement"&&(!v.verified||v.verified<"2026-12-17"))result.reservations[id]={...MADRID_NEW};
   if(id==="mezquita"&&(!v.verified||v.verified<"2026-12-20"||v.status!=="booked"))result.reservations[id]={...MEZQUITA_BOOKED};
   if(id==="ronda-tour"&&(!v.verified||v.verified<"2026-12-20"))result.reservations[id]={...RONDA_BOOKED};
 }
 for(const k of Object.keys(result.expenses)){const v=raw?.expenses?.[k];if(typeof v==="string"||typeof v==="number")result.expenses[k]=String(v)}
 if(plain(raw?.notes))for(let i=1;i<=13;i++)if(typeof raw.notes[i]==="string")result.notes[i]=raw.notes[i];
 if(Array.isArray(raw?.dailyExpenses))result.dailyExpenses=raw.dailyExpenses.filter(e=>plain(e)&&typeof e.id==="string"&&/^202[67]-[0-9]{2}-[0-9]{2}$/.test(e.date)&&["food","local","other"].includes(e.category)&&typeof e.label==="string"&&Number.isFinite(Number(e.amount))&&Number(e.amount)>0).map(e=>({id:e.id,date:e.date,category:e.category,label:e.label,amount:Number(e.amount),montpellier:e.montpellier===true}));
 if(plain(raw?.questionDone))for(const [title] of D.questions)if(raw.questionDone[title]===true)result.questionDone[title]=true;
 return result;
}
function load(){
 const canonical=readJSON(KEY,null);
 if(plain(canonical))return normalise(canonical);
 const state=normalise({expenses:readJSON("endulusBudgetV5",{}),notes:readJSON("endulusNotesV5",{})});
 const checks=readJSON("endulusChecks",{});for(const k of Object.keys(state.reservations))if(checks[k]&&!isCancelledTrain(k))state.reservations[k].status="booked";
 return state;
}
let state=load(),edit=false;
if(localStorage.getItem("endulusRondaBooked20261220V1")!=="1"){
 state.reservations["ronda-tour"]={...RONDA_BOOKED};
 localStorage.setItem("endulusRondaBooked20261220V1","1");localStorage.setItem(KEY,JSON.stringify(state));
}
// Apply newly confirmed Alcázar booking once, also for visitors with older saved state.
if(localStorage.getItem("endulusAlcazarBooked20261230V1")!=="1"){
 if(state.reservations?.alcazar) Object.assign(state.reservations.alcazar,{status:"booked",time:"10:00",total:"46.50",verified:"2026-11-09"});
 localStorage.setItem("endulusAlcazarBooked20261230V1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}

if(localStorage.getItem("endulusMplCampanileBookedV1")!=="1"&&state.stays?.Montpellier){Object.assign(state.stays.Montpellier,{status:"booked",name:"Campanile PRIME - Montpellier Centre St Roch",area:"Centre · Gare Saint-Roch · 11 rue Pagezy"});localStorage.setItem("endulusMplCampanileBookedV1","1")}
if(localStorage.getItem("endulusMplCampanileBookedV2")!=="1"&&state.stays?.Montpellier){Object.assign(state.stays.Montpellier,{status:"booked",name:"Campanile PRIME - Montpellier Centre St Roch",price:"167",area:"Centre · Gare Saint-Roch · 11 rue Pagezy"});localStorage.setItem("endulusMplCampanileBookedV2","1")}
if(localStorage.getItem("endulusCordoba2Madrid1V1")!=="1"){
 if(state.stays?.["Córdoba"])Object.assign(state.stays["Córdoba"],{checkin:"27",checkout:"29"});
 if(state.stays?.Sevilla)Object.assign(state.stays.Sevilla,{checkin:"29",checkout:"31"});
 if(state.stays?.Madrid)Object.assign(state.stays.Madrid,{checkin:"31",checkout:"1"});
 localStorage.setItem("endulusCordoba2Madrid1V1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusFinalBookedStaysV1")!=="1"){
 Object.entries(bookedStayData).forEach(([city,b])=>{
  if(state.stays?.[city])Object.assign(state.stays[city],{status:"booked",name:b.name,price:String(b.price),area:b.area});
 });
 localStorage.setItem("endulusFinalBookedStaysV1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusAlhambraBooked1400V1")!=="1"&&state.reservations?.alhambra){
 Object.assign(state.reservations.alhambra,{status:"booked",time:"14:00",verified:"2026-09-29"});
 localStorage.setItem("endulusAlhambraBooked1400V1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusOuigoMadridBookedV1")!=="1"&&state.reservations?.train){
 Object.assign(state.reservations.train,CANCELLED_TRAINS.train);
 localStorage.setItem("endulusOuigoMadridBookedV1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusAutoTrainBudgetV1")!=="1"){
 const intercityNow=parseFloat(String(state.expenses?.intercity||"").replace(",", "."))||0;
 if(state.expenses&&intercityNow===51)state.expenses.intercity="";
 localStorage.setItem("endulusAutoTrainBudgetV1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusCordobaSevillaBookedV1")!=="1"){
 Object.assign(state.reservations["train-cordoba-sevilla"],reservationDefaults["train-cordoba-sevilla"]);
 localStorage.setItem("endulusCordobaSevillaBookedV1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusAlsaBookedV1")!=="1"){
 Object.entries(alsaDefaults).forEach(([id,v])=>{const existing=state.reservations[id]?.total;state.reservations[id]={...v,total:existing||""}});
 localStorage.setItem("endulusAlsaBookedV1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusAlsaPaidV1")!=="1"){
 Object.entries(alsaDefaults).forEach(([id,v])=>{state.reservations[id]={...state.reservations[id],...v}});
 localStorage.setItem("endulusAlsaPaidV1","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
if(localStorage.getItem("endulusOuigoCancelled20261215V1")!=="1"){
  for(const [id,value] of Object.entries(CANCELLED_TRAINS))state.reservations[id]={...value,status:id==="train"?"exchanged":state.reservations[id]?.status==="refunded"?"refunded":"cancelled"};
  localStorage.setItem("endulusOuigoCancelled20261215V1","1");localStorage.setItem(KEY,JSON.stringify(state));
 }
 if(localStorage.getItem("endulusOuigoMadridExchange20261217V1")!=="1"){
  state.reservations.train={...CANCELLED_TRAINS.train};state.reservations["train-madrid-replacement"]={...MADRID_NEW};
  localStorage.setItem("endulusOuigoMadridExchange20261217V1","1");localStorage.setItem(KEY,JSON.stringify(state));
 }
 if(localStorage.getItem("endulusRenfeCordobaBooked20261220V1")!=="1"){
  state.reservations["train-cordoba-sevilla-replacement"]={...CORDOBA_NEW};
  state.reservations["train-cordoba-sevilla"]={...CANCELLED_TRAINS["train-cordoba-sevilla"],status:state.reservations["train-cordoba-sevilla"]?.status==="refunded"?"refunded":"cancelled"};
  localStorage.setItem("endulusRenfeCordobaBooked20261220V1","1");localStorage.setItem(KEY,JSON.stringify(state));
 }
 if(localStorage.getItem("endulusMezquitaBooked20261220V1")!=="1"){
  state.reservations.mezquita={...MEZQUITA_BOOKED};
  localStorage.setItem("endulusMezquitaBooked20261220V1","1");localStorage.setItem(KEY,JSON.stringify(state));
 }
 let storageWarning=false;
const save=()=>{
 try{localStorage.setItem(KEY,JSON.stringify(state));
 const checks={};Object.entries(state.reservations).forEach(([k,v])=>checks[k]=v.status==="booked");localStorage.setItem("endulusChecks",JSON.stringify(checks));
 localStorage.setItem("endulusBudgetV5",JSON.stringify({...state.expenses,stays:stayTotal(),attractions:String(bookedActivityTotal()),trains:String(bookedTransportTotal())}));
 if(state.notes)localStorage.setItem("endulusNotesV5",JSON.stringify(state.notes));}catch(err){if(!storageWarning){storageWarning=true;alert("Bu cihazda veri kaydedilemedi. Notlar sekmesinden JSON yedeği al.")}}
};
if(localStorage.getItem("endulusFlightBudgetV2")!=="1"){
 const currentFlightTotal=parseFloat(String(state.expenses?.flights||"").replace(",", "."))||0;
 if(state.expenses&&(currentFlightTotal===0||currentFlightTotal===216))state.expenses.flights="336";
 localStorage.setItem("endulusFlightBudgetV2","1");
 localStorage.setItem(KEY,JSON.stringify(state));
}
const money=n=>new Intl.NumberFormat("tr-TR",{style:"currency",currency:"EUR"}).format(Number(n)||0);
function parseMoney(value){let s=String(value??"").trim().replace(/\s/g,"");if(!s)return NaN;if(s.includes(",")&&s.includes(".")){const decimal=s.lastIndexOf(",")>s.lastIndexOf(".")?",":".";s=decimal===","?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"")}else s=s.replace(",",".");return /^[-+]?\d+(?:\.\d+)?$/.test(s)?Number(s):NaN}
const num=v=>Number.isFinite(parseMoney(v))?parseMoney(v):0;
const stayTotal=()=>Object.values(state.stays).reduce((s,x)=>s+(x.status==="booked"?num(x.price):0),0);
const montpellierStay=()=>state.stays?.Montpellier?.status==="booked"?num(state.stays.Montpellier.price):0;
const mainRouteStay=()=>Math.max(0,stayTotal()-montpellierStay());
const attractionPlan=()=>D.budget.reduce((s,x)=>s+num(x[1]),0);
const expenseTotal=()=>Object.values(state.expenses).reduce((s,x)=>s+num(x),0);
const grand=()=>mainRouteTotal();
const flightTotal=()=>num(state.expenses?.flights);
const outbound3Flight=()=>Math.min(flightTotal(),216);
const return2Flight=()=>Math.max(0,flightTotal()-outbound3Flight());
const loggedExpenses=mpl=>state.dailyExpenses.filter(e=>(e.date>="2027-01-02"||(e.date==="2027-01-01"&&e.montpellier===true))===mpl).reduce((sum,e)=>sum+num(e.amount),0);
const montpellierExtra=()=>num(state.expenses?.montpellier)+loggedExpenses(true);
const mainRouteExtras=()=>["intercity","local","food","other"].reduce((s,k)=>s+num(state.expenses?.[k]),0)+loggedExpenses(false);
const isTransportBooking=id=>{
 const b=getBooking(id);if(!b)return false;
 return /^(bus-|train)/i.test(id)||/(tren|otobüs)/i.test(String(b[1]||""));
};
const bookedTransportTotal=()=>Object.keys(state.reservations).reduce((s,id)=>{
 const v=state.reservations[id];
 return s+(isTransportBooking(id)&&v?.status==="booked"?num(v.total):0);
},0);
const bookedTransportRows=()=>Object.keys(state.reservations).filter(id=>isTransportBooking(id)&&state.reservations[id]?.status==="booked").map(id=>{
 const b=getBooking(id),v=state.reservations[id];
 return {name:b?.[1]||id,date:b?.[2]||"",time:v?.time||"",total:String(v?.total??"").trim()?num(v.total):null};
});
const mainRouteTotal=()=>mainRouteStay()+bookedActivityTotal()+bookedTransportTotal()+outbound3Flight()+mainRouteExtras();
const montpellierTotal=()=>montpellierStay()+return2Flight()+montpellierExtra();
const mainRoutePP=()=>mainRouteTotal()/3;
const montpellierPP=()=>montpellierTotal()/2;
const getBooking=id=>D.bookings.find(b=>b[0]===id);
function bookingEstimatedTotal(id){
 const b=getBooking(id),v=state.reservations[id];if(!b||!v||v.status!=="booked")return 0;
 return String(v.total??"").trim()!==""?num(v.total):(b[3]!=null?num(b[3])*3:0);
}
function bookedActivityTotal(){return Object.keys(state.reservations).filter(id=>!isTransportBooking(id)).reduce((s,id)=>s+bookingEstimatedTotal(id),0)}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
const LUGGAGE={
 "Málaga": [
  "LOCK & enjoy! Alameda Principal",
  "Calle Panaderos 24, Málaga",
  "https://lockandenjoy.com/en/malaga-chooselockers/alameda-principal-en/",
  "24 saat · Centro-Alameda’dan yaklaşık 300 m / 4–5 dk. XL 4 kabin valizi + 1 sırt çantası; 3,90 €/saatten itibaren. Günlük toplam rezervasyonda. Alternatif: Málaga Center Lockers, Calle Cárcer 1, XL 12 €/24 saat."
 ],
 "Granada": [
  "Plaza Nueva Locker",
  "Hotel Plaza Nueva · Calle Imprenta 2, Granada",
  "https://plazanuevalocker.com/",
  "25 Aralık için çalışma saatini ve rezervasyonu doğrula."
 ],
 "Córdoba": [
  "Otogar bagaj dolapları",
  "Estación de Autobuses de Córdoba",
  "https://www.estacionautobusescordoba.es/consignas/",
  "06:00–01:00 · otomatik (kartla): M 5 € (1 kabin valizi + küçük çanta), L 6 € (2 kabin valizi + sırt çantası), XL 9,50 € (4 kabin valizine kadar). Manuel, bilgi noktasından jetonla: 7 €. Üç kabin valizi için XL 9,50 € iyi seçenek; süre ve müsaitliği kontrol et."
 ],
 "Sevilla": [
  "Belockal Estación · Puerta Carmona",
  "Av. Menéndez Pelayo 65, Sevilla",
  "https://belockal.drop-point.com/booking-engine?locker_ref=BELOCKAL2",
  "24 saat · konaklamaya yaklaşık 200–300 m / 3–5 dk (tahmini). 4 saat: M 6 €, L 9,50 €, XL 13,50 €; 8 saat: M 7,50 €, L 10,90 €, XL 15 €; 24 saat: M 9 €, L 12 €, XL 16 €. Üç kabin valizi: XL 8 saat 15 € önerilir. Erken valiz teslimi yoksa kullan; rezervasyon ve müsaitliği kontrol et. Yedek: Stow Your Bags · Santa Justa."
 ],
 "Madrid": [
  "Star Lockers",
  "Calle de la Aduana 17, Madrid",
  "https://starlockers.es/",
  "24/7 · 31 Aralık ve 1 Ocak için önceden dolap boyutu/müsaitliğini kontrol et."
 ]
};
function luggageCard(city){
 const item=LUGGAGE[city];if(!item)return "";
 const [name,address,url,note]=item;
 return '<div class="day-lodging"><strong>🧳 Valiz bırakma · yedek</strong><span>'+escapeHtml(name+' · '+address)+'</span><span>'+escapeHtml(note)+'</span><div class="item-links"><a class="ticketlink" href="'+escapeHtml(url)+'" target="_blank" rel="noopener">Rezervasyon ↗</a><a class="ticketlink" href="'+escapeHtml(maps(name+' '+address))+'" target="_blank" rel="noopener">Harita ↗</a></div></div>';
}
let stayCity="Málaga";
function renderStays(){
 const box=document.querySelector("#staygrid");if(!box)return;
 box.className="";
 const cities=D.stays.map(x=>x[0]);
 if(!cities.includes(stayCity))stayCity=cities[0];
 const s=D.stays.find(x=>x[0]===stayCity),b=bookedStayData[stayCity],v=state.stays[stayCity]||stayDefaults[stayCity];
 box.innerHTML='<div class="filters v6staycities">'+cities.map(c=>'<button class="filter '+(c===stayCity?"on":"")+'" data-staycity="'+escapeHtml(c)+'">'+escapeHtml(c)+'</button>').join("")+'</div>'+
 '<article class="v6stay"><div class="v6staytop"><div><div class="ey">'+escapeHtml(s[1])+' · '+s[2]+' gece</div><h3>'+escapeHtml(v.name||b.name)+'</h3></div><span class="v6badge '+(v.status==="booked"?"booked":"")+'">'+(v.status==="booked"?"✓ Rezerve":"Bekliyor")+'</span></div>'+
 '<div class="v6summary"><b>'+escapeHtml(stayCity)+'</b><br>'+escapeHtml(v.area||b.area)+'<br><b>'+money(v.price)+'</b> · toplam konaklama</div>'+
 '<div class="actions"><a class="action primary" target="_blank" rel="noopener" href="'+b.url+'">'+escapeHtml(b.provider)+' ↗</a><a class="action" target="_blank" rel="noopener" href="'+maps(v.area!==b.area?v.area+" "+stayCity:b.mapQuery||b.area+" "+stayCity)+'">⌖ Harita</a></div>'+
 '<div class="v5warn" style="margin-top:12px"><b>Rezervasyon:</b> '+escapeHtml(b.note)+'</div>'+
 luggageCard(stayCity)+
 '<div class="v6fields"><label>Durum<select data-stay="'+escapeHtml(stayCity)+'" data-field="status"><option value="booked" '+(v.status==="booked"?"selected":"")+'>Rezerve</option><option value="todo" '+(v.status==="todo"?"selected":"")+'>Bekliyor</option></select></label><label>Toplam fiyat (€)<input inputmode="decimal" data-stay="'+escapeHtml(stayCity)+'" data-field="price" value="'+escapeHtml(v.price)+'"></label><label class="wide">Konaklama adı<input data-stay="'+escapeHtml(stayCity)+'" data-field="name" value="'+escapeHtml(v.name||b.name)+'"></label><label class="wide">Adres / bölge<input data-stay="'+escapeHtml(stayCity)+'" data-field="area" value="'+escapeHtml(v.area||b.area)+'"></label></div></article>';
 box.querySelectorAll("[data-staycity]").forEach(btn=>btn.onclick=()=>{stayCity=btn.dataset.staycity;renderStays();renderEditBar()});
 box.querySelectorAll("[data-stay]").forEach(el=>el.onchange=()=>{
  const city=el.dataset.stay,record=state.stays[city];record[el.dataset.field]=el.value;
  const card=box.querySelector(".v6stay");card.querySelector("h3").textContent=record.name||b.name;
  const badge=card.querySelector(".v6badge");badge.textContent=record.status==="booked"?"✓ Rezerve":"Bekliyor";badge.classList.toggle("booked",record.status==="booked");
  card.querySelector(".v6summary").innerHTML='<b>'+escapeHtml(city)+'</b><br>'+escapeHtml(record.area||b.area)+'<br><b>'+money(record.price)+'</b> · toplam konaklama';
  const mapLink=card.querySelector(".actions a:last-child");mapLink.href=maps(record.area!==b.area?record.area+" "+city:b.mapQuery);
  save();renderBudget();renderActions();renderTravel();renderPlan();renderNotes();
 });
}
let bookingFilter="all",bookingDate="";
function renderBookings(){
 const box=document.querySelector("#books");if(!box)return;
 const filters=document.querySelector("#bookingFilters");
 const all=D.bookings,active=all.filter(b=>!isCancelledTrain(b[0])),booked=active.filter(b=>state.reservations[b[0]].status==="booked").length,dayRows=bookingDate?all.filter(b=>b[2].startsWith(bookingDate)):[];
 if(filters){filters.innerHTML=[["all","Tümü",all.length],["pending","Bekleyen",active.length-booked],["booked","Alınan",booked],["cancelled","İptaller",all.length-active.length],...(bookingDate?[["day",bookingDate,dayRows.length]]:[])].map(([key,label,count])=>'<button type="button" class="filter '+(bookingFilter===key?"on":"")+'" data-bookfilter="'+key+'" aria-pressed="'+(bookingFilter===key)+'">'+label+' · '+count+'</button>').join("");filters.querySelectorAll("button").forEach(b=>b.onclick=()=>{bookingFilter=b.dataset.bookfilter;renderBookings()})}
 box.innerHTML=all.filter(b=>bookingFilter==="all"||(bookingFilter==="day"?dayRows.includes(b):bookingFilter==="cancelled"?isCancelledTrain(b[0]):!isCancelledTrain(b[0])&&(state.reservations[b[0]].status==="booked")===(bookingFilter==="booked"))).map(b=>{
  const v=state.reservations[b[0]],st=STATUS[v.status]||STATUS.required,link=official[b[1]];
  return '<article class="v6book" data-bookid="'+escapeHtml(b[0])+'"><div class="v6bookhead"><div><div class="ey">'+escapeHtml(b[2])+'</div><h3>'+escapeHtml(b[1])+'</h3><div class="v6bookmeta">'+(b[0]==='train'?'51 € yeni bilete aktarıldı · ek ücret 0 €':b[3]!=null?money(b[3])+' pp · 3 kişi plan: '+money(b[3]*3):'Fiyat henüz girilmedi')+(v.time?' · '+escapeHtml(v.time):'')+(v.total!==""?' · Ödeme: '+money(v.total):'')+(v.verified?' · son kontrol '+escapeHtml(v.verified):'')+'</div>'+(link?'<a class="ticketlink" target="_blank" rel="noopener" href="'+link+'">Resmî sayfa ↗</a>':"")+'</div><span class="v6bookstate '+st[1]+'">'+st[0]+'</span></div><div class="v6bookfields"><label>Durum<select data-res="'+b[0]+'" data-field="status">'+Object.entries(STATUS).filter(([k])=>b[0]==="train"?k==="exchanged":isCancelledTrain(b[0])?["cancelled","refunded"].includes(k):!["cancelled","refunded","exchanged"].includes(k)).map(([k,x])=>'<option value="'+k+'" '+(v.status===k?"selected":"")+'>'+x[0]+'</option>').join("")+'</select></label><label>Saat<input data-res="'+b[0]+'" data-field="time" value="'+escapeHtml(v.time)+'" placeholder="örn. 09:30"></label><label>Toplam ödeme (€)<input inputmode="decimal" data-res="'+b[0]+'" data-field="total" value="'+escapeHtml(v.total)+'" placeholder="'+(b[3]!=null?(b[3]*3).toFixed(2):"0")+'"></label><label>Son kontrol<input type="date" data-res="'+b[0]+'" data-field="verified" value="'+escapeHtml(v.verified)+'"></label></div></article>';
 }).join("");
 window.endulusSyncTransport?.(Object.fromEntries([
  ["Málaga → Ronda → Setenil → Málaga","ronda-tour"],["Málaga → Granada","bus-malaga-granada"],["Granada → Córdoba","bus-granada-cordoba"],["Córdoba → Sevilla","train-cordoba-sevilla"],["Sevilla → Madrid","train"],["Córdoba → Sevilla · Renfe REGIONAL","train-cordoba-sevilla-replacement"],["Sevilla → Madrid · yeni ulaşım","train-madrid-replacement"]
 ].map(([title,id])=>[title,isCancelledTrain(id)?(state.reservations[id]?.status==="exchanged"?"DEĞİŞTİRİLDİ":state.reservations[id]?.status==="refunded"?"İPTAL · TAMAMLANDI":"İPTAL"):state.reservations[id]?.status==="booked"?"BOOKED":"BEKLİYOR"])));
 if(!box.innerHTML)box.innerHTML='<p class="empty-state">Bu durumda rezervasyon yok.</p>';
 box.querySelectorAll("[data-res]").forEach(el=>el.onchange=()=>{
  const id=el.dataset.res,record=state.reservations[id],b=getBooking(id);record[el.dataset.field]=el.value;save();
  if(el.dataset.field==="status")renderBookings();
  else{const meta=el.closest(".v6book").querySelector(".v6bookmeta");meta.textContent=(b[3]!=null?money(b[3])+" pp · 3 kişi plan: "+money(b[3]*3):"Fiyat henüz girilmedi")+(record.time?" · "+record.time:"")+(record.total!==""?" · Ödeme: "+money(record.total):"")+(record.verified?" · son kontrol "+record.verified:"")}
  renderBudget();renderActions();renderTravel();renderPlan();
 });
 const n=booked,p=Math.round(n/active.length*100);
 const bar=document.querySelector("#prog"),txt=document.querySelector("#progtext");if(bar)bar.style.width=p+"%";if(txt)txt.textContent=n+"/"+active.length+" alındı";
}
function renderBudget(){
 const sec=document.querySelector("#v5realbudget");if(!sec)return;
 const selectedExpenseDate=sec.querySelector("#expenseDate")?.value||new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date());
 const mainLabels={flights:"Uçuşlar · toplam",intercity:"Şehirlerarası ulaşım · diğer / manuel",local:"Yerel ulaşım",food:"Yemek",other:"Diğer"};
 const trainRows=bookedTransportRows();
  const cancelledPending=Object.keys(CANCELLED_TRAINS).filter(id=>state.reservations[id]?.status==="cancelled").reduce((sum,id)=>sum+num(CANCELLED_TRAINS[id].total),0);
 const trainBreakdown=trainRows.length?trainRows.map(x=>escapeHtml(x.date+" · "+x.name+(x.time?" · "+x.time:""))+" — <b>"+(x.total===null?"Tutar bekleniyor · toplama dahil değil":money(x.total))+"</b>").join("<br>"):"Henüz BOOKED şehirlerarası bilet yok.";
 sec.innerHTML='<div class="head"><div><div class="ey">KARIŞIK GRUP · AYRI HESAP</div><h2>Bütçe</h2></div><span class="pill">otomatik</span></div>'+
 '<section class="v6budgetgroup v6budgetgroup-main">'+
   '<div class="v6budgetgrouphead"><div><div class="ey">🇪🇸 ANA ROTA · 3 KİŞİ</div><h3>İspanya ana bütçesi</h3></div><span class="v6budgettag">Montpellier hariç</span></div>'+
   '<div class="v6budgethero"><strong>'+money(mainRouteTotal())+'</strong><span>aktif rezervasyonlar ve diğer ödemeler</span><small>'+money(mainRoutePP())+' / kişi</small></div>'+
   '<div class="v6budgetcards">'+
     '<div class="v6bcard"><b>'+money(mainRouteStay())+'</b><small>ana rota konaklama</small></div>'+
     '<div class="v6bcard"><b>'+money(bookedActivityTotal())+'</b><small>rezerve müze / biletler</small><div class="v6auto">yalnız BOOKED</div></div>'+
     '<div class="v6bcard"><b>'+money(bookedTransportTotal())+'</b><small>rezerve tren + otobüs</small><div class="v6auto">BOOKED + toplam ödeme</div></div>'+
     '<div class="v6bcard"><b>'+money(outbound3Flight())+'</b><small>3 kişilik gidiş uçuşları</small><div class="v6auto">STR → TLS → AGP</div></div>'+
   '</div>'+
   '<div class="v5warn"><b>✈️ Gidiş uçuşları · 3 kişi:</b><br>Strasbourg → Toulouse: <b>€111</b><br>Toulouse → Málaga: <b>€105</b><br><b id="outboundBudgetLine">Gidiş uçuşları toplamı: '+money(outbound3Flight())+'</b>.</div>'+
   '<div class="v5warn"><b>🚆 Rezerve tren + otobüs · otomatik bütçe:</b><br>'+trainBreakdown+'<br><b>Toplam: '+money(bookedTransportTotal())+'</b>. Bir tren/otobüs BOOKED yapılıp “Toplam ödeme” girildiğinde bu tutar otomatik olarak ana bütçeye eklenir. Tutarı beklenen biletler yukarıda ayrıca işaretlenir ve ödenen toplam girilene kadar hesaba katılmaz.</div>'+
   '<div class="v5warn"><b>⚠️ İptal edilen OUIGO biletleri:</b><br>29 Ara Córdoba → Sevilla: yeni Renfe 45 € aktif bütçede. Eski OUIGO 45 € için iade talebi gönderildi (20.12); henüz hesaba geçmedi, iade durumunu Biletler bölümünden güncelle. 31 Ara Sevilla → Madrid: ücretsiz değiştirildi, 51 € yeni BOOKED bilete aktarıldı (ek ücret 0 €, ikinci kez sayılmaz).<br>İadesi beklenen tutar: <b>'+money(cancelledPending)+'</b>. Bu tutar aktif bilet bütçesine dahil değildir; henüz iade varsayılmaz. Bekleyen tutar dahil bilinen ödeme: <b>'+money(mainRouteTotal()+cancelledPending)+'</b>. Yeni biletler ancak BOOKED durumunda eklenir; ücretsiz değişiklikte eski ödemenin tutarını yeni bilete aktar.</div>'+ 
 '<div class="v5warn"><b>🇪🇸 Ana rota hesabı:</b><br>Konaklama + BOOKED müze/biletler + BOOKED tren/otobüsler + 3 kişilik gidiş uçuşları + şehirlerarası/yerel ulaşım + yemek + diğer harcamalar. <b>Montpellier ve 2 kişilik dönüş uçuşları bu toplama dahil değildir.</b></div>'+
   '<div class="v5budget v6expense">'+Object.keys(mainLabels).map(k=>'<label><span>'+mainLabels[k]+'</span><input inputmode="decimal" data-exp="'+k+'" value="'+escapeHtml(state.expenses[k])+'" placeholder="€"></label>').join("")+'</div>'+
 '</section>'+
 '<div class="v6budgetseparator"><span>AYRI HESAP</span></div>'+
 '<section class="v6budgetgroup v6budgetgroup-mpl">'+
   '<div class="v6budgetgrouphead"><div><div class="ey">🇫🇷 MONTPELLIER + DÖNÜŞ · 2 KİŞİ</div><h3>Montpellier bütçesi</h3></div><span class="v6budgettag v6budgettag-mpl">Ana toplama dahil değil</span></div>'+
   '<div class="v6budgethero v6budgethero-mpl"><strong>'+money(montpellierTotal())+'</strong><span>Montpellier + dönüş toplamı</span><small>'+money(montpellierPP())+' / kişi</small></div>'+
   '<div class="v6budgetcards v6budgetcards-mpl">'+
     '<div class="v6bcard"><b>'+money(montpellierStay())+'</b><small>Campanile PRIME</small><div class="v6auto">1–3 Ocak · 2 kişi</div></div>'+
     '<div class="v6bcard"><b>'+money(return2Flight())+'</b><small>2 kişilik dönüş uçuşları</small><div class="v6auto">MAD → MPL → SXB</div></div>'+
     '<div class="v6bcard"><b>'+money(montpellierExtra())+'</b><small>Montpellier ek harcama</small><div class="v6auto">şehir içi / yemek / diğer</div></div>'+
   '</div>'+
   '<div class="v6mplbreakdown"><div><span>Madrid → Montpellier</span><b>€54</b></div><div><span>Montpellier → Strasbourg</span><b>€66</b></div><div class="total"><span>Dönüş uçuşları toplamı</span><b>'+money(return2Flight())+'</b></div></div>'+
   '<div class="v5budget v6expense v6mplexpense"><label><span>Montpellier · diğer manuel harcama</span><input inputmode="decimal" data-exp="montpellier" value="'+escapeHtml(state.expenses.montpellier)+'" placeholder="€"></label></div>'+
 '</section>';
 sec.insertAdjacentHTML("beforeend",'<section id="expenseLog" class="expense-log"><div class="head"><div><div class="ey">SEYAHAT SIRASINDA</div><h3>Harcama ekle</h3></div><span class="pill" id="loggedTotal">'+money(loggedExpenses(false)+loggedExpenses(true))+'</span></div><p class="muted">Günlük kayıtlar otomatik eklenir. Aynı ödemeyi yukarıdaki manuel alanlara tekrar yazma.</p><form id="expenseForm"><label>Tarih<select id="expenseDate" required></select></label><label>Kategori<select id="expenseCategory"><option value="food">Yemek</option><option value="local">Yerel ulaşım</option><option value="other">Diğer</option></select></label><label id="expenseGroupLabel">Hesap<select id="expenseGroup"><option value="main">İspanya · 3 kişi</option><option value="mpl">Montpellier · 2 kişi</option></select></label><label>Açıklama<input id="expenseLabel" required maxlength="120" placeholder="örn. tapas"></label><label>Tutar (€)<input id="expenseAmount" inputmode="decimal" required placeholder="0,00"></label><button type="submit" class="action primary">Harcama ekle</button></form><div id="expenseRows"></div></section><div class="actions budget-links"><button type="button" class="action" data-jump="budget">Planlanan bilet bütçesi</button><button type="button" class="action" data-jump="flights">Uçuş detayları</button></div>');
 const expenseDate=sec.querySelector("#expenseDate");const dates=["2026-12-22","2026-12-23","2026-12-24","2026-12-25","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"];
 expenseDate.innerHTML=dates.map(d=>'<option value="'+d+'">'+d.slice(8)+'.'+d.slice(5,7)+'</option>').join("");expenseDate.value=dates.includes(selectedExpenseDate)?selectedExpenseDate:dates[0];
 const group=sec.querySelector("#expenseGroup");
 function expenseGroup(){group.value=expenseDate.value>="2027-01-02"?"mpl":"main";group.disabled=expenseDate.value!=="2027-01-01"}
 expenseDate.onchange=expenseGroup;expenseGroup();
 function updateTotals(){
  const main=sec.querySelector(".v6budgetgroup-main .v6budgethero"),mpl=sec.querySelector(".v6budgetgroup-mpl .v6budgethero");
  main.querySelector("strong").textContent=money(mainRouteTotal());main.querySelector("small").textContent=money(mainRoutePP())+" / kişi";
  mpl.querySelector("strong").textContent=money(montpellierTotal());mpl.querySelector("small").textContent=money(montpellierPP())+" / kişi";
  const a=sec.querySelectorAll(".v6budgetgroup-main .v6bcard b"),b=sec.querySelectorAll(".v6budgetgroup-mpl .v6bcard b");
  a[3].textContent=money(outbound3Flight());b[1].textContent=money(return2Flight());b[2].textContent=money(montpellierExtra());
  sec.querySelector(".v6mplbreakdown .total b").textContent=money(return2Flight());const line=sec.querySelector("#outboundBudgetLine");if(line)line.textContent="Gidiş uçuşları toplamı: "+money(outbound3Flight());
 }
 function renderExpenseRows(){
  const box=sec.querySelector("#expenseRows");
  box.innerHTML=state.dailyExpenses.length?[...state.dailyExpenses].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>'<div class="expense-row"><div><b>'+escapeHtml(e.label)+'</b><small>'+escapeHtml(e.date)+' · '+({food:"Yemek",local:"Ulaşım",other:"Diğer"}[e.category])+' · '+(e.date>="2027-01-02"||e.montpellier?"MPL":"Ana rota")+'</small></div><strong>'+money(e.amount)+'</strong><button type="button" class="ctl" data-exp-delete="'+escapeHtml(e.id)+'" aria-label="Harcamayı sil">Sil</button></div>').join(""):'<p class="muted">Henüz günlük harcama kaydı yok.</p>';
  sec.querySelector("#loggedTotal").textContent=money(loggedExpenses(false)+loggedExpenses(true));
  box.querySelectorAll("[data-exp-delete]").forEach(b=>b.onclick=()=>{if(confirm("Bu harcama kaydı silinsin mi?")){state.dailyExpenses=state.dailyExpenses.filter(e=>e.id!==b.dataset.expDelete);save();renderExpenseRows();updateTotals()}});
 }
 sec.querySelector("#expenseForm").onsubmit=e=>{e.preventDefault();const amount=parseMoney(sec.querySelector("#expenseAmount").value),label=sec.querySelector("#expenseLabel").value.trim();if(!Number.isFinite(amount)||amount<=0||!label){alert("Geçerli bir tutar ve açıklama gir.");return}state.dailyExpenses.push({id:crypto.randomUUID?.()||String(Date.now())+"-"+Math.random(),date:expenseDate.value,category:sec.querySelector("#expenseCategory").value,label,amount,montpellier:group.value==="mpl"});save();sec.querySelector("#expenseLabel").value="";sec.querySelector("#expenseAmount").value="";renderExpenseRows();updateTotals()};
 sec.querySelectorAll("[data-exp]").forEach(el=>el.oninput=()=>{state.expenses[el.dataset.exp]=el.value;save();updateTotals()});
 renderExpenseRows();
 if(edit)renderEditBar();

}
function renderActions(){
 const box=document.querySelector("#v6actions");if(!box)return;
 const required=D.bookings.filter(b=>!isCancelledTrain(b[0])&&state.reservations[b[0]].status!=="booked").sort((a,b)=>Number(b[0].endsWith("-replacement"))-Number(a[0].endsWith("-replacement")));
 const missingStays=D.stays.filter(s=>state.stays[s[0]].status!=="booked").length;
 const ronda=state.reservations["ronda-tour"];
 let html=ronda?.status!=="booked"?'<div class="v6action"><b>24 Aralık · Önerilen Ronda + Setenil</b><span>08:30 ALLinMALAGA · 87 € / 3 kişi · henüz alınmadı.</span><button type="button" class="v6action-link" id="rondaTourAction">Tur seçeneklerini aç</button></div>':'<div class="v6action v6done"><b>✓ Ronda turu alındı</b><span>24 Aralık · '+escapeHtml(ronda.time||"08:30")+' · 87 € / 3 kişi</span></div>';
 const unresolved=Object.keys(CANCELLED_TRAINS).filter(id=>state.reservations[id]?.status==="cancelled");
  const refundBox=document.getElementById("v6refund");
  if(refundBox){refundBox.hidden=!unresolved.length;refundBox.innerHTML=unresolved.length?'<div class="v6action"><b>OUIGO · 45 € iade takibi</b><span>İade talebi gönderildi; para henüz gelmedi. Yeni Renfe Regional 13020 bileti 08:14–09:48, 45,32 € olarak alındı.</span><a class="v6action-link" target="_blank" rel="noopener" href="https://ventas.ouigo.com/es-ES/after-sale/connection">OUIGO rezervasyon yönetimi ↗</a></div>':"";}
  const other=required.filter(b=>b[0]!=="ronda-tour");
 other.slice(0,3).forEach(b=>{const st=STATUS[state.reservations[b[0]].status]||STATUS.required;html+='<div class="v6action"><b>'+escapeHtml(b[1])+'</b><span>'+escapeHtml(b[2])+' · '+st[0]+'</span><button type="button" class="v6action-link" data-open-book="'+escapeHtml(b[0])+'">Rezervasyona git</button></div>'});
 if(missingStays)html+='<div class="v6action"><b>'+missingStays+' konaklama bekliyor</b><button type="button" class="v6action-link" data-jump="stays">Konaklamayı aç</button></div>';
 if(!required.length&&!missingStays)html+='<div class="v6action v6done"><b>✓ Ana rezervasyonlar tamam</b><span>Tatil saatlerini tekrar doğrula.</span></div>';
 box.innerHTML=html;
 const target=box.querySelector("#rondaTourAction");
 if(target)target.onclick=()=>{navigate("v61travel",{day:2});const options=dayTimeline.querySelector(".agenda-options");if(options)options.open=true;const recommended=dayTimeline.querySelector('[data-ti="ronda-setenil-792550"]')?.closest(".agenda-item");recommended?.scrollIntoView({block:"start",behavior:"instant"})};
}
function renderEditBar(){
 ["stays","book","v5realbudget"].forEach(id=>{const s=document.getElementById(id);if(!s)return;let old=s.querySelector(".v6bar");if(old)old.remove();let bar=document.createElement("div");bar.className="v6bar";bar.innerHTML='<b>'+(edit?"✎ Edit Mode açık":"Görüntüleme modu")+'</b><span>'+(edit?"Değişiklikler otomatik kaydedilir.":"Sağ üstteki ✎ Düzenle ile alanları aç.")+'</span>';s.insertBefore(bar,s.querySelector(".head")?.nextSibling||s.firstChild)});
}
const btn=document.getElementById("editToggle");
function setEdit(v){edit=v;document.body.classList.toggle("edit-on",edit);btn?.classList.toggle("on",edit);if(btn){btn.querySelector(".edit-label").textContent=edit?"Bitti":"Düzenle";btn.setAttribute("aria-label",edit?"Düzenlemeyi bitir":"Düzenleme modunu aç")}renderEditBar()}
if(btn)btn.onclick=()=>setEdit(!edit);
renderStays();renderBookings();renderBudget();renderActions();setEdit(false);


// Backup all canonical user data, including daily checkmarks and legacy meal history.
const migrations=["endulusAlcazarBooked20261230V1","endulusMplCampanileBookedV1","endulusMplCampanileBookedV2","endulusCordoba2Madrid1V1","endulusFinalBookedStaysV1","endulusAlhambraBooked1400V1","endulusOuigoMadridBookedV1","endulusAutoTrainBudgetV1","endulusCordobaSevillaBookedV1","endulusAlsaBookedV1","endulusAlsaPaidV1","endulusFlightBudgetV2","endulusOuigoCancelled20261215V1","endulusOuigoMadridExchange20261217V1","endulusRondaBooked20261220V1","endulusRenfeCordobaBooked20261220V1","endulusMezquitaBooked20261220V1"];
function validProgress(value){const out={};if(!plain(value))return out;for(const day of D.days){const v=value[day[0]];if(plain(v))out[day[0]]=Object.fromEntries(day[4].filter(item=>typeof v[item[7].id]==="boolean").map(item=>[item[7].id,v[item[7].id]]))}return out}
const ex=document.getElementById("v5export");if(ex)ex.onclick=()=>{save();const data={...state,travelDone,legacyMeals:readJSON("endulusMealsV1",[])};const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download="endulus-roadbook-v6-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)};
const im=document.getElementById("v5import");if(im)im.onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const d=JSON.parse(await file.text());if(!plain(d)||Number(d.version)<6||!plain(d.stays)||!plain(d.reservations)||!plain(d.expenses))throw Error("invalid");if(!confirm("Bu yedek cihazdaki mevcut rezervasyon, konaklama, bütçe, not ve varsa gün ilerlemesini değiştirecek. Devam edilsin mi?"))return;
 const imported=normalise(d);localStorage.setItem(KEY,JSON.stringify(imported));localStorage.setItem("endulusNotesV5",JSON.stringify(imported.notes));localStorage.removeItem("endulusChecks");localStorage.removeItem("endulusBudgetV5");if(Object.hasOwn(d,"travelDone"))localStorage.setItem(TRAVEL_KEY,JSON.stringify(validProgress(d.travelDone)));if(Array.isArray(d.legacyMeals))localStorage.setItem("endulusMealsV1",JSON.stringify(d.legacyMeals));migrations.forEach(k=>localStorage.setItem(k,"1"));location.reload();
 }catch(err){alert("Geçerli bir Roadbook v6 yedeği seç. Mevcut veriler korunuyor.")}finally{im.value=""}};
const reset=document.getElementById("v5reset");if(reset)reset.onclick=()=>{if(confirm("Bu cihazdaki Endülüs rezervasyon, konaklama, harcama, not ve günlük ilerleme verileri sıfırlansın mı? Üsküp arşivi etkilenmez.")){[KEY,TRAVEL_KEY,"endulusChecks","endulusBudgetV5","endulusNotesV5","endulusMealsV1",...migrations].forEach(k=>localStorage.removeItem(k));location.reload()}};
/* v6.1 Daily Travel Mode */
const TRIP_DATES=["2026-12-22","2026-12-23","2026-12-24","2026-12-25","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"];
/* Daily routes. Each walking link starts at the booked address for that part of the day. */
const DAY_HOTELS=[
 null,"Toulouse","Málaga","Málaga","Granada","Granada","Córdoba","Córdoba",
 "Sevilla","Sevilla","Madrid","Montpellier","Montpellier","Montpellier"
];
const DAY_WALKS={
 2:["Málaga","Alcazaba → Picasso → liman","Muelle Uno Málaga",["Alcazaba Málaga","Museo Picasso Málaga","Catedral de Málaga"]],
 4:["Granada","Darro → Ulu Camii → San Nicolás","Mirador de San Nicolás Granada",["Carrera del Darro Granada","Paseo de los Tristes Granada","Mezquita Mayor de Granada"]],
 5:["Granada","Alhambra girişi","Alhambra Generalife ticket office Granada",["Plaza Nueva Granada"]],
 6:["Córdoba","Judería → Roma Köprüsü","Puente Romano Córdoba",["Puerta de Almodóvar Córdoba","Calle Judíos Córdoba"]],
 7:["Córdoba","Mezquita → Judería","Calle Judíos Córdoba",["Mezquita-Catedral Córdoba","Puente Romano Córdoba"]],
 8:["Sevilla","Plaza de España → María Luisa","Parque de María Luisa Sevilla",["Plaza de España Sevilla"]],
 9:["Sevilla","Alcázar → Santa Cruz → Las Setas","Setas de Sevilla",["Puerta del León Sevilla","Puerta del Lagarto Catedral Sevilla","Jardines de Murillo Sevilla"]],
 10:["Madrid","Thyssen → Plaza Mayor","Plaza Mayor Madrid",["Museo Nacional Thyssen-Bornemisza Madrid","Plaza de Santa Ana Madrid","Puerta del Sol Madrid"]],
 11:["Madrid","Callao → La Latina","Plaza de la Cebada Madrid",["Plaza del Callao Madrid","Plaza de Oriente Madrid"]],
 12:["Montpellier","Comédie → Fabre → Peyrou","Promenade du Peyrou Montpellier",["Place de la Comédie Montpellier","Musée Fabre Montpellier","Cathédrale Saint-Pierre Montpellier"]],
 13:["Montpellier","Comédie (vakit varsa)","Place de la Comédie Montpellier"]
};
const stayMap=city=>{const v=state.stays[city],b=bookedStayData[city];return v?.area&&v.area!==b?.area?v.area+" "+city:D.hotels[city].map};
const DAY_TRANSFERS=()=>({
 1:[["Toulouse havalimanı → otel","Toulouse-Blagnac Airport",stayMap("Toulouse"),"driving"]],
 2:[
  ["Toulouse oteli → havalimanı",stayMap("Toulouse"),"Toulouse-Blagnac Airport","driving"],
  ["Málaga havalimanı → konaklama","Málaga Airport",stayMap("Málaga"),"transit"]
 ],
 3:[
  ["Málaga konaklama → tur buluşma noktası",stayMap("Málaga"),"Calle San Jacinto 1 Málaga","walking"]
 ],
 4:[
  ["Málaga konaklama → otogar",stayMap("Málaga"),"Estación de Autobuses de Málaga","walking"],
  ["Granada otogarı → Catedral · 33","Granada Estación de Autobuses","Gran Vía 1 Catedral Granada","transit"],
  ["Catedral → San Miguel Bajo · C31","Gran Vía 1 Catedral Granada","San Miguel Bajo Granada","transit"],
  ["San Miguel Bajo → konaklama","San Miguel Bajo Granada",stayMap("Granada"),"walking"],
  ["Granada otogarı → konaklama · taksi","Granada Estación de Autobuses",stayMap("Granada"),"driving"]
 ],
 5:[["Alhambra → Realejo → José Guerrero → ışık gösterisi","Puerta de la Justicia Alhambra Granada","Calle Ángel Ganivet Granada","walking",["Campo del Príncipe Granada","Centro José Guerrero Granada"]]],
 6:[
  ["Granada konaklama → otogar",stayMap("Granada"),"Granada Estación de Autobuses","driving"],
  ["Córdoba otogarı → konaklama","Estación de Autobuses de Córdoba",stayMap("Córdoba"),"walking"],
  ["Córdoba otogarı → Alcázar bahçeleri","Estación de Autobuses de Córdoba","Alcázar de los Reyes Cristianos Córdoba","walking"],
  ["Alcázar → C3A","Alcázar de los Reyes Cristianos Córdoba","Centro de Creación Contemporánea de Andalucía Córdoba","walking",["Puente Romano Córdoba"]]
 ],
 8:[
  ["Córdoba konaklama → Julio Anguita (Renfe biniş noktası teyit)",stayMap("Córdoba"),"Estación Córdoba Julio Anguita","walking"],
  ["Santa Justa → Sevilla Airbnb","Sevilla Santa Justa",stayMap("Sevilla"),"walking"],
  ["Santa Justa → Belockal (valiz)","Sevilla Santa Justa","Belockal Estación – Puerta Carmona, Avenida Menéndez Pelayo 65, Sevilla","walking"],
  ["Belockal → Sevilla Airbnb (valiz alımı)","Belockal Estación – Puerta Carmona, Avenida Menéndez Pelayo 65, Sevilla",stayMap("Sevilla"),"walking"],
  ["Airbnb → Triana → Torre del Oro",stayMap("Sevilla"),"Torre del Oro Sevilla","walking",["Mercado de Triana Sevilla","Puente de Isabel II Sevilla","Plaza de Toros de la Maestranza Sevilla"]]
 ],
 10:[
  ["Sevilla Airbnb → Santa Justa",stayMap("Sevilla"),"Sevilla Santa Justa","driving"],
  ["Atocha → Madrid konaklama","Madrid Puerta de Atocha",stayMap("Madrid"),"transit"]
 ],
 11:[
  ["Madrid konaklama → Barajas",stayMap("Madrid"),"Aeropuerto Adolfo Suárez Madrid-Barajas","transit"],
  ["Montpellier havalimanı → otel (taksi)","Aéroport Montpellier Méditerranée",stayMap("Montpellier"),"driving"]
 ],
 12:[["Saint-Pierre → botanik bahçesi → Peyrou","Cathédrale Saint-Pierre Montpellier","Promenade du Peyrou Montpellier","walking",["Jardin des Plantes Montpellier"]]],
 13:[
  ["Montpellier oteli → 620 durağı",stayMap("Montpellier"),"Place de l'Europe Montpellier","transit"],
  ["Montpellier oteli → havalimanı (taksi)",stayMap("Montpellier"),"Aéroport Montpellier Méditerranée","driving"]
 ]
});
const DAY_FOOD={
  2:[["Mesón Mariano","Chivo malagueño · alcachofas · balık"],["La Plancha Taberna","Izgara · tapas · İspanyol mutfağı"],["El Gastronauta","Tapas · Akdeniz · çağdaş İspanyol"],["Next Level Specialty Coffee","Kahvaltı · specialty coffee"]],
  3:[["El Lechuguita","Geleneksel küçük tapas"],["Casa María","Ev yapımı İspanyol · balık · et"],["Restaurante Tropicana","Çağdaş İspanyol · Akdeniz"],["Cafetería Churrería Alba","Kahvaltı · churros · café con leche"],["La Telera 1860","Setenil opsiyonel · yerel ürünler"]],
  4:[["Rosario Varela","Realejo · gastrobar"],["Bar FM","Balık · deniz ürünleri"],["Bar Oliver","Deniz ürünü · geleneksel tapas"],["Despiertoo Specialty Coffee","Kahvaltı · specialty coffee"]],
  5:[["Bar Ávila","Jamón asado · tapas"],["Rosario Varela","Realejo · gastrobar"],["Alhambra Churrería","Churros con chocolate"],["Despiertoo Specialty Coffee","Kahvaltı · specialty coffee"]],
  6:[["Taberna San Cristóbal","Salmorejo · berenjenas"],["Taberna Góngora","Geleneksel Córdoba mutfağı"],["Sociedad Plateros María Auxiliadora","Geleneksel · Montilla-Moriles"],["The Coffee Club","Kahvaltı · specialty coffee"]],
  7:[["Taberna Salinas","Salmorejo · flamenquín · rabo de toro"],["The Coffee Club","Kahvaltı · specialty coffee"],["Taberna San Cristóbal","Córdoba · geleneksel"],["Taberna Góngora","Córdoba · geleneksel"]],
  8:[["Las Golondrinas","Triana · solomillo · chipirones"],["Blanca Paloma","Triana · balık/deniz ürünü · tapas"],["Paradas 7","Kahvaltı · specialty coffee"]],
  9:[["Casa Moreno","Pringá · mojama · vermut/sherry"],["Blanca Paloma","Triana · deniz ürünü · tapas"],["Paradas 7","Kahvaltı · specialty coffee"]],
  10:[["La Sanabresa","Old-school local öğle yemeği"],["Casa Dani","Tortilla de patatas · menú del día"],["Bodega de la Ardosa","Tortilla · vermut · kroket"],["HanSo Café","Kahvaltı · specialty coffee"]],
  11:[["HanSo Café","Kahvaltı · specialty coffee"],["Bodega de la Ardosa","Tortilla · vermut · kroket"],["Bodegas Alfaro","Lavapiés · vermut/tapas"]],
  12:[["Campanile kahvaltısı","Rezervasyona dahil · güne otelde başla"],["Bonobo","İstersen sonradan kahve/brunch alternatifi"],["Ripailles","Öğle/akşam · Fransız bistro"],["Bistrot Sainte Anne","Écusson · bistro"]],
  13:[["Campanile kahvaltısı","Rezervasyona dahil · check-out öncesi"],["Bonobo","Yalnız ekstra kahve istersen"]]
};
const travelKey=TRAVEL_KEY;
let travelDone=validProgress(readJSON(TRAVEL_KEY,{}));
// The service worker can load this script alongside an older cached itinerary.
D.days.forEach(day=>day[4].forEach((item,index)=>{item[7]??={id:index}}));

const externalLink=(url,label,classes="ticketlink")=>
  '<a class="'+classes+'" href="'+escapeHtml(url)+'" target="_blank" rel="noopener">'+escapeHtml(label)+'</a>';

function travelDir(origin,destination,mode,waypoints){
 const params=new URLSearchParams({api:"1",origin,destination,travelmode:mode});
 if(waypoints?.length)params.set("waypoints",waypoints.join("|"));
 return "https://www.google.com/maps/dir/?"+params;
}

function dayRoutes(day){
 const walk=DAY_WALKS[day];
 const primary=walk?externalLink(travelDir(stayMap(walk[0]),walk[2],"walking",walk[3]),"Yürü · "+walk[1],"primary"):"";
 const transfers=(DAY_TRANSFERS()[day]||[]).map(([label,from,to,mode,via])=>
  externalLink(travelDir(from,to,mode,via),label,""));
 const stations=day===4?externalLink("https://maps.app.goo.gl/qmnKsqrgVzyhbhHQ8","Granada otogarı · Maps"):day===6?externalLink("https://maps.app.goo.gl/qmnKsqrgVzyhbhHQ8","Granada otogarı · Maps")+externalLink("https://maps.app.goo.gl/t8Rhb6RvSY2EJ2su7","Córdoba otogarı · Maps"):"";
 return '<div class="v61travelactions">'+primary+transfers.join("")+stations+'</div>';
}

function dayLodging(day){
 const city=DAY_HOTELS[day],hotel=D.hotels[city],v=state.stays[city],b=bookedStayData[city];
 const label=day===3?"Ronda çıkış noktası":day===11?"Gece varışındaki konaklama":"Konaklama";
 return '<div class="day-lodging"><strong>'+label+'</strong><span>'+escapeHtml(v?.area!==b?.area?v?.area||hotel.location:hotel.location)+'</span>'+
  externalLink(maps(stayMap(city)),v?.name||hotel.name)+'</div>'+luggageCard(({2:"Málaga",4:"Granada",6:"Córdoba",8:"Sevilla",10:"Madrid",11:"Madrid"})[day]);
}

function itemDetails(day,item){
 const options=item[7];
 const name=(options.storyName||item[1]).replace(/ · BOOKED$/,"");
 const videoName=day===6&&name==="Judería + Puente Romano"?"Judería düşünce & tarih yürüyüşü":name;
 const legacy=sevillaStory(day,name)+sevillaVideoFood(day,name)+tourVideoNotes(day,videoName);
 const detail=options.detail?'<p>'+escapeHtml(options.detail)+'</p>':"";
 const story=options.story?'<p>'+escapeHtml(options.story)+'</p>':"";
 const references=(options.references||[]).map(([label,url])=>externalLink(url,label));
 if(options.source&&options.source!==item[6])references.unshift(externalLink(options.source,"Resmî kaynak"));
 if(!legacy&&!detail&&!story&&!references.length)return "";
 return '<details class="item-details"><summary>Detaylar ve notlar</summary><div class="detail-content">'+
  detail+story+legacy+(references.length?'<div class="item-links">'+references.join("")+'</div>':"")+'</div></details>';
}

function renderDayItem(day,item,done,isTravel){
 const [time,fullName,rawBrief,tag,price,,link,options]=item;
 const id=({3:{"ronda-setenil-792550":"ronda-tour"},7:{0:"mezquita"},9:{1:"cathedral",5:"setas"},10:{thyssen:"thyssen"}}[day]||{})[options.id];
 const booked=id&&state.reservations[id]?.status==="booked";
 const brief=(booked?(state.reservations[id]?.time?"Bilet alındı · "+state.reservations[id].time:"Bilet alındı.") : rawBrief)+(booked&&options.meeting?" · "+options.meeting:"");
 const name=fullName.replace(/ · BOOKED$/,"");
 const mapLink=options.mapUrl?externalLink(options.mapUrl,options.mapLabel||"Buluşma noktası · Maps"):options.map?externalLink(maps(options.map),"Harita"):"";
 const officialLink=link?externalLink(link,tag.startsWith("Tur")?"Tur bağlantısı":tag==="Rezervasyon"?"Bilet bağlantısı":"Ziyaret bağlantısı"):"";
 const meta=[booked||tag.includes("BOOKED")?"Rezerveli":"",price!=null?money(price)+" / kişi":""].filter(Boolean);
 const details=itemDetails(day,item);
 const links=mapLink||officialLink?'<div class="item-links">'+mapLink+officialLink+'</div>':"";
 const badge=meta.length?'<div class="item-meta">'+escapeHtml(meta.join(" · "))+'</div>':"";
 const body='<div class="item-body"><h4>'+escapeHtml(name)+'</h4><p class="note">'+escapeHtml(brief)+'</p>'+badge+links+details+'</div>';
 const isDone=Boolean(done?.[options.id]);
 const check=isTravel?'<button type="button" class="v61check" data-ti="'+escapeHtml(options.id)+
  '" aria-label="'+escapeHtml(name)+' tamamlandı" aria-pressed="'+isDone+'">'+(isDone?"✓":"")+'</button>':"";
 return '<article class="agenda-item'+(isTravel?' v61item'+(isDone?' done':''):'')+'"><div class="time">'+
  escapeHtml(time)+'</div>'+check+body+'</article>';
}

function renderAgenda(day,done){
 const isTravel=done!==undefined;
 const items=day[4];
 const main=items.filter(x=>!x[7].optional);
 const optional=items.filter(x=>x[7].optional);
 const renderItems=rows=>rows.map(item=>renderDayItem(day[0],item,done,isTravel)).join("");
 const food=DAY_FOOD[day[0]];
 const foodDetails=food?'<div class="day-food">'+food.map(([name,description])=>
  '<p>'+externalLink(maps(name+" "+(day[0]===3&&name==="La Telera 1860"?"Setenil":day[2].split(" → ").pop())),name)+
  ' · '+escapeHtml(description)+'</p>').join("")+'</div>':"";
 return renderItems(main)+
  (optional.length?'<details class="agenda-options"><summary>İsteğe bağlı duraklar · '+optional.length+'</summary>'+renderItems(optional)+'</details>':"")+
  (foodDetails?'<details class="agenda-options"><summary>Yemek ve kahve seçenekleri</summary>'+foodDetails+'</details>':"")+
  (!isTravel&&SHOP_CITIES.includes(day[2].split(" → ").pop())?'<button class="ctl shop-day-link" type="button" data-v5go="v5shopping" data-city="'+escapeHtml(day[2].split(" → ").pop())+'">🛍️ Alışveriş önerilerini aç</button>':"");
}

function renderPlan(){
 const filters=document.querySelector("#filters");
 const days=document.querySelector("#days");
 const cityNames=["Tümü",...new Set(D.days.flatMap(d=>d[2].split(" → ")))];
 filters.replaceChildren();
 cityNames.forEach((city,i)=>{
  const button=document.createElement("button");
  button.type="button";
  button.className="plan-filter"+(i===0?" on":"");
  button.setAttribute("aria-pressed",String(i===0));
  button.textContent=city;
  button.onclick=()=>{
   filters.querySelectorAll("button").forEach(b=>{
    b.classList.toggle("on",b===button);
    b.setAttribute("aria-pressed",String(b===button));
   });
   days.querySelectorAll(".day").forEach(d=>d.hidden=city!=="Tümü"&&!d.dataset.city.split(" → ").includes(city));
    const visible=[...days.querySelectorAll(".day:not([hidden])")];if(city!=="Tümü"&&!visible.some(d=>d.open)&&visible[0])visible[0].open=true;syncExpand();
  };
  filters.appendChild(button);
 });
 days.innerHTML=D.days.map((day,i)=>'<details class="day" data-city="'+escapeHtml(day[2])+'"'+(i===0?" open":"")+
  '><summary><div class="dt"><div class="num">'+day[0]+'</div><div><h3>'+escapeHtml(day[2])+
  '</h3><div class="date">'+escapeHtml(day[1])+' · '+escapeHtml(day[3])+'</div></div></div><b aria-hidden="true">⌄</b></summary>'+
  '<div class="timeline"><button type="button" class="action primary open-day" data-open-day="'+i+'">Bu günü aç</button>'+weatherSlot(i)+dayLodging(day[0])+dayRoutes(day[0])+renderAgenda(day)+'</div></details>').join("");
 const expand=document.querySelector("#expand");
 function syncExpand(){const visible=[...days.querySelectorAll(".day:not([hidden])")];expand.textContent=visible.length&&visible.every(d=>d.open)?"Tümünü kapat":"Tümünü aç";updateTripWeather()}
 days.ontoggle=syncExpand;days.removeEventListener("toggle",days._syncExpand,true);days._syncExpand=syncExpand;days.addEventListener("toggle",syncExpand,true);
 expand.onclick=()=>{
  const visible=[...days.querySelectorAll(".day:not([hidden])")];
  const open=visible.some(d=>!d.open);
  visible.forEach(d=>d.open=open);
  expand.textContent=open?"Tümünü kapat":"Tümünü aç";
 };
}

function renderQuestions(){
 const box=document.getElementById("questions");
 const active=Object.entries(state.questionDone).filter(([,done])=>done).length;
 box.innerHTML='<p class="muted">'+active+'/'+D.questions.length+' kontrol tamamlandı. Bunlar kişisel kontrol işaretleridir.</p>'+D.questions.map(([title,desc],i)=>{
  const done=Boolean(state.questionDone[title]);let day=D.days.findIndex(d=>title.includes(d[1].split(" · ")[0]));return '<article class="question '+(done?"is-done":"")+'"><div class="question-top"><button type="button" class="v61check" data-question="'+i+'" aria-pressed="'+done+'" aria-label="Kontrol tamamlandı: '+escapeHtml(title)+'">'+(done?"✓":"")+'</button><div><b class="q-title">'+escapeHtml(title)+'</b><span class="muted">'+escapeHtml(desc)+'</span>'+(day>=0?'<button type="button" class="ctl" data-open-day="'+day+'">Günlük plana git</button>':"")+'</div></div></article>'}).join("");
 box.querySelectorAll("[data-question]").forEach(b=>b.onclick=()=>{const title=D.questions[Number(b.dataset.question)][0];state.questionDone[title]=!state.questionDone[title];save();renderQuestions()});
}
function renderNotes(){
 const notes=document.querySelector("#v5noteslist");
 notes.innerHTML=D.days.map(d=>'<div class="v5panel"><b>Gün '+d[0]+' · '+escapeHtml(d[2])+'</b>'+
  dayRoutes(d[0])+'<textarea data-d="'+d[0]+'" aria-label="Gün '+d[0]+' notu" placeholder="Not ekle…"></textarea></div>').join("");
 notes.querySelectorAll("textarea").forEach(t=>{
  t.value=state.notes?.[t.dataset.d]||"";
  t.oninput=()=>{
   state.notes=state.notes||{};
   state.notes[t.dataset.d]=t.value;
   save();
  };
 });
}

const daySelect=document.getElementById("v61dayselect");
const dayHero=document.getElementById("v61dayhero");
const dayTimeline=document.getElementById("v61timeline");
const dayActions=document.getElementById("v61travelactions");
const previousDay=document.getElementById("v61prev");
const nextDay=document.getElementById("v61next");
const tripDate=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date());
const today=tripDate();
// Weather uses the itinerary, not device geolocation. Fetch the selected day's forecast.
const WEATHER_CITIES={
 "Toulouse":[43.6047,1.4442],"Málaga":[36.7213,-4.4214],"Ronda":[36.7462,-5.1612],
 "Setenil":[36.8637,-5.1818],"Granada":[37.1773,-3.5986],"Córdoba":[37.8882,-4.7794],
 "Sevilla":[37.3891,-5.9845],"Madrid":[40.4168,-3.7038],"Montpellier":[43.6108,3.8767]
};
function weatherCities(index){
 const day=D.days[index];if(!day)return [];
 if(day[0]===3)return ["Ronda","Setenil"];
 if(day[0]===11)return ["Madrid","Montpellier"];
 return [day[2].split(" → ").pop()].filter(city=>Object.hasOwn(WEATHER_CITIES,city));
}
function weatherSlot(index){return '<div class="trip-weather" data-weather-day="'+index+'" hidden aria-live="polite"></div>'}
function weatherCondition(code){
 if(code===0||code===1)return ["☀️","Güneşli"];
 if(code===2)return ["🌤️","Parçalı bulutlu"];
 if(code===3)return ["☁️","Bulutlu"];
 if(code===45||code===48)return ["🌫️","Sisli"];
 if(code>=51&&code<=57)return ["🌦️","Çisenti"];
 if(code>=61&&code<=67||code>=80&&code<=82)return ["🌧️","Yağışlı"];
 if(code>=71&&code<=77||code===85||code===86)return ["❄️","Karlı"];
 if(code>=95&&code<=99)return ["⛈️","Gök gürültülü"];
 return ["🌡️","Hava durumu"];
}
const weatherCache=new Map();
const weatherTTL=15*60*1000;
const weatherNumber=value=>typeof value==="number"&&Number.isFinite(value)?Math.round(value):null;
async function getTripWeather(city,date){
 const key=tripDate()+"|"+city,previous=weatherCache.get(key);
 let entry=previous;
 if(!entry||Date.now()-entry.at>=entry.ttl){
  entry={at:Date.now(),ttl:weatherTTL};
  entry.promise=(async()=>{
   try{
    const [latitude,longitude]=WEATHER_CITIES[city];
    const params=new URLSearchParams({latitude,longitude,current:"temperature_2m,weather_code",daily:"weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",timezone:"auto",forecast_days:"16"});
    const response=await fetch("https://api.open-meteo.com/v1/forecast?"+params,{signal:AbortSignal.timeout(10000),cache:"no-store"});
    if(!response.ok)throw Error("weather unavailable");
    const result=await response.json();
    if(!Array.isArray(result.daily?.time))throw Error("weather data missing");
    return result;
   }catch(error){entry.at=Date.now();entry.ttl=2*60*1000;return null}
  })();
  weatherCache.set(key,entry);
 }
 const result=await entry.promise;
 if(!result)return {unavailable:true};
 const {daily,current}=result,i=daily.time.indexOf(date);
 if(i<0)return {outside:true};
 const min=weatherNumber(daily.temperature_2m_min?.[i]),max=weatherNumber(daily.temperature_2m_max?.[i]);
 if(min===null&&max===null)return {unavailable:true};
 const live=date===tripDate()&&current?.time?.slice(0,10)===date&&weatherNumber(current.temperature_2m)!==null;
 return {temp:live?weatherNumber(current.temperature_2m):null,code:daily.weather_code?.[i],currentCode:live?current.weather_code:null,min,max,rain:weatherNumber(daily.precipitation_probability_max?.[i]),time:live?current.time.slice(11,16):null};
}
let weatherPaint=0;
async function updateTripWeather(){
 const paint=++weatherPaint,now=tripDate();
 const slots=[...document.querySelectorAll("[data-weather-day]")];
 const active=slots.filter(slot=>{
  const date=TRIP_DATES[Number(slot.dataset.weatherDay)];
  if(!date||date<now)return false;
  if(currentView==="v61travel")return Boolean(slot.closest("#v61travel"));
  if(currentView==="plan"){const card=slot.closest("details.day");return Boolean(card?.open&&!card.hidden)}
  return false;
 });
 slots.filter(slot=>!active.includes(slot)).forEach(slot=>{slot.hidden=true;slot.innerHTML=""});
 await Promise.all(active.map(async slot=>{
  const index=Number(slot.dataset.weatherDay),date=TRIP_DATES[index],cities=weatherCities(index);
  if(!cities.length)return;
  slot.hidden=false;if(!slot.innerHTML)slot.textContent="Hava tahmini yükleniyor…";
  const values=await Promise.all(cities.map(city=>getTripWeather(city,date)));
  if(paint!==weatherPaint||now!==tripDate()||!slot.isConnected)return;
  const rows=cities.map((city,i)=>{
   const w=values[i];
   if(w.outside)return '<div class="trip-weather-row"><b>'+escapeHtml(city)+'</b><span>Bu tarih için tahmin henüz yok.</span></div>';
   if(w.unavailable)return '<div class="trip-weather-row"><b>'+escapeHtml(city)+'</b><span>Şu an hava durumu alınamadı.</span></div>';
   const [icon,description]=weatherCondition(w.code);
   const range=w.min!==null&&w.max!==null?w.min+'° / '+w.max+'°C':(w.max??w.min)+'°C';
   const rain=w.rain!==null?'Yağış ihtimali %'+w.rain:"";
   const live=w.temp!==null?'<small class="trip-weather-time">Şu an '+w.temp+'°C · '+escapeHtml(weatherCondition(w.currentCode).join(" "))+' · '+escapeHtml(w.time)+'</small>':"";
   return '<div class="trip-weather-row"><div><b>'+escapeHtml(city)+'</b><span>'+icon+' '+description+'</span></div><div class="trip-weather-reading"><strong>'+range+'</strong><small>'+escapeHtml(rain)+'</small></div>'+live+'</div>';
  }).join("");
  const distant=(Date.parse(date)-Date.parse(now))/86400000>=7;
  const note=distant?'<small class="trip-weather-time">Uzun vadeli tahmin · değişebilir.</small>':"";
  const html='<div class="trip-weather-label">'+(date===now?"Bugünün hava durumu":"Günün hava tahmini")+' <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>'+rows+note;
  if(slot.innerHTML!==html)slot.innerHTML=html;
 }));
}

const todayIndex=TRIP_DATES.indexOf(today);
let activeDay=todayIndex>=0?todayIndex:today<TRIP_DATES[0]?0:TRIP_DATES.length-1;
let currentView="v5home";
let hideCompleted=false;

function travelProgress(day,done){
 const items=day[4].filter(x=>!x[7].optional);
 const count=items.filter(x=>done[x[7].id]).length;
 dayHero.querySelector(".day-progress-text").textContent=count+"/"+items.length+" tamamlandı";
 dayHero.querySelector(".v61progress i").style.width=Math.round(count/Math.max(1,items.length)*100)+"%";
 const next=items.find(x=>!done[x[7].id]);const target=dayHero.querySelector("#nextStop");
 if(target){target.innerHTML=next?'<span>Sıradaki tamamlanmamış</span><b>'+escapeHtml(next[0])+' · '+escapeHtml(next[1])+'</b><button type="button" class="ctl" id="jumpNext">Durağa git</button>':'<b>✓ Ana plan tamamlandı</b><span>İsteğe bağlı duraklara göz atabilirsin.</span>';const b=target.querySelector("#jumpNext");if(b)b.onclick=()=>{const row=[...dayTimeline.querySelectorAll("[data-ti]")].find(e=>e.dataset.ti===String(next[7].id));row?.closest(".agenda-item")?.scrollIntoView({block:"start",behavior:"instant"})}}
}

function renderTravel(){
 const day=D.days[activeDay];
 const done=travelDone[day[0]]||{};
 daySelect.value=String(activeDay);
 dayHero.innerHTML='<div class="v61dayhero"><div class="ey">'+escapeHtml(day[1])+'</div><h3>'+escapeHtml(day[2])+
  '</h3><p>'+escapeHtml(day[3])+'</p>'+weatherSlot(activeDay)+'<div class="v61progress" aria-hidden="true"><i></i></div>'+
  '<p class="day-progress-text" aria-live="polite"></p><div id="nextStop" class="next-stop"></div></div>';
 dayActions.innerHTML=dayLodging(day[0])+dayRoutes(day[0]);
 const city=day[2].split(" → ").pop(),stay=DAY_HOTELS[day[0]];
 document.getElementById("dayQuick").innerHTML=[
  ["v5transport","🚆 Ulaşım",city],["v5food","🍴 Yemek",city],...(SHOP_CITIES.includes(city)?[["v5shopping","🛍️ Alışveriş",city]]:[]),["stays","🛏 Konaklama",stay],["book","🎟 Biletler",""],["v5realbudget","＋ Harcama",""],["v5notes","✎ Gün notu",""]
 ].map(([v,label,c])=>'<button type="button" data-dayquick="'+v+'" data-city="'+escapeHtml(c)+'">'+label+'</button>').join("");
 document.getElementById("todayBtn").disabled=todayIndex<0;document.getElementById("dayLogistics").open=false;
 document.getElementById("hideDone").setAttribute("aria-pressed",String(hideCompleted));
 dayTimeline.classList.toggle("hide-completed",hideCompleted);
 dayTimeline.innerHTML=renderAgenda(day,done);
 travelProgress(day,done);
 previousDay.disabled=activeDay===0;
 nextDay.disabled=activeDay===D.days.length-1;
 updateTripWeather();
}

function renderToday(){
 const box=document.getElementById("v5travel");if(!box)return;
 const ix=todayIndex>=0?todayIndex:today<TRIP_DATES[0]?0:TRIP_DATES.length-1,day=D.days[ix];
 const label=todayIndex>=0?"BUGÜN":today<TRIP_DATES[0]?"İLK GÜN":"SON GÜN";
 box.innerHTML='<div class="home-day-card"><div><div class="ey">'+label+' · '+escapeHtml(day[1])+'</div><h3>'+escapeHtml(day[2])+'</h3><p>'+escapeHtml(day[3])+'</p></div><button class="action primary" type="button" data-open-day="'+ix+'">Günlük planı aç</button></div>';
}

dayTimeline.addEventListener("click",event=>{
 const button=event.target.closest("[data-ti]");
 if(!button)return;
 const day=D.days[activeDay];
 const done=travelDone[day[0]]||={};
 const id=button.dataset.ti;
 done[id]=!done[id];
 localStorage.setItem(travelKey,JSON.stringify(travelDone));
 button.setAttribute("aria-pressed",String(done[id]));
 button.textContent=done[id]?"✓":"";
 button.closest(".agenda-item").classList.toggle("done",done[id]);
 travelProgress(day,done);
});

daySelect.innerHTML=D.days.map((d,i)=>'<option value="'+i+'">'+escapeHtml(d[1].split(" · ")[0]+" · "+d[2])+'</option>').join("");
const hashes={v5home:"home",v61travel:"travel",plan:"plan",v5mapview:"map",cities:"cities",v5transport:"transport",stays:"stays",v5food:"food",v5shopping:"shopping",book:"book",v5realbudget:"budget",v5notes:"notes",todo:"todo",flights:"flights",budget:"estimates"};
const viewByHash=Object.fromEntries(Object.entries(hashes).map(([k,v])=>[v,k]));
const more=document.getElementById("moreMenu"),moreButton=document.getElementById("moreNav");
function closeMore(focus=false){more.hidden=true;moreButton.setAttribute("aria-expanded","false");if(focus)moreButton.focus()}
function openMore(){more.hidden=false;moreButton.setAttribute("aria-expanded","true");document.getElementById("closeMore").focus()}
moreButton.onclick=()=>more.hidden?openMore():closeMore(true);
document.getElementById("closeMore").onclick=()=>closeMore(true);
more.addEventListener("click",e=>{if(e.target===more)closeMore(true)});
more.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();closeMore(true)}else if(e.key==="Tab"){const nodes=[...more.querySelectorAll("button,a")];if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus()}}});
function urlFor(view){return "#"+hashes[view]+(view==="v61travel"?"/"+TRIP_DATES[activeDay]:"")}
function selectDay(index,replaceHash=true){if(!Number.isInteger(index)||index<0||index>=TRIP_DATES.length)return;activeDay=index;renderTravel();if(currentView==="v61travel"){document.getElementById("appbar-context").textContent=D.days[activeDay][1].split(" · ")[0]+" · "+D.days[activeDay][2];if(replaceHash){history.replaceState(null,"",urlFor("v61travel"));window.scrollTo({top:0,behavior:"instant"})}}}
function navigate(view,opts={}){
 if(!Object.hasOwn(hashes,view))view="v5home";
 closeMore();if(opts.day!==undefined)selectDay(opts.day,false);
 currentView=view;document.body.dataset.view=view;
 updateTripWeather();
 document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id===view));
 document.querySelectorAll(".tabs [data-v]").forEach(b=>{const is=b.dataset.v===view;b.classList.toggle("on",is);if(is)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 moreButton.classList.toggle("on",!document.querySelector('.tabs [data-primary][data-v="'+view+'"]'));
 document.getElementById("appbar-context").textContent=view==="v61travel"?D.days[activeDay][1].split(" · ")[0]+" · "+D.days[activeDay][2]:"22 Ara – 3 Oca · 2026/27";
 if(!opts.fromHash&&location.hash!==urlFor(view))history.pushState(null,"",urlFor(view));
 if(view==="book"&&opts.dayBookings){bookingDate=D.days[activeDay][1].split(" · ")[0].replace("Aralık","Ara").replace("Ocak","Oca");bookingFilter=D.bookings.some(b=>b[2].startsWith(bookingDate))?"day":"all";renderBookings()}
 if(view==="v5mapview")setTimeout(()=>window.endulusMapInit?.(),35);
 if(opts.city){
  if(view==="v5food")window.endulusFoodCity?.(opts.city);
  if(view==="v5shopping")window.endulusShoppingCity?.(opts.city);
  if(view==="v5transport"){window.endulusTransitCity?.(opts.city);window.endulusTransportDate?.(D.days[activeDay][1].split(" · ")[0].replace("Aralık","Ara").replace("Ocak","Oca"))}
  if(view==="stays"&&D.stays.some(s=>s[0]===opts.city)){stayCity=opts.city;renderStays();renderEditBar()}
 }
 if(view==="v5notes"&&opts.dayNote)document.querySelector('#v5noteslist [data-d="'+D.days[activeDay][0]+'"]')?.closest(".v5panel")?.scrollIntoView({block:"start",behavior:"instant"});
 else if(view==="v5realbudget"&&opts.expense){const date=document.getElementById("expenseDate");date.value=TRIP_DATES[activeDay];date.dispatchEvent(new Event("change"));document.getElementById("expenseLog")?.scrollIntoView({block:"start",behavior:"instant"})}
 else window.scrollTo({top:0,behavior:"instant"});
}
document.querySelector(".skip-link")?.addEventListener("click",e=>{e.preventDefault();document.getElementById("mainContent").focus();document.getElementById("mainContent").scrollIntoView({block:"start",behavior:"instant"})});
document.addEventListener("click",e=>{
 const nav=e.target.closest(".tabs [data-v],[data-v5go],[data-jump],[data-open-day],[data-dayquick],[data-open-book],[data-mapday]");
 if(!nav)return;
 if(nav.hasAttribute("data-open-day"))navigate("v61travel",{day:Number(nav.dataset.openDay)});
 else if(nav.hasAttribute("data-mapday")){const i=D.days.findIndex(d=>d[2].split(" → ").includes(nav.dataset.mapday));if(i>=0)navigate("v61travel",{day:i})}
 else if(nav.hasAttribute("data-open-book")){bookingFilter="all";renderBookings();navigate("book");document.querySelector('[data-bookid="'+nav.dataset.openBook+'"]')?.scrollIntoView({block:"start",behavior:"instant"})}
 else if(nav.hasAttribute("data-dayquick"))navigate(nav.dataset.dayquick,{city:nav.dataset.city,dayNote:nav.dataset.dayquick==="v5notes",expense:nav.dataset.dayquick==="v5realbudget",dayBookings:nav.dataset.dayquick==="book"});
 else navigate(nav.dataset.v||nav.dataset.v5go||nav.dataset.jump,{city:nav.dataset.city});
});
daySelect.onchange=()=>selectDay(Number(daySelect.value));
previousDay.onclick=()=>selectDay(activeDay-1);
nextDay.onclick=()=>selectDay(activeDay+1);
document.getElementById("todayBtn").onclick=()=>{if(todayIndex>=0)selectDay(todayIndex)};
document.getElementById("hideDone").onclick=()=>{hideCompleted=!hideCompleted;dayTimeline.classList.toggle("hide-completed",hideCompleted);const b=document.getElementById("hideDone");b.textContent=hideCompleted?"Bitenleri göster":"Bitenleri gizle";b.setAttribute("aria-pressed",String(hideCompleted))};
function routeHash(initial=false){const [name,date]=location.hash.slice(1).split("/");const view=viewByHash[name]||(initial&&todayIndex>=0?"v61travel":"v5home");const day=TRIP_DATES.indexOf(date);navigate(view,{fromHash:true,day:day>=0?day:undefined});}
window.addEventListener("popstate",()=>routeHash());window.addEventListener("hashchange",()=>routeHash());
renderPlan();renderNotes();renderQuestions();renderTravel();renderToday();routeHash(true);
setInterval(updateTripWeather,60*1000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateTripWeather()});
window.addEventListener("online",updateTripWeather);
function onlineState(){const on=navigator.onLine;const el=document.getElementById("global-online");if(el){el.textContent=on?"Çevrimiçi":"Çevrimdışı";el.classList.toggle("offline",!on)}}
window.addEventListener("online",onlineState);window.addEventListener("offline",onlineState);onlineState();
if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true)document.body.classList.add("pwa-standalone");

save();
window.ENDULUS_APP_READY=true;
})();

