const User = require('../models/User');
const Notification = require('../models/Notification');

const followUser = async (req, res) => {
  try {
    const me = await User.findById(req.user.id); 
    const toFollow = await User.findOne({ userId: req.params.id }); 

    if (!toFollow) return res.status(404).json({ message: 'User not found' });
    if (toFollow._id.equals(me._id)) return res.status(400).json({ message: "You can't follow yourself" });

    if (me.following.includes(toFollow._id)) {
      return res.status(400).json({ message: 'Already followed' });
    }

    me.following.push(toFollow._id);
    toFollow.followers.push(me._id);

    await me.save();
    await toFollow.save();

    await Notification.create({
      user: toFollow._id,
      message: `${me.username} started following you`
    });

    res.json({ message: 'Followed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    
    const users = await User.find().select("-password -__v -_id");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { followUser ,getAllUsers};
