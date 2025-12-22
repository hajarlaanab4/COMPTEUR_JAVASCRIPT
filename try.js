var countEl = document.getElementById("count-el"); // ← récupère l'élément
var count = 0;           // ← initialisé une seule fois
function increment() {
   count = count + 1;    // 0→1, puis 1→2, puis 2→3...
   countEl.innerText = count; // Met à jour le HTML !
}
// Résultat : 1, 2, 3, 4... ✅