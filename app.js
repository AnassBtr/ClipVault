"use strict";
const $ = (id) => document.getElementById(id);
const key = "clipvault-v1";
let clips = [],
  pinned = false;
const status = (message) => ($("status").textContent = message);
try {
  const saved = localStorage.getItem(key);
  if (saved) {
    clips = JSON.parse(saved);
    $("persist").checked = true;
    status("Saved as plain text in this browser.");
  }
} catch {
  status("Storage unavailable. Using memory.");
}
function save() {
  try {
    if ($("persist").checked) localStorage.setItem(key, JSON.stringify(clips));
    else localStorage.removeItem(key);
  } catch {
    status("Storage update failed. Check browser settings.");
  }
  draw();
}
function draw() {
  $("list").replaceChildren();
  $("count").textContent = clips.length + " / 50 clips";
  const query = $("search").value.toLowerCase();
  for (const clip of clips
    .filter((c) => (!pinned || c.pin) && c.text.toLowerCase().includes(query))
    .sort((a, b) => Number(b.pin) - Number(a.pin))) {
    const card = document.createElement("article");
    card.innerHTML =
      '<pre></pre><div class="spread"><small></small><div class="row"><button>Copy</button><button></button><button>Delete</button></div></div>';
    card.querySelector("pre").textContent = clip.text;
    card.querySelector("small").textContent = clip.text.length + " chars";
    const [copy, pin, remove] = card.querySelectorAll("button");
    pin.textContent = clip.pin ? "★ Unpin" : "☆ Pin";
    pin.onclick = () => {
      clip.pin = !clip.pin;
      save();
    };
    remove.onclick = () => {
      clips = clips.filter((c) => c !== clip);
      save();
    };
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(clip.text);
        copy.textContent = "Copied";
      } catch {
        $("text").value = clip.text;
        $("text").select();
        status("Copy the selected text manually.");
      }
    };
    $("list").append(card);
  }
}
function add(text) {
  if (!text.trim() || text.length > 16000) return status("Enter 1–16,000 characters.");
  const old = clips.find((c) => c.text === text);
  if (!old && clips.length >= 50) return status("Shelf full. Remove a clip first.");
  clips = [old || { text, pin: false }, ...clips.filter((c) => c !== old)];
  $("text").value = "";
  $("search").value = "";
  pinned = false;
  $("filter").className = "";
  save();
}
$("persist").onchange = () => {
  status($("persist").checked ? "Plain text saved in this browser." : "Session only.");
  save();
};
$("search").oninput = draw;
$("filter").onclick = () => {
  pinned = !pinned;
  $("filter").classList.toggle("primary", pinned);
  draw();
};
$("add").onclick = () => add($("text").value);
$("paste").onclick = async () => {
  try {
    $("text").value = await navigator.clipboard.readText();
  } catch {
    status("Clipboard access unavailable. Paste manually.");
  }
};
$("clear").onclick = () => {
  if (confirm("Remove every saved clip?")) {
    clips = [];
    save();
  }
};
$("samples").onclick = () =>
  ["git log --oneline -5", "https://github.com/AnassBtr", "const twice = n => n * 2"].forEach(
    add,
  );
draw();
