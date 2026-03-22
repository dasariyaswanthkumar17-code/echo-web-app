const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h2>Echo App</h2>
        <form method="POST">
            <input name="text" placeholder="Enter something"/>
            <button type="submit">Submit</button>
        </form>
    `);
});

app.post('/', (req, res) => {
    res.send(`<h2>You entered: ${req.body.text}</h2><br><a href="/">Go Back</a>`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
