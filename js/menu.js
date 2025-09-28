// Menu Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Tab Functionality
  const tabItems = document.querySelectorAll('.tab-item');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabItems.forEach(tab => {
    tab.addEventListener('click', function() {
      const tabId = this.getAttribute('data-tab');
      
      // Remove active class from all tabs and contents
      tabItems.forEach(item => item.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to current tab and content
      this.classList.add('active');
      document.getElementById(tabId).classList.add('active');
      
      // Add animation to newly shown content
      const menuCards = document.querySelectorAll(`#${tabId} .menu-item-card`);
      menuCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('slide-up');
      });
    });
  });

  // Shopping Cart Functionality
  const cart = [];
  const cartIcon = document.getElementById('cartIcon');
  const cartCount = cartIcon.querySelector('.cart-count');
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const item = this.getAttribute('data-item');
      const price = parseInt(this.getAttribute('data-price'));
      
      addToCart(item, price);
      showNotification(`${item} added to cart!`, 'success');
      
      // Add pulse animation to cart icon
      cartIcon.classList.add('pulse');
      setTimeout(() => {
        cartIcon.classList.remove('pulse');
      }, 600);
    });
  });

  function addToCart(item, price) {
    const existingItem = cart.find(cartItem => cartItem.name === item);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        name: item,
        price: price,
        quantity: 1
      });
    }
    
    updateCartDisplay();
  }

  function updateCartDisplay() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
  }

  // Quick View Functionality
  const quickViewButtons = document.querySelectorAll('.quick-view');
  
  quickViewButtons.forEach(button => {
    button.addEventListener('click', function() {
      const itemId = this.getAttribute('data-item');
      showQuickView(itemId);
    });
  });

  function showQuickView(itemId) {
    // This would typically show a modal with more details about the item
    showNotification('Quick view feature coming soon!', 'info');
  }

  // Notification function
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  // Add animation to menu items on scroll
  const menuItemCards = document.querySelectorAll('.menu-item-card');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  menuItemCards.forEach(card => {
    card.style.animationPlayState = 'paused';
    observer.observe(card);
  });

  // Download menu button functionality
  const downloadBtn = document.querySelector('.download-content .btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
      e.preventDefault();
      showNotification('Menu download will be available soon!', 'info');
    });
  }

  console.log('Menu page initialized successfully!');
});