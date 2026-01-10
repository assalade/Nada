# nadaroule - Blog & Links Site

A clean, minimalist blog inspired by TJ Laplanche with Tumblr-style archive, standalone links page, and curated resources.

## Design Philosophy

This site is designed to complement your main portfolio (like the "sketchbook" page on TJ Laplanche's site). The aesthetic is clean, editorial, and professional - focused on reading and browsing without distraction.

## Site Structure

### Main Site
- **Blog** (index.html) - Clean homepage, full posts flowing chronologically (no cards, TJ Laplanche style)
- **Archive** (archive.html) - Month-grouped thumbnail grid with search & tag filtering
- **Resources** (resources.html) - Curated personal recommendations

### Standalone
- **Links** (links.html) - Dark aesthetic link-in-bio page
  - Not in main navigation
  - Accessible via floating button (bottom right corner)
  - Links back to blog

## Key Features

### Blog Homepage
✨ Clean, minimal design - no cards or boxes  
📝 Posts flow naturally down the page  
🎯 Date → Title → Content structure  
📸 All images click to enlarge in lightbox  
🏷️ Tags link to filtered archive views  

### Archive Page
📅 Organized by month with headers (January 2025, December 2024, etc.)  
🔍 Real-time search across all content  
🏷️ Tag filtering (keeps month organization)  
🖼️ Tumblr-style thumbnail grid  
🔗 Click any post → jumps to it on blog homepage  

### Floating Links Button
📱 Subtle icon in bottom right corner  
👁️ Very light/ghosted (doesn't interfere with design)  
🔗 Quick access to links page when showing people your blog  

### Header Design
📍 Everything centered  
💫 Large site name (nadaroule)  
🧭 Simple navigation below (archive, resources, icons)  
🎨 Cohesive with portfolio site aesthetic  

## How to Use

### Adding New Blog Posts

Edit `posts-data.js` and add to the `blogPosts` array:

```javascript
{
    id: 6, // increment from last post
    title: "your post title",
    date: "January 10, 2025", // Used for month grouping
    tags: ["tag1", "tag2"],
    thumbnail: "https://yourimage.jpg", // For archive grid (400x300px)
    content: `
        <p>Your content here...</p>
        
        <!-- Single large image -->
        <div class="post-image large">
            <img src="image.jpg" alt="Description">
            <div class="image-caption">Optional caption</div>
        </div>
        
        <!-- 2-image grid -->
        <div class="image-grid grid-2">
            <div class="post-image">
                <img src="img1.jpg" alt="Description">
            </div>
            <div class="post-image">
                <img src="img2.jpg" alt="Description">
            </div>
        </div>
    `
}
```

**Important**: Posts are automatically organized by month based on the `date` field!

### Image Layout Options

1. **Large featured image**: `<div class="post-image large">`
2. **Medium centered**: `<div class="post-image medium">`
3. **2-column grid**: `<div class="image-grid grid-2">`
4. **3-column grid**: `<div class="image-grid grid-3">`
5. **With captions**: Add `<div class="image-caption">text</div>`

All images are clickable and open in lightbox!

### Updating Links Page

Edit `links.html`:

1. Replace `hero-image.jpg` with your actual hero image
2. Update name and tagline
3. Update announcement text
4. Add/remove link buttons

### Updating Resources

Edit `resources.html` - add/remove `<article class="resource-item">` sections with your recommendations.

### Social Media Links

Update URLs in all HTML files:
- `index.html` (header)
- `archive.html` (header)
- `resources.html` (header)
- `links.html` (header + inline)

Look for `href="https://tiktok.com/@nadaroule"` etc.

## How It Works

### Month Organization (Archive)
- Posts automatically grouped by month from their date
- Newest months appear first
- Within each month: newest posts first
- Empty months are hidden when filtering

### URL System
- **Direct post linking**: `index.html#post-1` → scrolls to that post
- **Tag filtering**: `archive.html#tag-tutorial` → shows only that tag
- **Bookmarkable**: All filtered views work as direct links

### Search & Filtering
- **Search**: Real-time across titles, tags, dates
- **Tags**: Filter while maintaining month structure
- **"All" button**: Clears filters, shows everything

### Floating Links Button
- Appears on all main site pages (blog, archive, resources)
- Links to the standalone links page
- Very subtle - only noticeable when you look for it
- Perfect for when you're showing your blog in person

## Customization

### Colors

Edit `styles.css`:

```css
/* Main text */
color: #333;

/* Headers */
color: #111;

/* Muted text */
color: #666;

/* Background */
background-color: #fff;
```

### Typography

The site uses system fonts for clean, fast loading. To add custom fonts:

1. Add Google Fonts link to each HTML file's `<head>`
2. Update `font-family` in CSS

### Layout Widths

```css
.blog-main {
    max-width: 700px; /* Reading width */
}

.archive-main {
    max-width: 1200px; /* Grid width */
}
```

### Archive Grid

Adjust thumbnail card size:

```css
.archive-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    /* Change 280px to adjust card width */
}
```

## File Structure

```
/
├── index.html          # Clean blog homepage
├── archive.html        # Month-grouped thumbnail grid
├── links.html          # Dark standalone links page
├── resources.html      # Curated recommendations
├── styles.css          # All styles
├── posts-data.js       # Shared blog posts data
├── blog.js             # Homepage functionality
├── archive.js          # Archive with month grouping
├── hero-image.jpg      # Your links page hero image
└── README.md           # This file
```

## Deployment

### GitHub Pages

1. Create new repository
2. Upload all files
3. Settings → Pages → Select branch (main) + root folder
4. Your site: `username.github.io/repo-name`

### Custom Domain

Add custom domain in Settings → Pages

## Design Notes

### Relation to Portfolio Site
This blog is designed as the "sketchbook" equivalent to your main portfolio site (like TJ Laplanche's structure). It should feel:
- Related (same typography family, similar spacing)
- But distinct (this is personal/process vs. portfolio/professional)
- Clean and uncluttered (focus on content)

### Why No Cards?
Cards feel dated and add visual weight. The clean, flowing design:
- Lets content breathe
- Feels more editorial/magazine-like
- Matches the aesthetic of modern portfolio sites
- Makes the archive grid stand out more

### The Floating Button
The links button is intentionally subtle because:
- The links page is primarily for social media (share that URL)
- But it's handy to have when showing people your blog in person
- Shouldn't interfere with the clean reading experience
- Only visible if you're looking for it

## Tips

- **Thumbnails**: Use 400x300px images for consistency
- **Tags**: Keep them lowercase, use hyphens (e.g., "art-education")
- **Dates**: Month grouping happens automatically from post dates
- **Search**: Works on everything including dates ("December" finds all December posts)
- **Images**: Use external URLs (imgur) or commit to repo

## Example Workflows

**Adding a post:**
1. Get images ready
2. Add post to `posts-data.js`
3. Include thumbnail for archive
4. Posts automatically group by month!

**Sharing on social media:**
1. Share `links.html` URL in bio
2. People can navigate to blog from there

**Finding old posts:**
1. Use archive page
2. Click month headers to browse
3. Or search/filter by tag

---

Clean, simple, focused on the work. That's the goal!
