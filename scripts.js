// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
  anchor.addEventListener("click",function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({behavior:"smooth"});
  });
});

// Dark mode toggle
const toggle=document.getElementById("dark-mode-toggle");
toggle.addEventListener("click",()=>document.body.classList.toggle("dark-mode"));

// Animated typing hero text
const text="Building the Future of Agriculture with Technology";
let i=0;
function typeWriter(){
  if(i<text.length){
    document.getElementById("animated-text").innerHTML+=text.charAt(i);
    i++;
    setTimeout(typeWriter,100);
  }
}
window.onload=typeWriter;

// GitHub API integration
fetch("https://api.github.com/users/OsadolorDaniel/repos")
  .then(res=>res.json())
  .then(data=>{
    const container=document.getElementById("github-repos");
    data.slice(0,6).forEach(repo=>{
      const card=document.createElement("div");
      card.className="github-card";
      card.innerHTML=`<h3>${repo.name}</h3><p>${repo.description || ""}</p>
                      <a href="${repo.html_url}" target="_blank">View on GitHub</a>`;
      container.appendChild(card);
    });
  });