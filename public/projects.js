// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your site. No other file needs touching.
//
//  preview : a short, silent, looping clip (5–10s, 720p, under ~5 MB).
//            Put the file in /media and write "media/yourclip.mp4".
//  watch   : the full piece. Paste a normal YouTube or Vimeo link
//            (unlisted works) or a direct .mp4 URL.
//  poster  : optional still image shown before the preview loads.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "bardo",
  role: "Braeden Sawyer | Editor · Producer · Shooter",
  location: "",
  about:
    // \n starts a new line on the page
    "Welcome to the bardo.\n" +
    "Adventure races, brand content,\n" +
    "and athlete-led campaigns.",
  reel: {
    preview: "media/splash.mp4", // the 40s "Bardo Splash Page" video, silent
    poster: "media/splash-poster.jpg", // shown while it loads
    // "B A R D O" showreel (1:22). Clear this and the opening
    // screen scrolls to your work instead.
    watch: "https://vimeo.com/1000487164",
  },
};

// Order here = order on the page.
//  brand  : the headline of each row, written exactly as the brand writes it.
//  title  : the project name, shown small after the brand.
//  hover   : optional hover color for that row, like "#ffffff".
//  vertical: add "vertical: true," for tall (9:16) videos.
window.PROJECTS = [
  {
    brand: "Mercedes-Benz",
    title: "EQ Presents: Tim Swift",
    role: "Producer / Director / Editor",
    preview: "media/tim-swift.mp4",
    watch: "https://vimeo.com/305553782",
  },
  {
    brand: "Life Time",
    title: "Austin Rattler",
    role: "Producer / Shooter / Editor",
    preview: "media/austin-rattler.mp4",
    watch: "https://vimeo.com/1253755060",
  },
  {
    brand: "Dr Pepper",
    title: "It's a Pepper Thing",
    role: "Production Crew",
    preview: "media/dr-pepper.mp4",
    watch: "https://vimeo.com/1253755070",
    vertical: true, // tall player
  },
  {
    brand: "New Era",
    title: "Burnt Orange",
    role: "2nd Shooter",
    preview: "media/new-era.mp4",
    watch: "https://vimeo.com/1253755072",
    vertical: true, // tall player
  },
  {
    brand: "Cicis Pizza",
    title: "Pizza Night",
    role: "2nd Shooter",
    preview: "media/cicis.mp4",
    watch: "https://vimeo.com/1253755065",
    vertical: true, // tall player
  },
  {
    brand: "BBVA",
    title: "Harvey One Year Later",
    role: "Producer / Director",
    preview: "media/harvey.mp4",
    watch: "https://vimeo.com/287686431",
  },
  {
    brand: "Stunt Club!",
    title: "Club Sandwich",
    role: "Producer / Editor",
    preview: "media/club-sandwich.mp4",
    hover: "#ffffff", // hover color; leave out to use the pink / peach / lavender cycle
    watch: "https://vimeo.com/1253756323",
  },
];
