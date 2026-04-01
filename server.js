const express = require('express')
const app = express()
const port = 8080

app.use(express.json())

let movies = [
    {id: 1, title: "Inception", director: "Christopher Nolan", year: 2010},
    {id: 2, title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", year: 1999},
    {id: 3, title: "Interstellar", director: "Christopher Nolan", year: 2014}
];

app.get('/movies', (req, res) => {
    const{year} = req.query;

    if(year){
        const filteredMovies = movies.filter((movie) => movie.year === +year)
        res.json(filteredMovies);
    }else{
        res.json(movies);
    }
});
//     if (movies.length === 0) {
//         return res.status(404).json({
//             success: false,
//             status: "404",
//             message: 'No movie found'
//         })
//     }
//     res.status(200).json(movies);
// })

app.get('/movies/:id', (req, res) => {
    const movieId = +req.params.id;
    const foundMovie = movies.find(movie => movie.id === movieId);
    if (!foundMovie) {
        return res.status(404).json({
            success: false,
            status: "404",
            message: 'No movie found'
        })
    }
    res.status(200).json(foundMovie)
})

app.post('/movies', (req, res) => {
    const{title, director, year} = req.body;

    if (!title || !director || !year) {
        return res.status(404).json({
            success: false,
            status: "404",
            message: 'Missing required field'
        });
    }
    let newId;
    if (movies.length === 0) {
        movieId = 1;
    }else{
        newId = movies[movies.length - 1].id + 1;
    }
    const newMovie = {
        id: newId,
        title: title,
        director: director,
        year: year
    }
    movies.push(newMovie);
    res.status(201).json(newMovie)
})

app.patch('/movies/:id', (req, res) => {
    const movieId = +req.params.id;
    const{title, director, year} = req.body;

    const movie = movies.find(movie => movie.id === movieId);
    if (!movie) {
        return res.status(404).json({
            success: false,
            status: "404",
            message: 'No movie found'
        });
    }
    if (title !== undefined) movie.title = title;
    if (director !== undefined) movie.director = director;
    if (year !== undefined) movie.year = year;

    res.status(200).json(movie);
})

app.delete('/movies/:id', (req, res) => {
    const movieId = +req.params.id;
    const movieExists = movies.find(movie => movie.id === movieId);
    if(!movieExists) {
        return res.status(404).json({
            success: false,
            status: "404",
            message: 'No movie found'
        });
    }
    movies = movies.filter(movie => movie.id === movieId);

    res.status(200).json({
        success: true,
        status: "200",
        message: 'Movies deleted successfully'
    });
})

app.post('/movies', (req, res) => {
    const{title, director, year} = req.body;
    if (!title || !director || !year) {
        return res.status(404).json({
            success: false,
            status: "404",
            message: "გთხოვთ, შეავსოთ ყველა ველი: title, director, year"
        })
    }
    if(typeof title !== "number"){
        return res.status(400).json({
            success: false,
            status: "400",
            message: 'Only write in numbers'
        })
    }
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
