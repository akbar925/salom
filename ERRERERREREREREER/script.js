const talabalar = [
    { id: 1, name: "Ali", surname: "Valiyev", age: 15, score: 85 },
    { id: 2, name: "Olima", surname: "G'aniyeva", age: 16, score: 92 },
    { id: 3, name: "Sardor", surname: "Karimov", age: 14, score: 78 },
    { id: 4, name: "Madina", surname: "Aslanova", age: 17, score: 95 },
    { id: 5, name: "Javohir", surname: "Tursunov", age: 15, score: 64 },
    { id: 6, name: "Zuhra", surname: "Ismoilova", age: 16, score: 88 },
    { id: 7, name: "Bobur", surname: "Rahimov", age: 14, score: 72 },
    { id: 8, name: "Laylo", surname: "Hamidova", age: 17, score: 91 },
    { id: 9, name: "Doston", surname: "Ergashev", age: 15, score: 55 },
    { id: 10, name: "Nozima", surname: "Sodiqova", age: 16, score: 82 },
    { id: 11, name: "Aziz", surname: "Murodov", age: 14, score: 68 },
    { id: 12, name: "Kamola", surname: "Akbarova", age: 17, score: 99 },
    { id: 13, name: "Farrux", surname: "Qodirov", age: 15, score: 77 },
    { id: 14, name: "Guli", surname: "Yusupova", age: 16, score: 84 },
    { id: 15, name: "Rustam", surname: "Aliyev", age: 14, score: 90 },
    { id: 16, name: "Nigora", surname: "Botirova", age: 17, score: 83 },
    { id: 17, name: "Otabek", surname: "Nasimov", age: 15, score: 71 },
    { id: 18, name: "Dilshod", surname: "Xalilov", age: 16, score: 62 },
    { id: 19, name: "Shahnoza", surname: "Umarova", age: 14, score: 96 },
    { id: 20, name: "Jasur", surname: "Soliyev", age: 17, score: 75 },
    { id: 21, name: "Malika", surname: "Abduvohidova", age: 15, score: 89 },
    { id: 22, name: "Anvar", surname: "Jo'rayev", age: 16, score: 80 },
    { id: 23, name: "Mohira", surname: "Toshpo'latova", age: 14, score: 93 },
    { id: 24, name: "Sanjar", surname: "Yo'ldoshev", age: 17, score: 67 },
    { id: 25, name: "Sevara", surname: "Mirzayeva", age: 15, score: 86 },
    { id: 26, name: "Miraziz", surname: "Shokirov", age: 16, score: 74 },
    { id: 27, name: "Ruhshona", surname: "Mansurova", age: 14, score: 81 },
    { id: 28, name: "Sunnat", surname: "Fayzullayev", age: 17, score: 94 },
    { id: 29, name: "Barno", surname: "Raxmonova", age: 15, score: 70 },
    { id: 30, name: "Shaxzod", surname: "Bekmurodov", age: 16, score: 87 },
    { id: 31, name: "Iroda", surname: "Normatova", age: 14, score: 65 },
    { id: 32, name: "Akmal", surname: "Saidov", age: 17, score: 79 },
    { id: 33, name: "Zilola", surname: "Xusanova", age: 15, score: 98 },
    { id: 34, name: "Abduqodir", surname: "Omonov", age: 16, score: 61 },
    { id: 35, name: "Rayhona", surname: "Qurbonova", age: 14, score: 92 },
    { id: 36, name: "Bekzod", surname: "Isoqov", age: 17, score: 73 },
    { id: 37, name: "Munisa", surname: "Sobirova", age: 15, score: 88 },
    { id: 38, name: "Doniyor", surname: "Obidov", age: 16, score: 58 },
    { id: 39, name: "Aziza", surname: "Po'latova", age: 14, score: 95 },
    { id: 40, name: "Xurshid", surname: "To'rayev", age: 17, score: 69 },
    { id: 41, name: "Guzal", surname: "Sultanova", age: 15, score: 84 },
    { id: 42, name: "Shohruh", surname: "Jalilov", age: 16, score: 76 },
    { id: 43, name: "Maftuna", surname: "Abdiyeva", age: 14, score: 91 },
    { id: 44, name: "Hamdam", surname: "Murodov", age: 17, score: 82 },
    { id: 45, name: "Diyora", surname: "Kenjayeva", age: 15, score: 97 },
    { id: 46, name: "Botir", surname: "Isakov", age: 16, score: 66 },
    { id: 47, name: "Fotima", surname: "Yuldosheva", age: 14, score: 83 },
    { id: 48, name: "Umida", surname: "Toxtayeva", age: 17, score: 85 },
    { id: 49, name: "Abbos", surname: "Sattorov", age: 15, score: 74 },
    { id: 50, name: "Sitora", surname: "Eshonqulova", age: 16, score: 90 },
    { id: 51, name: "Ulug'bek", surname: "Xamidov", age: 14, score: 63 },
    { id: 52, name: "Zarina", surname: "Rahmatova", age: 17, score: 81 },
    { id: 53, name: "Alisher", surname: "Usmonov", age: 15, score: 77 },
    { id: 54, name: "Lobardina", surname: "Boymurodova", age: 16, score: 94 },
    { id: 55, name: "Bunyod", surname: "Oripov", age: 14, score: 72 },
    { id: 56, name: "Nilufar", surname: "Nazarova", age: 17, score: 89 },
    { id: 57, name: "Eldor", surname: "Zokirov", age: 15, score: 68 },
    { id: 58, name: "Sabina", surname: "Odilova", age: 16, score: 96 },
    { id: 59, name: "Sherzod", surname: "Bozorov", age: 14, score: 59 },
    { id: 60, name: "Zaynab", surname: "Ubaydullayeva", age: 17, score: 87 },
    { id: 61, name: "Murod", surname: "G'ofurov", age: 15, score: 75 },
    { id: 62, name: "Durdonaxon", surname: "G'ulomova", age: 16, score: 93 },
    { id: 63, name: "Dilshod", surname: "Abduraxmonov", age: 14, score: 64 },
    { id: 64, name: "Zafar", surname: "Maxmudov", age: 17, score: 82 },
    { id: 65, name: "Muslima", surname: "Shodiyeva", age: 15, score: 99 },
    { id: 66, name: "Behruz", surname: "Egamberdiyev", age: 16, score: 60 },
    { id: 67, name: "Oygul", surname: "Tursunboyeva", age: 14, score: 84 },
    { id: 68, name: "Siroj", surname: "Xolmurodov", age: 17, score: 78 },
    { id: 69, name: "Roziya", surname: "Ismatova", age: 15, score: 95 },
    { id: 70, name: "Husan", surname: "Sharipov", age: 16, score: 71 },
    { id: 71, name: "Gulnoz", surname: "Eshmurodova", age: 14, score: 88 },
    { id: 72, name: "Laziz", surname: "Boboyev", age: 17, score: 67 },
    { id: 73, name: "Mohigul", surname: "Nurillayeva", age: 15, score: 92 },
    { id: 74, name: "Mansur", surname: "Turobov", age: 16, score: 56 },
    { id: 75, name: "Shahrizoda", surname: "Abduhalimova", age: 14, score: 86 },
    { id: 76, name: "Ilyos", surname: "Nizomov", age: 17, score: 79 },
    { id: 77, name: "Robiya", surname: "Shaymanova", age: 15, score: 91 },
    { id: 78, name: "Qobil", surname: "Suvonov", age: 16, score: 62 },
    { id: 79, name: "Sarvinoz", surname: "Mirzaxmedova", age: 14, score: 94 },
    { id: 80, name: "Javlon", surname: "Xudoyberdiyev", age: 17, score: 83 },
    { id: 81, name: "Dilnoza", surname: "Umarova", age: 15, score: 90 },
    { id: 82, name: "Samandar", surname: "Kamilov", age: 16, score: 73 },
    { id: 83, name: "Maftuna", surname: "Ibodullayeva", age: 14, score: 85 },
    { id: 84, name: "Azamat", surname: "Ismoilov", age: 17, score: 68 },
    { id: 85, name: "Nafisa", surname: "Ruziyeva", age: 15, score: 97 },
    { id: 86, name: "Oybek", surname: "Xaydarov", age: 16, score: 76 },
    { id: 87, name: "Mubina", surname: "Sattorova", age: 14, score: 82 },
    { id: 88, name: "Suxrob", surname: "Aminov", age: 17, score: 65 },
    { id: 89, name: "Zebiniso", surname: "Azizova", age: 15, score: 98 },
    { id: 90, name: "Sardor", surname: "Ahmadov", age: 16, score: 74 },
    { id: 91, name: "Komila", surname: "Yo'ldosheva", age: 14, score: 81 },
    { id: 92, name: "Asad", surname: "G'ulomov", age: 17, score: 89 },
    { id: 93, name: "Munira", surname: "Erkinova", age: 15, score: 93 },
    { id: 94, name: "Dovud", surname: "Isroilov", age: 16, score: 61 },
    { id: 95, name: "Saodat", surname: "Teshaboyeva", age: 14, score: 87 },
    { id: 96, name: "Abror", surname: "Abidov", age: 17, score: 70 },
    { id: 97, name: "Farzona", surname: "Karimova", age: 15, score: 96 },
    { id: 98, name: "Jamshid", surname: "Olimov", age: 16, score: 72 },
    { id: 99, name: "Shahnoza", surname: "Rahmonova", age: 14, score: 84 },
    { id: 100, name: "Islom", surname: "Abdullayev", age: 17, score: 80 }
];
let input = document.getElementById('input')
let temp = document.getElementById('template')
let natija = document.getElementById('natija')
let grid = document.getElementById('grid')
function chaqirish(malumot) {
    malumot.forEach(qator => {
        const nusxa = temp.content.cloneNode(true)

        let Ism = nusxa.querySelector('.name')
        let familya = nusxa.querySelector('.surname')
        let yosh = nusxa.querySelector('.age')
        let orin = nusxa.querySelector('.order')
        Ism.innerText = qator.name
        familya.innerText = qator.surname
        yosh.innerText = qator.age
        orin.innerText = qator.score
        grid.appendChild(nusxa)
    });
}
input.addEventListener('input', (matn) => {
    const qidirilayotgan = talabalar.findIndex((qator) => (matn.target.value.toLowerCase() == qator.name.toLowerCase()))
    if(qidirilayotgan == -1){
        natija.innerText = ' bunday ism yoq royhata'
       }
       else{
        natija.innerText =`sizni orningiz ${qidirilayotgan +1} `
       }
    
    
})
chaqirish(talabalar)
