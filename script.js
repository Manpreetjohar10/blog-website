const adminPass = 'admin123';
const body = document.body;

// ================= THEME TOGGLE =================
function toggleTheme() {
  if (body.classList.contains("light")) {
    body.classList.remove("light");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.add("light");
    localStorage.setItem("theme", "light");
  }
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  body.classList.add("light");
} else {
  body.classList.remove("light"); // force dark
}

// views
function countView(key){
let v=Number(localStorage.getItem('view-'+key)||0)+1;
localStorage.setItem('view-'+key,v);
document.getElementById('views-'+key).innerText=v;
}

// likes
function likePost(key){
let likes=Number(localStorage.getItem('like-'+key)||0)+1;
localStorage.setItem('like-'+key,likes);
document.getElementById('like-'+key).innerText=likes;
}

// comments
function addComment(e,key){
e.preventDefault();
const [name,msg,pass]=e.target;
let data=JSON.parse(localStorage.getItem(key)||'[]');
data.push({name:name.value,msg:msg.value,admin:pass.value===adminPass});
localStorage.setItem(key,JSON.stringify(data));
render(key);
e.target.reset();
}

function render(key){
const box=document.getElementById(key);
if(!box)return;
box.innerHTML='';
(JSON.parse(localStorage.getItem(key)||'[]')).forEach((c,i)=>{
box.innerHTML+=`<p><b>${c.name}</b>: ${c.msg}
${c.admin?`<button onclick="del('${key}',${i})">❌</button>`:''}</p>`;
});
}

function del(key,i){
let data=JSON.parse(localStorage.getItem(key));
data.splice(i,1);
localStorage.setItem(key,JSON.stringify(data));
render(key);
}

// search
const posts=[
{title:'Future of Web Development',link:'posts/post1.html'},
{title:'Healthy Work Habits',link:'posts/post2.html'},
{title:'JavaScript Tips',link:'posts/post3.html'},
];

const searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    const posts = document.querySelectorAll(".searchable");

    posts.forEach(post => {
      post.style.display =
        post.innerText.toLowerCase().includes(value)
          ? "block"
          : "none";
    });
  });
}


document.querySelectorAll('[id^=like-]').forEach(el=>{
const key=el.id.replace('like-','');
el.innerText=localStorage.getItem('like-'+key)||0;
});

document.querySelectorAll('[id^=views-]').forEach(el=>{
const key=el.id.replace('views-','');
el.innerText=localStorage.getItem('view-'+key)||0;
});

document.querySelectorAll('[id]').forEach(el=>render(el.id));

["post1", "post2", "post3"].forEach(key => {
  const views = localStorage.getItem("view-" + key) || 0;
  const likes = localStorage.getItem("like-" + key) || 0;

  const v = document.getElementById("views-" + key);
  const l = document.getElementById("like-" + key);

  if (v) v.innerText = views;
  if (l) l.innerText = likes;
});

