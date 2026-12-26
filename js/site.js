document.addEventListener('DOMContentLoaded',()=>{const p=new URLSearchParams(location.search).get('sujet');const s=document.querySelector('[name="sujet"]');if(p&&s)s.value=p});
