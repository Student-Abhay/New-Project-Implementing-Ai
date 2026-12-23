const {Router} = require('express')

const authRouter = Router()

const authController = require("../controllers/auth.controller")



/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
 

authRouter.post("/register", authController.registerUserController)


/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */

authRouter.post("/login", authController.loginUserController)


/**
 * @route GET /api/auth/logout
 * @description clear the cookie and the token from the blacklist
 * @access Public
 */


authRouter.get("/logout", authController.logoutUserController)


module.exports = authRouter