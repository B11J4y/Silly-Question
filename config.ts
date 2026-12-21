// ALL website text and image paths live here. Change only what is between quotes.
export const config = {
  name: "my love", // used wherever you see {name} below
  pageTitle: "Will you be my Valentine?", // browser tab

  // Optional intro screen
  showIntro: false, // true = on, false = off
  introMessage: "Hi {name}, I want to ask you something…",
  introButton: "Proceed",

  // Question screen (a new line inside ` ` is a new line on the site)
  question: `BABIII, WILL
YOU BE MY
VALENTINE?`,
  yesLabel: "Yes",
  noLabel: "No",
  helperText: "Try clicking No… if you dare.",
  attemptsLabel: "Attempts:",

  // One reaction per "No" press, top to bottom. The last one repeats.
  cats: [
    { photo: "cats/cat1.jpg", caption: "Are you sure?" },
    { photo: "cats/cat2.jpg", caption: "really??" },
    { photo: "cats/cat3.jpg", caption: "noooo??" },
    { photo: "cats/cat4.jpg", caption: "Last chance?" },
    { photo: "cats/cat5.jpg", caption: "Boo pleaseeee" },
    { photo: "cats/cat6.jpg", caption: "I’m begging you" },
    { photo: "cats/cat7.jpg", caption: "I don’t want you anymore" },
    { photo: "cats/cat8.jpg", caption: "I’m just kidding! Pleaaaasee" },
    { photo: "cats/cat1.jpg", caption: "final answer?" },
    { photo: "cats/cat2.jpg", caption: "please don’t do this to me" },
    { photo: "cats/cat3.jpg", caption: "ouch" },
    { photo: "cats/cat4.jpg", caption: "You don’t want me anymore?" },
    { photo: "cats/cat5.jpg", caption: "pleeeaaase" },
    { photo: "cats/cat6.jpg", caption: "Have a heart!" },
    { photo: "cats/cat7.jpg", caption: "Why you so mean?" },
    { photo: "cats/cat8.jpg", caption: "Sorry, but you don’t have a choice now" },
  ],

  // Optional popup after "Yes"
  showYesPopup: false,
  yesPhoto: "", // e.g. "photos/her1.jpg"
  popupTitle: "I knew you would say yes!",
  popupText: "You can’t resist this, baby!",
  popupButton: "Proceed",

  // Celebration page
  thankYou: "Thank you for saying YES",
  greeting: "💖💘 Happy Valentine’s Day!",
  intro: "Here are some of our favorite pictures 😂📸", // gallery intro
  photos: [ // top to bottom; caption "" hides it
    { src: "photos/her1.jpg", caption: "Photo 1" },
    { src: "photos/her2.jpg", caption: "Photo 2" },
    { src: "photos/her3.jpg", caption: "Photo 3" },
    { src: "photos/her4.jpg", caption: "Photo 4" },
    { src: "photos/her5.jpg", caption: "Photo 5" },
    { src: "photos/her6.jpg", caption: "Photo 6" },
    { src: "photos/her7.jpg", caption: "Photo 7" },
  ],
  letterHeading: "💌 Special Message to you:",
  letterGreeting: "Hi {name},",
  // Leave an empty line between paragraphs
  letter: `I just want you to know how incredibly grateful I am for you. Having you in my life is such a beautiful blessing. Thank you for your patience, your understanding, and for caring for me the way you do. You make my days brighter simply by being part of them. I love you so, so much.

Happy Valentine’s Day! See you soon 💕`,

  // Shown only if an image path is empty
  photoPlaceholder: "📷 Placeholder",
  yesPhotoLabel: "Happy cat",
}

export const fill = (text: string) => text.replaceAll("{name}", config.name)
