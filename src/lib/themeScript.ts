export const STORAGE_KEY = "theme";

const DARK_BG = "#07080b";
const LIGHT_BG = "#f6f7fa";

// Inline <head> script, runs before first paint:
// 1. Theme: stored choice wins, otherwise follow the OS (live, until the visitor picks one).
// 2. Browser UI colour (<meta name="theme-color">) always matches the theme actually shown.
// 3. Adds `js` to <html>, which enables JS-only presentation such as clamped "Read more"
//    text. If the app hasn't hydrated within 3s (blocked or failed scripts), the class is
//    removed again so no-JS visitors get the plain, complete page.
//    (Scroll reveal does NOT depend on this class: see components/ui/Reveal.tsx.)
export const themeInitScript = `(function(){try{
var k='${STORAGE_KEY}',d=document.documentElement,m=matchMedia('(prefers-color-scheme: light)');
function s(){try{return localStorage.getItem(k)}catch(e){return null}}
var meta=document.createElement('meta');meta.name='theme-color';document.head.appendChild(meta);
function sync(){meta.content=d.dataset.theme==='light'?'${LIGHT_BG}':'${DARK_BG}'}
d.dataset.theme=s()||(m.matches?'light':'dark');sync();
new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['data-theme']});
m.addEventListener('change',function(e){if(!s())d.dataset.theme=e.matches?'light':'dark'});
d.classList.add('js');
setTimeout(function(){if(!window.__hydrated)d.classList.remove('js')},3000);
}catch(e){}})();`;
