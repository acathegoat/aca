const opening = document.getElementById("opening");
const main = document.getElementById("main");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const playBtn = document.getElementById("playBtn");
const music = document.getElementById("music");

/* NO BUTTON KABUR */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* YES */
yesBtn.addEventListener("click", () => {
  opening.style.display = "none";
  main.style.display = "block";
});

/* MUSIC */
playBtn.addEventListener("click", () => {
  playBtn.innerText = "🎵 Lagu Diputar";
  playBtn.disabled = true;
  music.volume = 0;
  music.play();

  let v = 0;
  const fade = setInterval(() => {
    if (v < 0.8) {
      v += 0.02;
      music.volume = v;
    } else clearInterval(fade);
  }, 100);
});

/* TYPING PESAN */
const text = `Selamat ulang tahun 🤍

Semoga kamu selalu sehat,
selalu bahagia,
dan semua impian kamu tercapai.

Terima kasih sudah hadir.
Aku sayang kamu 💖`;

let i = 0;
const typed = document.getElementById("typed");

function typing() {
  if (i < text.length) {
    typed.innerHTML += text[i] === "\n" ? "<br>" : text[i];
    i++;
    setTimeout(typing, 50);
  }
}

setTimeout(typing, 1500);

/* LOVE GENERATOR */
const hearts = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 15 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}, 400);
