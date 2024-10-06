import User from '../models/user.model.js';

export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user.id;

    const filteredUsers = await User.find({
      _id: { $ne: loggedInUserId },
    }).select('-password -__v');

    res.status(200).json({
      status: 'success',
      users: filteredUsers,
    });
  } catch (err) {
    console.error('Error in getUsersForSidebar controller', err.message);
    res.status(500).json({
      status: 'error',
      error: 'Internal server error',
    });
  }
};
