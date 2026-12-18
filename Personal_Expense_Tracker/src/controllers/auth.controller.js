const userModel = require("../model/user.model");
const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
async function register(req, res) {
  // get the register data from the client
  const { username, email, password } = req.body;

  // it will find the username and email individually
  const isAllreadyLogedIn = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  // if  the user allready exits
  if (isAllreadyLogedIn) {
    return res.status(409).json({
      message: "user allready exists",
    });
  }

  // password hashing
  const hash = await bcrypt.hash(password);

  // created the user and passed the data to the database
  const user = userModel.create({
    username,
    email,
    hash,
  });
  console.log(user);

  // create token
  const token = jwt.sign(
    {
      id: user._id,
      user: username,
    },
    process.env.JWT_SECRET,
    // it added a expiry date to the token so after "7d" it will automaticaly disable
    { expiresIn: "7d" },
  );

  console.log("Token", token);

  res.cookie("token", token);

  res.status(200);
}

exports.module = { register };
