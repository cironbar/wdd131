// --- 1. COURSE DATA (Objects and Arrays) ---
const COURSES = [
    { id: 101, title: "HTML & CSS Basics", difficulty: "Beginner", category: "Frontend Web", price: 0.00, lessons: 15, image: 'html-css.jpg' },
    { id: 102, title: "JavaScript Fundamentals: The DOM", difficulty: "Beginner", category: "Frontend Web", price: 99.99, lessons: 22, image: 'js-dom.jpg' },
    { id: 201, title: "Python for Data Science & AI", difficulty: "Intermediate", category: "Programming", price: 149.99, lessons: 30, image: 'python-ai.jpg' },
    { id: 301, title: "Responsive Design Grid", difficulty: "Intermediate", category: "Frontend Web", price: 79.99, lessons: 10, image: 'responsive.jpg' },
    { id: 401, title: "SQL Database Essentials", difficulty: "Intermediate", category: "Data & Backend", price: 119.99, lessons: 18, image: 'sql.jpg' },
    { id: 501, title: "Cybersecurity Basics", difficulty: "Beginner", category: "Security", price: 0.00, lessons: 8, image: 'cybersecurity.jpg' }
];

// --- 2. CART LOGIC (localStorage and Array Methods) ---
let localCart = JSON.parse(localStorage.getItem('smartLearnCart')) || [];

function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = localCart.length;
    }
}

function saveCart() {
    localStorage.setItem('smartLearnCart', JSON.stringify(localCart));
}

function setupAddToCartListener() {
    const container = document.getElementById('course-list-container');
    if (!container) return;

    // DOM Listener (Event Delegation)
    container.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart-btn')) {
            const courseId = parseInt(event.target.getAttribute('data-id'));
            
            // Conditional Branching: Check if item is already in cart using Array Method (some)
            const isAlreadyInCart = localCart.some(id => id === courseId); 
            
            if (!isAlreadyInCart) {
                localCart.push(courseId);
                saveCart();
                updateCartDisplay();
                alert(`Course added to cart! Total items: ${localCart.length}`);
            } else {
                alert('This course is already in your cart!');
            }
        }
    });
}


// --- 3. PAGE RENDERING AND DOM MANIPULATION ---

// Function 1: DOM Modification
function updateFooter() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Function 2: DOM Selection and Listener
function toggleMobileNav() {
    const navElement = document.getElementById('main-nav');
    const toggleButton = document.getElementById('menu-toggle');
    
    if (toggleButton && navElement) {
        toggleButton.addEventListener('click', () => {
            const isOpen = navElement.classList.toggle('open');
            toggleButton.setAttribute('aria-expanded', isOpen);
        });
    }
}

// Function 3: SPA Routing (Controls which section is visible)
function navigateTo(pageId) {
    document.querySelectorAll('.page-content').forEach(section => {
        // DOM Modification: Hide all sections
        section.classList.add('hidden');
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`${pageId}-content`);
    if (targetSection) {
        // DOM Modification: Show only the target section
        targetSection.classList.remove('hidden');
        targetSection.classList.add('active');
        // Close mobile menu after navigation
        document.getElementById('main-nav').classList.remove('open'); 
        document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
        
        // Ensure catalog content is rendered when navigating to it
        if (pageId === 'catalog') {
            renderCourses(COURSES);
        }
    }
}


// Function 4: Renders Course Cards (Template Literals, Array Method, Conditional Branching)
function renderCourses(courseList) {
    const container = document.getElementById('course-list-container');
    if (!container) return;

    let htmlContent = '';

    // Array Method (forEach) to iterate and build HTML
    courseList.forEach(course => {
        // Conditional Branching: Determine price display
        const priceDisplay = course.price === 0.00 ? 'FREE' : `$${course.price.toFixed(2)}`;
        
        // Exclusively use Template Literals for building HTML string
        htmlContent += `
            <article class="course-card ${course.difficulty.toLowerCase()}">
                <img src="images/courses/${course.image}" alt="Image for ${course.title}" loading="lazy">
                <h3>${course.title}</h3>
                <div class="card-details">
                    <p>Level: **${course.difficulty}**</p>
                    <p>Category: ${course.category}</p>
                </div>
                <footer>
                    <span class="price">${priceDisplay}</span>
                    <button class="add-to-cart-btn" data-id="${course.id}">Add to Cart</button>
                </footer>
            </article>
        `;
    });

    container.innerHTML = htmlContent;
}

// Function 5: Course Filtering (DOM Listener and Conditional Branching)
function setupCourseFiltering() {
    const filterGroup = document.querySelector('.filter-group');
    if (!filterGroup) return;

    // DOM Listener for filter buttons
    filterGroup.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            const filterValue = event.target.getAttribute('data-filter');
            let filteredList = COURSES;

            // Conditional Branching via Array.prototype.filter()
            if (filterValue === 'beginner' || filterValue === 'intermediate') {
                filteredList = COURSES.filter(course => course.difficulty.toLowerCase() === filterValue);
            } else if (filterValue === 'free') {
                filteredList = COURSES.filter(course => course.price === 0.00);
            }
            
            renderCourses(filteredList); // Re-render the filtered list
        }
    });
}


// Function 6: Form Submission (localStorage and Template Literals)
function handleFormSubmission() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const nameInput = document.getElementById('name').value;

        // Conditional Branching: Basic validation
        if (nameInput.trim() === "") {
            alert('Please enter your name before submitting.');
            return;
        }

        // Use localStorage: Track submission count
        let count = localStorage.getItem('contactSubmitCount');
        count = count ? parseInt(count) + 1 : 1;
        localStorage.setItem('contactSubmitCount', count);

        // Exclusively use Template Literals for output
        const confirmationMessage = `Thank you, ${nameInput.trim()}! We've received your inquiry. You are our submission #${count}.`;
        alert(confirmationMessage);

        form.reset();
    });
}


// --- 4. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateFooter(); 
    toggleMobileNav(); 
    handleFormSubmission();
    
    // SPA Routing Listeners
    document.querySelectorAll('a[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.currentTarget.getAttribute('data-page');
            navigateTo(page);
        });
    });

    // Check URL hash for initial load (e.g., mysite.com/#catalog)
    const initialPage = window.location.hash ? window.location.hash.substring(1) : 'home';
    navigateTo(initialPage);

    // Initialize all catalog/cart related functions
    setupAddToCartListener();
    setupCourseFiltering();
    updateCartDisplay();
});



document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;
