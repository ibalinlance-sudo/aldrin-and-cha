import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Aldrin and Cha": the site shows the groom first.
  groom: "Aldrin",
  bride: "Cha",
  groomFull: "Aldrin L. Macaraig",
  brideFull: "Charlles Irish M. Soriano",
  monogram: ["A", "C"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the dark loading screen and the hero photo (made from coupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "#AldrinAndCha2027", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 4:00 PM, reception to follow
  dateISO: "2027-03-19T16:00:00+08:00",
  dateLabel: "March 19, 2027",
  endISO: "2027-03-19T22:00:00+08:00", // after the reception (for search engines' event listing)

  meta: {
    title: "Aldrin & Cha · March 19, 2027 · Wedding Invitation",
    description: "Together with their families, Aldrin & Cha joyfully invite you to celebrate their wedding on Friday, March 19, 2027 — ceremony at 4:00 PM at St. Therese of the Child Jesus and the Holy Face Parish Church, Talisay, Lipa City, and reception to follow at Mountain Rock Resort, Talisay, Lipa City. Open your invitation and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (og/LinkPreview.png)
    image: "/og/LinkPreview.png",
    imageWidth: 1734, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 907,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/All%20My%20Life%20(1979)%20Instrumental%20Cover%20America.mp3",

  // Ceremony at the parish church, reception at the resort (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "St. Therese of the Child Jesus and the Holy Face Parish Church",
    address: "Santo Tomas–Lipa Rd, Talisay, Lipa City, 4217 Batangas",
    time: "4:00 PM",
    image: "ceremony",
    images: ["/images/details/ceremony.webp"] as string[], // sepia pencil sketch of the church
    mapUrl: "https://maps.app.goo.gl/xuGEEnXJcYrzfas86",
  },
  reception: {
    label: "Reception",
    name: "Mountain Rock Resort",
    address: "Santo Tomas–Lipa Rd, Lipa City, Batangas",
    time: "To follow",
    image: "reception",
    images: ["/images/details/reception.webp"] as string[], // sepia pencil sketch of the resort
    mapUrl: "https://maps.app.goo.gl/SBBFEEVKsKJs7g3s7",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // "" hides the section — paste the couple's film link in the dashboard
    thumbnail: "/images/landscape/couples%20(7).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "Two Hearts, One Story",
    intro: "“Love is patient, love is kind… It always protects, always trusts, always hopes, always perseveres.” — 1 Corinthians 13:4, 7",
    chapters: [
      { when: "The beginning", title: "Two Callings", image: "/images/portrait/couples%20(5).webp",
        text: "Two ordinary paths, two busy lives — each one quietly leading toward the other long before either of them knew it." },
      { when: "Getting to know you", title: "Endless Conversations", image: "/images/portrait/couples%20(7).webp",
        text: "Long talks over good food, laughter that made the hours disappear, and the comfort of finding someone who simply understands. Somewhere between the stories and the smiles, a friendship became something more." },
      { when: "Growing together", title: "Through Every Season", image: "/images/portrait/couples%20(10).webp",
        text: "Through busy days and quiet ones, they learned to pray together, to listen, and to choose each other again and again — building on a foundation that lasts." },
      { when: "The question", title: "Forever Starts with Yes", image: "/images/portrait/couples%20(4).webp",
        text: "One unforgettable moment, one ring and one heartfelt question. Aldrin asked Cha to spend the rest of her life with him — and she said yes." },
      { when: "March 19, 2027", title: "Our Forever Begins", image: "/images/portrait/couples%20(2).webp",
        text: "“So they are no longer two, but one.” — Matthew 19:6. On March 19, 2027, before God, our families and our dearest friends, we will say “I do” at St. Therese of the Child Jesus and the Holy Face Parish Church — and we would love for you to be there." },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "3:30 PM", label: "Guest Arrival", place: "St. Therese of the Child Jesus and the Holy Face Parish Church", note: "Kindly be seated 30 minutes before the ceremony" },
    { time: "4:00 PM", label: "Wedding Ceremony", place: "St. Therese of the Child Jesus and the Holy Face Parish Church" },
    { time: "To follow", label: "Reception", place: "Mountain Rock Resort, Lipa City", icon: "program" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful — and we want you to rest well. Here are a few places close to the reception in Lipa City that we happily recommend.",
    note: "Rooms may fill up around our wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to message us — we’d love to help.",
    // photos: the hotels' own listing photos (provided by the properties via Agoda), credited on each card (public/images/stay)
    hotels: [
      {
        name: "3 Peaks Resort & Boutique Hotel",
        address: "Dagatan Road cor. Alaminos–Lipa Road, Brgy. Talisay, Lipa City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=3+Peaks+Resort+and+Boutique+Hotel+Talisay+Lipa+City",
        note: "The closest to our celebration — right in Talisay, at the foot of the mountains. Suites from standard to executive, an outdoor pool, a spa and a restaurant on site; pet-friendly and wheelchair accessible.",
        images: ["/images/stay/3-peaks.webp"],
        credit: "3 Peaks Resort & Boutique Hotel via Agoda",
        creditUrl: "https://www.agoda.com/",
      },
      {
        name: "The Suites at Mount Malarayat",
        address: "Mount Malarayat Golf & Country Club, Brgy. Dagatan, Lipa City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Suites+at+Mount+Malarayat+Lipa+City",
        note: "A quiet stay inside the golf and country club estate, next door to Talisay. A large pool, tennis court, spa and a kids’ club — lovely for families making a weekend of it.",
        images: ["/images/stay/malarayat.webp"],
        credit: "The Suites at Mount Malarayat via Agoda",
        creditUrl: "https://www.agoda.com/",
      },
      {
        name: "Solano Hotel & Resort at Casa Ysabel",
        address: "Casa Ysabel, G. A. Solis Street, Poblacion, Lipa City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Solano+Hotel+and+Resort+Casa+Ysabel+Lipa+City",
        note: "Filipino-Spanish charm beside the Lipa Cathedral, in the heart of the city — with a courtyard, an outdoor pool and a coffee shop.",
        images: ["/images/stay/casa-ysabel.webp"],
        credit: "Solano Hotel & Resort at Casa Ysabel via Agoda",
        creditUrl: "https://www.agoda.com/",
      },
      {
        name: "Hotel 1925",
        address: "Lamar, Pilahan Street, Brgy. Sabang, Lipa City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+1925+Lipa+City",
        note: "A boutique hotel in a restored warehouse, full of old-world character: machuca tiles, a grand staircase, 16 suites and two restaurants.",
        images: ["/images/stay/hotel-1925.webp"],
        credit: "Hotel 1925 via Agoda",
        creditUrl: "https://www.agoda.com/",
      },
      {
        name: "AMALFI718 Hotel",
        address: "Km 84, President Jose P. Laurel Highway, Brgy. Sabang, Lipa City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=AMALFI718+Hotel+Lipa+City",
        note: "A boutique hotel right across from SM City Lipa, with an outdoor pool, a restaurant and a lounge — easy for shopping and dining nearby.",
        images: ["/images/stay/amalfi718.webp"],
        credit: "AMALFI718 Hotel via Agoda",
        creditUrl: "https://www.agoda.com/",
      },
    ] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Lipa City",
    intro: "Staying a little longer? Here are a few places we love near the church and the reception.",
    spots: [] as Spot[],
  },

  // Guest attire color palette
  motif: [
    { name: "Chocolate Brown", hex: "#3F2318" },
    { name: "Espresso Brown", hex: "#6B4530" },
    { name: "Caramel Brown", hex: "#B07A45" },
    { name: "Mocha Brown", hex: "#C9A084" },
    { name: "Beige Brown", hex: "#E8D2B5" },
  ],

  dressCode: {
    subtitle: "Formal & Semi-Formal Attire", // under the title (the motif's name); "" = none
    guideImage: "/images/details/guests.webp", // attire illustration under the banner; "" = none
    showGuide: false, // off: the Guests group below already shows this illustration
    kind: "Guest Attire Color Palette", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    // one item per line = a bulleted list; a line in CAPITALS = its heading. "" = none
    intro: "",
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Formal attire: Barong Tagalog & black pants",
        ladies: "Formal attire: Filipiniana in camel color",
        colors: ["#C19A6B"],
        note: "Camel",
        image: "/images/details/principal_sponsors.webp",
        hidden: false,
      },
      {
        title: "Entourage",
        gentlemen: "Formal attire: Barong Tagalog & black pants",
        ladies: "Formal attire: beige floor-length gown",
        colors: ["#E8D2B5"],
        note: "Beige",
        image: "/images/details/entourage.webp",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "Semi-formal attire: long-sleeve polo or dress shirt with slacks",
        ladies: "Semi-formal attire: long or midi dress",
        colors: ["#3F2318", "#6B4530", "#B07A45", "#C9A084", "#E8D2B5"],
        note: "We would love to see you in beige brown, mocha brown, caramel brown, espresso brown and chocolate brown.",
        image: "/images/details/guests.webp",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "Macaraig & Soriano Families",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Mr. Amado L. Macaraig (Deceased)", nickname: "", role: "Parent of the Groom", status: "approved" },
    { name: "Mrs. Alona L. Macaraig", nickname: "", role: "Parent of the Groom", status: "approved" },
    { name: "Mr. Charlie A. Soriano", nickname: "", role: "Parent of the Bride", status: "approved" },
    { name: "Mrs. Ma. Eva M. Soriano", nickname: "", role: "Parent of the Bride", status: "approved" },
    { name: "Mr. Reynaldo B. Adriano", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Julie T. Adriano", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rene M. Atienza", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Susan J. Atienza", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Arcangel P. Bagsic", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Charity B. Bagsic", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Christopher M. Cueto", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Anna Liza C. Cueto", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Marlon D. De Torres", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Ruthcel L. De Torres", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Anthony C. Marasigan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Anne Kenneth G. Marasigan", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Zosimo G. Mercado", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Lorena B. Mercado", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Willie A. Rosales", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Genelou R. Rosales", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Joselito P. Samson", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Gina B. Samson", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Cornelio V. Toreja", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Eileen R. Toreja", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Noel V. Toreja", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Aurea Angelica P. Toreja", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Reymar L. Trilles", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Reche M. Feliciano", nickname: "", role: "Ninang", status: "approved" },
    { name: "Charlene Soriano-Jacobe", nickname: "", role: "Matron of Honor", status: "approved" },
    { name: "Paul Ian B. Bagsic", nickname: "", role: "Best Man", status: "approved" },
    { name: "Maricris T. Adriano", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Marc Oliver B. Bagsic", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Lizzie Anne O. Manalili", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Marc Joseph B. Bagsic", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Eianah Ashley L. Ingco", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Alron Shannen F. Trilles", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Desiree D. Sanchez", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jherlyn P. Mendoza", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Dyseree C. Abaday", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Mylex C. Caringal", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Maricar J. Mabaquiao", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Maria Milagrosa E. Mabaquiao", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Christine May M. Hosmillo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "John Loyd L. Reantaso", nickname: "", role: "Groomsman", status: "approved" },
    { name: "John Hilton A. Alcantara", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Patrick Henry T. Guillen", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Jeremiah Kyle Salarda", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Mark Johan D. Macaraig", nickname: "", role: "Groomsman", status: "approved" },
    { name: "John Mark A. Geronimo", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Ivan Christian F. Soriano", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Ma. Flordeliza May C. Soriano", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Cataleya Therese S. Jacobe", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Zach Gabriel M. Hosmillo", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "Christian Jake C. Soriano", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Drake G. Reantaso", nickname: "", role: "Coin Bearer", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "February 19, 2027",
    // "A note on guests"
    message:
      "Our wedding is strictly by personal invitation only, with a limited number of guests. Only guests included in our official guest list will be allowed to enter — plus ones are not allowed unless personally invited. Kindly confirm your attendance through this website on or before February 19, 2027.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Wedding Reminders" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Wedding Reminders",
    intro: "A few gentle notes, so that all of us may simply be present and enjoy the day together.",
    photos: [
      "/images/portrait/couples%20(5).webp", "/images/portrait/couples%20(10).webp", "/images/portrait/couples%20(7).webp",
    ] as string[],
    items: [
      { title: "Formal Attire", text: "We would love to see you dressed in our colours of champagne gold, beige and brown. Gentlemen, a suit or blazer in beige or brown; ladies, a long or midi dress in any of our three shades." },
      { title: "By Personal Invitation Only", text: "Ours is an intimate celebration, shared with a limited number of family and friends. Admission is reserved for those named on our guest list, and we are so grateful you are among them." },
      { title: "Plus One", text: "We have reserved a seat in your honor. As much as we wish we could welcome everyone, we are unable to accommodate guests beyond those named on your invitation." },
      { title: "Arrival", text: "The ceremony begins promptly at 4:00 PM at St. Therese of the Child Jesus and the Holy Face Parish Church, Talisay, Lipa City. Kindly be seated by 3:30 PM so we may begin together, unhurried." },
      { title: "Reception", text: "After we say “I do,” please join us for dinner and celebration at Mountain Rock Resort, Santo Tomas–Lipa Road, Lipa City, Batangas." },
      { title: "Gift Guide", text: "Your presence and your prayers are the truest gifts we could hope for. Should you wish to bless us further, a monetary gift as we begin our married life would be warmly appreciated." },
      { title: "Unplugged Ceremony", text: "During the ceremony, we invite you to set your phones aside and share the moment with us, while our photographers capture it. Afterwards, snap away, and share your photos with #AldrinAndCha2027." },
      { title: "RSVP", text: "Kindly let us know whether you can join us through this website on or before February 19, 2027. Your reply helps us prepare a place for you." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "We request your prayers and presence above all else. However, monetary gifts for our future as we begin married life together would be much appreciated.\n\nThank you for being part of our love story.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [
      { bank: "BDO", accountName: "Charlles Irish M. Soriano", accountNumber: "**********9991", qr: "/QR/BDO.png" },
    ] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // account cards appear once one is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["explore"] as string[], // Explore: no places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the church is named above it on the card; the resort below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "03 · 19 · 27"] as string[],
    bouquet: "/decoration/bottom-left.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(6).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/card-d.webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(6).webp" },
      envRight: { m: "/images/portrait/couples%20(9).webp" },
      envCenter: { m: "/images/portrait/couples%20(1).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(3).webp",
      "/images/portrait/couples%20(9).webp",
      "/images/portrait/couples%20(1).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/portrait/couples%20(8).webp", d: "/images/landscape/couples%20(8).webp" },
      { m: "/images/portrait/couples%20(2).webp", d: "/images/landscape/couples%20(1).webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
