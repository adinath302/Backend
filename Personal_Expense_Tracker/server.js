require("dotenv").config();
const app = require("./src/app.js");
const connectDB = require("./src/db/db.js");

connectDB();

// start the server
app.listen(3000, () => {
  console.log("server is running on port 3000");
});
