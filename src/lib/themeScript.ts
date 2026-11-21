export const STORAGE_KEY = "theme";

// Runs in <head> before first paint: stored choice wins, otherwise follow the OS
// (and keep following it live until the visitor picks a theme themselves).
export const themeInitScript = `(function(){try{var k='${STORAGE_KEY}',d=document.documentElement,m=matchMedia('(prefers-color-scheme: light)');function s(){var v=null;try{v=localStorage.getItem(k)}catch(e){}return v}d.dataset.theme=s()||(m.matches?'light':'dark');m.addEventListener('change',function(e){if(!s())d.dataset.theme=e.matches?'light':'dark'})}catch(e){}})();`;
