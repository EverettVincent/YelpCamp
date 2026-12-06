// routes/users.js
import express from "express";
const router = express.Router();
import User from "../models/user.js";
import { catchAsync } from "../utils/catchAsync.js";
import passport from "passport";
import { storeReturnTo } from "../middleware.js";

import { 
          usersRenderRegisterForm,
          usersRegister,
          usersRenderLogin,
          usersLogin,
          usersLogout            } from "../controllers/users.js";

// import LocalStrategy from "passport-local";

// passport.use(
//   new LocalStrategy(
//     {
//       usernameField: "formUsername",
//       passwordField: "formPassword"
//     },
//     User.authenticate()
//   )
// );

// route test
// router.post("/login", (req, res, next) => {
//   console.log("body:", req.body);

//   passport.authenticate("local", (err, user, info) => {
//     console.log("err:", err);
//     console.log("user:", user);
//     console.log("info:", info);
//     console.log("info name:", info?.name);
//     console.log("info message:", info?.message);    

//     res.send("check console");
//   })(req, res, next);
// });


router.route("/register")
  .get(usersRenderRegisterForm)
  .post(catchAsync(usersRegister));

router.route("/login")
  .get(usersRenderLogin)
  .post((req, res, next) => 
                // show what the req body params are
            {
              console.log(req.body);
              next();
            },
                // use the storeReturnTo middleware to save the returnTo value from session to res.locals  
            storeReturnTo,
                // passport.authenticate logs the user in and clears req.session
            passport.authenticate("local", { failureFlash: true, failureRedirect: "/login" }),
                // Now we can use res.locals.returnTo to redirect the user after login
            usersLogin);

router.get("/logout", usersLogout);


export { router as userRoutes };




