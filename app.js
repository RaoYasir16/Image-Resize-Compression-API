const express = require("express");
const imageRoutes = require("./routes/imageRoutes");

const app = express();

app.use("/images", imageRoutes);

const port = 3000

app.listen(port, () =>{
    console.log(`Server running on port ${port}`)
});
