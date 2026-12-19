const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  // get the register data from the client
  const { username, email, password } = req.body;

  // it will find the username and email individually
  const isAllreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  // if  the user allready exits
  if (isAllreadyExists) {
    return res.status(409).json({
      message: "user allready exists",
    });
  }

  // password hashing
  const hash = await bcrypt.hash(password, 10);

  // created the user and passed the data to the database
  const user = await userModel.create({
    username,
    email,
    password: hash,
  });
  console.log("user", user);

  // create token we are passing id and username with token
  const token = await jwt.sign(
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

  res.status(201).json({
    message: "user register successfully",
    user: {
      id: (await user)._id,
      username: (await user).username,
      email: (await user).email,
    },
  });
}

async function loginUser(req, res) {
  // get the login data from client
  const { username, email, password } = req.body;

  // look for the user login data in the database
  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  // if the user is not available in the databasee
  if (!user) {
    return res.status(401).json({
      message: "envalid credentials",
    });
  }

  // check does the password is really valid
  const isPasswordValid = bcrypt.compare(password, user.password);

  // response if the password i invalid
  if (!isPasswordValid) {
    return res.status(401).json({ message: "password is not valid" });
  }

  // created the token by using jwt
  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
  );

  // passed the token to cookies
  res.cookie = ("token", token);

  res.status(201).json({
    message: "User logged in successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

async function logout(req, res) {
  res.clearCookie("token");

  res.status(200).json({ message: "User logged out successfully" });
}

module.exports = { registerUser, loginUser, logout };
