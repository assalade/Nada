// Archive page - month-grouped thumbnail grid

function initArchive() {
    setupTags();
    renderArchiveByMonth(blogPosts);
    setupSearch();
    checkTagHash();
}

// Group posts by month
function groupPostsByMonth(posts) {
    const grouped = {};
    
    posts.forEach(post => {
        const date = new Date(post.date);
        const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        
        if (!grouped[monthYear]) {
            grouped[monthYear] = [];
        }
        grouped[monthYear].push(post);
    });
    
    return grouped;
}

// Render archive with month sections
function renderArchiveByMonth(posts) {
    const container = document.getElementById('archive-container');
    container.innerHTML = '';
    
    const groupedPosts = groupPostsByMonth(posts);
    
    // Get months in chronological order (newest first)
    const months = Object.keys(groupedPosts).sort((a, b) => {
        return new Date(b) - new Date(a);
    });
    
    months.forEach(month => {
        const section = document.createElement('div');
        section.className = 'month-section';
        
        const header = document.createElement('h2');
        header.className = 'month-header';
        header.textContent = month;
        section.appendChild(header);
        
        const grid = document.createElement('div');
        grid.className = 'archive-grid';
        
        // Sort posts within month (newest first)
        const monthPosts = groupedPosts[month].sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
        
        monthPosts.forEach(post => {
            const card = document.createElement('a');
            card.href = `index.html#post-${post.id}`;
            card.className = 'archive-card';
            card.dataset.tags = post.tags.join(',');
            card.dataset.title = post.title.toLowerCase();
            card.dataset.date = post.date.toLowerCase();
            card.dataset.month = month;
            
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
        
        section.appendChild(grid);
        container.appendChild(section);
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
    document.querySelectorAll('.month-section').forEach(section => {
        section.style.display = 'block';
    });
}

function filterByTag(tag) {
    const cards = document.querySelectorAll('.archive-card');
    const sections = document.querySelectorAll('.month-section');
    
    // First hide all
    cards.forEach(card => card.style.display = 'none');
    
    // Show matching posts
    cards.forEach(card => {
        const postTags = card.dataset.tags.split(',');
        if (postTags.includes(tag)) {
            card.style.display = 'block';
        }
    });
    
    // Hide empty month sections
    sections.forEach(section => {
        const visibleCards = section.querySelectorAll('.archive-card[style="display: block"]');
        if (visibleCards.length === 0) {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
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
        const sections = document.querySelectorAll('.month-section');
        
        if (!searchTerm) {
            showAllPosts();
            document.querySelector('[data-tag="all"]').classList.add('active');
            return;
        }
        
        // Hide all first
        cards.forEach(card => card.style.display = 'none');
        
        // Show matching
        cards.forEach(card => {
            const title = card.dataset.title;
            const tags = card.dataset.tags.toLowerCase();
            const date = card.dataset.date;
            
            if (title.includes(searchTerm) || tags.includes(searchTerm) || date.includes(searchTerm)) {
                card.style.display = 'block';
            }
        });
        
        // Hide empty sections
        sections.forEach(section => {
            const visibleCards = section.querySelectorAll('.archive-card[style="display: block"]');
            if (visibleCards.length === 0) {
                section.style.display = 'none';
            } else {
                section.style.display = 'block';
            }
        });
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
