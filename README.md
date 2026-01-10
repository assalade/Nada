# nadaroule - Blog & Links Site

A clean, minimalist blog with Tumblr-style archive, standalone links page, and curated resources.

## Site Structure

### Main Site (Interconnected)
- **Blog** (index.html) - Homepage with full posts flowing chronologically
- **Archive** (archive.html) - Tumblr-style thumbnail grid with search and tag filtering
- **Resources** (resources.html) - Curated recommendations

### Standalone
- **Links** (links.html) - Dark aesthetic link-in-bio page (not in main nav, links back to blog)

## Features

### Blog Homepage
- Clean reading experience
- Full posts displayed chronologically
- No search/filters (that's what the archive is for)
- Click any image to view full-size in lightbox
- Tags link to filtered archive view

### Archive Page
- Tumblr-style grid of post thumbnails
- Real-time search across titles, tags, and dates
- Tag filtering system
- Click any post to jump to it on the blog
- URL hash system (bookmarkable filtered views)

### Links Page
- Dark, moody aesthetic
- Rounded pill-shaped buttons
- Standalone (not in main navigation)
- Links back to blog
- Perfect for social media bios

### Resources Page
- Essay-style personal recommendations
- Affiliate-ready
- No rigid categories, just genuine takes

## How to Use

### Adding New Blog Posts

Edit `posts-data.js` and add new posts to the `blogPosts` array:

```javascript
{
    id: 6, // increment this number
    title: "your post title here",
    date: "January 3, 2025",
    tags: ["tag1", "tag2"],
    thumbnail: "https://yourimage.jpg", // for archive grid
    content: `
        <p>Your post content here...</p>
        
        <!-- Image examples -->
        <div class="post-image large">
            <img src="your-image.jpg" alt="Description">
            <div class="image-caption">Optional caption</div>
        </div>
        
        <!-- 2-image grid -->
        <div class="image-grid grid-2">
            <div class="post-image">
                <img src="image1.jpg" alt="Description">
            </div>
            <div class="post-image">
                <img src="image2.jpg" alt="Description">
            </div>
        </div>
        
        <!-- 3-image grid -->
        <div class="image-grid grid-3">
            <!-- Same structure, 3 images -->
        </div>
    `
}
```

**Important**: Each post needs:
- Unique `id` (increment from the last post)
- `thumbnail` image for the archive grid (400x300px recommended)
- `tags` array (keep tags consistent for filtering)

### Image Layout Options

1. **Single large image**: `<div class="post-image large">`
2. **Medium centered image**: `<div class="post-image medium">`
3. **2-column grid**: `<div class="image-grid grid-2">`
4. **3-column grid**: `<div class="image-grid grid-3">`
5. **With captions**: Add `<div class="image-caption">text</div>` after the image

All images open in a lightbox when clicked!

### Updating Links Page

Edit `links.html`:

1. **Hero image**: Replace `hero-image.jpg` with your actual image file
2. **Title/tagline**: Update the `<h1>` and `<p class="tagline">`
3. **Announcement banner**: Edit the text in `<div class="announcement">`
4. **Add/remove links**: Modify the `<div class="links-list">` section

```html
<a href="your-url" class="link-button" target="_blank">
    <span>Link Text</span>
</a>
```

### Adding Resources

Edit `resources.html` and add new `<article class="resource-item">` blocks:

```html
<article class="resource-item">
    <h3>Resource Name</h3>
    <p>Your personal recommendation and explanation...</p>
    <a href="your-link" class="resource-link" target="_blank">Get it here →</a>
</article>
```

### Updating Social Links

Update social media URLs in:
- `index.html` (header icons)
- `archive.html` (header icons)
- `resources.html` (header icons)
- `links.html` (header and inline icons)

Look for `<a href="https://tiktok.com/@nadaroule">` etc. and replace with your URLs.

## How It Works

### URL System

**Direct post linking:**
- Archive cards link to: `index.html#post-1`, `index.html#post-2`, etc.
- Blog automatically scrolls to the post

**Tag filtering:**
- Tags on blog posts link to: `archive.html#tag-perspective`
- Archive automatically activates that tag filter

### Search & Filtering (Archive Only)

- **Search**: Looks through post titles, tags, and dates in real-time
- **Tags**: Click to filter posts by tag
- **"All" button**: Clears all filters
- **URL bookmarkable**: `archive.html#tag-tutorial` works as a direct link

### Lightbox (Blog Only)

- Click any image in a blog post to view full-size
- Click outside image or press ESC to close
- Works on all post images automatically

## Customization

### Colors

Edit `styles.css`:

- **Background**: `body { background-color: #fafafa; }`
- **Accent colors**: Search for `#111` and `#666`
- **Links page dark theme**: `.links-page { background: ... }`

### Layout Widths

```css
.blog-main,
.resources-main {
    max-width: 700px; /* reading width */
}

.archive-main {
    max-width: 1200px; /* grid width */
}
```

### Archive Grid

Change thumbnail sizes:

```css
.archive-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    /* Change 280px to adjust card size */
}
```

### Fonts

To use custom fonts:

1. Add Google Fonts link in `<head>` of each HTML file
2. Update `font-family` in CSS

## File Structure

```
/
├── index.html          # Blog homepage (clean, chronological)
├── archive.html        # Thumbnail grid + search/filter
├── links.html          # Dark standalone links page
├── resources.html      # Curated recommendations
├── styles.css          # All styles
├── posts-data.js       # Shared blog posts data
├── blog.js             # Homepage functionality
├── archive.js          # Archive page functionality
├── hero-image.jpg      # Your hero image for links page
└── README.md           # This file
```

## Deployment

### GitHub Pages

1. Create a new repository
2. Upload all files
3. Go to Settings → Pages
4. Select branch (usually `main`) and root folder
5. Your site will be at `username.github.io/repo-name`

### Custom Domain

Add your custom domain in repository Settings → Pages → Custom domain

## Navigation Flow

**Main site flow:**
- Blog homepage ↔ Archive (via nav)
- Blog homepage ↔ Resources (via nav)
- Archive ↔ Resources (via nav)
- Archive → specific blog post (click thumbnail)
- Blog post tags → filtered archive view (click tag)

**Links page:**
- Standalone (share this URL on social media)
- Links back to blog homepage
- Not accessible from main navigation (intentional)

## Tips

- **Thumbnails**: Use 400x300px images for consistent archive grid
- **Tags**: Keep tag names consistent (lowercase, hyphens for spaces)
- **Search**: Searches everything including dates - users can search "December" to find all posts from that month
- **Images**: Use external URLs (imgur, etc.) or commit to repo
- **Blog posts**: The first post shows as most recent (array order matters)

## Example Workflows

**Adding a new post:**
1. Get your images ready
2. Add post object to `posts-data.js`
3. Include thumbnail URL for archive
4. Use appropriate image layouts in content
5. Refresh site - new post appears on both blog and archive!

**Updating links page:**
1. Replace `hero-image.jpg` with your image
2. Edit links in `links.html`
3. Share that URL on TikTok/Instagram bio

**Creating tag collections:**
1. Use consistent tags across related posts
2. Share direct links like `archive.html#tag-tutorial`
3. Users can bookmark filtered views

---

Questions or need help customizing? The design is intentionally simple so you can tweak anything!
