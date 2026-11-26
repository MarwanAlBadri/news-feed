// Vercel Serverless Function: proxies requests to NewsAPI from the server.
// NewsAPI's free plan blocks requests coming from browsers on deployed sites,
// so the browser calls /api/news and this function calls NewsAPI with the
// secret key stored in the NEWS_API_KEY environment variable.
export default async function handler(req, res) {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) {
    return res
      .status(500)
      .json({ status: "error", message: "NEWS_API_KEY is not set on the server." });
  }

  const { category = "general", q = "", page = "1", pageSize = "4" } = req.query;
  const params = new URLSearchParams({ category, country: "us", page, pageSize });
  if (q) params.set("q", q);

  try {
    const response = await fetch(`https://newsapi.org/v2/top-headlines?${params}`, {
      headers: { "X-Api-Key": apiKey, "User-Agent": "news-feed-app" },
    });
    const data = await response.json();
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(response.status).json(data);
  } catch {
    return res.status(502).json({ status: "error", message: "Could not reach NewsAPI." });
  }
}
