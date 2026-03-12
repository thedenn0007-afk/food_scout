# 🍽️ Food Scout — Complete Website Blueprint
**Bangalore Food Vlogging & Restaurant Content Creation**

---

## 1. WEBSITE STRATEGY

### Positioning
Food Scout sits at the intersection of **lifestyle content** and **B2B services**. The website must serve two audiences simultaneously:
- **Public / Foodies** — discovering new cafes and vibing with the content
- **Cafe & Restaurant Owners** — evaluating Food Scout as a content partner

### Core Strategy
The website functions as a **portfolio-led sales funnel**. Every page builds trust through visual proof, then channels visitors toward one conversion point: `contact.html`.

### Differentiators to Highlight
- Young, energetic team (authenticity beats polish for this niche)
- Deep knowledge of Bangalore's food scene (local experts, not generic agencies)
- Aesthetic-first approach (vs. traditional "food photographers")
- Accessible pricing compared to established agencies

### Conversion Strategy
- **Social proof early** — stats and reviews appear above the fold
- **Show before tell** — portfolio before pricing
- **Low-friction CTA** — "Work With Us" is always visible in the nav
- **Multiple touchpoints** — Instagram embedded, blog posts, blog sidebar CTA

---

## 2. WEBSITE STRUCTURE

| Page | Purpose | Primary Audience |
|------|---------|-----------------|
| Home | First impression, credibility, routing hub | Both |
| About | Build personal brand, humanise the team | Both |
| Portfolio | Visual proof, past work showcase | Business owners |
| Gallery | Visual inspiration, SEO image content | Foodies + Business |
| Services | Pricing and packages, conversion page | Business owners |
| Testimonials | Social proof, overcome objections | Business owners |
| Blog | SEO traffic, cafe discovery content | Foodies + Students |
| Contact | Lead capture, inquiry routing | Business owners |

---

## 3. PAGE-BY-PAGE CONTENT PLAN

### Home (`index.html`)
- **Hero**: Bold headline + animated reel mockup + key stats
- **Marquee**: Brand keywords ticker
- **Featured Work**: 3-column image strip with hover overlays
- **How It Works**: 4-step process (Scout → Create → Publish → Grow)
- **Stats Bar**: Numbers that build credibility
- **Services Preview**: 3 plan cards with pricing
- **Testimonials**: 3 reviews with author details
- **Instagram Feed**: 6-post grid linked to Instagram
- **CTA Banner**: Red full-width conversion block

**Headline Ideas:**
- "We Find Bangalore's Best Bites."
- "Your Cafe. Our Camera. Bangalore's Stage."
- "Content That Fills Tables."

### About (`pages/about.html`)
- **Story**: Founder narrative — passion project to creative studio
- **Values**: 3 cards (Aesthetics, Always Improving, Genuine Partnerships)
- **Team**: Avatar cards with roles and personality descriptions
- **Stats**: Numbers again for reinforcement

### Portfolio (`pages/portfolio.html`)
- **Filter Bar**: All / Cafes / Restaurants / Reels / Campaigns
- **9-card Grid**: Each card shows thumbnail, category tag, views, link to Instagram
- **Conversion**: CTA at bottom

### Gallery (`pages/gallery.html`)
- **Bento Grid**: Featured spaces in a large mosaic layout
- **Masonry Grid**: Food close-up photography section
- **Hover**: Overlay with location and cafe name

### Services (`pages/services.html`)
- **3 Pricing Plans**: Feature Reel / Monthly Management / Campaign Package
- **Add-Ons**: 6 additional service options
- **FAQ**: Accordion with 5 common questions
- **CTA**: Custom package inquiry

### Testimonials (`pages/testimonials.html`)
- **Rating Summary**: 4.9/5 with bar chart breakdown
- **6 Reviews**: With avatar, name, business name, neighbourhood
- **Review CTA**: Google review link + contact form

### Blog (`pages/blog.html`)
- **Featured Post**: Large hero card for latest article
- **Article Cards**: 4 posts with category tags and dates
- **Sidebar**: Categories, popular posts, Instagram mini-feed, "Get Featured" widget

**SEO-optimised post ideas:**
- "10 Most Aesthetic Cafes in Bangalore 2025"
- "Best Brunch Spots in Koramangala"
- "Hidden Cafes in Bangalore You Need to Visit"
- "New Cafe Openings This Month in Bangalore"
- "Why Your Cafe's Instagram Isn't Growing"

### Contact (`pages/contact.html`)
- **Inquiry Type Selector**: Visual toggle (Feature Reel / Management / Campaign / Collab / General / Other)
- **Form Fields**: Name, Business, Email, Phone, Location, Message, Instagram handle
- **Info Column**: Email, Instagram, location, response time promise
- **Formspree Integration**: Simple serverless form handling

---

## 4. UX / UI LAYOUT

### Navigation
```
[Food Scout Logo] — [Home] [About] [Portfolio] [Services] [Gallery] [Blog] [Reviews] — [Work With Us →]
```
- Fixed top navigation, transparent on load → dark on scroll
- Mobile: Hamburger with full-screen slide-in menu
- Active state: Red underline on current page

### User Flow
```
Homepage Hero
  → Stats (credibility) → Work Preview (proof) → Services (options) → CTA (convert)

Business Owner Flow:
  Landing → Portfolio → Services → Contact

Foodie Flow:
  Landing → Blog → Gallery → Instagram → [Back to site]
```

### Mobile-First Priorities
- Single column layouts at <768px
- Full-width buttons and CTAs
- Hidden hero visual (reel mockup) on mobile to reduce cognitive load
- Hamburger navigation appears at <900px
- Tap targets minimum 44x44px

---

## 5. VISUAL DESIGN SYSTEM

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Charcoal | `#1a1a1a` | Backgrounds, headings |
| Charcoal 80 | `#2e2e2e` | Dark sections |
| Red | `#e63329` | Primary CTA, accents, highlights |
| Red Dark | `#c0271e` | Hover states |
| Cream | `#f5f0eb` | Light section backgrounds |
| Off-White | `#faf8f5` | Page background |
| White | `#ffffff` | Card backgrounds |

### Typography
| Role | Font | Weight |
|------|------|--------|
| Display / Headings | Playfair Display | 400, 600, 700 |
| Body | DM Sans | 300, 400, 500, 600 |
| Mono / Labels | DM Mono | 400, 500 |

**Rationale:** Playfair Display's elegance works for food branding; DM Sans is clean and readable for UI; DM Mono adds a editorial/editorial-cool vibe to labels.

### Spacing
Based on an 8pt scale: 8 / 16 / 24 / 40 / 64 / 96 / 144px

### Component Style
- Border-radius: 4px (inputs) → 8px (cards) → 16px (large cards) → 24px (sections) → 999px (pills)
- Shadows: Subtle by default, elevated on hover
- Buttons: Pill-shaped, smooth hover transitions with translateY(-2px)
- Cards: White background, hover lift effect

### Animation Direction
- Page load: Staggered fade-up on hero elements
- Scroll: Intersection Observer reveals (`.reveal` class)
- Marquee: Continuous horizontal ticker
- Custom cursor: Red dot + ring with lag-follow behavior
- Counter: Animated number count-up on scroll

---

## 6. FEATURE IMPLEMENTATION PLAN

### Customer Reviews
- **How it works**: Static testimonial cards on `testimonials.html` and 3-card preview on homepage. Rating summary with visual bar chart.
- **Tools**: Static HTML (no backend needed initially). Add Google Reviews embed in Phase 2.
- **Priority**: Must Have

### Social Media Integration
- **How it works**: 6-post Instagram preview grid on homepage. Links to actual Instagram profile. All social links in footer.
- **Tools**: Static placeholders → Replace with Instagram Basic Display API or EmbedSocial in Phase 2.
- **Priority**: Must Have (static) / Nice to Have (live feed)

### Contact Form
- **How it works**: Formspree handles form submissions, sends email to your inbox. Includes inquiry type selector, validation, and success state.
- **Tools**: [Formspree.io](https://formspree.io) (free tier: 50 submissions/month)
- **Setup**: Replace `YOUR_FORMSPREE_ID` in `js/form.js` with your endpoint ID
- **Priority**: Must Have

### Portfolio Filter
- **How it works**: JavaScript filter buttons on portfolio page show/hide cards by category
- **Tools**: Vanilla JS, no library needed
- **Priority**: Must Have

### Page Loader
- **How it works**: Animated intro screen with logo + loading bar, disappears after 1.4s
- **Priority**: Nice to Have (brand impression)

### Custom Cursor
- **How it works**: Custom red dot + ring cursor that follows mouse with animation. Enlarges on hover.
- **Priority**: Nice to Have (elevates brand feeling)

---

## 7. SEO STRATEGY

### Primary Keywords (Generated)
| Keyword | Monthly Intent | Page Target |
|---------|---------------|-------------|
| aesthetic cafes Bangalore | High | Home, Blog |
| best cafes Bangalore 2025 | Very High | Blog |
| new cafes Bengaluru | High | Blog |
| food vlog Bangalore | Medium | Home, About |
| restaurant Instagram management Bangalore | High | Services |
| cafe content creation Bangalore | High | Services |
| Indiranagar cafe guide | Medium | Blog |
| Koramangala restaurants | High | Blog |
| hidden cafes Bangalore | Medium | Blog |
| food photographer Bangalore | High | Services |
| Instagram reels cafes Bangalore | Medium | Services |
| where to eat in Bangalore this weekend | High | Blog |

### Page-Level Targets
- **Home**: "food vlog Bangalore", "aesthetic cafes Bangalore"
- **Services**: "restaurant Instagram management Bangalore", "cafe social media Bangalore"
- **Blog**: Long-tail neighborhood keywords (Indiranagar, Koramangala, HSR, Jayanagar)
- **Portfolio**: "food photography Bangalore", "cafe reels Bangalore"
- **Gallery**: "aesthetic cafe photography Bangalore"

### Meta Title Formula
```
[Primary Keyword] — Food Scout Bangalore | [Benefit]
Example: "Best Cafes Bangalore 2025 — Food Scout | Aesthetic Cafe Guide"
```

### Meta Description Formula
```
[What you do] [for whom] in [location]. [Key benefit]. [CTA].
Example: "Food Scout curates Bangalore's most aesthetic cafes through creative reels and content. Discover hidden gems or grow your restaurant's social media. Based in Bangalore."
```

### Local SEO Recommendations
- Register on **Google Business Profile** (free) — add "Content Creator" and "Social Media Agency" categories
- Add location schema markup to `index.html` (`LocalBusiness` schema)
- Include neighborhood names in blog content (Indiranagar, Koramangala, HSR Layout, Jayanagar, Whitefield, Sadashivanagar)
- Build citations on Justdial, Sulekha, IndiaMART
- Embed Google Maps on contact page

### Content Calendar for Blog (Monthly)
- **Week 1**: New cafe discoveries ("New Cafes Opening in Bangalore This Month")
- **Week 2**: Area guide ("Best Cafes in [Neighbourhood]")
- **Week 3**: Tips for restaurants ("How to Grow Your Cafe's Instagram")
- **Week 4**: Roundups ("Best Brunch / Best Coffee / Best Desserts in Bangalore")

---

## 8. RECOMMENDED TECH STACK

### Frontend
- **Framework**: Vanilla HTML5 + CSS3 + JavaScript (ES6+) — zero dependencies
- **CSS Architecture**: Custom properties (variables), component-scoped styles, BEM-inspired naming
- **Fonts**: Google Fonts (Playfair Display + DM Sans + DM Mono)
- **Animation**: CSS keyframes + Intersection Observer API + requestAnimationFrame

### Form Handling
- **Formspree** — serverless form submissions, free tier, no backend needed
- Alternative: Netlify Forms (if deploying to Netlify)

### Hosting
- **Primary: Vercel** (recommended) — automatic HTTPS, global CDN, GitHub integration
- **Alternative: Netlify** — similar features, also free

### Domain
- Recommended: `foodscout.in` or `foodscout.bangalore`
- Purchase on: Namecheap, GoDaddy, or Google Domains

### CMS (Phase 2)
- **Contentful** or **Sanity.io** — for blog and portfolio management without touching code

### Analytics
- **Google Analytics 4** — free, industry standard
- **Google Search Console** — free, essential for SEO monitoring

### Version Control
- **GitHub** — all code lives here, connects to Vercel for auto-deploy

---

## 9. DEPLOYMENT PLAN

### Step 1: Set Up GitHub Repository
```bash
# Initialize git in your project folder
git init
git add .
git commit -m "Initial commit — Food Scout website"

# Create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/foodscout.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click **"Add New Project"**
3. Import your GitHub repo
4. Framework: **Other** (it's static HTML)
5. Click **Deploy** ✅

Vercel will give you a URL like `foodscout.vercel.app`

### Step 3: Connect Custom Domain
1. Purchase your domain (e.g., `foodscout.in`)
2. In Vercel → Project Settings → Domains → Add `foodscout.in`
3. Add the DNS records Vercel shows you (in your domain registrar)
4. Wait 10–60 minutes for DNS propagation
5. HTTPS is automatically configured ✅

### Step 4: Configure Formspree
1. Go to [formspree.io](https://formspree.io) → Create free account
2. Create a new form → Copy your form ID
3. In `js/form.js`, replace `YOUR_FORMSPREE_ID` with your actual ID
4. Test the form on the live site

### Step 5: Launch Checklist
- [ ] Replace all `INSTAGRAM_URL` placeholders with real Instagram link
- [ ] Replace all `YOUTUBE_URL` placeholders with real YouTube link
- [ ] Replace `YOUR_DOMAIN` in meta tags
- [ ] Replace `YOUR_FORMSPREE_ID` in `js/form.js`
- [ ] Add team member names and photos in `about.html`
- [ ] Add real portfolio images to `/images/` folder and update HTML
- [ ] Update pricing if different from placeholders
- [ ] Test contact form submission
- [ ] Set up Google Analytics — add GA4 script to all pages
- [ ] Submit to Google Search Console
- [ ] Register Google Business Profile

---

## 10. FUTURE IMPROVEMENTS (Phase 2)

### 1. Live Instagram Feed Integration
Replace the static emoji placeholders with a real Instagram feed using the **Instagram Basic Display API** or a service like **EmbedSocial** (paid) or **LightWidget** (free tier available). This keeps the feed current automatically.

### 2. Blog CMS
Set up **Sanity.io** (free tier) as a headless CMS, allowing you to publish blog posts without editing code. Connect it to the blog page with a simple fetch call.

### 3. Booking / Inquiry Scheduler
Add **Calendly** widget to the contact page so cafe owners can book a discovery call directly. Reduces friction significantly.

### 4. WhatsApp Chat Widget
Add a floating WhatsApp button for instant inquiries. Free tools like **GetButton** can add this without any code.

### 5. Video Showreel
Replace the reel mockup on the hero with an actual autoplay, muted video loop of your best content. Nothing converts a cafe owner faster than seeing your work play automatically.

### 6. Google Reviews Embed
Pull live Google reviews into the testimonials page using the **Google Places API** or a widget like **Elfsight** to keep reviews always current.

### 7. Portfolio Case Studies
Expand each portfolio card into a full case study page: the brief, the shoot, the metrics, the result. These convert skeptical clients much better than image grids alone.

### 8. Email Newsletter
Add a **Mailchimp** or **Brevo** (free) newsletter signup to the blog and footer. Send a monthly "Bangalore Food Finds" email to build a community of food lovers — and a warm lead list of cafe owners.
