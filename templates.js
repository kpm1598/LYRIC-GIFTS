/* Lyric Gifts — design templates (data-driven)
   HOW TO ADD A TEMPLATE (e.g. from Kasim's Canva works / keychain shapes):
   copy one object below, give it a unique id, change name/colours/layout.
   layout options: classic | collage | polaroid | heart | film | minimal | wish
   type: "photo"  -> customer photo is placed in the design
         "wish"   -> photo-less design, only name/wish text
   products: which products this design suits ("mug","keychain","mousepad","all")
*/
window.LG_TEMPLATES = [
  { id:"classic-photo", name:"Classic Photo", category:"Photo", type:"photo", layout:"classic", art:"classic", accent:"#ffb703", bg:"#2a1a2e", headline:"Your Photo", sub:"Full-wrap print", products:["all"] },
  { id:"collage-3", name:"Collage 3", category:"Photo", type:"photo", layout:"collage", art:"collage", accent:"#ff8fa3", bg:"#241426", headline:"3 Memories", sub:"Three photos, one mug", products:["mug","mousepad"] },
  { id:"polaroid", name:"Polaroid", category:"Photo", type:"photo", layout:"polaroid", art:"polaroid", accent:"#f4f1ea", bg:"#1d1420", headline:"Polaroid", sub:"Retro instant frame", products:["all"] },
  { id:"heart-frame", name:"Heart Frame", category:"Photo", type:"photo", layout:"heart", art:"heart", accent:"#ff5d8f", bg:"#2b1220", headline:"With Love", sub:"Heart-shaped photo", products:["all"] },
  { id:"film-strip", name:"Film Strip", category:"Photo", type:"photo", layout:"film", art:"film", accent:"#ffd166", bg:"#141414", headline:"Our Story", sub:"Cinema film look", products:["mug","mousepad"] },
  { id:"minimal-name", name:"Minimal Name + Photo", category:"Photo", type:"photo", layout:"minimal", art:"minimal", accent:"#a7c4bc", bg:"#101820", headline:"Name + Photo", sub:"Clean & simple", products:["all"] },
  { id:"happy-birthday", name:"Happy Birthday", category:"Wishes", type:"wish", layout:"wish", art:"wish-birthday", accent:"#ffb703", bg:"#2a1a2e", headline:"Happy Birthday!", sub:"Balloons & cake vibes", products:["all"] },
  { id:"happy-anniversary", name:"Happy Anniversary", category:"Wishes", type:"wish", layout:"wish", art:"wish-anniversary", accent:"#ff8fa3", bg:"#2b1220", headline:"Happy Anniversary", sub:"For the two of you", products:["all"] },
  { id:"best-brother", name:"Best Brother", category:"Wishes", type:"wish", layout:"wish", art:"wish-brother", accent:"#4cc9f0", bg:"#101820", headline:"Best Brother Ever", sub:"Bro code approved", products:["all"] },
  { id:"best-sister", name:"Best Sister", category:"Wishes", type:"wish", layout:"wish", art:"wish-sister", accent:"#ff8fa3", bg:"#241426", headline:"Best Sister Ever", sub:"Sisters by heart", products:["all"] },
  { id:"best-teacher", name:"Best Teacher", category:"Wishes", type:"wish", layout:"wish", art:"wish-teacher", accent:"#a7c4bc", bg:"#14201c", headline:"Best Teacher", sub:"Thank you for guiding us", products:["all"] },
  { id:"anime-theme", name:"Anime Theme", category:"Themes", type:"wish", layout:"wish", art:"wish-anime", accent:"#b388ff", bg:"#160f2e", headline:"Anime Vibes", sub:"For anime lovers", products:["all"] },
  { id:"pet-lover", name:"Pet Lover", category:"Themes", type:"wish", layout:"wish", art:"wish-pet", accent:"#ffb703", bg:"#201812", headline:"Pet Lover", sub:"Paws & love", products:["all"] },
  { id:"best-friend", name:"Best Friend", category:"Wishes", type:"wish", layout:"wish", art:"wish-friend", accent:"#ffd166", bg:"#1d1420", headline:"Best Friends Forever", sub:"Partners in crime", products:["all"] },
  { id:"congratulations", name:"Congratulations", category:"Wishes", type:"wish", layout:"wish", art:"wish-congrats", accent:"#80ed99", bg:"#10201a", headline:"Congratulations!", sub:"You did it!", products:["all"] },
  { id:"thank-you", name:"Thank You", category:"Wishes", type:"wish", layout:"wish", art:"wish-thankyou", accent:"#f4f1ea", bg:"#201812", headline:"Thank You", sub:"Grateful for you", products:["all"] }
];

/* --- Recreated from Kasim's previous Canva mug-wrap work (18 designs) ---
   PRIVACY: layouts only. Placeholder photo slots + sample name "Your Name".
   Never publish actual customer photos/names from the originals. */
window.LG_TEMPLATES.push(
  { id:"sunflower-polaroid-birthday", name:"Sunflower Polaroid Birthday", category:"Previous Work", type:"photo", layout:"sunflower-polaroid", art:"sunflower-polaroid", accent:"#b7791f", bg:"#fff8e7", headline:"Happy Birthday, Your Name", sub:"2 tilted polaroids · sunflowers · tape strips", products:["mug"] },
  { id:"minimal-script-name", name:"Minimal Script Name", category:"Previous Work", type:"photo", layout:"minimal-script", art:"minimal-script", accent:"#222222", bg:"#ffffff", headline:"HAPPY BIRTHDAY · Your Name", sub:"Big script name · 2 blob photos", products:["mug"] },
  { id:"confetti-polaroid", name:"Confetti Polaroid", category:"Previous Work", type:"photo", layout:"confetti-polaroid", art:"confetti-polaroid", accent:"#d62828", bg:"#fff6ec", headline:"Happy Birthday, Your Name", sub:"2 polaroids · hearts & confetti · red script", products:["mug"] },
  { id:"floral-wreath-name", name:"Floral Wreath Name", category:"Previous Work", type:"wish", layout:"floral-wreath", art:"floral-wreath", accent:"#c2557a", bg:"#fff8f0", headline:"Your Name", sub:"Pink rose wreath · no photo needed", products:["mug"] },
  { id:"friendship-quote", name:"Friendship Quote", category:"Previous Work", type:"photo", layout:"friendship-quote", art:"friendship-quote", accent:"#b7791f", bg:"#fff8e7", headline:"Best Friends · Your Name", sub:"2 tilted photos · quote in centre · sunflowers", products:["mug"] },
  { id:"balloon-script", name:"Balloon Script", category:"Previous Work", type:"photo", layout:"balloon-script", art:"balloon-script", accent:"#e5989b", bg:"#ffffff", headline:"Happiest Birthday, Your Name", sub:"Photo left · thin script · balloons & hearts", products:["mug"] },
  { id:"sweetest-birthday", name:"Sweetest Birthday", category:"Previous Work", type:"photo", layout:"sweetest", art:"sweetest", accent:"#9d4e6b", bg:"#fde2e4", headline:"Sweetest Birthday, Your Name", sub:"Blush pink · bold serif · blob photo + party hat", products:["mug"] },
  { id:"brown-collage-3", name:"Brown Collage 3", category:"Previous Work", type:"photo", layout:"brown-collage", art:"brown-collage", accent:"#ffffff", bg:"#4a2c1a", headline:"Best Brother Ever · Your Name", sub:"Chocolate brown · 3 photos in a row · hearts", products:["mug"] },
  { id:"photo-grid-collage", name:"Photo Grid Collage", category:"Previous Work", type:"photo", layout:"photo-grid", art:"photo-grid", accent:"#c2557a", bg:"#fff6ec", headline:"Happy Birthday My Love", sub:"5–6 rounded photos grid · brush label", products:["mug","mousepad"] },
  { id:"botanical-friendship", name:"Botanical Friendship", category:"Previous Work", type:"photo", layout:"botanical", art:"botanical", accent:"#5a7d5a", bg:"#f2f5ec", headline:"Friends Forever · Your Name", sub:"Sage leaves border · quote block · 3 photos", products:["mug"] },
  { id:"initial-wreath", name:"Initial Wreath", category:"Previous Work", type:"photo", layout:"initial-wreath", art:"initial-wreath", accent:"#2a9d8f", bg:"#e6f4ea", headline:"Y · Your Name", sub:"Mint · floral wreath initial · scallop photo", products:["mug"] },
  { id:"best-family-script", name:"Best Family Script", category:"Previous Work", type:"photo", layout:"family-script", art:"family-script", accent:"#333333", bg:"#f1ead9", headline:"Best Family Ever", sub:"Newspaper texture · 2 photos · big script", products:["mug"] },
  { id:"cute-family-green", name:"Cute Family Green", category:"Previous Work", type:"photo", layout:"cute-family", art:"cute-family", accent:"#3a7d44", bg:"#ffffff", headline:"Our Cute Family", sub:"Green blob photos · cartoon stickers · script", products:["mug"] }
);
