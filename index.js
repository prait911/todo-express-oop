import express from 'express'


const app = express();


app.get('/json/test', (req, res) => {
    res.json({
        message: "json test is ok"
    });
});

app.listen(3009, () => {
    console.log("server is running at http://localhost:3009");
});