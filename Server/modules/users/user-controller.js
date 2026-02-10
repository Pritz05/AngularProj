(
    function () {
        'use strict';

        const User = require('../../db-config/schemas/user-schema');
        const bcrypt = require('bcrypt');
        const { authenticateUser } = require('../authentication/authenticate-user');
        const uuid = require('uuid');    

        function registerUser(req, res, next) {
            const { name, email, password, contact, username } = req.body;
            // Validate input
            if (!name || !email || !password || !contact || !username) {
                return res.status(400).json({ error: 'All fields are required.' });
            }
            bcrypt.hash(password, 10, async (err, hashedPassword) => {
                if (err) {
                    return res.status(500).json({ error: 'Error hashing password.' });
                }
                const newUser = new User({
                    id: uuid.v4(),
                    name: name,
                    email: email,
                    password: hashedPassword,
                    contact: contact,
                    username: username
                });
                newUser.save()
                    .then(savedUser => {
                        req.response = { message: 'User registered successfully.', id: savedUser.id };
                        next();
                    })
                    .catch(err => {
                        res.status(500).json({ error: 'Error saving user to database.' });
                    }
                );
            });
        }

        function loginUser(req, res, next) {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ error: 'Email and password are required.' });
            } else {
                authenticateUser(email, password)
                    .then(result => {
                        if (result.success) {
                            req.response = { message: 'Login successful.', id: result.user.id };
                            next();
                        } else {
                            res.status(401).json({ error: 'Invalid email or password.' });
                        }
                    })
                    .catch(err => {
                        res.status(500).json({ error: 'Error during login process.' });
                    }
                );
            }
        }

        function getUserProfile(req, res, next) {
            const userId = req.params.id;
            User.findOne({id: userId}).select('-password')
                .then(user => {
                    if (!user) {
                        return res.status(404).json({ error: 'User not found.' });
                    }
                    req.response = user;
                    next();
                })
                .catch(err => {
                    res.status(500).json({ error: 'Error retrieving user profile.' });
                }
            );
        }

        function updateUserProfile(req, res, next) {
            const userId = req.params.id;
            const updateData = req.body;
            User.findOneAndUpdate({ id: userId }, updateData, { new: true })
                .then(updatedUser => {
                    if (!updatedUser) {
                        return res.status(404).json({ error: 'User not found.' });
                    }
                    delete updatedUser.password; // Remove password from response
                    req.response = { message: 'User profile updated successfully.', user: updatedUser };
                    next();
                })
                .catch(err => {
                    res.status(500).json({ error: 'Error updating user profile.' });
                }
            );
        }

        function deleteUser(req, res, next) {
            const userId = req.params.id;
            User.findOneAndDelete({ id: userId })
                .then(deletedUser => {
                    if (!deletedUser) {
                        return res.status(404).json({ error: 'User not found.' });
                    }
                    req.response = { message: 'User deleted successfully.' };
                    next();
                })
                .catch(err => {
                    res.status(500).json({ error: 'Error deleting user.' });
                }
            );
        }

        function recoverPassword(req, res, next) {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ error: 'Email is required.' });
            } else {
                User.findOne({ email: email })
                    .then(user => {
                        if (!user) {
                            return res.status(404).json({ error: 'User not found.' });
                        }
                        // In a real app, you would send an email with a password reset link
                        req.response = { message: 'Password recovery instructions sent to your email.' };
                        next();
                    })
                    .catch(err => {
                        res.status(500).json({ error: 'Error during password recovery process.' });
                    }
                );
            }
        }

        module.exports = {
            registerUser: registerUser,
            loginUser: loginUser,
            getUserProfile: getUserProfile,
            updateUserProfile: updateUserProfile,
            deleteUser: deleteUser,
            recoverPassword: recoverPassword
        }
    }
)()