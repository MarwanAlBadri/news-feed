# 📰 News Feed App

A responsive news reader built with **React** and **Material UI** that shows the latest
top headlines from [NewsAPI](https://newsapi.org/), with category filtering, live search and pagination.

**🔗 Live demo:** <https://news-feed-silk.vercel.app>

## ✨ Features

- Top headlines from NewsAPI shown as clean, card-based articles
- Filter by category (general, business, technology, sports, …)
- Debounced live search (waits 500 ms after you stop typing)
- Previous / Next pagination
- Skeleton loading cards and clear error messages
- Stale-response protection: an older request can never overwrite a newer one
- **Secure API key**: in production the key lives only on the server (Vercel Serverless Function)

## 🛠 Tech stack

React 19 · Vite · Material UI (MUI) · Emotion / styled-components · Lodash (debounce) · Vercel Serverless Functions

## 🧠 How the API works

NewsAPI's free plan **blocks requests sent from a browser on a deployed website** (it only allows `localhost`).
To solve this, the app uses a small serverless function:

```
Browser  ──►  /api/news  (Vercel function, holds NEWS_API_KEY)  ──►  newsapi.org
```

- **Development** (`npm run dev`): the app calls NewsAPI directly with `VITE_NEWS_API_KEY` (allowed on localhost).
- **Production** (Vercel): the app calls `/api/news`, and the function adds the secret key on the server.

## 🚀 Getting started

```bash
git clone https://github.com/MarwanAlBadri/news-feed.git
cd news-feed
npm install
cp .env.example .env      # then put your NewsAPI key in .env
npm run dev
```

Get a free key at <https://newsapi.org/register>.

## ☁️ Deploying to Vercel

1. Import the repo into Vercel (framework preset: **Vite**).
2. In **Project → Settings → Environment Variables**, add `NEWS_API_KEY` with your key.
3. Redeploy.

## 📂 Project structure

```
api/
  news.js              # Serverless function – proxies NewsAPI with the secret key
src/
  App.jsx              # State, fetching, debounce search, pagination
  components/
    NewsHeader.jsx     # Title, search field, category select
    NewsFeed.jsx       # List of articles / loading / empty state
    NewsArticle.jsx    # Single article card
    LoadingArticle.jsx # Skeleton card
    StyledCard.jsx     # Styled MUI card
```

## 👤 Author

**Marwan Al-Badri** — Junior Front-End Developer (React.js & TypeScript)

- GitHub: [@MarwanAlBadri](https://github.com/MarwanAlBadri)
