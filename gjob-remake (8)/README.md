# GJob.in

Government Job Portal built on Cloudflare Pages + D1 + KV.

## Setup

1. Install Wrangler: `npm install -g wrangler`
2. Login: `wrangler login`
3. Create D1 database and update `database_id` in `wrangler.toml`
4. Create KV namespace and update `id` in `wrangler.toml`
5. Run migrations: `npm run db:migrate`
6. Seed data: `npm run db:seed`
7. Deploy: `npm run deploy`

## Admin Panel

Visit `/admin.html` and use your `ADMIN_KEY` to login.

## API Endpoints

- `/api/health` - Health check
- `/api/home` - Homepage data
- `/api/latest` - Latest posts
- `/api/trending` - Trending posts
- `/api/search?q=` - Search posts
- `/api/post?slug=` - Single post JSON
- `/api/rss.xml` - RSS feed
- `/api/sitemap.xml` - Sitemap
- `/api/robots.txt` - Robots.txt
- `/api/admin/auth` - Admin auth
- `/api/admin/posts` - CRUD posts

## Pages

- `/` - Homepage
- `/jobs/{slug}/` - Job detail
- `/results/{slug}/` - Result detail
- `/admit-card/{slug}/` - Admit card detail
- `/answer-key/{slug}/` - Answer key detail
- `/syllabus/{slug}/` - Syllabus detail
- `/category/{slug}/` - Category listing
- `/search/?q=` - Search results
- `/admin.html` - Admin dashboard
- `/contact` - Contact page
- `/about` - About page
- `/privacy` - Privacy policy
- `/disclaimer` - Disclaimer
