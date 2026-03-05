const bar = document.getElementById('bar')
const nav = document.getElementById('navbar')
const close = document.getElementById('close')



bar.addEventListener('click' , function () {

    nav.classList.add('active');
     
});


close.addEventListener('click' , function () {

    nav.classList.remove('active');
     
});



window.addEventListener('load', () => {
    const loadingContainer = document.querySelector('.loading-container');
    const content = document.getElementById('content');
    loadingContainer.classList.add('hidden');
    content.style.display = 'block'; // إظهار المحتوى الأساسي
});