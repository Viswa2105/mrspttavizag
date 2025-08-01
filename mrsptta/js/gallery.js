// ===== GALLERY FUNCTIONALITY =====
// MRSP Table Tennis Academy Gallery

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== GALLERY DATA =====
    const galleryData = [
        {
            id: 1,
            category: 'training',
            title: 'Beginner Training Session',
            description: 'Young students learning basic table tennis techniques',
            image: 'assets/gallery/training-1.jpg',
            thumbnail: 'assets/gallery/training-1-thumb.jpg'
        },
        {
            id: 2,
            category: 'training',
            title: 'Advanced Coaching',
            description: 'Professional coaching for advanced players',
            image: 'assets/gallery/training-2.jpg',
            thumbnail: 'assets/gallery/training-2-thumb.jpg'
        },
        {
            id: 3,
            category: 'training',
            title: 'Footwork Training',
            description: 'Students practicing essential footwork drills',
            image: 'assets/gallery/training-3.jpg',
            thumbnail: 'assets/gallery/training-3-thumb.jpg'
        },
        {
            id: 4,
            category: 'tournaments',
            title: 'State Championship 2023',
            description: 'Our students competing in state level tournament',
            image: 'assets/gallery/tournament-1.jpg',
            thumbnail: 'assets/gallery/tournament-1-thumb.jpg'
        },
        {
            id: 5,
            category: 'tournaments',
            title: 'District Tournament',
            description: 'Annual district table tennis championship',
            image: 'assets/gallery/tournament-2.jpg',
            thumbnail: 'assets/gallery/tournament-2-thumb.jpg'
        },
        {
            id: 6,
            category: 'tournaments',
            title: 'Inter-School Competition',
            description: 'Students representing their schools',
            image: 'assets/gallery/tournament-3.jpg',
            thumbnail: 'assets/gallery/tournament-3-thumb.jpg'
        },
        {
            id: 7,
            category: 'facility',
            title: 'Main Training Hall',
            description: 'Our state-of-the-art training facility',
            image: 'assets/gallery/facility-1.jpg',
            thumbnail: 'assets/gallery/facility-1-thumb.jpg'
        },
        {
            id: 8,
            category: 'facility',
            title: 'Equipment Room',
            description: 'Professional table tennis equipment',
            image: 'assets/gallery/facility-2.jpg',
            thumbnail: 'assets/gallery/facility-2-thumb.jpg'
        },
        {
            id: 9,
            category: 'facility',
            title: 'Fitness Area',
            description: 'Dedicated fitness training space',
            image: 'assets/gallery/facility-3.jpg',
            thumbnail: 'assets/gallery/facility-3-thumb.jpg'
        },
        {
            id: 10,
            category: 'achievements',
            title: 'Trophy Collection',
            description: 'Awards and trophies won by our students',
            image: 'assets/gallery/achievement-1.jpg',
            thumbnail: 'assets/gallery/achievement-1-thumb.jpg'
        },
        {
            id: 11,
            category: 'achievements',
            title: 'Championship Winners',
            description: 'Our proud champions with their medals',
            image: 'assets/gallery/achievement-2.jpg',
            thumbnail: 'assets/gallery/achievement-2-thumb.jpg'
        },
        {
            id: 12,
            category: 'achievements',
            title: 'Certificate Ceremony',
            description: 'Students receiving their achievement certificates',
            image: 'assets/gallery/achievement-3.jpg',
            thumbnail: 'assets/gallery/achievement-3-thumb.jpg'
        }
    ];
    
    // ===== GALLERY INITIALIZATION =====
    const galleryGrid = document.getElementById('gallery-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';
    
    // Initialize gallery
    function initGallery() {
        renderGalleryItems(galleryData);
        setupFilterButtons();
        setupLightbox();
    }
    
    // ===== RENDER GALLERY ITEMS =====
    function renderGalleryItems(items) {
        if (!galleryGrid) return;
        
        galleryGrid.innerHTML = '';
        
        items.forEach(item => {
            const galleryItem = createGalleryItem(item);
            galleryGrid.appendChild(galleryItem);
        });
        
        // Add animation to new items
        const newItems = galleryGrid.querySelectorAll('.gallery-item');
        newItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('animate-in');
        });
    }
    
    // ===== CREATE GALLERY ITEM =====
    function createGalleryItem(item) {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.setAttribute('data-category', item.category);
        div.setAttribute('data-id', item.id);
        
        div.innerHTML = `
            <img src="${item.thumbnail || item.image}" 
                 alt="${item.title}" 
                 data-full="${item.image}"
                 data-title="${item.title}"
                 data-description="${item.description}"
                 loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        
        return div;
    }
    
    // ===== FILTER FUNCTIONALITY =====
    function setupFilterButtons() {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter items
                filterGalleryItems(filter);
            });
        });
    }
    
    function filterGalleryItems(filter) {
        currentFilter = filter;
        
        const items = filter === 'all' 
            ? galleryData 
            : galleryData.filter(item => item.category === filter);
        
        renderGalleryItems(items);
    }
    
    // ===== LIGHTBOX FUNCTIONALITY =====
    function setupLightbox() {
        // Create lightbox elements
        createLightboxElements();
        
        // Add click event to gallery items
        document.addEventListener('click', function(e) {
            if (e.target.closest('.gallery-item')) {
                const item = e.target.closest('.gallery-item');
                const img = item.querySelector('img');
                
                if (img) {
                    openLightbox({
                        src: img.getAttribute('data-full'),
                        title: img.getAttribute('data-title'),
                        description: img.getAttribute('data-description')
                    });
                }
            }
        });
    }
    
    function createLightboxElements() {
        // Create lightbox container
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                <button class="lightbox-prev">&lt;</button>
                <button class="lightbox-next">&gt;</button>
                <img class="lightbox-image" src="" alt="">
                <div class="lightbox-info">
                    <h3 class="lightbox-title"></h3>
                    <p class="lightbox-description"></p>
                </div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        
        // Add lightbox styles
        addLightboxStyles();
        
        // Setup lightbox events
        setupLightboxEvents();
    }
    
    function addLightboxStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: none;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .lightbox.active {
                display: flex;
                opacity: 1;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                text-align: center;
            }
            
            .lightbox-image {
                max-width: 100%;
                max-height: 70vh;
                object-fit: contain;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .lightbox-info {
                margin-top: 1rem;
                color: white;
            }
            
            .lightbox-title {
                font-size: 1.5rem;
                margin-bottom: 0.5rem;
                color: #ff6b6b;
            }
            
            .lightbox-description {
                font-size: 1rem;
                opacity: 0.8;
            }
            
            .lightbox-close,
            .lightbox-prev,
            .lightbox-next {
                position: absolute;
                background: rgba(255, 107, 107, 0.8);
                color: white;
                border: none;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.5rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }
            
            .lightbox-close:hover,
            .lightbox-prev:hover,
            .lightbox-next:hover {
                background: #ff6b6b;
                transform: scale(1.1);
            }
            
            .lightbox-close {
                top: -60px;
                right: 0;
            }
            
            .lightbox-prev {
                left: -60px;
                top: 50%;
                transform: translateY(-50%);
            }
            
            .lightbox-next {
                right: -60px;
                top: 50%;
                transform: translateY(-50%);
            }
            
            .gallery-item.animate-in {
                animation: fadeInUp 0.6s ease forwards;
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @media (max-width: 768px) {
                .lightbox-prev,
                .lightbox-next {
                    display: none;
                }
                
                .lightbox-close {
                    top: 10px;
                    right: 10px;
                }
                
                .lightbox-content {
                    max-width: 95%;
                    max-height: 95%;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    function setupLightboxEvents() {
        const lightbox = document.getElementById('lightbox');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');
        
        // Close lightbox
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    navigateLightbox('prev');
                } else if (e.key === 'ArrowRight') {
                    navigateLightbox('next');
                }
            }
        });
        
        // Navigation buttons
        if (prevBtn) prevBtn.addEventListener('click', () => navigateLightbox('prev'));
        if (nextBtn) nextBtn.addEventListener('click', () => navigateLightbox('next'));
    }
    
    let currentLightboxIndex = 0;
    let filteredItems = [];
    
    function openLightbox(itemData) {
        const lightbox = document.getElementById('lightbox');
        const image = lightbox.querySelector('.lightbox-image');
        const title = lightbox.querySelector('.lightbox-title');
        const description = lightbox.querySelector('.lightbox-description');
        
        // Update current index
        filteredItems = currentFilter === 'all' 
            ? galleryData 
            : galleryData.filter(item => item.category === currentFilter);
        
        currentLightboxIndex = filteredItems.findIndex(item => 
            item.image === itemData.src
        );
        
        // Update lightbox content
        image.src = itemData.src;
        image.alt = itemData.title;
        title.textContent = itemData.title;
        description.textContent = itemData.description;
        
        // Show lightbox
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function navigateLightbox(direction) {
        if (filteredItems.length === 0) return;
        
        if (direction === 'prev') {
            currentLightboxIndex = (currentLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
        } else {
            currentLightboxIndex = (currentLightboxIndex + 1) % filteredItems.length;
        }
        
        const item = filteredItems[currentLightboxIndex];
        const lightbox = document.getElementById('lightbox');
        const image = lightbox.querySelector('.lightbox-image');
        const title = lightbox.querySelector('.lightbox-title');
        const description = lightbox.querySelector('.lightbox-description');
        
        image.src = item.image;
        image.alt = item.title;
        title.textContent = item.title;
        description.textContent = item.description;
    }
    
    // ===== SEARCH FUNCTIONALITY =====
    function addSearchFunctionality() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'gallery-search';
        searchContainer.innerHTML = `
            <input type="text" id="gallery-search" placeholder="Search gallery...">
        `;
        
        const gallerySection = document.querySelector('.gallery-section .container');
        const filters = gallerySection.querySelector('.gallery-filters');
        
        if (filters) {
            filters.parentNode.insertBefore(searchContainer, filters.nextSibling);
        }
        
        const searchInput = document.getElementById('gallery-search');
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filteredItems = galleryData.filter(item => 
                item.title.toLowerCase().includes(searchTerm) ||
                item.description.toLowerCase().includes(searchTerm) ||
                item.category.toLowerCase().includes(searchTerm)
            );
            
            renderGalleryItems(filteredItems);
        });
        
        // Add search styles
        const searchStyle = document.createElement('style');
        searchStyle.textContent = `
            .gallery-search {
                margin: 2rem 0;
                text-align: center;
            }
            
            .gallery-search input {
                width: 100%;
                max-width: 400px;
                padding: 1rem;
                border: 2px solid #e9ecef;
                border-radius: 25px;
                font-size: 1rem;
                transition: border-color 0.3s ease;
            }
            
            .gallery-search input:focus {
                outline: none;
                border-color: #ff6b6b;
            }
        `;
        document.head.appendChild(searchStyle);
    }
    
    // ===== LAZY LOADING =====
    function setupLazyLoading() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => imageObserver.observe(img));
    }
    
    // ===== INITIALIZATION =====
    initGallery();
    addSearchFunctionality();
    setupLazyLoading();
    
    console.log('Gallery functionality loaded successfully!');
    
}); 