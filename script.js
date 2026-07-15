/* ================================= */
/* BALLAS GANG SYSTEM */
/* PART 1 */
/* ================================= */

"use strict";

/* ================================= */
/* GLOBALS */
/* ================================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const STORAGE_KEYS = {
    LEADERS: "ballas_leaders",
    APPLICATIONS: "ballas_applications",
    WARS: "ballas_wars",
    SETTINGS: "ballas_settings"
};

/* ================================= */
/* LOADER */
/* ================================= */

window.addEventListener("load", () => {

    const loader = $("#loader");

    setTimeout(() => {

        if (loader) {

            loader.style.opacity = "0";

            loader.style.pointerEvents = "none";

            setTimeout(() => {

                loader.remove();

            }, 600);

        }

    }, 2500);

});

/* ================================= */
/* COUNTERS */
/* ================================= */

const counters = $$(".counter");

function animateCounter(counter) {

    const target =
        Number(counter.dataset.target);

    let current = 0;

    const increment =
        Math.ceil(target / 100);

    const timer = setInterval(() => {

        current += increment;

        if (current >= target) {

            current = target;

            clearInterval(timer);

        }

        counter.textContent = current;

    }, 20);

}

const counterObserver =
new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(
                entry.target
            );

        }

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* ================================= */
/* ACTIVE NAV */
/* ================================= */

const sections =
$$("section[id]");

const navLinks =
$$(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top =
            section.offsetTop - 150;

        const height =
            section.offsetHeight;

        if (
            scrollY >= top &&
            scrollY < top + height
        ) {

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");

        }

    });

});

/* ================================= */
/* SCROLL TOP */
/* ================================= */

const floatingButton =
$(".floating-button");

if (floatingButton) {

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 400) {

                floatingButton.style.opacity = "1";

            } else {

                floatingButton.style.opacity = ".4";

            }

        }
    );

    floatingButton.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}

/* ================================= */
/* NOTIFICATIONS */
/* ================================= */

function showNotification(
    message,
    type = "success"
) {

    const container =
        $(".notification-container");

    if (!container) return;

    const notify =
        document.createElement("div");

    notify.className =
        `notification ${type}`;

    notify.innerHTML = `
        <span>${message}</span>
    `;

    container.appendChild(notify);

    setTimeout(() => {

        notify.style.opacity = "0";

        setTimeout(() => {

            notify.remove();

        }, 300);

    }, 3000);

}

/* ================================= */
/* LOCAL STORAGE */
/* ================================= */

function saveData(
    key,
    data
) {

    localStorage.setItem(
        key,
        JSON.stringify(data)
    );

}

function loadData(
    key
) {

    try {

        return JSON.parse(
            localStorage.getItem(key)
        ) || [];

    } catch {

        return [];

    }

}

/* ================================= */
/* SETTINGS */
/* ================================= */

function saveSettings(settings) {

    localStorage.setItem(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify(settings)
    );

}

function loadSettings() {

    try {

        return JSON.parse(
            localStorage.getItem(
                STORAGE_KEYS.SETTINGS
            )
        ) || {};

    } catch {

        return {};

    }

}

/* ================================= */
/* HERO BUTTONS */
/* ================================= */

const primaryBtn =
$(".btn-primary");

if (primaryBtn) {

    primaryBtn.addEventListener(
        "click",
        () => {

            const dashboard =
                $("#dashboard");

            if (dashboard) {

                dashboard.scrollIntoView({

                    behavior: "smooth"

                });

            }

        }
    );

}

/* ================================= */
/* SHORTCUTS */
/* ================================= */

$$(".action-card").forEach(card => {

    card.addEventListener(
        "click",
        () => {

            showNotification(
                "تم تنفيذ الإجراء",
                "success"
            );

        }
    );

});

/* ================================= */
/* SOUND */
/* ================================= */

function playNotificationSound() {

    const audio =
        $("#notificationSound");

    if (!audio) return;

    audio.currentTime = 0;

    audio.play().catch(() => {});

}

/* ================================= */
/* AUTO SAVE */
/* ================================= */

window.addEventListener(
    "beforeunload",
    () => {

        showNotification(
            "تم حفظ البيانات"
        );

    }
);

/* ================================= */
/* SYSTEM START */
/* ================================= */

console.log(
    "BALLAS SYSTEM PART 1 LOADED"
);
/* ================================= */
/* BALLAS SYSTEM */
/* PART 2 */
/* ================================= */

"use strict";

/* ================================= */
/* LEADERS SYSTEM */
/* ================================= */

let leaders =
loadData(
    STORAGE_KEYS.LEADERS
);

const leadersTable =
document.getElementById(
    "leadersTable"
);

function renderLeaders() {

    if (!leadersTable) return;

    leadersTable.innerHTML = "";

    leaders.forEach(
        (leader,index) => {

        const row =
        document.createElement("tr");

        row.innerHTML = `

        <td>${leader.name}</td>

        <td>${leader.id}</td>

        <td>${leader.rank}</td>

        <td>${leader.discord}</td>

        <td>

        <button
        onclick="editLeader(${index})">

        تعديل

        </button>

        <button
        onclick="deleteLeader(${index})">

        حذف

        </button>

        </td>

        `;

        leadersTable.appendChild(row);

    });

    saveData(
        STORAGE_KEYS.LEADERS,
        leaders
    );

}

const addLeaderBtn =
document.getElementById(
"addLeaderBtn"
);

if(addLeaderBtn){

addLeaderBtn.addEventListener(
"click",
() => {

const name =
document.getElementById(
"leaderName"
).value;

const id =
document.getElementById(
"leaderId"
).value;

const rank =
document.getElementById(
"leaderRank"
).value;

const discord =
document.getElementById(
"leaderDiscord"
).value;

if(
!name ||
!id ||
!rank
){

showNotification(
"أكمل جميع الحقول",
"warning"
);

return;

}

leaders.push({

name,
id,
rank,
discord

});

renderLeaders();

showNotification(
"تمت الإضافة بنجاح"
);

playNotificationSound();

document.getElementById(
"leaderName"
).value = "";

document.getElementById(
"leaderId"
).value = "";

document.getElementById(
"leaderRank"
).value = "";

document.getElementById(
"leaderDiscord"
).value = "";

});

}

window.deleteLeader =
function(index){

leaders.splice(index,1);

renderLeaders();

showNotification(
"تم حذف المسؤول",
"error"
);

};

window.editLeader =
function(index){

const current =
leaders[index];

const newName =
prompt(
"الاسم الجديد",
current.name
);

if(!newName) return;

const newRank =
prompt(
"الرتبة الجديدة",
current.rank
);

leaders[index].name =
newName;

leaders[index].rank =
newRank;

renderLeaders();

showNotification(
"تم التعديل بنجاح"
);

};

/* ================================= */
/* APPLICATIONS */
/* ================================= */

let applications =
loadData(
STORAGE_KEYS.APPLICATIONS
);

const applicationForm =
document.getElementById(
"applicationForm"
);

const applicationsTable =
document.getElementById(
"applicationsTable"
);

function renderApplications(){

if(!applicationsTable)
return;

applicationsTable.innerHTML = "";

applications.forEach(
(app,index)=>{

const row =
document.createElement(
"tr"
);

row.innerHTML = `

<td>${app.name}</td>

<td>${app.identity}</td>

<td>${app.age}</td>

<td>${app.experience}</td>

<td>${app.hours}</td>

<td>

<span>

${app.status}

</span>

</td>

<td>

<button
onclick="acceptApplication(${index})">

قبول

</button>

<button
onclick="rejectApplication(${index})">

رفض

</button>

</td>

`;

applicationsTable
.appendChild(row);

});

saveData(
STORAGE_KEYS.APPLICATIONS,
applications
);

}

if(applicationForm){

applicationForm
.addEventListener(
"submit",
(e)=>{

e.preventDefault();

const app = {

name:
document.getElementById(
"appName"
).value,

identity:
document.getElementById(
"appIdentity"
).value,

age:
document.getElementById(
"appAge"
).value,

experience:
document.getElementById(
"appExperience"
).value,

hours:
document.getElementById(
"appHours"
).value,

status:
"قيد المراجعة"

};

applications.push(app);

renderApplications();

showNotification(
"تم إرسال التقديم"
);

playNotificationSound();

applicationForm.reset();

});

}

window.acceptApplication =
function(index){

applications[index]
.status = "مقبول";

renderApplications();

showNotification(
"تم قبول التقديم"
);

};

window.rejectApplication =
function(index){

applications[index]
.status = "مرفوض";

renderApplications();

showNotification(
"تم رفض التقديم",
"error"
);

};

/* ================================= */
/* SEARCH SYSTEM */
/* ================================= */

function searchTable(
tableId,
value
){

const rows =
document.querySelectorAll(
`#${tableId} tr`
);

rows.forEach(row=>{

const text =
row.innerText
.toLowerCase();

row.style.display =
text.includes(
value.toLowerCase()
)

? ""

: "none";

});

}

/* ================================= */
/* AUTO SAVE */
/* ================================= */

setInterval(()=>{

saveData(
STORAGE_KEYS.LEADERS,
leaders
);

saveData(
STORAGE_KEYS.APPLICATIONS,
applications
);

},3000);

/* ================================= */
/* IMPORT / EXPORT */
/* ================================= */

function exportData(){

const data = {

leaders,

applications

};

const blob =
new Blob(
[
JSON.stringify(
data,
null,
2
)
],
{
type:
"application/json"
}
);

const a =
document.createElement(
"a"
);

a.href =
URL.createObjectURL(
blob
);

a.download =
"ballas-data.json";

a.click();

}

function importData(
json
){

try{

const data =
JSON.parse(json);

leaders =
data.leaders || [];

applications =
data.applications || [];

renderLeaders();

renderApplications();

showNotification(
"تم الاستيراد"
);

}catch{

showNotification(
"ملف غير صالح",
"error"
);

}

}

/* ================================= */
/* START */
/* ================================= */

renderLeaders();

renderApplications();

console.log(
"BALLAS SYSTEM PART 2 LOADED"
);
/* ================================= */
/* BALLAS SYSTEM */
/* PART 3 */
/* ================================= */

"use strict";

/* ================================= */
/* WARS SYSTEM */
/* ================================= */

let wars =
loadData(
STORAGE_KEYS.WARS
);

const warsContainer =
document.getElementById(
"warsContainer"
);

function renderWars(){

if(!warsContainer)
return;

warsContainer.innerHTML = "";

wars.forEach(
(war,index)=>{

const card =
document.createElement(
"div"
);

card.className =
"war-card";

card.innerHTML = `

<h3>

${war.enemy}

</h3>

<p>

النتيجة:
${war.result}

</p>

<p>

المشاركين:
${war.members}

</p>

<p>

نسبة الفوز:
${war.rate}%

</p>

<button
onclick="deleteWar(${index})">

حذف

</button>

`;

warsContainer
.appendChild(card);

});

saveData(
STORAGE_KEYS.WARS,
wars
);

}

const createWarBtn =
document.getElementById(
"createWar"
);

if(createWarBtn){

createWarBtn
.addEventListener(
"click",
()=>{

const enemy =
document.getElementById(
"enemyGang"
).value;

const result =
document.getElementById(
"warResult"
).value;

const members =
document.getElementById(
"warMembers"
).value;

const rate =
document.getElementById(
"winRate"
).value;

if(
!enemy ||
!result
){

showNotification(
"أدخل البيانات",
"warning"
);

return;

}

wars.push({

enemy,
result,
members,
rate

});

renderWars();

showNotification(
"تم إنشاء الحرب"
);

playNotificationSound();

});

}

window.deleteWar =
function(index){

wars.splice(index,1);

renderWars();

showNotification(
"تم حذف الحرب"
);

};

/* ================================= */
/* PUNISHMENTS */
/* ================================= */

let punishments = [];

function addPunishment(
member,
type,
reason
){

punishments.push({

member,
type,
reason,

date:
new Date()
.toLocaleString()

});

showNotification(
"تم تسجيل العقوبة"
);

}

function getPunishments(){

return punishments;

}

/* ================================= */
/* AI SYSTEM */
/* ================================= */

const aiInput =
document.getElementById(
"aiInput"
);

const sendAI =
document.getElementById(
"sendAI"
);

const chatMessages =
document.getElementById(
"chatMessages"
);

function addAIMessage(
text,
sender="ai"
){

if(!chatMessages)
return;

const div =
document.createElement(
"div"
);

div.className =
sender === "ai"
?
"ai-message"
:
"user-message";

div.innerHTML = `

<div class="message-content">

${text}

</div>

`;

chatMessages
.appendChild(div);

chatMessages.scrollTop =
chatMessages.scrollHeight;

}

function getAIResponse(
question
){

const q =
question.toLowerCase();

if(
q.includes("رتبة")
){

return `
الرتب تبدأ من عضو
ثم قائد فريق
ثم مسؤول
ثم نائب قائد
ثم قائد العصابة.
`;

}

if(
q.includes("قانون")
){

return `
يجب احترام القوانين
وعدم مخالفة التعليمات.
`;

}

if(
q.includes("عقوبة")
){

return `
العقوبات:
إنذار
مخالفة
خفض رتبة
طرد
`;

}

if(
q.includes("ترقية")
){

return `
تعتمد الترقية
على النشاط
والالتزام.
`;

}

if(
q.includes("حرب")
){

return `
الحروب تعتمد
على عدد المشاركين
ونسبة الفوز.
`;

}

return `
عذراً،
لا أملك إجابة حالياً.
`;

}

if(sendAI){

sendAI.addEventListener(
"click",
()=>{

const text =
aiInput.value.trim();

if(!text)
return;

addAIMessage(
text,
"user"
);

setTimeout(()=>{

addAIMessage(
getAIResponse(text),
"ai"
);

},500);

aiInput.value = "";

});

}

/* ================================= */
/* SHORTCUT QUESTIONS */
/* ================================= */

document
.querySelectorAll(
".ai-question"
)
.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

const text =
btn.innerText;

addAIMessage(
text,
"user"
);

setTimeout(()=>{

addAIMessage(
getAIResponse(text),
"ai"
);

},500);

});

});

/* ================================= */
/* ACTIVITY LOG */
/* ================================= */

const activityLog = [];

function addActivity(
message
){

activityLog.unshift({

message,

date:
new Date()
.toLocaleString()

});

if(
activityLog.length > 100
){

activityLog.pop();

}

}

/* ================================= */
/* DASHBOARD DATA */
/* ================================= */

function updateDashboard(){

const membersCount =
leaders.length;

const applicationsCount =
applications.length;

const warsCount =
wars.length;

console.log({

membersCount,
applicationsCount,
warsCount

});

}

setInterval(
updateDashboard,
5000
);

/* ================================= */
/* SETTINGS */
/* ================================= */

const settings =
loadSettings();

function applySettings(){

if(
settings.color
){

document.documentElement
.style.setProperty(
"--primary",
settings.color
);

}

}

applySettings();

/* ================================= */
/* QUICK ACTIONS */
/* ================================= */

document
.querySelectorAll(
".action-card"
)
.forEach(card=>{

card.addEventListener(
"click",
()=>{

const action =
card.innerText;

addActivity(
`تم تنفيذ ${action}`
);

showNotification(
action
);

});

});

/* ================================= */
/* KEYBOARD SHORTCUTS */
/* ================================= */

document
.addEventListener(
"keydown",
(e)=>{

if(
e.ctrlKey &&
e.key === "s"
){

e.preventDefault();

saveData(
STORAGE_KEYS.LEADERS,
leaders
);

saveData(
STORAGE_KEYS.APPLICATIONS,
applications
);

saveData(
STORAGE_KEYS.WARS,
wars
);

showNotification(
"تم الحفظ"
);

}

});

/* ================================= */
/* AUTO BACKUP */
/* ================================= */

setInterval(()=>{

const backup = {

leaders,
applications,
wars,
punishments,

time:
Date.now()

};

localStorage.setItem(
"ballas_backup",
JSON.stringify(
backup
)
);

},10000);

/* ================================= */
/* START */
/* ================================= */

renderWars();

updateDashboard();

console.log(
"BALLAS SYSTEM PART 3 LOADED"
);

showNotification(
"BALLAS SYSTEM READY"
);
const SYSTEM_PASSWORD =
"BALLAS-ADMIN-2026";

const loginBtn =
document.getElementById(
"promotionLogin"
);

if(loginBtn){

loginBtn.addEventListener(
"click",
()=>{

const pass =
document.getElementById(
"promotionPassword"
).value;

if(pass === SYSTEM_PASSWORD){

document.getElementById(
"promotionDashboard"
).style.display =
"block";

showNotification(
"تم تسجيل الدخول"
);

}else{

showNotification(
"كلمة المرور غير صحيحة",
"error"
);

}

});

}
