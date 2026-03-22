const userService = require("../services/userService");
exports.register = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);

    res.status(201).json({
      message: "User registered",
      user
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const result = await userService.loginUser(
      req.body.email,
      req.body.password
    );

    res.json({
      message: "Login successful",
      token: result.token
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};


exports.createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);

    res.status(201).json({
      message: "User created",
      user
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};

exports.fetchUsers = async (req, res) => {
  try {
    const users = await userService.getUsers();

    res.json(users);

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};

exports.fetchUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);

    res.json(user);

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);

    res.json(user);

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  } 
};
