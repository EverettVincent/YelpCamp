// controllers/users.js

import User from "../models/user.js";

const renderregister = (req, res) => {
  res.render("users/register.ejs");
}


const register = async (req, res, next) => {
  
    console.log("\n\n ******************* start router.post route hit for registering a new user  ************************************************");
    console.log("req.params =", JSON.stringify(req.params, " ", 4));
    console.log("req.body =", JSON.stringify(req.body, " ", 4));
    console.log("req.originalUrl =", req.originalUrl);
    console.log(" ******************* end router.post route hit for registering a new user ***************************************************\n");

  try {
    const { formEmail, formUsername, formPassword } = req.body;
    const user = new User({ username: formUsername, email: formEmail });
    const registeredUser = await User.register(user, formPassword);
    req.login(registeredUser, err => {
      if (err) return next(err);
      req.flash("success", "Welcome to Yelp Camp!");
      res.redirect("/campgrounds");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("register.ejs");
  }
  
}

const renderlogin = (req, res) => {
  res.render("users/login.ejs");
}

const login = (req, res) => {

    console.log("\n\n ******************* start router.post route hit for logging in a user  ************************************************");
    console.log("req.params =", JSON.stringify(req.params, " ", 4));
    console.log("req.body =", JSON.stringify(req.body, " ", 4));
    console.log("req.originalUrl =", req.originalUrl);
    console.log(" ******************* end router.post route hit for logging in a user ***************************************************\n");
  
  req.flash("success", "welcome back!");
  const redirectUrl = res.locals.returnTo || "/campgrounds";
  delete req.session.returnTo;
  res.redirect(redirectUrl);
}


const logout = (req, res, next) => {
  req.logout(function (err) {
      if (err) {
        return next(err);
      }
    req.flash("success", "Goodbye!");
    res.redirect("/campgrounds");
  });
}


export {
    renderregister as usersRenderRegisterForm,
    register as usersRegister,
    renderlogin as usersRenderLogin,
    login as usersLogin,
    logout as usersLogout
}