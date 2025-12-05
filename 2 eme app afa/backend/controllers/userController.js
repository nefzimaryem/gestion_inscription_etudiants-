import User from '../models/user.js';  

const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password, birthdate, training } = req.body;

    const birthdateStr = new Date(birthdate).toISOString().split('T')[0];

    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      birthdate: birthdateStr,
      training,
    });

    await newUser.save();
    return res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    console.error("Error saving user to MongoDB:", error);
    return res.status(500).json({ message: "Error registering user" });
  }
};

const signInUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    res.status(200).json({
      success: true,
      message: 'Sign-in successful',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Error during sign-in:', error);
    res.status(500).json({ success: false, message: 'Error signing in' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve users.' });
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json({ message: 'User deleted successfully.' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'An error occurred while deleting the user.' });
  }
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, email, birthdate, training } = req.body;

  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.email = email || user.email;
    user.birthdate = birthdate || user.birthdate;
    user.training = training || user.training;

    await user.save();
    res.status(200).json({ message: 'User updated successfully!', data: user });
  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ message: 'An error occurred while updating the user.' });
  }
};

export { registerUser, signInUser, getAllUsers, deleteUser, updateUser };
