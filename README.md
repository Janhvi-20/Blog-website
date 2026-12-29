# ideaJam

ideaJam is a personal blog project for discovering and sharing stories, ideas, and creative work. It brings together a visual homepage, topic-based browsing, an authoring flow, reader comments, and a contact channel in one place.

![ideaJam homepage](public/readme/ideajam-homepage.png)

**Live website:** [blog-website-amber-three.vercel.app](https://blog-website-amber-three.vercel.app)

## Vision

The goal of ideaJam is to make a blog feel like an inviting place to explore, not just a chronological list of articles. Readers should be able to move naturally from featured stories into topics they care about, and writers should have a straightforward path to publish their work. The project is organized around a few ideas:

- Make stories easy to discover through a welcoming homepage and categories.
- Give signed-in writers a simple place to draft and publish posts.
- Let readers respond and take part in the conversation.
- Keep the experience approachable with clear navigation, responsive layouts, and light/dark themes.
- Provide a direct contact and complaint form for reader support.

## What It Includes

- Homepage with a featured-story area, popular categories, recent-post layout, and sidebar menu.
- Category pages for fashion, coding, music, food, travel, creative work, and style.
- Post authoring UI with a title, rich-text editor, and category selection.
- Google and GitHub sign-in through NextAuth.js.
- Comment form and MongoDB-backed API endpoints for posts, comments, and contact submissions.
- Contact form that stores submissions and sends an email confirmation through Gmail SMTP.
- Theme toggle with the selected theme saved in browser local storage.

### Current Prototype Status

Some screens still use sample content. In particular, homepage cards and the visible comment are currently static examples; the post and comment APIs accept and save records, but the listing and comment display are not yet fully connected to those records. The project is a working foundation that can be extended into a complete publishing and reading experience.

## Technology

- Next.js 15 App Router and React 19
- MongoDB and Mongoose
- NextAuth.js 4 with Google and GitHub OAuth
- Nodemailer for contact-form email
- CSS Modules
- CKEditor-based rich-text editor

## Requirements

- Node.js 18.18 or newer
- npm
- MongoDB database or MongoDB Atlas cluster
- Google and GitHub OAuth applications for social sign-in
- Gmail account with an App Password for contact-form email

## Run Locally

From the repository root (`next-blog`):

```bash
npm ci
```

Create a `.env.local` file in the repository root (see the environment variable template below), then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To make a production build locally:

```bash
npm run build
npm run start
```

## Environment Variables

```env
MongoURL="mongodb+srv://<username>:<password>@<cluster-host>/<database>"

NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="<long-random-secret>"

GOOGLE_ID="<google-oauth-client-id>"
GOOGLE_SECRET="<google-oauth-client-secret>"
GITHUB_ID="<github-oauth-client-id>"
GITHUB_SECRET="<github-oauth-client-secret>"

EMAIL_USER="<gmail-address>"
EMAIL_PASS="<gmail-app-password>"
```

Use your own values; never put real credentials in this README or commit them to source control. `.env.local` is ignored by Git. If the MongoDB password contains reserved URL characters, URL-encode them in the connection string.

### OAuth Callback URLs

Register these callback URLs in the OAuth settings for the respective provider:

| Environment | Google callback | GitHub callback |
| --- | --- | --- |
| Local | `http://localhost:3000/api/auth/callback/google` | `http://localhost:3000/api/auth/callback/github` |
| Production | `https://blog-website-amber-three.vercel.app/api/auth/callback/google` | `https://blog-website-amber-three.vercel.app/api/auth/callback/github` |

For deployment, add all environment variables in the Vercel project settings. Set `NEXTAUTH_URL` to `https://blog-website-amber-three.vercel.app`, and allow the deployed app to connect to the MongoDB cluster through its network access settings.

## App Areas and Data

- `/` - Homepage and category discovery.
- `/<category>` - Category landing pages.
- `/posts` - Post detail and comment interface.
- `/write` - Post authoring interface for signed-in users.
- `/contactUs` - Contact and complaint form.
- `/login` - Sign-in page.

API routes:

- `/api/auth/[...nextauth]` - NextAuth.js sign-in and session endpoints.
- `/api/post` - Creates posts in MongoDB.
- `/api/comment` - Creates comments in MongoDB.
- `/api/users` - Saves contact submissions and sends email confirmations.

The Mongoose schemas are in `models/`; the shared MongoDB connection helper is in `lib/mongoose.js`; and OAuth provider configuration is in `utils/auth.js`.

## Project Structure

```text
src/app/          App Router pages, API routes, and UI components
src/app/api/      Authentication, post, comment, and contact endpoints
src/app/providers Session and theme providers
models/           Mongoose schemas for users, posts, and comments
lib/              Database connection and API helpers
utils/            NextAuth configuration
public/           Site images and other static assets
```

## Scripts

```bash
npm run dev    # Start the development server
npm run build  # Build the app for production
npm run start  # Run the production server
npm run lint   # Run the configured lint command
```
