const profile =document.getElementById('profile');
profile.style.backgroundColor='cyan';
profile.style.textAlign='Center';

const important=document.getElementsByClassName("important");

console.log(important.length);
for (let i=0;i<important.length;i++){
    important[i].style.color='purple';
    important[i].style.fontSize='50px;';
    important[i].style.textAlign='center'
};