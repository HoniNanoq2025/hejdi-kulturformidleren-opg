let gallery = document.querySelector(".gallery-container");

let images = [
  "./media/M8DYOCA_EC001.png",
  "./media/MS01-The_Associated_Press.png",
  "./media/death_on_the_nile-cropped.png",
  "./media/evil_under_the_sun.png",
  "./media/Hook.png",
  "./media/secret-garden-MS-709x709.png",
  "./media/MS-becoming-jane-666x750.png",
  "./media/MS-divine-secrets-ya-ya-sisterhood.png",
  "./media/MS-nanny-mcphee.png",
  "./media/Best_Exotic_Marigold_Hotel_MS_485x485.png",
  "./media/MS-HP-half-blood-prince.png",
  "./media/downton-abbey-season-1.png",
];

images.forEach((Element) => {
  gallery.innerHTML += `<img src='${Element}' class='img'>`;
});
