import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';
import generateTokenAndSetCookie from '../utils/generateToken.js';

export const signup = async (req, res, next) => {
  try {
    const { fullName, username, password, confirmPassword, gender } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({
        status: 'fail',
        error: 'Passwords do not match',
      });
    }

    // Check is username already exists (redundant because schema has unique constraint)
    const user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({
        status: 'fail',
        error: 'Username already exists',
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const boyAvatarUrl = `https://avatar.iran.liara.run/public/boy?username=${username}`;
    const girlAvatarUrl = `https://avatar.iran.liara.run/public/girl?username=${username}`;

    const userObj = {
      fullName,
      username,
      password: hashedPassword,
      gender,
      profilePic: gender === 'male' ? boyAvatarUrl : girlAvatarUrl,
    };

    const newUser = await User.create(userObj);

    generateTokenAndSetCookie(newUser.id, res);

    newUser.password = undefined;
    res.status(201).json({
      status: 'success',
      user: newUser,
    });
  } catch (err) {
    console.error('Error in signup controller', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user?.password || ''
    );

    if (!user || !isPasswordCorrect) {
      return res.status(401).json({
        status: 'fail',
        error: 'Invalid username or password',
      });
    }

    // console.log(user.id);
    // console.log(user._id);

    generateTokenAndSetCookie(user.id, res);

    user.password = undefined;
    res.status(200).json({
      status: 'success',
      user,
    });
  } catch (err) {
    console.error('Error in login controller', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};

export const logout = async (req, res, next) => {
  try {
    res.cookie('jwt', '', { maxAge: 0 });
    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully',
    });
  } catch (err) {
    console.error('Error in logout controller', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};
