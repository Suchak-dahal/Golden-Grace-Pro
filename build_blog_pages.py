"""
Builds blog/index.html and blog/post.html using the EXACT extracted
header/footer from service-areas/index.html, and updates blog-posts.js image.
"""
import os

os.chdir(r'C:\Users\Acer\Downloads\public_html')

HEADER = open('scratch_header.txt', encoding='utf-8').read()
FOOTER = open('scratch_footer.txt', encoding='utf-8').read()

# ============================================================
# blog/index.html
# ============================================================
BLOG_INDEX_HEAD = '''<!DOCTYPE html>
<html lang="en-AU">
<head>
  <!-- Google Tag Manager -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5PX7MPHS"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag(\'js\', new Date());
  </script>
  <!-- End Google Tag Manager -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog | Golden Grace Cleaning &amp; Gardening Solutions</title>
  <meta name="description" content="Expert cleaning and gardening tips, guides, and news from Golden Grace\'s experienced Perth team.">
  <link rel="canonical" href="https://www.goldengrace.com.au/blog/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Blog | Golden Grace Cleaning &amp; Gardening Solutions">
  <meta property="og:description" content="Professional cleaning and gardening insights from Golden Grace in Perth, WA.">
  <meta property="og:image" content="https://www.goldengrace.com.au/Photo/Logo.jpeg">
  <meta property="og:url" content="https://www.goldengrace.com.au/blog/">
  <meta name="twitter:card" content="summary">
  <meta name="theme-color" content="#1B4332">
  <link rel="icon" href="/Photo/Logo.jpeg">
  <link rel="apple-touch-icon" href="/Photo/Logo.jpeg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css?v=10">
  <style>
    /* =========================================================
       Blog listing — matching service-areas/ header/footer
       ========================================================= */
    .gg-topbar {
      border-bottom: none !important;
      box-shadow: none !important;
    }
    .site-header {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      width: 100% !important;
      background: #0F3323 !important;
      margin-bottom: 0 !important;
      border: none !important;
      box-shadow: none !important;
      z-index: 1000 !important;
      transition: background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease;
      padding-block: 0.9rem !important;
    }
    .gg-topbar ~ .site-header,
    .gg-topbar + .site-header {
      top: 42px !important;
    }
    @media (max-width: 991px) {
      .gg-topbar ~ .site-header,
      .gg-topbar + .site-header {
        top: 0 !important;
      }
    }

    /* Blog Hero */
    .blog-hero {
      position: relative;
      background-color: #071911 !important;
      background: radial-gradient(circle at 72% 25%, rgba(26, 84, 58, 0.72) 0%, rgba(15, 51, 35, 0.94) 45%, #071911 100%) !important;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 14px 28px -10px rgba(0, 0, 0, 0.55);
      padding-top: 186px !important;
      padding-bottom: 72px !important;
      text-align: center;
      color: #FFFFFF;
    }
    @media (max-width: 991px) {
      .blog-hero { padding-top: 156px !important; padding-bottom: 56px !important; }
    }
    .blog-hero .eyebrow {
      display: block;
      color: #E6B938;
      font-weight: 600;
      letter-spacing: .1em;
      font-size: .82rem;
      text-transform: uppercase;
      margin-bottom: 1rem;
    }
    .blog-hero h1 {
      font-family: \'Plus Jakarta Sans\', Georgia, serif;
      font-size: clamp(2rem, 3.8vw, 2.75rem);
      font-weight: 700;
      color: #ffffff;
      margin: 0 auto .75rem;
      line-height: 1.22;
      max-width: 980px;
    }
    .blog-hero .hero-sub {
      display: block !important;
      color: rgba(250, 247, 240, 0.88) !important;
      max-width: 760px !important;
      margin: 16px auto 0 !important;
      text-align: center !important;
      font-size: 1.05rem !important;
      line-height: 1.6 !important;
    }

    /* Blog card grid */
    .blog-list-section {
      background: #FAF8F3;
      padding: 72px 0 90px;
    }
    .blog-list { display: flex; flex-direction: column; gap: 28px; }
    .blog-card {
      background: #fff;
      border: 1px solid #EAECEF;
      border-radius: 14px;
      box-shadow: 0 4px 20px rgba(0,0,0,.05);
      padding: 28px;
      display: flex;
      gap: 28px;
      align-items: center;
      transition: box-shadow .2s;
    }
    .blog-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,.1); }
    .blog-card-img {
      width: 180px;
      height: 130px;
      object-fit: cover;
      border-radius: 10px;
      flex-shrink: 0;
      display: block;
    }
    .blog-card-body { flex: 1; }
    .blog-card-date { color: #E6B938; font-weight: 600; font-size: .82rem; letter-spacing: .05em; margin-bottom: .4rem; text-transform: uppercase; }
    .blog-card-title { font-size: 1.25rem; font-weight: 700; color: #112F22; margin: 0 0 .5rem; line-height: 1.3; }
    .blog-card-excerpt { color: #555; font-size: .97rem; line-height: 1.65; margin: 0 0 .75rem; }
    .blog-card-read { color: #E6B938; font-weight: 700; font-size: .9rem; text-decoration: none; }
    .blog-card-read:hover { color: #c99e1e; }
    @media (max-width: 600px) {
      .blog-card { flex-direction: column; align-items: flex-start; }
      .blog-card-img { width: 100%; height: 200px; }
    }
  </style>
</head>
<body>
'''

BLOG_INDEX_MAIN = '''
  <main id="main">
    <section class="blog-hero">
      <div class="container">
        <span class="eyebrow">— Cleaning &amp; Gardening Guides</span>
        <h1>Blog</h1>
        <p class="hero-sub">Expert advice, tips, and news from Golden Grace&#8217;s Perth team — helping you maintain a spotless home and thriving garden.</p>
      </div>
    </section>

    <section class="blog-list-section">
      <div class="container">
        <div class="blog-list" id="blog-list-container">
          <!-- Posts rendered by JS -->
        </div>
        <noscript><p style="text-align:center;color:#555;">Please enable JavaScript to view our blog posts.</p></noscript>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="site-cta-banner">
      <div class="container cta-banner-inner">
        <div class="cta-banner-text">
          <h2>Book a professional clean or garden service in Perth, WA.</h2>
          <p>Get a fast, transparent quote for residential or commercial property maintenance today.</p>
        </div>
        <div class="cta-banner-actions">
          <a href="/pricing-booking/" class="btn-cta-quote" aria-label="Get a Free Quote">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="18" height="18" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <span>Get a Free Quote</span>
          </a>
          <a href="tel:+61485903551" class="btn-cta-call" aria-label="Call +61 485 903 551">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="17" height="17" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>+61 485 903 551</span>
          </a>
        </div>
      </div>
    </section>
  </main>
'''

BLOG_INDEX_SCRIPTS = '''
  <script src="/js/blog-posts.js"></script>
  <script src="/js/main.js?v=10"></script>
  <script>
  (function(){
    var container = document.getElementById(\'blog-list-container\');
    if(!container || !window.GOLDEN_GRACE_BLOG_POSTS) return;
    GOLDEN_GRACE_BLOG_POSTS.forEach(function(post){
      var link = \'/\' + post.slug + \'/\';
      var card = document.createElement(\'div\');
      card.className = \'blog-card\';
      card.innerHTML =
        \'<img class="blog-card-img" src="/\' + post.image + \'" alt="\' + post.imageAlt + \'">\' +
        \'<div class="blog-card-body">\' +
          \'<div class="blog-card-date">\' + post.date + \'</div>\' +
          \'<div class="blog-card-title"><a href="\' + link + \'" style="color:inherit;text-decoration:none;">\' + post.title + \'</a></div>\' +
          \'<p class="blog-card-excerpt">\' + post.excerpt + \'</p>\' +
          \'<a href="\' + link + \'" class="blog-card-read">Read more &rarr;</a>\' +
        \'</div>\';
      container.appendChild(card);
    });
  })();
  </script>
</body>
</html>'''

blog_index_content = (
    BLOG_INDEX_HEAD +
    '\n' + HEADER + '\n' +
    BLOG_INDEX_MAIN +
    '\n' + FOOTER + '\n' +
    BLOG_INDEX_SCRIPTS
)

with open('blog/index.html', 'w', encoding='utf-8') as f:
    f.write(blog_index_content)
print('blog/index.html written:', len(blog_index_content), 'bytes')


# ============================================================
# blog/post.html
# ============================================================
# For post.html the header is identical, footer identical
# Back-link: ./ on prod (which the rewrite makes /slug/ -> blog/post.html?slug=...
#            so back link to /blog/ on prod, to ./ on local
# Note: ./ from blog/post.html on live server goes to blog/ correctly

BLOG_POST_HEAD = '''<!DOCTYPE html>
<html lang="en-AU">
<head>
  <!-- Google Tag Manager -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5PX7MPHS"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag(\'js\', new Date());
  </script>
  <!-- End Google Tag Manager -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title id="page-title">Blog | Golden Grace Cleaning &amp; Gardening</title>
  <meta name="description" id="page-desc" content="">
  <link rel="canonical" id="page-canonical" href="https://www.goldengrace.com.au/blog/">
  <meta property="og:type" content="article">
  <meta property="og:image" content="https://www.goldengrace.com.au/Photo/Logo.jpeg">
  <meta name="twitter:card" content="summary">
  <meta name="theme-color" content="#1B4332">
  <link rel="icon" href="/Photo/Logo.jpeg">
  <link rel="apple-touch-icon" href="/Photo/Logo.jpeg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css?v=10">
  <style>
    .gg-topbar { border-bottom: none !important; box-shadow: none !important; }
    .site-header {
      position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important;
      width: 100% !important; background: #0F3323 !important; margin-bottom: 0 !important;
      border: none !important; box-shadow: none !important; z-index: 1000 !important;
      transition: background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease;
      padding-block: 0.9rem !important;
    }
    .gg-topbar ~ .site-header, .gg-topbar + .site-header { top: 42px !important; }
    @media (max-width: 991px) { .gg-topbar ~ .site-header, .gg-topbar + .site-header { top: 0 !important; } }

    .blog-post-hero {
      position: relative;
      background-color: #071911 !important;
      background: radial-gradient(circle at 72% 25%, rgba(26, 84, 58, 0.72) 0%, rgba(15, 51, 35, 0.94) 45%, #071911 100%) !important;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 14px 28px -10px rgba(0, 0, 0, 0.55);
      padding-top: 186px !important;
      padding-bottom: 72px !important;
      text-align: center;
      color: #FFFFFF;
    }
    @media (max-width: 991px) { .blog-post-hero { padding-top: 156px !important; padding-bottom: 56px !important; } }
    .blog-post-hero .eyebrow { color: #E6B938; font-weight: 600; letter-spacing: .08em; font-size: .85rem; text-transform: uppercase; margin-bottom: 1rem; display: block; }
    .blog-post-hero h1 { font-family: \'Plus Jakarta Sans\', Georgia, serif; font-size: clamp(1.8rem, 3.5vw, 2.6rem); font-weight: 700; color: #fff; max-width: 860px; margin: 0 auto .75rem; line-height: 1.25; }
    .blog-post-hero .back-link { color: rgba(255,255,255,.75); text-decoration: none; font-size: .9rem; }
    .blog-post-hero .back-link:hover { color: #E6B938; }
    .blog-post-article { max-width: 780px; margin: 0 auto; padding: 60px 20px 80px; }
    .blog-post-article h2 { font-size: 1.5rem; color: #112F22; margin-top: 2rem; }
    .blog-post-article p  { line-height: 1.75; color: #333; }
    .blog-post-article a  { color: #112F22; }
    .blog-not-found { text-align: center; padding: 80px 20px; color: #333; }
  </style>
  <script id="blog-jsonld" type="application/ld+json"></script>
</head>
<body>
'''

BLOG_POST_MAIN = '''
  <main id="main">
    <section class="blog-post-hero" id="postHero" style="display:none">
      <div class="container">
        <span class="eyebrow" id="postCategory"></span>
        <h1 id="postTitle"></h1>
        <a id="backLink" href="./" class="back-link">&larr; Back to Blog</a>
      </div>
    </section>

    <div id="postBody"></div>

    <div id="notFound" class="blog-not-found" style="display:none">
      <h2>Article Not Found</h2>
      <p>Sorry, we could not find that blog post.</p>
      <a href="./" style="color:#112F22;font-weight:600;">&larr; Back to Blog</a>
    </div>

    <!-- CTA Banner -->
    <section class="site-cta-banner">
      <div class="container cta-banner-inner">
        <div class="cta-banner-text">
          <h2>Book a professional clean or garden service in Perth, WA.</h2>
          <p>Get a fast, transparent quote for residential or commercial property maintenance today.</p>
        </div>
        <div class="cta-banner-actions">
          <a href="/pricing-booking/" class="btn-cta-quote" aria-label="Get a Free Quote">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="18" height="18" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <span>Get a Free Quote</span>
          </a>
          <a href="tel:+61485903551" class="btn-cta-call" aria-label="Call +61 485 903 551">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="17" height="17" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>+61 485 903 551</span>
          </a>
        </div>
      </div>
    </section>
  </main>
'''

BLOG_POST_SCRIPTS = '''
  <script src="/js/blog-posts.js"></script>
  <script src="/js/main.js?v=10"></script>
  <script>
  (function(){
    var isProd = location.hostname.indexOf(\'goldengrace.com.au\') !== -1;
    var slug = \'\';
    var qs = new URLSearchParams(location.search);
    if(qs.get(\'slug\')){
      slug = qs.get(\'slug\');
    } else {
      var parts = location.pathname.replace(/\\/+$/, \'\').split(\'/\');
      slug = parts[parts.length - 1];
    }

    var post = null;
    if(slug && window.GOLDEN_GRACE_BLOG_POSTS){
      for(var i = 0; i < GOLDEN_GRACE_BLOG_POSTS.length; i++){
        if(GOLDEN_GRACE_BLOG_POSTS[i].slug === slug){ post = GOLDEN_GRACE_BLOG_POSTS[i]; break; }
      }
    }

    if(!post){
      document.getElementById(\'notFound\').style.display = \'\';
      return;
    }

    document.getElementById(\'page-title\').textContent = post.title + \' | Golden Grace Blog\';
    document.getElementById(\'page-desc\').content = post.metaDescription;
    document.getElementById(\'page-canonical\').href = \'https://www.goldengrace.com.au/\' + post.slug + \'/\';

    var ld = {
      \'@context\': \'https://schema.org\', \'@type\': \'BlogPosting\',
      headline: post.title, description: post.metaDescription,
      datePublished: post.date, image: \'https://www.goldengrace.com.au/\' + post.image,
      url: \'https://www.goldengrace.com.au/\' + post.slug + \'/\',
      author: { \'@type\': \'Organization\', name: \'Golden Grace Cleaning and Gardening Solutions\' },
      publisher: { \'@type\': \'Organization\', name: \'Golden Grace Cleaning and Gardening Solutions\',
        logo: { \'@type\': \'ImageObject\', url: \'https://www.goldengrace.com.au/Photo/Logo.jpeg\' } }
    };
    document.getElementById(\'blog-jsonld\').textContent = JSON.stringify(ld, null, 2);

    document.getElementById(\'postCategory\').textContent = post.category;
    document.getElementById(\'postTitle\').textContent = post.title;
    var backLink = document.getElementById(\'backLink\');
    backLink.href = isProd ? \'/blog/\' : \'./\';
    document.getElementById(\'postHero\').style.display = \'\';

    var articleDiv = document.createElement(\'div\');
    articleDiv.className = \'blog-post-article\';
    articleDiv.innerHTML = post.contentHtml;
    document.getElementById(\'postBody\').appendChild(articleDiv);
  })();
  </script>
</body>
</html>'''

blog_post_content = (
    BLOG_POST_HEAD +
    '\n' + HEADER + '\n' +
    BLOG_POST_MAIN +
    '\n' + FOOTER + '\n' +
    BLOG_POST_SCRIPTS
)

with open('blog/post.html', 'w', encoding='utf-8') as f:
    f.write(blog_post_content)
print('blog/post.html written:', len(blog_post_content), 'bytes')


# ============================================================
# Update js/blog-posts.js — use a real, small existing photo
# HomeCleaning.jpg (150KB) is a good interior cleaning shot
# ============================================================
blog_posts_js = '''/*
   Golden Grace Blog Posts Data Store
   -----------------------------------
   To add a new post: copy the object template below, fill in all fields,
   and push it into the array. The blog listing and post pages render
   automatically — no HTML changes needed.

   Required fields per post object:
     slug         – URL slug (lowercase, hyphens only, matches the directory URL)
     title        – Full article title
     metaDescription – SEO description (120-155 chars)
     date         – ISO date string "YYYY-MM-DD"
     category     – Short category label (e.g. "Cleaning Tips")
     image        – Path relative to public_html root (e.g. "Photo/HomeCleaning.jpg")
     imageAlt     – Alt text for the thumbnail
     excerpt      – Short teaser shown on the blog index card (~25 words)
     contentHtml  – Full article body as safe HTML string
*/
window.GOLDEN_GRACE_BLOG_POSTS = [
  {
    slug: "the-golden-grace-standard-cleaning-gardening-tips-from-a-perth-team-that-does-this-every-single-day",
    title: "The Golden Grace Standard: Cleaning & Gardening Tips from a Perth Team that Does This Every Single Day",
    metaDescription: "Professional cleaning and gardening tips from Golden Grace\'s experienced Perth team. Simple steps to a spotless home and thriving garden — straight from the people who do it daily.",
    date: "27 November 2026",
    category: "Cleaning & Gardening",
    image: "Photo/HomeCleaning.jpg",
    imageAlt: "Golden Grace team cleaning a Perth home interior",
    excerpt: "Discover the proven cleaning and gardening practices our Perth team relies on every single day to deliver a spotless home and a thriving garden.",
    contentHtml: `
      <p>At Golden Grace, we clean and maintain Perth homes and gardens every day of the week. Over time you develop a system — and today we\'re sharing ours.</p>

      <h2>Start With a Clear Space</h2>
      <p>Before any cleaning begins, remove items that don\'t belong in the room. Clutter hides dust, makes mopping harder, and visually shrinks a space. Five minutes of decluttering saves twenty minutes of cleaning.</p>

      <h2>Microfibre Is Non-Negotiable</h2>
      <p>Microfibre cloths trap particles rather than spreading them. We use them on benchtops, mirrors, and stainless steel — damp for dusting, dry for polishing. Replace or wash them every job so you\'re not transferring yesterday\'s grime.</p>

      <h2>Work Top to Bottom, Dry to Wet</h2>
      <p>Dust ceiling fans and cornices first, then work down to benches, then floors. Tackle dry surfaces before wet ones so you don\'t create muddy streaks. This simple sequence cuts your cleaning time in half.</p>

      <h2>Gardening: Water Early, Mulch Often</h2>
      <p>Perth\'s dry summers mean early-morning watering (before 9 am) dramatically reduces evaporation. Apply 70–100 mm of mulch around garden beds to lock in moisture and keep weeds down — fewer weeds means less maintenance week to week.</p>

      <h2>Prune at the Right Time</h2>
      <p>Most flowering shrubs in WA should be pruned just after they flower. Pruning at the wrong time removes next season\'s buds and reduces blooming. If you\'re unsure, our gardening team is happy to advise on the right schedule for your specific plants.</p>

      <h2>Need a Hand?</h2>
      <p>Whether it\'s a one-off deep clean, regular housekeeping, or garden maintenance across Perth\'s northern suburbs, Golden Grace is ready to help. Call us on <a href="tel:+61485903551">+61 485 903 551</a> or email <a href="mailto:info@goldengrace.com.au">info@goldengrace.com.au</a> for a fast, transparent quote.</p>
    `
  }
  /*
  ── COPY THIS BLOCK TO ADD A NEW POST ──────────────────────────────────────
  ,{
    slug: "your-post-slug-here",
    title: "Your Post Title Here",
    metaDescription: "SEO description 120-155 characters.",
    date: "DD Month YYYY",
    category: "Category",
    image: "Photo/YourImage.jpg",
    imageAlt: "Alt text for thumbnail",
    excerpt: "Short teaser shown on the blog card (about 25 words).",
    contentHtml: `
      <p>Your article content goes here as HTML.</p>
      <h2>Section Heading</h2>
      <p>More content...</p>
    `
  }
  ───────────────────────────────────────────────────────────────────────── */
];
'''

if not os.path.exists('js/blog-posts.js'):
    with open('js/blog-posts.js', 'w', encoding='utf-8') as f:
        f.write(blog_posts_js)
    print('js/blog-posts.js initialized with the starter article')
else:
    print('js/blog-posts.js preserved so existing article data is not overwritten')

print('\\nAll done!')
