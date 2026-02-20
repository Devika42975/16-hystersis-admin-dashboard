// Admin Dashboard JavaScript
class AdminDashboard {
    constructor() {
        this.initElements();
        this.setupEventListeners();
        this.loadDashboardData();
    }

    initElements() {
        this.sidebar = document.querySelector('.sidebar');
        this.toggleBtn = document.getElementById('toggleSidebar');
        this.navItems = document.querySelectorAll('.nav-item');
        this.pages = document.querySelectorAll('.page');
        this.pageTitle = document.getElementById('pageTitle');
        this.logoutBtn = document.getElementById('logoutBtn');
        this.addUserBtn = document.getElementById('addUserBtn');
        this.profileMenu = document.querySelector('.profile-menu');
        this.userProfile = document.querySelector('.user-profile');
    }

    setupEventListeners() {
        // Navigation
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Toggle Sidebar
        this.toggleBtn.addEventListener('click', () => this.toggleSidebar());

        // Logout
        this.logoutBtn.addEventListener('click', () => this.handleLogout());

        // Profile Menu
        if (this.userProfile) {
            this.userProfile.addEventListener('click', (e) => {
                e.stopPropagation();
                this.profileMenu.classList.toggle('active');
            });
        }

        // Close profile menu when clicking outside
        document.addEventListener('click', () => {
            if (this.profileMenu) {
                this.profileMenu.classList.remove('active');
            }
        });

        // Action buttons
        if (this.addUserBtn) {
            this.addUserBtn.addEventListener('click', () => this.addUser());
        }

        // Action buttons in tables
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('action-btn')) {
                this.handleActionClick(e.target);
            }
        });
    }

    handleNavClick(e) {
        e.preventDefault();
        
        // Remove active class from all items
        this.navItems.forEach(item => item.classList.remove('active'));
        e.target.closest('.nav-item').classList.add('active');

        // Get page name
        const pageName = e.target.closest('.nav-item').dataset.page;
        this.showPage(pageName);

        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            this.sidebar.classList.remove('active');
        }
    }

    showPage(pageName) {
        // Hide all pages
        this.pages.forEach(page => page.classList.remove('active'));

        // Show selected page
        const page = document.getElementById(`${pageName}-page`);
        if (page) {
            page.classList.add('active');
        }

        // Update page title
        const navItem = document.querySelector(`[data-page="${pageName}"]`);
        if (navItem) {
            this.pageTitle.textContent = navItem.textContent.trim();
        }

        // Load page specific data
        this.loadPageData(pageName);
    }

    loadPageData(pageName) {
        switch(pageName) {
            case 'dashboard':
                this.loadDashboardData();
                break;
            case 'analytics':
                this.loadAnalyticsData();
                break;
            case 'users':
                this.loadUsersData();
                break;
            case 'products':
                this.loadProductsData();
                break;
            case 'orders':
                this.loadOrdersData();
                break;
            case 'reports':
                this.loadReportsData();
                break;
        }
    }

    loadDashboardData() {
        // Initialize charts
        this.initCharts();
    }

    initCharts() {
        const revenueCanvas = document.getElementById('revenueChart');
        const categoryCanvas = document.getElementById('categoryChart');

        if (revenueCanvas) {
            this.drawLineChart(revenueCanvas);
        }
        if (categoryCanvas) {
            this.drawPieChart(categoryCanvas);
        }
    }

    drawLineChart(canvas) {
        const ctx = canvas.getContext('2d');
        const width = canvas.offsetWidth;
        const height = canvas.offsetHeight;
        
        canvas.width = width;
        canvas.height = height;

        // Sample data
        const data = [20000, 35000, 28000, 42000, 51000, 48000, 62000];
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

        // Draw line chart
        ctx.strokeStyle = '#0066cc';
        ctx.lineWidth = 3;
        ctx.beginPath();

        const padding = 40;
        const chartWidth = width - 2 * padding;
        const chartHeight = height - 2 * padding;
        const maxValue = Math.max(...data);

        data.forEach((value, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            const y = height - padding - (value / maxValue) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw grid lines
        ctx.strokeStyle = '#e0e6ed';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = padding + (i / 4) * chartHeight;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }

        // Draw labels
        ctx.fillStyle = '#64748b';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        labels.forEach((label, index) => {
            const x = padding + (index / (labels.length - 1)) * chartWidth;
            ctx.fillText(label, x, height - 20);
        });
    }

    drawPieChart(canvas) {
        const ctx = canvas.getContext('2d');
        const width = canvas.offsetWidth;
        const height = canvas.offsetHeight;
        
        canvas.width = width;
        canvas.height = height;

        const data = [30, 25, 20, 15, 10];
        const colors = ['#0066cc', '#00b4d8', '#06a77d', '#f77f00', '#e63946'];
        const labels = ['Electronics', 'Clothing', 'Food', 'Books', 'Other'];

        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 2 - 30;

        let currentAngle = -Math.PI / 2;

        data.forEach((value, index) => {
            const sliceAngle = (value / 100) * 2 * Math.PI;

            // Draw slice
            ctx.fillStyle = colors[index];
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fill();

            // Draw label
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
            const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);

            ctx.fillStyle = 'white';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(value + '%', labelX, labelY);

            currentAngle += sliceAngle;
        });

        // Draw legend
        let legendY = 20;
        labels.forEach((label, index) => {
            ctx.fillStyle = colors[index];
            ctx.fillRect(width - 180, legendY, 15, 15);
            ctx.fillStyle = '#1e293b';
            ctx.font = '12px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(label, width - 160, legendY + 12);
            legendY += 25;
        });
    }

    loadAnalyticsData() {
        console.log('Loading analytics data...');
    }

    loadUsersData() {
        console.log('Loading users data...');
    }

    loadProductsData() {
        console.log('Loading products data...');
    }

    loadOrdersData() {
        console.log('Loading orders data...');
    }

    loadReportsData() {
        console.log('Loading reports data...');
    }

    toggleSidebar() {
        this.sidebar.classList.toggle('active');
    }

    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            alert('Logging out...');
            window.location.href = '/projects/auth-ui/index.html';
        }
    }

    addUser() {
        alert('Add User functionality - Users can be added here via a modal form.');
    }

    handleActionClick(btn) {
        const action = btn.textContent.trim();
        if (action === 'View') {
            alert('Viewing order details...');
        } else if (action === 'Edit') {
            alert('Editing user details...');
        } else if (action === 'Delete') {
            if (confirm('Are you sure you want to delete this item?')) {
                btn.closest('tr').style.display = 'none';
                alert('Item deleted successfully!');
            }
        } else if (action === 'Manage') {
            alert('Managing product...');
        }
    }
}

// Initialize Dashboard
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new AdminDashboard();
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const sidebar = document.querySelector('.sidebar');
        sidebar.classList.remove('active');
    }
});
