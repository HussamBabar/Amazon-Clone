
        // DOM Elements
        const cartButton = document.getElementById('cart-button');
        const cartModal = document.getElementById('cart-modal');
        const closeModal = document.querySelector('.close');
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const cartCount = document.querySelector('.cart-count');
        const buyNowBtn = document.getElementById('buy-now-btn');
        const orderSlip = document.getElementById('order-slip');
        const orderItems = document.getElementById('order-items');
        const orderTotal = document.getElementById('order-total');
        const orderId = document.getElementById('order-id');
        const orderDate = document.getElementById('order-date');

        // Hero Slider Elements
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        let slideInterval;

        // Cart array to store products
        let cart = [];

        // Initialize the application
        function init() {
            setupEventListeners();
            startSlider();
            updateCart();
        }

        // Set up event listeners
        function setupEventListeners() {
            // Add to cart functionality
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', addToCartHandler);
            });

            // Cart modal
            cartButton.addEventListener('click', showCartModal);
            closeModal.addEventListener('click', hideCartModal);
            window.addEventListener('click', closeModalOnOutsideClick);
            
            // Buy now button
            buyNowBtn.addEventListener('click', buyNowHandler);
            
            // Slider dots
            dots.forEach(dot => {
                dot.addEventListener('click', dotClickHandler);
            });
        }

        // Add to cart handler
        function addToCartHandler() {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = parseInt(this.getAttribute('data-price'));
            
            // Check if product is already in cart
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                // If exists, ask if user wants to add more
                if (confirm(`"${name}" is already in your cart. Would you like to add another one?`)) {
                    existingItem.quantity += 1;
                    updateCart();
                }
            } else {
                // If not, ask for quantity and color
                const quantity = prompt(`How many "${name}" would you like to add?`, '1');
                if (quantity && !isNaN(quantity) && quantity > 0) {
                    const color = prompt(`What color would you like for "${name}"?`, 'Black');
                    
                    if (color) {
                        cart.push({
                            id,
                            name,
                            price,
                            quantity: parseInt(quantity),
                            color: color || 'Black'
                        });
                        
                        updateCart();
                        alert(`Added ${quantity} ${name} to your cart!`);
                    }
                }
            }
        }

        // Update cart display
        function updateCart() {
            // Clear cart items
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p id="empty-cart-message">Your cart is empty</p>';
                cartTotal.textContent = '0';
                cartCount.textContent = '0';
                return;
            }
            
            // Calculate total and display items
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="item-details">
                        <strong>${item.name}</strong> - ₨${item.price.toLocaleString()}
                    </div>
                    <div class="item-quantity">
                        Qty: ${item.quantity}
                    </div>
                    <div class="item-color">
                        Color: ${item.color}
                    </div>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                `;
                
                cartItems.appendChild(cartItem);
            });
            
            // Add event listeners to remove buttons
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', () => {
                    const id = button.getAttribute('data-id');
                    cart = cart.filter(item => item.id !== id);
                    updateCart();
                });
            });
            
            cartTotal.textContent = total.toLocaleString();
            cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        }

        // Show cart modal
        function showCartModal(e) {
            e.preventDefault();
            cartModal.style.display = 'flex';
        }

        // Hide cart modal
        function hideCartModal() {
            cartModal.style.display = 'none';
        }

        // Close modal if clicked outside
        function closeModalOnOutsideClick(e) {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
        }

        // Buy now handler
        function buyNowHandler() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            // Hide cart modal and show order slip
            cartModal.style.display = 'none';
            
            // Generate order details
            orderId.textContent = Math.floor(100000 + Math.random() * 900000);
            orderDate.textContent = new Date().toLocaleDateString();
            
            // Clear order items
            orderItems.innerHTML = '';
            
            let total = 0;
            
            // Add items to order slip
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <div>${item.quantity} x ${item.name} (${item.color})</div>
                    <div>₨${itemTotal.toLocaleString()}</div>
                `;
                
                orderItems.appendChild(orderItem);
            });
            
            orderTotal.textContent = total.toLocaleString();
            
            // Show order slip
            orderSlip.style.display = 'block';
            
            // Clear cart
            cart = [];
            updateCart();
            
            // Scroll to order slip
            orderSlip.scrollIntoView({ behavior: 'smooth' });
        }

        // Hero Slider Functions
        function startSlider() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function nextSlide() {
            goToSlide((currentSlide + 1) % slides.length);
        }

        function goToSlide(n) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = n;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        function dotClickHandler() {
            clearInterval(slideInterval);
            goToSlide(parseInt(this.getAttribute('data-slide')));
            startSlider();
        }

        // Initialize the application
        init();