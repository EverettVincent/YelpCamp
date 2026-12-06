// routes/reviews.js
import express from "express";
import { validateReview, isLoggedIn, isReviewAuthor } from "../middleware.js";

const router = express.Router({ mergeParams: true });

//from a default export
import Campground from "../models/campground.js";
import Review from "../models/review.js";

import { reviewSchema } from "../schemas.js"; // joi shema

import { ExpressError } from "../utils/ExpressError.js";
import { catchAsync } from "../utils/catchAsync.js";

import { 
          reviewsCreateAReview,
          reviewsDeleteAReview   
                                } from "../controllers/reviews.js";


// import { catchAsync } from "../utils/catchAsync.js";
// import { ExpressError } from "../utils/ExpressError.js";
// import Review from "../models/review.js";
// import { campgroundSchema } from "../schemas.js"; // joi shema


// POST route for adding reviews to a campground
// "/campgrounds/:id/reviews",
router.post(
  "/",
  isLoggedIn,
  validateReview,
  catchAsync(reviewsCreateAReview)
);


// delete a review on a particular campground page, and delete the reviewId from yelpcamps collection too
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  catchAsync(reviewsDeleteAReview)
);


export { router as reviewRoutes };
