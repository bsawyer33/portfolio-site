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
  role: "Braeden Sawyer | Producer · Editor · Shooter",
  location: "",
  about:
    // \n starts a new line on the page
    "Welcome to the bardo.\n" +
    "Adventure races,\n" +
    "Brand content, and Athlete-led campaigns.",
  reel: {
    preview: "media/splash.mp4", // the 40s "Bardo Splash Page" video, silent
    poster: "media/splash-poster.jpg", // shown while it loads
    // "B A R D O" showreel (1:22). Clear this and the opening
    // screen scrolls to your work instead.
    watch: "https://youtu.be/VjR7I8kPlRw",
  },
};

// Order here = order on the page.
//  brand  : the headline of each row, written exactly as the brand writes it.
//  title  : the project name, shown small after the brand.
window.PROJECTS = [
  {
    brand: "Mercedes-Benz",
    title: "EQ Presents: Tim Swift",
    role: "Producer / Director / Editor",
    preview: "media/tim-swift.mp4",
    watch: "https://youtu.be/Vh3iqQuZE80",
  },
  {
    brand: "Life Time",
    title: "Austin Rattler",
    role: "Producer / Shooter / Editor",
    preview: "media/austin-rattler.mp4",
    watch: "https://www.youtube.com/watch?v=zsS5U32LolA",
  },
  {
    brand: "Dr Pepper",
    title: "It's a Pepper Thing",
    role: "Production Crew",
    preview: "media/dr-pepper.mp4",
    watch: "https://youtube.com/shorts/2I1XPKg__00",
  },
  {
    brand: "New Era",
    title: "Burnt Orange",
    role: "2nd Shooter",
    preview: "media/new-era.mp4",
    watch: "https://youtube.com/shorts/Y95yzSqgppA",
  },
  {
    brand: "Cicis Pizza",
    title: "Pizza Night",
    role: "2nd Shooter",
    preview: "media/cicis.mp4",
    watch: "https://youtube.com/shorts/0f98iwensCQ",
  },
  {
    brand: "BBVA",
    title: "Harvey One Year Later",
    role: "Producer / Director",
    preview: "media/harvey.mp4",
    watch: "https://youtu.be/nDwgnjF1X6g",
  },
  {
    brand: "Stunt Club!",
    title: "Club Sandwich",
    role: "Producer / Editor",
    preview: "media/club-sandwich.mp4",
    watch: "https://www.youtube.com/watch?v=8QuwfDXT2cw",
  },
];
