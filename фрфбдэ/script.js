const movies = [
    { id: 1, title: "Avatar: The Way of Water", year: 2022, rating: 7.6, genres: ["Action", "Adventure"], poster: "https://miro.medium.com/1*C1QI1XRKqZXEjTd4tPOQrQ.jpeg" },
    { id: 2, title: "The Lion King", year: 2019, rating: 6.9, genres: ["Animation", "Adventure", "Drama"], poster: "https://m.media-amazon.com/images/M/MV5BMjIwMjE1Nzc4NV5BMl5BanBnXkFtZTgwNDg4OTA1NzM@._V1_.jpg" },
    { id: 3, title: "Spider-Man: No Way Home", year: 2021, rating: 8.2, genres: ["Action", "Adventure"], poster: "https://d32qys9a6wm9no.cloudfront.net/images/movies/backdrop/3c/444435cf171225833e0d564c0eb6acdb_1280x720.jpeg?t=1647399169" },
    { id: 4, title: "Abdullajon", year: 1991, rating: 9.2, genres: ["Comedy", "Sci-Fi"], poster: "https://i.ytimg.com/vi/4JhASWD_NmI/maxresdefault.jpg" },
    { id: 5, title: "Interstellar", year: 2014, rating: 8.7, genres: ["Adventure", "Drama", "Sci-Fi"], poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg" },
    { id: 6, title: "Inception", year: 2010, rating: 8.8, genres: ["Action", "Adventure", "Sci-Fi"], poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg" },
    { id: 7, title: "The Dark Knight", year: 2008, rating: 9.0, genres: ["Action", "Crime", "Drama"], poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg" },
    { id: 8, title: "Joker", year: 2019, rating: 8.4, genres: ["Crime", "Drama"], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdKs_rfXWTh248LuX3thc7O-7ZXdrw2UBxZw&s" },
    { id: 9, title: "Gladiator", year: 2000, rating: 8.5, genres: ["Action", "Adventure", "Drama"], poster: "https://c.files.bbci.co.uk/7886/production/_104145803_gladiator_gettyuniversal.jpg" },
    { id: 10, title: "The Godfather", year: 1972, rating: 9.2, genres: ["Crime", "Drama"], poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg" },
    { id: 11, title: "Black Panther", year: 2018, rating: 7.3, genres: ["Action", "Adventure", "Sci-Fi"], poster: "https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_.jpg" },
    { id: 12, title: "Titanic", year: 1997, rating: 7.9, genres: ["Drama", "Romance"], poster: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_.jpg" },
    { id: 13, title: "Wolf of Wall Street", year: 2013, rating: 8.2, genres: ["Biography", "Comedy", "Crime"], poster: "https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_.jpg" },
    { id: 14, title: "Shrek", year: 2001, rating: 7.9, genres: ["Animation", "Adventure", "Comedy"], poster: "https://m.media-amazon.com/images/M/MV5BOGZhM2FhNTItODAzNi00YjA0LWEyN2UtNjJlYWQzYzU1MDg5L2ltYWdlL2ltYWdlXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg" },
    { id: 15, title: "Parasite", year: 2019, rating: 8.5, genres: ["Drama", "Thriller", "Comedy"], poster: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg" },
    { id: 16, title: "Inside Out", year: 2015, rating: 8.1, genres: ["Animation", "Adventure", "Comedy"], poster: "https://m.media-amazon.com/images/M/MV5BOTgxMDQwMDk0OF5BMl5BanBnXkFtZTgwNjU5OTg2NDE@._V1_.jpg" },
    { id: 17, title: "Spider-Verse", year: 2018, rating: 8.4, genres: ["Animation", "Action", "Adventure"], poster: "https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_.jpg" },
    { id: 18, title: "Harry Potter", year: 2001, rating: 7.6, genres: ["Adventure", "Fantasy"], poster: "https://m.media-amazon.com/images/M/MV5BNjQ3NWNlNmQtMTE5ZS00MDdmLTlkZjUtZTBlM2UxMGFiMTU3XkEyXkFqcGdeQXVyNjUwNzk3NDc@._V1_.jpg" }
];
let sevimlifilmlar = []
let grid = document.getElementById('grid')
let template = document.getElementById('template')
let sevimliTemp = document.getElementById('sevimliTemp')
let fragment = document.createDocumentFragment();
let sevimliBtn = document.querySelector('.sevimliBtn')
let exit = document.querySelector('.exit')
let modalGrid = document.getElementById('.modal-grid')
let modalCon = document.querySelector('.modal-con')
function Yaratish(film) {
    film.forEach(qator => {
        let nusxa = template.content.cloneNode(true)
        let rasm = nusxa.querySelector('.photo')
        let yil = nusxa.querySelector('.yil')
        let reyting = nusxa.querySelector('.reyting')
        let janr = nusxa.querySelector('.janr')
        let nomi = nusxa.querySelector('.nomi')
        let qushish = nusxa.querySelector('.qushish');
        qushish.addEventListener('click', () => {
            sevimlifilmlar.push(qator)
        })
        rasm.src = qator.poster
        yil.innerText = qator.year
        reyting.innerText = qator.rating
        janr.innerText = qator.genres
        grid.appendChild(nusxa)
    });

}
function sevimliYaratish(sevimli) {
    sevimli.forEach(harBiri => {
        let SevimliNuxsa = sevimliTemp.content.cloneNode(true)
        let rasm = SevimliNuxsa.querySelector('.photo')
        let yil = SevimliNuxsa.querySelector('.yil')
        let reyting = SevimliNuxsa.querySelector('.reyting')
        let janr = SevimliNuxsa.querySelector('.janr')
        let nomi = SevimliNuxsa.querySelector('.nomi')
        nomi.innerText = harBiri.title
        rasm.src = harBiri.poster
        yil.innerText = harBiri.year
        reyting.innerText = harBiri.rating
        janr.innerText = harBiri.genres
        modalGrid.appendChild(sevimliTemp)
    })
}
sevimliBtn.addEventListener('click', ()=>{
    modalCon.style.display = 'flex'
    sevimliYaratish()
})
exit.addEventListener('click', ()=>{
    modalCon.style.display = 'none'
})
sevimliYaratish(sevimlifilmlar)
Yaratish(movies)
