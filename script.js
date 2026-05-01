const btn = document.getElementById('theme-toggle');
const main = document.getElementById('main-content');
const savedTheme =
localStorage.getItem('myTheme');
if (savedTheme)
{
    main.className = savedTheme;
}
btn.onclick = function() {
    if (main.className ==='light-mode')
{
main.className = 'dark-mode';
} else {
    main.className = 'light-mode';
}
localStorage.setItem('myTheme',main.className);
}