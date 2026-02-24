const shortid = require("shortid");
const URL = require('../models/url');

async function handleGenerateNewShortURL(req, res){
    const body = req.body;
    if(!body.url) return res.status(400).json({error:"url is required"});

    const shortID = shortid();
    await URL.create({
        shortId : shortID, 
        originalUrl : body.url,
        visitHistory : [],
    });

    return res.json({id : shortID});
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    return res.json({
        totalClicks : result.visitHistory.length,
        analytics : result.visitHistory,
    });
}

async function handleRedirect(req, res){
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        {shortId},
        {
            $push: {
                visitHistory : {timestamp : Date.now()},
            },
        }
    );

    if (!entry){
        return res.status(404).json({error : "short url is not found"});

    }
    res.redirect(entry.redirectURL);
}

async function handleGetAllUrls(req, res) {
    const allUrls = await URL.find({});
    res.json(allUrls);
}

async function handleDeleteUrl (req, res) {
    const shortId = req.params.shortId;
    const deleted = await URL.findByIdAndDelete({shortId});

    if(!deleted){
        return res.status(404).json({error: "URL not found"});

    }
    res.json({msg : "URL deleted successfully"});

}

async function handleUpdateUrl (req, res) {
    const shortId = req.params.shortId;
    const {url } = req.body;

    if(!url) {
        return res.status(400).json({error : "new url required"});

    }
    const updated = await URL.findByIdAndUpdate(
        {shortId},
        {redirectURL : url},
        {new : true}
    );
    res.json(updated);
}


async function handleGetUrlDetails(req, res){
    const shortId = req.params.shortId;

    const urlData = await URL.findOne({shortId});

    if (!urlData){
        return res.status(404).json({error:"URL is not found"});


    }
    res.json(urlData);
}

module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
    handleRedirect,
    handleGetAllUrls,
    handleDeleteUrl,
    handleUpdateUrl,
    handleGetUrlDetails,
};