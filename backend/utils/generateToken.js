import jwt from 'jsonwebtoken';

const generateTokenAndSetCookie = (userId, res) => {
  // This is synchronous (blocking)
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '15d',
  });

  res.cookie('jwt', token, {
    maxAge: 15 * 24 * 60 * 60 * 1000,
    httpOnly: true, // prevent access by js (XSS)
    sameSite: 'strict', // prevent CSRF attacks
    secure: process.env.NODE_ENV !== 'development',
  });
};

export default generateTokenAndSetCookie;
