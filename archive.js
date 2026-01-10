// Archive page - displays post thumbnails in a grid with search and filtering

function initArchive() {
    setupTags();
    renderArchive(blogPosts);
    setupSearch();
    checkTagHash();
}

// Render archive grid
function renderArchive(posts) {
    const grid = document.getElementById('archive-grid');
    grid.innerHTML = '';
    
    posts.forEach(post => {
        const card = document.createElement('a');
        card.href = `index.html#post-${post.id}`;
        card.className = 'archive-card';
        card.dataset.tags = post.tags.join(',');
        card.dataset.title = post.title.toLowerCase();
        card.dataset.date = post.date.toLowerCase();
        
        card.innerHTML = `
            <div class="archive-thumbnail">
                <img src="${post.thumbnail}" alt="${post.title}">
            </div>
            <div class="archive-info">
                <h3 class="archive-title">${post.title}</h3>
                <p class="archive-date">${post.date}</p>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Setup tag filtering
function setupTags() {
    const allTags = new Set();
    blogPosts.forEach(post => {
        post.tags.forEach(tag => allTags.add(tag));
    });
    
    const filterTagsContainer = document.getElementById('filter-tags');
    filterTagsContainer.innerHTML = '';
    
    // Add "all" button
    const allButton = document.createElement('button');
    allButton.className = 'tag-filter active';
    allButton.textContent = 'all';
    allButton.dataset.tag = 'all';
    allButton.addEventListener('click', () => {
        clearAllFilters();
        allButton.classList.add('active');
        showAllPosts();
        window.location.hash = '';
    });
    filterTagsContainer.appendChild(allButton);
    
    // Add tag buttons
    allTags.forEach(tag => {
        const button = document.createElement('button');
        button.className = 'tag-filter';
        button.textContent = tag;
        button.dataset.tag = tag;
        button.id = `tag-${tag}`;
        
        button.addEventListener('click', () => {
            // Clear all active states
            clearAllFilters();
            
            // Activate this tag
            button.classList.add('active');
            
            // Filter posts
            filterByTag(tag);
            
            // Update URL hash
            window.location.hash = `tag-${tag}`;
        });
        
        filterTagsContainer.appendChild(button);
    });
}

function clearAllFilters() {
    document.querySelectorAll('.tag-filter').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById('search-input').value = '';
}

function showAllPosts() {
    document.querySelectorAll('.archive-card').forEach(card => {
        card.style.display = 'block';
    });
}

function filterByTag(tag) {
    const cards = document.querySelectorAll('.archive-card');
    cards.forEach(card => {
        const postTags = card.dataset.tags.split(',');
        if (postTags.includes(tag)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        // Clear tag filters when searching
        if (searchTerm) {
            clearAllFilters();
        }
        
        const cards = document.querySelectorAll('.archive-card');
        
        cards.forEach(card => {
            const title = card.dataset.title;
            const tags = card.dataset.tags.toLowerCase();
            const date = card.dataset.date;
            
            if (title.includes(searchTerm) || tags.includes(searchTerm) || date.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // If search is cleared, show all
        if (!searchTerm) {
            showAllPosts();
            document.querySelector('[data-tag="all"]').classList.add('active');
        }
    });
}

// Check if URL has a tag hash and activate it
function checkTagHash() {
    if (window.location.hash) {
        const hash = window.location.hash.substring(1); // Remove the #
        if (hash.startsWith('tag-')) {
            const tag = hash.substring(4); // Remove 'tag-'
            const tagButton = document.getElementById(hash);
            if (tagButton) {
                clearAllFilters();
                tagButton.classList.add('active');
                filterByTag(tag);
            }
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initArchive);
