// Blog homepage - displays full posts chronologically

function initBlog() {
    renderPosts(blogPosts);
    setupLightbox();
}

// Render full posts to the page
function renderPosts(posts) {
    const container = document.getElementById('posts-container');
    container.innerHTML = '';
    
    posts.forEach(post => {
        const postElement = document.createElement('article');
        postElement.className = 'blog-post';
        postElement.id = `post-${post.id}`;
        
        const tagsHTML = post.tags.map(tag => 
            `<a href="archive.html#tag-${tag}" class="post-tag">${tag}</a>`
        ).join('');
        
        postElement.innerHTML = `
            <div class="post-header">
                <h2 class="post-title">${post.title}</h2>
                <div class="post-meta">${post.date}</div>
            </div>
            <div class="post-content">
                ${post.content}
            </div>
            <div class="post-tags">
                ${tagsHTML}
            </div>
        `;
        
        container.appendChild(postElement);
    });
}

// Setup image lightbox
function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    
    // Add click handlers to all post images
    document.addEventListener('click', (e) => {
        if (e.target.closest('.post-image img')) {
            const img = e.target.closest('.post-image img');
            lightbox.classList.add('active');
            lightboxImg.src = img.src;
            document.body.style.overflow = 'hidden';
        }
    });
    
    // Close lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
    
    closeBtn.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

// Check if we need to scroll to a specific post (if linked from archive)
function checkPostHash() {
    if (window.location.hash) {
        const postId = window.location.hash.substring(1); // Remove the #
        const postElement = document.getElementById(postId);
        if (postElement) {
            setTimeout(() => {
                postElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initBlog();
    checkPostHash();
});
