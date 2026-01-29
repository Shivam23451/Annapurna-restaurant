  // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Order functionality
        function updateQuantity(button, change) {
            const quantitySpan = button.parentElement.querySelector('.quantity');
            let currentQty = Number.parseInt(quantitySpan.textContent);
            currentQty = Math.max(0, currentQty + change);
            quantitySpan.textContent = currentQty;
            updateOrderSummary();
        }

        function updateOrderSummary() {
            const items = document.querySelectorAll('.order-item');
            let subtotal = 0;

            items.forEach(item => {
                const price = Number.parseFloat(item.querySelector('.item-details p').textContent.replace('₹', ''));
                const quantity = Number.parseInt(item.querySelector('.quantity').textContent);
                subtotal += price * quantity;
            });

            const tax = subtotal * 0.18;
            const total = subtotal + tax;

            document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
            document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
            document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
        }

        function processCheckout() {
            const total = document.getElementById('total').textContent;
            const payment = document.querySelector('input[name="payment"]:checked').value;
            
            if (total === '₹0.00') {
                alert('Please add items to your order');
                return;
            }

            const paymentMethodLabels = {
                'card': 'Credit/Debit Card',
                'paypal': 'PayPal',
                'cash': 'Cash on Delivery',
                'upi': 'UPI / Digital Wallet'
            };

            const modal = document.getElementById('successModal');
            const message = document.getElementById('modalMessage');
            message.innerHTML = `
                <p style="margin-bottom: 1rem;">Your order has been placed successfully!</p>
                <p><strong>Total Amount:</strong> ₹${total}</p>
                <p><strong>Payment Method:</strong> ₹${paymentMethodLabels[payment]}</p>
                <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">You will receive a confirmation email shortly.</p>
            `;
            modal.classList.add('active');

            // Reset order
            setTimeout(() => {
                document.querySelectorAll('.quantity').forEach(qty => qty.textContent = '0');
                updateOrderSummary();
            }, 2000);
        }

        function submitReservation(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;

            const modal = document.getElementById('successModal');
            const message = document.getElementById('modalMessage');
            message.innerHTML = `
                <p style="margin-bottom: 1rem;">Your reservation has been confirmed!</p>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Date:</strong> ${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p><strong>Time:</strong> ${time}</p>
                <p><strong>Guests:</strong> ${guests}</p>
                <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">We look forward to serving you!</p>
            `;
            modal.classList.add('active');
            e.target.reset();
        }

        function closeModal() {
            document.getElementById('successModal').classList.remove('active');
        }

        // Load background image
        window.addEventListener('load', () => {
            const hero = document.querySelector('.hero');
            // You'll need to replace this with the actual image path when deploying
            hero.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.5)), url('/mnt/user-data/uploads/1769691074025_image.png')";
        });

        // Initial order summary update
        updateOrderSummary();

        