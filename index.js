document.addEventListener('DOMContentLoaded', function() {
    const priceFilter = document.getElementById('priceFilter');
    const letterFilter = document.getElementById('letterFilter');
    const applyPriceFilter = document.getElementById('applyPriceFilter');
    const applyLetterFilter = document.getElementById('applyLetterFilter');
    const clearFilters = document.getElementById('clearFilters');
    const productsList = document.getElementById('productsList');
    const productCount = document.getElementById('productCount');
    
    const products = [
        { name: 'هاتف موبايل سامسونج', price: 2500 },
        { name: 'لابتوب ديل', price: 4200 },
        { name: 'سماعات بلوتوث', price: 350 },
        { name: 'كاميرا كانون', price: 1800 },
        { name: 'تلفزيون إل جي', price: 3200 },
        { name: 'ساعة ذكية أبل', price: 1500 },
        { name: 'طابعة إتش بي', price: 800 },
        { name: 'ماوس لاسلكي', price: 120 },
        { name: 'كيبورد اوتامتيك', price: 450 },
        { name: 'شاشة كمبيوتر', price: 1200 },
        { name: 'هارد ديسك خارجي', price: 300 },
        { name: 'راوتر واي فاي', price: 250 },
        { name: 'بطارية تلفون', price: 180 },
        { name: 'كابل شحن سريع', price: 80 },
        { name: 'حامل تلفون للسيارة', price: 60 },
        { name: 'مكبر صوت بلوتوث', price: 220 },
        { name: 'كفر حماية للهاتف', price: 45 },
        { name: 'شاحن لاسلكي', price: 150 },
        { name: 'كارت مومري', price: 90 },
        { name: 'فلاش ميموري', price: 70 }
    ];
    
    let filteredProducts = [...products];
    
    function updateProductCount() {
        productCount.textContent = filteredProducts.length;
    }
    
    function renderProducts() {
        productsList.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            const noProducts = document.createElement('div');
            noProducts.className = 'no-products';
            noProducts.innerHTML = `
                <div class="no-products-icon">🔍</div>
                <p>لا توجد منتجات تطابق البحث</p>
                <small>جرب تغيير معايير البحث</small>
            `;
            productsList.appendChild(noProducts);
        } else {
            for (let i = 0; i < filteredProducts.length; i++) {
                const product = filteredProducts[i];
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">${product.price} جنيه</div>
                `;
                productsList.appendChild(productCard);
            }
        }
        
        updateProductCount();
    }
    
    function filterByPrice() {
        const maxPrice = parseFloat(priceFilter.value);
        
        if (isNaN(maxPrice) || maxPrice <= 0) {
            alert('يرجى إدخال سعر صحيح');
            return;
        }
        
        filteredProducts = [];
        for (let i = 0; i < products.length; i++) {
            if (products[i].price < maxPrice) {
                filteredProducts.push(products[i]);
            }
        }
        
        renderProducts();
    }
    
    function filterByLetter() {
        const letter = letterFilter.value.trim();
        
        if (letter === '') {
            alert('يرجى إدخال حرف للبحث');
            return;
        }
        
        filteredProducts = [];
        for (let i = 0; i < products.length; i++) {
            if (products[i].name.startsWith(letter)) {
                filteredProducts.push(products[i]);
            }
        }
        
        renderProducts();
    }
    
    function clearAllFilters() {
        filteredProducts = [...products];
        priceFilter.value = '';
        letterFilter.value = '';
        renderProducts();
    }
    
    applyPriceFilter.addEventListener('click', filterByPrice);
    applyLetterFilter.addEventListener('click', filterByLetter);
    clearFilters.addEventListener('click', clearAllFilters);
    
    priceFilter.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            filterByPrice();
        }
    });
    
    letterFilter.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            filterByLetter();
        }
    });
    
    renderProducts();
});