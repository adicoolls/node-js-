const express = require("express");
const {
     handleGenerateNewShortURL,
    handleGetAnalytics,
    handleRedirect,
    handleGetAllUrls,
    handleDeleteUrl,
    handleUpdateUrl,
    handleGetUrlDetails,
} = require("../controller/url");

const router = express.Router();

// create short url
router.post("/", handleGenerateNewShortURL);

//redirect short url 
router.get("/:shortId", handleRedirect);

//analytics
router.get("/analytics/:shortId", handleGetAnalytics);

// get all urls
router.get("/", handleGetAllUrls);

//get single url details 
router.get("/details/:shortId", handleGetUrlDetails);

// update original Url
router.put("/:shortId", handleUpdateUrl);

//delete url
router.delete("/:shortId", handleDeleteUrl);

module.exports = router;
