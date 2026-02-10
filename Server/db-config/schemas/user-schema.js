const mongoose = require('mongoose');

(
    function () {
        'use strict';
        const userSchema = new mongoose.Schema({
            id: {
                type: String,
                auto: true
            },
            name: {
                type: String,
                required: true
            },
            email: {
                type: String,
                required: true,
                unique: true,
                lowercase: true
            },
            password: {
                type: String,
                required: true
            },
            contact: {
                type: Number,
                required: true
            },
            username: {
                type: String,
                required: true,
                unique: true
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        });

        module.exports = mongoose.model('users', userSchema);
    }
)()