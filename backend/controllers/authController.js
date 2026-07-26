const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ msg: 'Please provide username, email, and password.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanUsername = username.trim();

  try {
    const existingEmail = await User.findOne({ email: cleanEmail });
    if (existingEmail) {
      return res.status(400).json({ msg: 'Email address is already registered. Please log in.' });
    }

    const existingUsername = await User.findOne({ username: { $regex: new RegExp(`^${cleanUsername}$`, 'i') } });
    if (existingUsername) {
      return res.status(400).json({ msg: 'Username is already taken. Please choose another.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      username: cleanUsername,
      email: cleanEmail,
      password: hashedPassword,
    });

    await user.save();

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token });
    });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).send('Server error during registration');
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ msg: 'Please provide email/username and password.' });
  }

  const cleanInput = email.trim();
  const cleanEmail = cleanInput.toLowerCase();

  try {
    // Support logging in via Email OR Username
    let user = await User.findOne({
      $or: [
        { email: cleanEmail },
        { username: cleanInput },
        { username: cleanEmail }
      ]
    });

    if (!user) return res.status(400).json({ msg: 'Invalid credentials. User not found.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials. Incorrect password.' });

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token });
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).send('Server error during login');
  }
};

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// GET all users (Admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error('getAllUsers error:', err.message);
    res.status(500).send('Server Error');
  }
};

// DELETE a user (Admin only)
exports.deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ msg: 'Cannot delete your own admin account.' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ msg: 'User deleted successfully', id: req.params.id });
  } catch (err) {
    console.error('deleteUser error:', err.message);
    res.status(500).send('Server Error');
  }
};

// TOGGLE Admin role for a user (Admin only)
exports.toggleAdminRole = async (req, res) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ msg: 'Cannot modify your own admin role.' });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    user.isAdmin = !user.isAdmin;
    await user.save();

    res.json({ msg: `Updated ${user.username}'s admin status to ${user.isAdmin}`, user });
  } catch (err) {
    console.error('toggleAdminRole error:', err.message);
    res.status(500).send('Server Error');
  }
};