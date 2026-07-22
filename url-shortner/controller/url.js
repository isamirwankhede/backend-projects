const shortid = require("shortid");
const URL = require("../model/url");

async function handleGenerateNewShortURL(req, res) {
  const body = req.body;

  if (!body.url) {
    return res.status(400).json({ error: "URL not provided" });
  }

  const shortId = shortid.generate();

  await URL.create({
    shortId,
    redirectURL: body.url,
    visitHistory: [],
  });

  const allUsers = await URL.find({});

  return res.render("home", {
    id: shortId,
    urls: allUsers,
  });
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;

  const result = await URL.findOne({ shortId });

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
};