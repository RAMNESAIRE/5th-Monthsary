// EDIT ME: your photos and captions. Add or remove lines as you like.
const photos = [
  { src: "slide1.gif", caption: "where it all started ♡" },
  { src: "slide2.jpg", caption: "my favorite person" },
  { src: "slide3.gif", caption: "us being cuties" },
  { src: "slide4.jpg", caption: "take me back to this day" },
  { src: "slide5.gif", caption: "5 months of you & me" },
];

// EDIT ME: the last page
const letter = `Hi baby,

HAIIHAIIZZZ BABYYYYYYY!!:333🌷
HAPPY 5TH MONTHSARY TO UZZ!!!!!!
!(^o^)!😻😻

Thankyou for being with me for the past 5 months Babyyyy:3 I've noticed how much I changed ever since I met you. Even though its alresdy been 5 months, I still continue to grow, change, and learn alot from you:>

I know things has been rough recently and we actually had a problem,,, But I'm glad that we still managed to fix it even though our relationship was on the verge of actually ending:) Im proud of you Babyyyy that you still offered to talk it out and fix our relationship:>
And don't just say sorry okii Babyy? I will forgive you naman once maka bawi na you:)
No pressure Babyyy. I know its not easy but as long as you're willing to, I know you can do it:>
As long as you learned a lesson sa nangyare, everything will be alright:))
I will always and forever Love you okii Babyy??
Don't forget that😤😤

Thankyou again Babyy for the time and efforts you've given me. For playing with me and talking to me:> I know its been 5 months and ulit ulit na,, but I REALLY REALLY REALLY LOVEEEE YOUU OKIII BABYYY?? MY LIFE AND POV IN LOVE HAS CHANGED EVER SINCE I MET YOU!!!!!!I learned Self respect because of you. I learned how not to tolerate and actually confront problems especially in our relationship:)

I REALLY REALLY REALLY LOVEE YOUU MY BABYYYYYYY:33(◕‿◕✿)
HAPPY 5TH MONTHSARY ULITT AND ADVANCED MARRY CHRISTMASSSSSS!!!

!!!!!GERMANY AND ROME!!!!!

I love you 🩷`;

const $ = (id) => document.getElementById(id);
const song = $("song");
const page = $("page");
let current = 0;
const total = photos.length + 1; // photos + letter

function render() {
  page.replaceChildren();

  if (current < photos.length) {
    const { src, caption } = photos[current];
    const card = document.createElement("figure");
    card.className = "polaroid";

    const img = document.createElement("img");
    img.alt = caption;
    img.onerror = () => {
      const box = document.createElement("div");
      box.className = "missing";
      box.textContent = `add your picture as ${src}`;
      img.replaceWith(box);
    };
    img.src = src;

    const text = document.createElement("figcaption");
    text.className = "caption";
    text.textContent = caption;

    card.append(img, text);
    page.append(card);
  } else {
    const text = document.createElement("p");
    text.className = "letter";
    text.textContent = letter;
    page.append(text);
  }

  // restart the page-flip animation
  page.style.animation = "none";
  void page.offsetWidth;
  page.style.animation = "";

  $("count").textContent = `${current + 1} / ${total}`;
  $("prev").disabled = current === 0;
  $("next").disabled = current === total - 1;
}

// Try to play right away. Most browsers block this until the first tap.
const play = () => song.play().catch(() => {});
play();

const showState = () => $("music").classList.toggle("paused", song.paused);
song.addEventListener("play", showState);
song.addEventListener("pause", showState);
showState();

$("cover").addEventListener("click", () => {
  play();
  $("cover").hidden = true;
  $("book").hidden = false;
  render();
});

$("music").addEventListener("click", () => (song.paused ? play() : song.pause()));
$("prev").addEventListener("click", () => { current--; render(); });
$("next").addEventListener("click", () => { current++; render(); });
