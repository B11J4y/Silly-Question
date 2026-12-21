// ALL website text and image paths live here. Change only what is between quotes.
export const config = {
  name: "Embe của anh", // used wherever you see {name} below
  pageTitle: "Em làm người yêu anh nha?", // browser tab

  // Optional intro screen
  showIntro: false, // true = on, false = off
  introMessage: "Hé lo Hé la bé Pủm của anh, câu hỏi dành cho em nè…",
  introButton: "Tiếp",

  // Question screen (a new line inside ` ` is a new line on the site)
  question: `Công túa nhỏ oi, em
có muốn làm người yeu 
cụa Bi bếu hong?`,
  yesLabel: "Dạ cóa",
  noLabel: "Dell :)(",
  helperText: "Em thử ấn từ chối toi xem >:(",
  attemptsLabel: "Số lần tui bị ẻm từ :",

  // One reaction per "No" press, top to bottom. The last one repeats.
  cats: [
    { photo: "cats/cat1.jpg", caption: "Em chắc chua?" },
    { photo: "cats/cat2.jpeg", caption: "Thiệt hở" },
    { photo: "cats/cat3.jpg", caption: "Hong muốn hở" },
    { photo: "cats/cat4.jpeg", caption: "Cơ hội cuối á" },
    { photo: "cats/cat5.jpeg", caption: "Baby oi làm ơn mà" },
    { photo: "cats/cat6.jpeg", caption: "Xin em á" },
    { photo: "cats/cat7.jpeg", caption: "Hoi hỏng thèm nũa" },
    { photo: "cats/cat8.jpeg", caption: "Giỡn thoi, đừng mà" },
    { photo: "cats/cat1.jpg", caption: "Cuối cùng là ...." },
    { photo: "cats/cat2.jpeg", caption: "Đừng làm vạy với anh mà" },
    { photo: "cats/cat3.jpg", caption: "OAAAAA!!!" },
    { photo: "cats/cat4.jpeg", caption: "Em hỏng muốn anh nũa hở" },
    { photo: "cats/cat5.jpeg", caption: "Làm on đi mờ" },
    { photo: "cats/cat6.jpeg", caption: "" },
    { photo: "cats/cat7.jpeg", caption: "Sao em lại làm vạy" },
    { photo: "cats/cat8.jpeg", caption: "Sorry, but you don’t have a choice now" },
  ],

  // Optional popup after "Yes"
  showYesPopup: false,
  yesPhoto: "", // e.g. "photos/her1.jpg"
  popupTitle: "Yay, mình cua được ẻm ròi",
  popupText: "Em hong cưỡng được toi đau",
  popupButton: "Tiếp",

  // Celebration page
  thankYou: "Mơn baby, anh vui lắm á",
  greeting: "💖💘",
  intro: "Mọi người nhìn xem công túa của tui xinh hong nè 📸", // gallery intro
  photos: [ // top to bottom; caption "" hides it
    { src: "photos/her1.jpg", caption: "Má phính" },
    { src: "photos/her2.jpg", caption: "Cổ chơm tui" },
    { src: "photos/her3.jpg", caption: "Embe" },
    { src: "photos/her4.jpg", caption: "Đôi mắt long lanh lóng lánh" },
    { src: "photos/her5.jpg", caption: "Thỏ con" },
    { src: "photos/her6.jpg", caption: "Thiên nga" },
    { src: "photos/her7.jpg", caption: "Chị em xinh đoi" },
  ],
  letterHeading: "💌 Lời thủ thỉ thù thì của anh:",
  letterGreeting: "Baby oi,",
  // Leave an empty line between paragraphs
  letter: `Anh chỉ muốn nói là anh rất trân trọng khi được tìm hiểu một người như em, một cô bé hoạt bát, năng động, anh khong biết mình là người như nào trong mắt em, nhưng anh muốn bản thân trở thành một người ấm áp và giành cho em nhiều tình cảm nhất em gặp được, một người luôn quan tâm đến em và cố gắng để yêu và hiểu chính con người thật của em. Anh biết cuộc sống này khắc nghiệp lắm, nên anh muốn dùng sự dịu dàng anh để yeu thương mà chăm sóc em. Thương em nhất, công chúa nhỏ của anh!

Hẹn em first date tháng 3 năm sau 💕`,

  // Shown only if an image path is empty
  photoPlaceholder: "📷 Placeholder",
  yesPhotoLabel: "Happy cat",
}

export const fill = (text: string) => text.replaceAll("{name}", config.name)
