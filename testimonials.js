/* What owners say about us. ONLY real words from real customers, who said yes to being shown here.
   While the list is empty the section stays hidden on every page. To add one, copy this line in between the [ ]:
   {quote: "Their words, as they said them.", name: "First name", business: "Business or trade", place: "City, State"},
   One or two stand still side by side. From three on they run across the page. */
(() => {
 const STORIES = [
 ];
 const box = document.getElementById("stories"), real = STORIES.filter(s => s.quote && s.name);
 if (!box || !real.length) return;
 const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
 const set = copy => {
  const ul = el("ul", "st-set"); if (copy) ul.setAttribute("aria-hidden", "true");
  for (const s of real){
   const li = el("li", "st"), who = el("p", "st-who");
   who.append(el("b", "", s.name), el("span", "", [s.business, s.place].filter(Boolean).join(", ")));
   li.append(el("p", "st-q", "\u201C" + s.quote + "\u201D"), who); ul.append(li);
  }
  return ul;
 };
 const view = box.querySelector(".st-view"), row = el("div", "st-row"), stop = box.querySelector(".st-stop");
 row.append(set(false)); view.append(row); box.hidden = false;
 if (real.length < 3 || matchMedia("(prefers-reduced-motion: reduce)").matches){ view.tabIndex = 0; return; }
 // enough copies to fill a wide screen, then it moves by exactly one set, so the join is never seen
 const one = row.firstChild.getBoundingClientRect().width, copies = Math.ceil(innerWidth / one) + 1;
 for (let i = 0; i < copies; i++) row.append(set(true));
 row.style.setProperty("--one", one + "px"); row.style.setProperty("--time", Math.round(one / 40) + "s");
 view.classList.add("run"); stop.hidden = false;
 stop.addEventListener("click", () => { stop.textContent = view.classList.toggle("still") ? "Play" : "Pause"; });
})();
