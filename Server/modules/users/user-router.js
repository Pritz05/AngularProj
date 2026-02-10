(
    function () {
        'use strict';
        const express = require('express');
        const router = express.Router();
        const userController = require('./user-controller');

        router.post('/register',
            userController.registerUser,
            function (req, res, next) {
                res.status(200).json(req.response);
            }
        )

        router.post('/login',
            userController.loginUser,
            function (req, res, next) {
                res.status(200).json(req.response);
            }
        );

        router.get('/profile/:id',
            userController.getUserProfile,
            function (req, res, next) {
                res.status(200).json(req.response);
            }
        );

        router.put('/profile/:id',
            userController.updateUserProfile,
            function (req, res, next) {
                res.status(200).json(req.response);
            }
        );

        router.delete('/profile/:id',
            userController.deleteUser,
            function (req, res, next) {
                res.status(200).json(req.response);
            }
        );

        module.exports = router;
    }
)()