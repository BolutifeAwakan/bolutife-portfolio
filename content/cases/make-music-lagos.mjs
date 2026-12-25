// Make Music Lagos: the story of the case study, in order.
// The page around it (header, title, meta, cover, intro, next project) is the site's own.
// Text: "The Inspiration", "The System" and "Going Live" come from Sanity when a section with
// the same heading exists there; the text here is the fallback. Everything else is edited here.
// Gallery markup: two columns, .full spans both. A canvas with data-s plays that scene from motion.js.

const A = "/assets/cases/make-music-lagos";
const V = 1; // raise by one whenever a file in that folder changes

export const styles = [`${A}/mml.css?v=${V}`];
export const scripts = [
  { src: `${A}/data.js?v=${V}` },
  { src: `${A}/motion.js?v=${V}` },
  { src: `${A}/mml.js?v=${V}`, base: `${A}/` },
];
export const wrap = "mml";

export const sections = [
  {
    heading: "The Inspiration",
    fromSanity: true,
    body: [
      "When I got the brief, I was stuck for months. I researched, sketched, pushed directions that felt close but none of the earliest iterations felt right. The people loved the previous year's identity but that put a lot of pressure on me. Then just as I decided to destress, I found magic. One evening I was on a bus with a woman sitting nearby who was wearing an outfit with some patterns, and shapes that immediately spoke to me, the kinds of shapes you rarely see in a fabric. I took a picture and when I got home I started extracting the shapes and exploring the possibility of building a typeface from them. That eventually became the display typography for the entire brand system that year.",
    ],
    gallery: `
      <div class="full pair">
      <figure style="flex:3.05"><img src="${A}/img/fabric.webp" width="2000" height="655" alt="The outfit from the bus: white split beans on dark blue" loading="lazy"></figure>
      <figure style="flex:1.234"><img src="${A}/img/sketch.webp" width="878" height="711" alt="Early sketches turning the bean shape into letters" loading="lazy"></figure></div>
      <div class="beans full gr"><h3>One bean</h3><div class="bn"></div></div>
      <figure class="sq fit"><img src="${A}/img/ewa.webp" width="1200" height="1200" alt="The letters E, W and A with a bean, in four coloured tiles" loading="lazy"></figure>
      <div class="sq">
      <canvas data-s="seed" role="img" aria-label="One bean changing into each letter of the name"></canvas><span class="name">Ewa Display</span></div>
    `,
  },
  {
    heading: "Ewa Display",
    body: [
      "Look at the shape long enough and it is a bean. In Yoruba, beans are ẹ̀wà, so that is the name of the font. One rounded form and one split make every letter in it.",
    ],
    gallery: `
      <div class="full wide tall gr">
      <canvas data-s="lockup" role="img" aria-label="The tile logo building itself letter by letter"></canvas></div>
    `,
  },
  {
    heading: "The System",
    fromSanity: true,
    body: [
      "We built the identity around a flexible system that could speak to multiple audiences across the country while maintaining its core character. The color palette celebrates the country's energy: the bold blues, vibrant reds, sunshine yellows, and fresh greens that run through African culture, agriculture, everyday life worked together to create a visual rhythm that felt both distinctly Nigerian and globally relevant.",
    ],
    gallery: `
      <figure class=""><img src="${A}/img/kv2.webp" width="1368" height="1368" alt="Key visual: the tile logo on sky blue" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/kv1.webp" width="1200" height="1200" alt="Key visual: the white logo over fields of colour, with a tambourine" loading="lazy"></figure>
      <div class="cols full" aria-label="Colour palette"><div style="background:#4458DD;color:#fff"><b>Indigo</b>Adire<br>#4458DD</div><div style="background:#F25A69;color:#17173B"><b>Pepper</b>Ata<br>#F25A69</div><div style="background:#FCC033;color:#17173B"><b>Corn</b>Agbado<br>#FCC033</div><div style="background:#89D86A;color:#17173B"><b>Leaf</b>Ewedu<br>#89D86A</div><div style="background:#00ACEF;color:#17173B"><b>Water</b>Omi<br>#00ACEF</div><div style="background:#F28C38;color:#17173B"><b>Orange</b>Osan<br>#F28C38</div></div>
    `,
  },
  {
    heading: "Afro-pop",
    body: [
      "That was my name for the look: ooo-culture meeting African print. The colours are loud on purpose.",
      "The grain is not only there to feel like cloth. Texture is part of our life. We already had the patterns, and they were clearly African, so I wanted the rest to feel in touch with the world too. Texture is how we sometimes interpret that&nbsp;as&nbsp;Africans.",
    ],
    gallery: `
      <div class="tex full">
      <canvas data-s="G" aria-hidden="true"></canvas><div class="r gr">
      <canvas data-s="G" aria-hidden="true"></canvas></div><span class="ln"></span><b style="left:3%">Flat</b><b style="right:3%">With grain</b><input type="range" min="0" max="100" value="50" aria-label="Compare flat colour with grain"></div>
      <div class="full wide gr">
      <canvas data-s="cloth" role="img" aria-label="Loose coloured beans swaying on blue, like the first fabric"></canvas></div>
    `,
  },
  {
    heading: "The Sound",
    body: [
      "Talking drum, shekere, agogô, trumpet, guitar, keys, voice, tambourine, speaker. They are cut from the same shapes as the letters, so you can hear the festival before you read its name.",
    ],
    gallery: `
      <div class="full two1">
      <canvas data-s="inst" role="img" aria-label="Nine instruments moving to a beat"></canvas></div>
      <div class="snd full">
      <canvas role="img" aria-label="Rings of sound spreading from a changing instrument"></canvas><button class="play" type="button">Click to play</button></div>
      <div class="full four"><img src="${A}/img/player-voice.webp" width="900" height="1350" alt="Voice poster" loading="lazy"><img src="${A}/img/player-drum.webp" width="900" height="1350" alt="Drum poster" loading="lazy"><img src="${A}/img/player-horn.webp" width="900" height="1350" alt="Horn poster" loading="lazy"><img src="${A}/img/player-keys.webp" width="900" height="1350" alt="Keys poster" loading="lazy"></div>
    `,
  },
  {
    heading: "The Crew",
    body: [
      "One colour for each job, with letters big enough to read across a park. The tickets, notepads and banners follow the same rule.",
    ],
    gallery: `
      <div class="hang full gr"><div style="--c:#222"><img src="${A}/img/tag-crew.webp" width="700" height="1000" alt="Crew tag" loading="lazy"></div><div style="--c:#fff"><img src="${A}/img/tag-press.webp" width="700" height="1000" alt="Press tag" loading="lazy"></div><div style="--c:#FCC033"><img src="${A}/img/tag-all-access.webp" width="700" height="1000" alt="All access tag" loading="lazy"></div></div>
      <figure class="full"><img src="${A}/img/tickets.webp" width="2400" height="1475" alt="Tickets for the Shut Down Concert" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/notepad.webp" width="1400" height="1400" alt="Two notepads: a dark blue cover with beans as music notes, and a light blue cover with the tile logo" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/rollup.webp" width="1400" height="1400" alt="Two roll-up banners: one with the logo and dates, one spelling Lagos in tiles" loading="lazy"></figure>
    `,
  },
  {
    heading: "Lagos to Nigeria",
    body: [
      "Abuja, Ibadan, Uyo and Owerri played too. The first two lines never move. Only the last one changes.",
    ],
    gallery: `
      <div class="full wide tall gr">
      <canvas data-s="cities" role="img" aria-label="The logo changing from Lagos to other cities"></canvas></div>
    `,
  },
  {
    heading: "Going Live",
    fromSanity: true,
    body: [
      "Post-covid, there were many uncertainties which led to low event turnout and sales from 2020 to 2021. The goal for 2022 was to drive event turnout, and merchandise sales, and to do that effectively, I knew it was important that we get people excited to be a part of the festival again.",
      "After the first visuals went live and we opened the store, we had our first batch of merchandise sold out in days, sales jumped over 70% from the previous years combined, the identity received special recognition from the UK World Music Day board and even won me a brand designer of the year award. Make Music Lagos then went from a growing local event to a recognised name on the global map.",
    ],
    gallery: `
      <div class="sq">
      <canvas data-s="count" role="img" aria-label="Countdown from seven days to one"></canvas></div>
      <figure class="sq fit"><img src="${A}/img/crowd-hug.webp" width="1198" height="798" alt="Friends laughing together at the concert" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/bassist.webp" width="1198" height="798" alt="A bassist singing in front of the logo on the stage screen" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/crowd-phone.webp" width="1198" height="798" alt="A woman filming the show with her phone up" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/crowd-stage.webp" width="1198" height="798" alt="The crowd at the front of the stage" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/stage-crowd.webp" width="1196" height="798" alt="A performer facing the crowd at night" loading="lazy"></figure>
    `,
  },
  {
    heading: "The Merch",
    body: [
      "The first batch sold out in days. These are the pieces from the store.",
    ],
    gallery: `
      <figure class=""><img src="${A}/img/hoodie-rack.webp" width="1196" height="798" alt="White hoodie with the tile logo" loading="lazy"></figure>
      <figure class=""><img src="${A}/img/hoodie-red.webp" width="1196" height="798" alt="Red hoodie with the colour field logo" loading="lazy"></figure>
      <figure class="sq fit"><img src="${A}/img/m-hats.webp" width="640" height="800" alt="Bucket hats" loading="lazy"></figure>
      <figure class="sq fit"><img src="${A}/img/m-shorts-green.webp" width="640" height="800" alt="Green shorts" loading="lazy"></figure>
      <figure class="full"><img src="${A}/img/tote.webp" width="1139" height="798" alt="Tote bag resting on a keyboard" loading="lazy"></figure>
    `,
  },
  {
    heading: "The Shut Down",
    body: [
      "We closed the festival at Muri Okunola Park on June 26, and the posters turned the volume up.",
    ],
    gallery: `
      <div class="full three"><img src="${A}/img/sd-drille.webp" width="791" height="992" alt="Johnny Drille poster" loading="lazy"><img src="${A}/img/sd-cavemen.webp" width="791" height="992" alt="The Cavemen poster" loading="lazy"><img src="${A}/img/sd-abdul.webp" width="791" height="992" alt="Mike Abdul poster" loading="lazy"></div>
    `,
  },
  {
    heading: "Credits",
    body: [
      "Creative Direction/Art Direction: Bolutife Awakan<br>Motion Designer: Oluwaseun Awakan<br>Graphic Designer: Oluwatimilehin Sode<br>Video Editor: Gbenga Owolabi",
      "Plus a team of 18 creatives across Nigeria.",
      "<span class=\"note\">Photos: Make Music Lagos, 2022. Music: West in Africa by John Bartmann. The motion, players, instruments, tickets, notepad and banners extend the 2022 system in 2026.</span>",
    ],
  },
];
