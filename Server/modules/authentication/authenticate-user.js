(
    function () {
        'use strict';

        const User = require('../../db-config/schemas/user-schema');
        const bcrypt = require('bcrypt');

        async function authenticateUser(email, password) {
            try {
                const user = await User.findOne({ email: email });
                if (!user) {
                    return { success: false, message: 'Authentication failed: User not found.' };
                }
                const isPasswordValid = await bcrypt.compare(password, user.password);
                if (!isPasswordValid) {
                    return { success: false, message: 'Authentication failed: Invalid password.' };
                }
                return { success: true, user: user };
            } catch (error) {
                return { success: false, message: 'Authentication failed due to an error.', error: error.message };
            }
        }

        module.exports = {
            authenticateUser: authenticateUser
        };    
    }
)()