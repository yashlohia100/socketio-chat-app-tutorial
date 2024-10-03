import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ error: 'You are not logged in' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const currentUser = await User.findById(decoded.userId);
    if (!currentUser) {
      return res.status(404).json({ error: 'No user exist for this token' });
    }

    req.user = currentUser;
    next();
  } catch (err) {
    console.error('Error in protect middleware', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};

export default protect;
