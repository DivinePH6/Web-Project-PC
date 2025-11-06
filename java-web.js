/* ========= Mobile sidebar toggle ========= */
const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("overlay");
const toggle = document.getElementById("toggleSidebar");

function openSidebar(){ sidebar.classList.add("open"); overlay.classList.add("show"); }
function closeSidebar(){ sidebar.classList.remove("open"); overlay.classList.remove("show"); }

toggle?.addEventListener("click", ()=> sidebar.classList.contains("open") ? closeSidebar() : openSidebar());
overlay?.addEventListener("click", closeSidebar);

/* ========= Calendar (vanilla JS) ========= */
const calEl = document.getElementById("calendar");
const calLabel = document.getElementById("calLabel");
const calPrev = document.getElementById("calPrev");
const calNext = document.getElementById("calNext");

let viewDate = new Date();
viewDate.setDate(1);

const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function renderCalendar(){
  if(!calEl) return;
  calEl.innerHTML = "";

  // Header row (days of week)
  DOW.forEach(d=>{
    const h = document.createElement("div");
    h.className = "dow";
    h.textContent = d;
    calEl.appendChild(h);
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth(); // 0-11
  calLabel.textContent = viewDate.toLocaleString("default", { month: "long", year: "numeric" });

  const firstDayIdx = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Empty cells before the 1st
  for(let i=0;i<firstDayIdx;i++){
    const empty = document.createElement("div");
    empty.className = "day";
    empty.style.visibility = "hidden";
    calEl.appendChild(empty);
  }

  const today = new Date();
  for(let d=1; d<=daysInMonth; d++){
    const cell = document.createElement("div");
    cell.className = "day";
    cell.textContent = d;

    // Mark "today"
    if(d === today.getDate() && month === today.getMonth() && year === today.getFullYear()){
      cell.classList.add("today");
    }

    // Demo: add a dot for a few days (pretend appointments)
    if([3,7,12,17,21,27].includes(d)){
      const dot = document.createElement("span");
      dot.className = "dot";
      cell.appendChild(dot);
    }

    calEl.appendChild(cell);
  }
}
calPrev?.addEventListener("click", ()=>{ viewDate.setMonth(viewDate.getMonth()-1); renderCalendar(); });
calNext?.addEventListener("click", ()=>{ viewDate.setMonth(viewDate.getMonth()+1); renderCalendar(); });
renderCalendar();

/* ========= Available Midwives slider =========
src="./ASSIGMNET LAB/geo.jpg.jpg" */
const mwTrack = document.getElementById("mwTrack");
const mwPrev = document.getElementById("mwPrev");
const mwNext = document.getElementById("mwNext");

const MIDWIVES = [
  { name:"Geo Ladica", exp:"8 yrs", patients:2598, reviews:1537, img:"./ASSIGMNET LAB/geo.jpg.jpg" },
  { name:"Geo Ladica", exp:"6 yrs", patients:1820, reviews:998, img:"./ASSIGMNET LAB/geo.jpg.jpg" },
  { name:"Geo Ladica.", exp:"5 yrs", patients:1650, reviews:820, img:"./ASSIGMNET LAB/geo.jpg.jpg" },
  { name:"Geo Ladica", exp:"7 yrs", patients:2122, reviews:1203, img:"./ASSIGMNET LAB/geo.jpg.jpg" },
  { name:"Geo Ladica", exp:"4 yrs", patients:1330, reviews:702, img:"./ASSIGMNET LAB/geo.jpg.jpg" }
];

function mwCard(mw){
  return `
  <div class="mw-card">
    <div class="mw-top">
      <img src="${mw.img}" alt="${mw.name}"/>
      <div>
        <div class="mw-name">${mw.name}</div>
        <div class="mw-meta">Experience: ${mw.exp}</div>
      </div>
    </div>
    <div class="mw-meta">Patients: <b>${mw.patients.toLocaleString()}</b></div>
    <div class="mw-meta">Reviews: <b>${mw.reviews.toLocaleString()}</b></div>
  </div>`;
}

if(mwTrack){
  mwTrack.innerHTML = MIDWIVES.map(mwCard).join("");
  let index = 0;

  function updateMW(){
    const cardW = 252; ==
    mwTrack.style.transform = `translateX(${-index * cardW}px)`;
  }
  mwPrev?.addEventListener("click", ()=>{
    index = Math.max(0, index - 1);
    updateMW();
  });
  mwNext?.addEventListener("click", ()=>{
    const maxIndex = Math.max(0, MIDWIVES.length - 1);
    index = Math.min(maxIndex, index + 1);
    updateMW();
  });
}




/* ========= Tables (Appointment Request & Recent Patients) ========= */
const APPOINTMENTS = [
  { name:"Andrea Torres", phone:"0906-123-7890", date:"2025-01-10", status:"Pending" },
  { name:"Jasmine Perez", phone:"0917-456-7788", date:"2025-01-11", status:"Approved" },
  { name:"Louise Garcia", phone:"0999-887-7766", date:"2025-01-12", status:"Pending" },
  { name:"Cherry Anne", phone:"0918-334-1212", date:"2025-01-12", status:"Declined" },
];

const RECENTS = [
  { name:"Beatrice D.", admission:"2025-01-08", case:"Normal Delivery", los:"2d" },
  { name:"Carla R.", admission:"2025-01-07", case:"Cesarean Section", los:"4d" },
  { name:"Mae S.", admission:"2025-01-06", case:"Preeclampsia", los:"5d" },
  { name:"Nora V.", admission:"2025-01-05", case:"Normal Delivery", los:"2d" },
];

function renderTable(rows, el, mapRow){
  const target = document.getElementById(el);
  if(!target) return;
  target.innerHTML = rows.map(mapRow).join("");
}

renderTable(APPOINTMENTS, "apptBody", r => `
  <tr>
    <td>${r.name}</td>
    <td>${r.phone}</td>
    <td>${r.date}</td>
    <td>
      <span class="badge ${r.status==='Declined' ? 'badge--danger' : ''}">
        ${r.status}
      </span>
    </td>
  </tr>
`);

renderTable(RECENTS, "recentBody", r => `
  <tr>
    <td>${r.name}</td>
    <td>${r.admission}</td>
    <td>${r.case}</td>
    <td>${r.los}</td>
  </tr>
`);
