export type LyricSection = {
  label: string; // VERSE 1, CHORUS, BRIDGE, etc.
  lines: string[];
};

export type Song = {
  slug: string;
  title: string;
  artist: string;
  duration: string; // mm:ss shown next to the play scrubber
  audioSrc: string; // Path to the audio file
  dedication: string; // short italic line under the title, like a caption
  photos: {
    src: string; // path in /public/photos
    caption: string;
  }[];
  letter: {
    heading: string;
    paragraphs: string[];
    signOff: string;
  };
  lyrics: LyricSection[];
};

// ─────────────────────────────────────────────────────────────────────────
// Fill in your own photos (drop files into /public/photos and update the
// "src" paths below) and your own words in "letter". Song lyrics have been
// left as labeled placeholders — copyright means I can't pre-fill the real
// lyrics, but the layout, scrolling and styling are fully wired up. Just
// replace the placeholder lines with the actual verses/chorus and it will
// render exactly the same way.
// ─────────────────────────────────────────────────────────────────────────

export const songs: Song[] = [
  {
    slug: "wonderwall",
    title: "Wonderwall",
    artist: "Oasis",
    duration: "4:18",
    audioSrc: "/songs/wonderwall.mp3",
    dedication: "the one that started it all",
    photos: [
      { src: "/photos/5.jpg", caption: "oasis on screen, us right here" },
      { src: "/photos/6.jpg", caption: "photobooth + us, the full picture" },
    ],
    letter: {
      heading: "Letter for my baby",
      paragraphs: [
        "\"Because maybe... You're gonna be the one that saves me... And after all... You're my wonderwall\"",
        "I never realized until we met that I would relate to this song so much, not just me, but also maybe you. I really believe that you were the one who saved me, that you're my Wonderwall"
      ],
      signOff: "— always yours",
    },
    lyrics: [
      { label: "Verse 1", lines: ["Today is gonna be the day", "That they're gonna throw it back to you", "By now, you should've somehow", "Realised what you gotta do", "I don't believe that anybody", "Feels the way I do about you now"] },
      { label: "Verse 2", lines: ["Backbeat, the word is on the street", "That the fire in your heart is out", "I'm sure you've heard it all before", "But you never really had a doubt", "I don't believe that anybody", "Feels the way I do about you now"] },
      { label: "Pre-Chorus", lines: ["And all the roads we have to walk are winding", "And all the lights that lead us there are blinding", "There are many things that I would like to say to you", "But I don't know how"] },
      { label: "Chorus", lines: ["Because maybe", "You're gonna be the one that saves me", "And after all", "You're my wonderwall"] },
      { label: "Verse 3", lines: ["Today was gonna be the day", "But they'll never throw it back to you", "By now, you should've somehow", "Realised what you're not to do", "I don't believe that anybody", "Feels the way I do about you now"] },
      { label: "Pre-Chorus", lines: ["And all the roads that lead you there were winding", "And all the lights that light the way are blinding", "There are many things that I would like to say to you", "But I don't know how"] },
      { label: "Chorus", lines: ["I said maybe", "You're gonna be the one that saves me", "And after all", "You're my wonderwall", "I said maybe (I said maybe)", "You're gonna be the one that saves me", "And after all", "You're my wonderwall"] },
      { label: "Outro", lines: ["I said maybe (I said maybe)", "You're gonna be the one that saves me (That saves me)", "You're gonna be the one that saves me (That saves me)", "You're gonna be the one that saves me (That saves me)"] },
    ],
  },
  {
    slug: "last-night-on-earth",
    title: "Last Night on Earth",
    artist: "Green Day",
    duration: "4:04",
    audioSrc: "/songs/last-night-on-earth.mp3",
    dedication: "if it all ended tomorrow, still you",
    photos: [
      { src: "/photos/3.jpg", caption: "close up, smiling at you" },
      { src: "/photos/4.jpg", caption: "photobooth memories" },
    ],
    letter: {
      heading: "Letter for my baby",
      paragraphs: [
        "\"My beatin' heart belongs to you... I walked for miles 'til I found you... I'm here to honour you... If I lose everything in the fire... I'm sendin' all my love to you\"",
        "No matter what happens, no matter how low we get, as in no matter what situation I'm in, I'd still walk for miles just to find you, and I'll like to dedicate everything just for you"
      ],
      signOff: "— always yours",
    },
    lyrics: [
      { label: "Verse 1", lines: ["I text a postcard sent to you, did it go through?", "Sendin' all my love to you", "You are the moonlight of my life every night", "Givin' all my love to you"] },
      { label: "Chorus", lines: ["My beatin' heart belongs to you", "I walked for miles 'til I found you", "I'm here to honor you", "If I lose everything in the fire", "I'm sendin' all my love to you"] },
      { label: "Verse 2", lines: ["With every breath that I am worth here on Earth", "I'm sendin' all my love to you", "So if you dare to second-guess, you can rest", "Assured that all my love's for you"] },
      { label: "Chorus", lines: ["My beatin' heart belongs to you", "I walked for miles 'til I found you", "I'm here to honor you", "If I lose everything in the fire", "I'm sendin' all my love to you"] },
      { label: "Instrumental Break", lines: ["(Instrumental Break)"] },
      { label: "Chorus", lines: ["My beatin' heart belongs to you", "I walked for miles 'til I found you", "I'm here to honor you", "If I lose everything in the fire", "Did I ever make it through?"] },
    ],
  },
  {
    slug: "when-i-met-you",
    title: "When I Met You",
    artist: "Apo Hiking Society", // placeholder guess — update artist if different
    duration: "3:52",
    audioSrc: "/songs/when-i-met-you.mp3",
    dedication: "the day everything made sense",
    photos: [
      { src: "/photos/1.jpg", caption: "mirror selfie, looking good" },
      { src: "/photos/2.jpg", caption: "late night with you" },
    ],
    letter: {
      heading: "Letter for my baby",
      paragraphs: [
        "\"You gave me a reason for my being... And I love what I'm feelin'... You gave me a meaning to my life... Yes, I've gone beyond existing... And it all began when I met you\"",
        "I'd like to dedicate this song to you, because before I met you, I was only freestyling life, but then I started to really love my life and take better care of my self, and you were the reason why, because you came into my life."
      ],
      signOff: "— always yours",
    },
    lyrics: [
      { label: "Verse 1", lines: ["There I was an empty piece of a shell", "Just mindin' my own world", "Without even knowin' what love and life were all about", "Then you came", "You brought me out of the shell", "You gave the world to me", "And before I knew", "There I was so in love with you"] },
      { label: "Chorus", lines: ["You gave me a reason for my being", "And I love what I'm feelin'", "You gave me a meaning to my life", "Yes, I've gone beyond existing", "And it all began when I met you"] },
      { label: "Verse 2", lines: ["I love the touch of your hair", "And when I look in your eyes", "I just know, I know I'm on to something good", "And I'm sure, my love for you will endure", "Your love will light up my world", "And take all my cares away with the aching part of me"] },
      { label: "Chorus", lines: ["You gave me a reason for my being", "And I love what I'm feelin'", "You gave me a meaning to my life", "Yes, I've gone beyond existing", "And it all began when I met you"] },
      { label: "Bridge", lines: ["You taught me how to love", "You showed me how tomorrow and today", "My life is diff'rent from the yesterday", "And you, you taught me how to love", "And darling, I will always cherish you", "Today, tomorrow and forever"] },
      { label: "Verse 3", lines: ["And I'm sure when evening comes around", "I know we'll be making love like never before", "My love, who could ask for more?"] },
      { label: "Chorus", lines: ["You gave me a reason for my being", "And I love what I'm feelin'", "You gave me a meaning to my life", "Yes, I've gone beyond existing", "And it all began when I met you", "When I met you"] },
      { label: "Outro", lines: ["You gave me a reason for my being", "And I love what I'm feelin'", "You gave me a meaning to my life", "Yes, I've gone beyond existing", "And it all began when I met you", "When I met you"] },
    ],
  },
];

export function getSong(slug: string) {
  return songs.find((s) => s.slug === slug);
}
