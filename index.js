const express = require('express')
const app = express()

const PORT = 3005

const db = require('./models')

const matchRouter = require("./routes/match");
const playerRouter = require("./routes/player");
const teamRouter = require("./routes/team");


app.use(express.json());

app.use("/api/match", matchRouter);
app.use("/api/player", playerRouter);
app.use("/api/team", teamRouter);

db.sequelize.sync().then(() => {
    app.listen(PORT,
        () => console.log('Server Running at http://localhost:${PORT}')
    )
})