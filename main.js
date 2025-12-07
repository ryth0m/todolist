const activeBtn = document.querySelector('.activebtn');
const leftBtn   = document.getElementById('leftbtn');
const rightBtn  = document.getElementById('rightbtn');
const date = document.querySelector('.date');
const date2 = document.querySelector('.date2');
const completedcontent = document.querySelector('.completedcontent');
const tobedonecontent = document.querySelector('.tobedonecontent');
const tobedonelist = document.querySelector('.tobedonelist');
leftBtn.classList.add('active');

function leftclick() {
  activeBtn.style.transform = 'translateX(0%)';
  leftBtn.classList.add('active');
  rightBtn.classList.remove('active');
  completedcontent.style.display = 'none';
  tobedonecontent.style.display = 'flex';
}

function rightclick() {
  activeBtn.style.transform = 'translateX(100%)';
  rightBtn.classList.add('active');
  leftBtn.classList.remove('active');
  completedcontent.style.display = 'flex';
  tobedonecontent.style.display = 'none';
}
const today = new Date();
date.textContent = today.toLocaleDateString(undefined, {weekday: "short",day: "numeric",month: "short"});
date2.textContent = today.toLocaleDateString(undefined, {weekday: "short",day: "numeric",month: "short"});
const popup =document.querySelector(".popup");
function additem() {
    popup.style.display = "flex";
    document.getElementById("overlay").style.display = "block";
  }
function toggletemp(){
  const temptoggle = list.querySelectorAll('li:not(.template)');
  const temp = document.querySelector('.template');
  if (temptoggle.length=== 0){
    temp.style.display='flex';
  }else{
    temp.style.display='none'
  }
}
function toggletemp2(){
  const temptoggle = list2.querySelectorAll('li:not(.template2)');
  const temp = document.querySelector('.template2');
  if (temptoggle.length=== 0){
    temp.style.display='flex';
  }else{
    temp.style.display='none'
  }
}
let countavailable = 0;
let countcompleted = 0;
function updateavailablecount(){
  countavailable = 0;
  const el = document.querySelector('#availabletasks');
  list.querySelectorAll('li.tobedoneitem').forEach(ele=>countavailable += 1)
  el.textContent = `Available Tasks: ${countavailable}`
}
function updatecompletedcount(){
  countcompleted=0;
  const el = document.querySelector('#completedtasks');
    list2.querySelectorAll('li.tobedoneitem').forEach(ele=>countcompleted += 1)
  el.textContent = `Completed Tasks: ${countcompleted}`
}
const list = document.querySelector('.tobedonelist');
const list2 = document.querySelector('.completedlist');
function addtolist() {
    const value = document.getElementById('inputitem').value;
    if(value===''){
popup.classList.add('shake');
return
    }
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const span = document.createElement('span');
    const btndel = document.createElement('button');
    span.textContent = value;
    btndel.textContent = '✕';
    btndel.onclick =()=>{ li.remove();
      toggletemp();
         updateavailablecount();
      updatecompletedcount();};
 
    checkbox.onclick=()=>{
      if(checkbox.checked){
        list2.prepend(li);
        checkbox.checked = true
        updateavailablecount();
        updatecompletedcount();
        toggletemp2()
      }else {
        list.prepend(li);
        updatecompletedcount();
        toggletemp2()
      }
      toggletemp()
    };
    span.classList.add('texttobedone');
    btndel.classList.add('deletebtn');
    checkbox.classList.add('checkbox');
    li.classList.add('tobedoneitem');
    li.append(checkbox,span,btndel);
    list.prepend(li);
    document.querySelector(".popup").style.display = "none";
    document.getElementById("overlay").style.display = "none";
    toggletemp()
    countavailable+=1;
    updateavailablecount()
}
popup.addEventListener('animationend',()=>popup.classList.remove('shake'))
document.querySelector('.add2').addEventListener('click',()=>additem())
function closePopup() {
    document.querySelector(".popup").style.display = "none";
    document.getElementById("overlay").style.display = "none";
}
document.getElementById("overlay").onclick = closePopup;

document.querySelector('.todoclear').addEventListener('click',()=>{
  const clearthis =list.querySelectorAll('li.tobedoneitem');
  clearthis.forEach(x=>x.remove());
  toggletemp();
  updateavailablecount()
});
document.querySelector('.doneclear').addEventListener('click',()=>{
  const clearthis =list2.querySelectorAll('li.tobedoneitem');
  clearthis.forEach(x=>x.remove());
  toggletemp();
  updatecompletedcount()
});
document.querySelector(".markallcompleted").addEventListener('click',()=>{
  list.querySelectorAll('li.tobedoneitem').forEach(li =>{
    checkbox = li.querySelector('input')
    console.log(checkbox)
    checkbox.checked = true;
    list2.prepend(li);
    updateavailablecount();
    updatecompletedcount();
  })
  toggletemp()
  toggletemp2()
})
document.querySelector(".unmark").addEventListener('click',()=>{
  list2.querySelectorAll('li.tobedoneitem').forEach(li =>{
    checkbox = li.querySelector('input')
    console.log(checkbox)
    checkbox.checked = false;
    list.prepend(li);
    updatecompletedcount();
    updateavailablecount();
  })
  toggletemp()
  toggletemp2()
})