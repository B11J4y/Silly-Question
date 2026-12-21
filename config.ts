// EDIT ME. Put image files in public/photos/ and write paths like 'photos/us1.jpg'.
export const config = {
  name: 'my love',
  showIntro: false,    // the video's "Hi ___, I want to ask you something" screen
  showYesPopup: false, // the video's "I knew you would say yes!" popup
  intro: 'Here are some of our favorite pictures 😂📸',
  photos: [
    { src: '', caption: 'Photo 1' },
    { src: '', caption: 'Photo 2' },
    { src: '', caption: 'Photo 3' },
  ],
  letter: 'I just want you to know how incredibly grateful I am for you. Having you in my life is such a beautiful blessing. Thank you for your patience, your understanding, and for caring for me the way you do. You make my days brighter simply by being part of them. I love you so, so much.\n\nHappy Valentine’s Day! See you soon 💕',
  yesPhoto: '',
  // One reaction per "No" press; the last one repeats. photo is optional.
  cats: [
    ['Are you sure?', '🥺'], ['really??', '😿'], ['noooo??', '🙀'], ['Last chance?', '😿'],
    ['Boo pleaseeee', '😽'], ['I’m begging you', '😹'], ['I don’t want you anymore', '😾'],
    ['I’m just kidding! Pleaaaasee', '😻'], ['final answer?', '😿'], ['please don’t do this to me', '🙀'],
    ['ouch', '😿'], ['You don’t want me anymore?', '😭'], ['pleeeaaase', '🥺'], ['Have a heart!', '😢'],
    ['Why you so mean?', '😾'], ['Sorry, but you don’t have a choice now', '😼'],
  ].map(([caption, emoji]) => ({ caption, emoji, photo: '' })),
}
