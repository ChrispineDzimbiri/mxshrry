// Categories Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Shopping Cart Functionality
  const cart = [];
  const cartIcon = document.getElementById('cartIcon');
  const cartCount = cartIcon.querySelector('.cart-count');
  const cartModal = document.getElementById('cartModal');
  const cartItems = cartModal.querySelector('.cart-items');
  const cartTotal = document.getElementById('cartTotal');
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  const continueShoppingBtn = document.getElementById('continueShopping');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const modalClose = cartModal.querySelector('.modal-close');

  // Add to Cart Functionality
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const item = this.getAttribute('data-item');
      const price = parseInt(this.getAttribute('data-price'));
      
      addToCart(item, price);
      showNotification(`${item} added to cart!`, 'success');
    });
  });

  function addToCart(item, price) {
    // Check if item already exists in cart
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
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart modal
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
      cart.forEach(item => {
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>Quantity: ${item.quantity}</p>
          </div>
          <div class="cart-item-price">MK ${(item.price * item.quantity).toLocaleString()}</div>
        `;
        cartItems.appendChild(cartItemElement);
      });
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
  }

  // Cart Modal Controls
  cartIcon.addEventListener('click', function() {
    cartModal.classList.add('open');
  });

  modalClose.addEventListener('click', function() {
    cartModal.classList.remove('open');
  });

  continueShoppingBtn.addEventListener('click', function() {
    cartModal.classList.remove('open');
  });

  checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
      showNotification('Your cart is empty!', 'error');
      return;
    }
    
    // Simulate checkout process
    showNotification('Redirecting to checkout...', 'info');
    setTimeout(() => {
      cart.length = 0;
      updateCartDisplay();
      cartModal.classList.remove('open');
      showNotification('Order placed successfully!', 'success');
    }, 2000);
  });

  // Close modal when clicking outside
  cartModal.addEventListener('click', function(e) {
    if (e.target === cartModal) {
      cartModal.classList.remove('open');
    }
  });

  // Smooth scrolling for category links
  const categoryLinks = document.querySelectorAll('a[href^="#"]');
  
  categoryLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Add animation to category cards on scroll
  const categoryCards = document.querySelectorAll('.category-card');
  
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
  
  categoryCards.forEach(card => {
    card.style.animationPlayState = 'paused';
    observer.observe(card);
  });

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

  console.log('Categories page initialized successfully!');
});