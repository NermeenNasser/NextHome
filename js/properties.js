// Properties Data
const properties = [
    {
        id: 1,
        title: 'فيلا فاخرة في التجمع الخامس',
        location: 'التجمع الخامس، القاهرة',
        price: 5000000,
        bedrooms: 5,
        bathrooms: 4,
        area: 450,
        type: 'فيلا',
        purpose: 'بيع',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'فيلا فاخرة مكونة من 5 غرف نوم مع حديقة واسعة ومسابح خاصة. تتميز بتصميم عصري وتشطيب فاخر.',
        features: ['مسبح', 'حديقة', 'جراج', 'أمن 24/7', 'مصعد']
    },
    {
        id: 2,
        title: 'شقة مميزة في مدينة نصر',
        location: 'مدينة نصر، القاهرة',
        price: 2500000,
        bedrooms: 3,
        bathrooms: 2,
        area: 150,
        type: 'شقة',
        purpose: 'بيع',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'شقة عصرية في موقع متميز بالقرب من جميع الخدمات. تشمل تشطيب كامل وأثاث اختياري.',
        features: ['تشطيب كامل', 'موقف سيارات', 'أمن', 'مصعد', 'شرفة']
    },
    {
        id: 3,
        title: 'أرض تجارية في وسط البلد',
        location: 'وسط البلد، القاهرة',
        price: 10000000,
        bedrooms: 0,
        bathrooms: 0,
        area: 1000,
        type: 'أرض',
        purpose: 'بيع',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'أرض تجارية في قلب وسط البلد، مثالية للاستثمار التجاري أو بناء مشروع سكني.',
        features: ['موقع متميز', 'ترخيص بناء', 'خدمات كاملة', 'قرب المترو']
    },
    {
        id: 4,
        title: 'مكتب تجاري في المهندسين',
        location: 'المهندسين، الجيزة',
        price: 3000000,
        bedrooms: 0,
        bathrooms: 2,
        area: 200,
        type: 'مكتب',
        purpose: 'إيجار',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'مكتب تجاري جاهز للاستخدام مع تشطيب كامل وموقع متميز في منطقة المهندسين.',
        features: ['تشطيب كامل', 'إنترنت عالي السرعة', 'مصعد', 'أمن', 'موقف سيارات']
    },
    {
        id: 5,
        title: 'محل تجاري في الهرم',
        location: 'الهرم، الجيزة',
        price: 4000000,
        bedrooms: 0,
        bathrooms: 1,
        area: 120,
        type: 'محل',
        purpose: 'إيجار',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'محل تجاري في منطقة حيوية بالهرم، مناسب لمختلف الأنشطة التجارية.',
        features: ['واجهة زجاجية', 'موقع حيوي', 'خدمات كاملة', 'أمن']
    },
    {
        id: 6,
        title: 'فيلا دورين في 6 أكتوبر',
        location: '6 أكتوبر، الجيزة',
        price: 3500000,
        bedrooms: 4,
        bathrooms: 3,
        area: 350,
        type: 'فيلا',
        purpose: 'بيع',
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'فيلا دورين مع حديقة ومسابح في مدينة 6 أكتوبر، قريبة من جميع الخدمات.',
        features: ['حديقة', 'مسبح', 'جراج', 'أمن 24/7', 'موقع هادئ']
    },
    {
        id: 7,
        title: 'شقة في الإسكندرية',
        location: 'الإسكندرية',
        price: 1800000,
        bedrooms: 2,
        bathrooms: 1,
        area: 100,
        type: 'شقة',
        purpose: 'إيجار',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'شقة ساحلية في قلب الإسكندرية مع إطلالة على البحر.',
        features: ['إطلالة بحرية', 'تشطيب كامل', 'مصعد', 'أمن']
    },
    {
        id: 8,
        title: 'أرض زراعية في أسيوط',
        location: 'أسيوط',
        price: 500000,
        bedrooms: 0,
        bathrooms: 0,
        area: 5000,
        type: 'أرض',
        purpose: 'بيع',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        description: 'أرض زراعية خصبة في محافظة أسيوط، مناسبة للزراعة أو الاستثمار.',
        features: ['تربة خصبة', 'مياه جوفية', 'طريق معبد', 'كهرباء']
    }
];

// DOM Elements
let currentPage = 1;
const propertiesPerPage = 6;
let filteredProperties = [...properties];

// Initialize Properties Page
document.addEventListener('DOMContentLoaded', function() {
    loadProperties();
    setupFilters();
    setupLoadMore();
});

// Load Properties
function loadProperties() {
    const container = document.getElementById('properties-container');
    const startIndex = (currentPage - 1) * propertiesPerPage;
    const endIndex = startIndex + propertiesPerPage;
    const propertiesToShow = filteredProperties.slice(startIndex, endIndex);

    propertiesToShow.forEach(property => {
        const propertyCard = createPropertyCard(property);
        container.appendChild(propertyCard);
    });

    // Hide load more button if no more properties
    if (endIndex >= filteredProperties.length) {
        document.getElementById('load-more-btn').style.display = 'none';
    }
}

// Create Property Card
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.innerHTML = `
        <img src="${property.image}" alt="${property.title}">
        <div class="property-info">
            <h3>${property.title}</h3>
            <p class="price">${property.price.toLocaleString()} جنيه</p>
            <p class="location"><i class="fas fa-map-marker-alt"></i> ${property.location}</p>
            <div class="features">
                ${property.bedrooms > 0 ? `<span><i class="fas fa-bed"></i> ${property.bedrooms}</span>` : ''}
                ${property.bathrooms > 0 ? `<span><i class="fas fa-bath"></i> ${property.bathrooms}</span>` : ''}
                <span><i class="fas fa-ruler-combined"></i> ${property.area} م²</span>
            </div>
            <button class="btn-primary view-details" data-id="${property.id}">عرض التفاصيل</button>
        </div>
    `;

    // Add click event for view details
    card.querySelector('.view-details').addEventListener('click', function() {
        showPropertyModal(property.id);
    });

    return card;
}

// Setup Filters
function setupFilters() {
    const searchBtn = document.querySelector('.search-btn');
    const propertyPurpose = document.getElementById('property-purpose');
    const propertyType = document.getElementById('property-type');
    const location = document.getElementById('location');
    const minPrice = document.getElementById('min-price');
    const maxPrice = document.getElementById('max-price');

    searchBtn.addEventListener('click', function() {
        filterProperties();
    });

    // Filter on change
    [propertyPurpose, propertyType, location, minPrice, maxPrice].forEach(element => {
        element.addEventListener('change', function() {
            filterProperties();
        });
    });
}

// Filter Properties
function filterProperties() {
    const purpose = document.getElementById('property-purpose').value;
    const type = document.getElementById('property-type').value;
    const location = document.getElementById('location').value;
    const minPrice = parseInt(document.getElementById('min-price').value) || 0;
    const maxPrice = parseInt(document.getElementById('max-price').value) || Infinity;

    filteredProperties = properties.filter(property => {
        return (!purpose || property.purpose === purpose) &&
               (!type || property.type === type) &&
               (!location || property.location.includes(location)) &&
               (property.price >= minPrice) &&
               (property.price <= maxPrice);
    });

    // Reset pagination
    currentPage = 1;
    document.getElementById('properties-container').innerHTML = '';
    document.getElementById('load-more-btn').style.display = 'block';

    loadProperties();
}

// Setup Load More
function setupLoadMore() {
    const loadMoreBtn = document.getElementById('load-more-btn');
    loadMoreBtn.addEventListener('click', function() {
        currentPage++;
        loadProperties();
    });
}

// Show Property Modal
function showPropertyModal(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;

    const modal = document.getElementById('property-modal');
    const modalDetails = document.getElementById('modal-details');

    modalDetails.innerHTML = `
        <div class="modal-header">
            <h2>${property.title}</h2>
        </div>
        <div class="modal-body">
            <div class="modal-image">
                <img src="${property.image}" alt="${property.title}">
            </div>
            <div class="modal-info">
                <div class="modal-price">
                    <h3>${property.price.toLocaleString()} جنيه</h3>
                </div>
                <div class="modal-location">
                    <i class="fas fa-map-marker-alt"></i> ${property.location}
                </div>
                <div class="modal-features">
                    ${property.bedrooms > 0 ? `<div><i class="fas fa-bed"></i> ${property.bedrooms} غرف نوم</div>` : ''}
                    ${property.bathrooms > 0 ? `<div><i class="fas fa-bath"></i> ${property.bathrooms} حمام</div>` : ''}
                    <div><i class="fas fa-ruler-combined"></i> ${property.area} متر مربع</div>
                    <div><i class="fas fa-home"></i> ${property.type}</div>
                    <div><i class="fas fa-tag"></i> ${property.purpose}</div>
                </div>
                <div class="modal-description">
                    <h4>الوصف</h4>
                    <p>${property.description}</p>
                </div>
                <div class="modal-features-list">
                    <h4>المميزات</h4>
                    <ul>
                        ${property.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-primary">اتصل بنا</button>
            <button class="btn-secondary">طلب زيارة</button>
        </div>
    `;

    modal.style.display = 'block';
}

// Modal Styles (add to CSS if needed)
const modalStyles = `
.modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
}

.modal-content {
    background-color: #fefefe;
    margin: 5% auto;
    padding: 0;
    border: 1px solid #888;
    width: 90%;
    max-width: 800px;
    border-radius: 10px;
    max-height: 90vh;
    overflow-y: auto;
}

.close {
    position: absolute;
    right: 20px;
    top: 10px;
    color: #aaa;
    font-size: 28px;
    font-weight: bold;
    cursor: pointer;
}

.close:hover {
    color: black;
}

.modal-header {
    padding: 20px;
    border-bottom: 1px solid #eee;
}

.modal-body {
    padding: 20px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.modal-image img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: 5px;
}

.modal-price h3 {
    color: #667eea;
    font-size: 28px;
    margin-bottom: 10px;
}

.modal-location {
    margin-bottom: 20px;
    color: #666;
}

.modal-features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
    margin-bottom: 20px;
}

.modal-features div {
    display: flex;
    align-items: center;
    gap: 5px;
}

.modal-description,
.modal-features-list {
    margin-bottom: 20px;
}

.modal-features-list ul {
    list-style: none;
    padding: 0;
}

.modal-features-list li {
    padding: 5px 0;
    display: flex;
    align-items: center;
    gap: 10px;
}

.modal-footer {
    padding: 20px;
    border-top: 1px solid #eee;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
}

.btn-secondary {
    background: #6c757d;
    color: white;
    padding: 12px 30px;
    text-decoration: none;
    border-radius: 25px;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-secondary:hover {
    background: #5a6268;
}

@media (max-width: 768px) {
    .modal-body {
        grid-template-columns: 1fr;
    }

    .modal-footer {
        flex-direction: column;
    }

    .btn-primary,
    .btn-secondary {
        width: 100%;
    }
}
`;

// Add modal styles to head
const style = document.createElement('style');
style.textContent = modalStyles;
document.head.appendChild(style);
