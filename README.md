# nadaroule - Blog & Links Site

A clean, Tumblr-style blog with integrated links page and resources section.

## Features

### Blog (Homepage)
- **Tumblr-style chronological feed** - Full posts displayed in order
- **Search functionality** - Real-time search across titles, content, and tags
- **Tag filtering** - Click tags to filter posts by topic
- **Image lightbox** - Click any image to view full-size
- **Multiple image layouts** - Examples of single images, grids, and inline images

### Links Page
- **Dark, moody aesthetic** - Matching your reference image
- **Rounded button links** - Clean, modern link-in-bio style
- **Social icons** - Integrated TikTok, Instagram, etc.
- **Announcement banner** - Feature important updates

### Resources Page
- **Curated recommendations** - Personal, essay-style recommendations
- **Affiliate-ready** - Easy to add affiliate links
- **Category-free** - Organic, conversational organization

## How to Use

### Adding New Blog Posts

Edit `blog.js` and add new posts to the `blogPosts` array:

```javascript
{
    id: 6, // increment this number
    title: "your post title here",
    date: "January 3, 2025",
    tags: ["tag1", "tag2"],
    content: `
        <p>Your post content here...</p>
        
        <!-- For a single large image -->
        <div class="post-image large">
            <img src="your-image-url.jpg" alt="Description">
            <div class="image-caption">Optional caption</div>
        </div>
        
        <!-- For a 2-image grid -->
        <div class="image-grid grid-2">
            <div class="post-image">
                <img src="image1.jpg" alt="Description">
            </div>
            <div class="post-image">
                <img src="image2.jpg" alt="Description">
            </div>
        </div>
        
        <!-- For a 3-image grid -->
        <div class="image-grid grid-3">
            <!-- Same structure, 3 images -->
        </div>
    `
}
```

### Image Layout Options

1. **Single large image**: `<div class="post-image large">`
2. **Medium centered image**: `<div class="post-image medium">`
3. **2-column grid**: `<div class="image-grid grid-2">`
4. **3-column grid**: `<div class="image-grid grid-3">`
5. **Inline images**: Just include `<img>` tags in your paragraphs

All images are clickable and will open in a lightbox!

### Updating Links Page

Edit `links.html`:

1. **Hero image**: Replace `hero-image.jpg` with your image file
2. **Title/tagline**: Update the `<h1>` and `<p class="tagline">`
3. **Announcement**: Edit the text in `<div class="announcement">`
4. **Links**: Add/remove links in the `<div class="links-list">` section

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
    <p>Your personal recommendation and why you love it...</p>
    <a href="your-affiliate-link" class="resource-link" target="_blank">Get it here →</a>
</article>
```

### Updating Social Links

Update social media URLs in:
- `index.html` (header icons)
- `links.html` (header and inline icons)
- `resources.html` (header icons)

Look for `<a href="https://...">` and replace with your URLs.

## Customization

### Colors

Edit `styles.css` to change colors:

- **Main background**: `body { background-color: #fafafa; }`
- **Accent color**: Look for `#111` and `#666`
- **Links page dark theme**: `.links-page { background: ... }`

### Fonts

The site uses system fonts by default. To add custom fonts:

1. Add a Google Fonts link in the `<head>` of each HTML file
2. Update `font-family` in `styles.css`

### Layout Width

The main content is set to `max-width: 700px`. To change:

```css
.blog-main,
.resources-main {
    max-width: 800px; /* your preferred width */
}
```

## File Structure

```
/
├── index.html          # Blog homepage
├── links.html          # Dark links/hub page
├── resources.html      # Resources/recommendations
├── styles.css          # All styles
├── blog.js             # Blog functionality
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

In your repository settings, add your custom domain under Pages → Custom domain.

## Tips

- **Images**: Use external URLs (like imgur) or commit images to your repo
- **Blog post images**: Placeholders use `placeholder.com` - replace with real images
- **Tags**: Keep them lowercase and use hyphens (e.g., "art-education")
- **Search**: Searches across everything - titles, content, and tags
- **Mobile**: Everything is fully responsive

## Example Blog Post Formats

The placeholder posts show five different image layout examples:

1. **Post 1**: Single large featured image
2. **Post 2**: 2-image grid + medium centered image
3. **Post 3**: 3-image grid with shared caption
4. **Post 4**: Single large image (worldbuilding example)
5. **Post 5**: 2-image before/after comparison

Mix and match these patterns for your own posts!

---

Questions? Want to customize something specific? Let me know!
