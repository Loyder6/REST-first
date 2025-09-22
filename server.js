const express = require('express'); //express modul importálása
const app = express(); //express webszerver példány app néven
// const port = 3000; //Port beállítása

app.use(express.json());

const courses = [
    {id: 1, name: 'course1'},
    {id: 2, name: 'course2'},
    {id: 3, name: 'course3'}
]

app.get('/hello', (req, res) => {
    res.send('Üdvözöl a Node JS!');
})

app.get('/api/courses', (req, res) => {
    res.json(courses);
    console.log(courses);
})

app.get('/api/courses/:id' , (req, res) =>{
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if(!course) res.status(404).send('A keresett kurzus nem található!');
    res.json(course);
    console.log(course);
    console.log(req.params.id);
   
})

app.post('/api/courses', (req, res) => {
    const course = {
        id: courses.length + 1,
        name: req.body.name
}
courses.push(course);
res.json(course);
})

app.delete('/api/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if(!course) return res.status(404).send('A keresett kurzus nem található!');
    const index = courses.indexOf(course);
    courses.splice(index, 1);
    res.json(course);
    res.json({message: 'Törlés sikeres', data: req.body}); 
})

app.put('/api/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if(!course) res.status(404).send('A keresett kurzus nem található!'); 
    course.name = req.body.name;
    res.json({message: 'Módosítás sikeres', data: req.body});
})

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`A webszerver figyel a ${port} számú porton`);
})