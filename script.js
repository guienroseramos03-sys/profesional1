menuIcon=document.querySelector('#menu-icon');
const navbar=document.querySelector('.navbar');

menuIcon.onclick=()=>{
  menuIcon.classList.toggle('bc-x');
  navbar.classList.toggle('active')
}