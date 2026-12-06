// routes/campgrounds.js
import express from "express";
const router = express.Router();
import { catchAsync } from "../utils/catchAsync.js";
import { ExpressError } from "../utils/ExpressError.js";
import Campground from "../models/campground.js";
// import { campgroundSchema } from "../schemas.js"; // joi shema
import { isLoggedIn, validateCampground, isAuthor } from "../middleware.js";

import { 
          campgroundsIndex, 
          campgroundsRenderNewForm, 
          campgroundsCreateCampground,
          campgroundsShowACampground,
          campgroundsRenderEditForm,
          campgroundsSaveUpdate,
          campgroundsDelete
  } from "../controllers/campgrounds.js";



router.route("/")
  .get(catchAsync(campgroundsIndex))
  .post(  isLoggedIn, validateCampground, catchAsync(campgroundsCreateCampground));


// NEW    /campgrounds/new    GET
router.get("/new", isLoggedIn, catchAsync(campgroundsRenderNewForm));

// CREATE     /campgrounds     POST
// router.post(
//   "/",
//   isLoggedIn,
//   validateCampground,
//   catchAsync(campgroundsCreateCampground)
// );


// ---------------------- Dynamic Routes ------------------------------------------

router.route("/:id")
  .get(catchAsync(campgroundsShowACampground))
  .patch(isLoggedIn, isAuthor, validateCampground, catchAsync(campgroundsSaveUpdate))
  .delete(isLoggedIn,isAuthor, catchAsync(campgroundsDelete));


  // EDIT     /campgrounds/:id/edit     GET     -- get edit.ejs form
  router.get(
    "/:id/edit",
    isLoggedIn,
    isAuthor,
    catchAsync(campgroundsRenderEditForm),
  );


  

// SHOW    /campgrounds/:id     GET
// router.get(
//   "/:id",
//   catchAsync(campgroundsShowACampground)
// );

// UPDATE      /campgrounds/:id       PATCH      -- called from save in edit.ejs form
// router.patch(
//   "/:id",
//   isLoggedIn,
//   isAuthor,
//   validateCampground,
//   catchAsync(campgroundsSaveUpdate)
// );

// DESTROY       /campgrounds/:id       DELETE                  --  call this from a delete button that uses ?_method=DELETE
// router.delete(
//   "/:id",
//   isLoggedIn,
//   isAuthor,
//   catchAsync(campgroundsDelete)
// );



export { router as campgroundRoutes };
