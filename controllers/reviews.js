// controllers/reviews.js

//import from a default export
import Campground from "../models/campground.js";
import Review from "../models/review.js";


const createreview = async (req, res) => {

    console.log("\n\n ******************* start router.post route hit for adding a review  ************************************************");
    console.log("req.params =", JSON.stringify(req.params, " ", 4));
    console.log("req.body =", JSON.stringify(req.body, " ", 4));
    console.log("req.originalUrl =", req.originalUrl);
    console.log(" ******************* end router.post route hit for adding a review ***************************************************\n");

    const { id } = req.params; // to get the campground id from the request
    // console.log(`THE CAMPGROUND ID IS: ${id}`);
    
    const { formRating, formBody } = req.body; // to get the rating info frmo the submitted page on campgrounds/show.ejs page

    // const campground = await Campground.findById(req.params.id);
    const campground = await Campground.findById(id);
    const newReview = new Review({
      body: formBody,
      rating: formRating,
      author: req.user._id
    });

    console.log("the new review object is: ", JSON.stringify(newReview, null, 3));

    campground.reviews.push(newReview);
    await newReview.save();
    await campground.save();

    req.flash("success", "Created new review!");
    res.redirect(`/campgrounds/${campground._id}`);
  }


const deletereview = async (req, res) => {
    const { id, reviewId } = req.params;
    await Campground.findByIdAndUpdate(id, { $pull: { reviews: reviewId } }); // pull the reviewId from the campground reviews array
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "You have successfully deleted this review!");
    res.redirect(`/campgrounds/${id}`);
  }




  export {
            createreview as reviewsCreateAReview,
            deletereview as reviewsDeleteAReview
  }