const toggle=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');if(toggle&&links)toggle.addEventListener('click',()=>links.classList.toggle('open'));
const phone='0762165353';document.querySelectorAll('[data-phone]').forEach(a=>a.href='tel:'+phone);
