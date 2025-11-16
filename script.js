// ===== Data Storage =====
let projects = [];
let payments = [];
let activities = [];

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadFromLocalStorage();
    initializeSampleData();
    setupEventListeners();
    updateDashboard();
    renderProjects();
    renderProjectStatus();
    renderPayments();
    renderRecentProjects();
    renderActivityTimeline();
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Sidebar navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const closeSidebar = document.getElementById('closeSidebar');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.add('active');
    });

    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Project filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilterChange);
    });

    // Forms
    document.getElementById('addProjectForm').addEventListener('submit', handleAddProject);
    document.getElementById('addPaymentForm').addEventListener('submit', handleAddPayment);

    // Modal clicks
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// ===== Navigation =====
function handleNavigation(e) {
    e.preventDefault();
    
    const targetPage = this.getAttribute('data-page');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    this.classList.add('active');
    
    // Show target page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${targetPage}-page`).classList.add('active');
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
}

// ===== Initialize Sample Data =====
function initializeSampleData() {
    if (projects.length === 0) {
        projects = [
            {
                id: 1,
                name: 'E-commerce Website',
                client: 'TechCorp Inc.',
                budget: 5000,
                status: 'ongoing',
                startDate: '2024-01-15',
                endDate: '2024-03-15',
                description: 'Full-stack e-commerce platform with payment integration',
                progress: 65,
                milestones: [
                    { name: 'Design Phase', completed: true },
                    { name: 'Frontend Development', completed: true },
                    { name: 'Backend API', completed: false },
                    { name: 'Testing', completed: false }
                ]
            },
            {
                id: 2,
                name: 'Mobile App Development',
                client: 'StartupXYZ',
                budget: 8000,
                status: 'ongoing',
                startDate: '2024-02-01',
                endDate: '2024-04-30',
                description: 'Cross-platform mobile application for iOS and Android',
                progress: 40,
                milestones: [
                    { name: 'UI/UX Design', completed: true },
                    { name: 'Core Features', completed: false },
                    { name: 'Testing', completed: false },
                    { name: 'Deployment', completed: false }
                ]
            },
            {
                id: 3,
                name: 'Brand Identity Design',
                client: 'Creative Agency',
                budget: 3000,
                status: 'completed',
                startDate: '2024-01-10',
                endDate: '2024-02-10',
                description: 'Complete brand identity including logo, colors, and guidelines',
                progress: 100,
                milestones: [
                    { name: 'Research', completed: true },
                    { name: 'Concept Design', completed: true },
                    { name: 'Refinement', completed: true },
                    { name: 'Final Delivery', completed: true }
                ]
            },
            {
                id: 4,
                name: 'SEO Optimization',
                client: 'Marketing Pro',
                budget: 2500,
                status: 'pending',
                startDate: '2024-03-01',
                endDate: '2024-04-01',
                description: 'Complete SEO audit and optimization for client website',
                progress: 10,
                milestones: [
                    { name: 'Audit', completed: false },
                    { name: 'Keyword Research', completed: false },
                    { name: 'On-page SEO', completed: false },
                    { name: 'Reporting', completed: false }
                ]
            },
            {
                id: 5,
                name: 'Dashboard Analytics',
                client: 'DataViz Co.',
                budget: 4500,
                status: 'ongoing',
                startDate: '2024-01-20',
                endDate: '2024-03-20',
                description: 'Real-time analytics dashboard with data visualization',
                progress: 75,
                milestones: [
                    { name: 'Data Integration', completed: true },
                    { name: 'Chart Components', completed: true },
                    { name: 'Real-time Updates', completed: true },
                    { name: 'Polish & Deploy', completed: false }
                ]
            },
            {
                id: 6,
                name: 'Content Management System',
                client: 'Media Group',
                budget: 6000,
                status: 'completed',
                startDate: '2023-12-01',
                endDate: '2024-01-31',
                description: 'Custom CMS for managing articles and media content',
                progress: 100,
                milestones: [
                    { name: 'Architecture', completed: true },
                    { name: 'Development', completed: true },
                    { name: 'Testing', completed: true },
                    { name: 'Launch', completed: true }
                ]
            }
        ];
    }

    if (payments.length === 0) {
        payments = [
            {
                id: 1,
                projectId: 1,
                projectName: 'E-commerce Website',
                amount: 2500,
                status: 'received',
                date: '2024-02-01',
                method: 'Bank Transfer',
                notes: 'First milestone payment'
            },
            {
                id: 2,
                projectId: 3,
                projectName: 'Brand Identity Design',
                amount: 3000,
                status: 'received',
                date: '2024-02-15',
                method: 'PayPal',
                notes: 'Full payment on completion'
            },
            {
                id: 3,
                projectId: 2,
                projectName: 'Mobile App Development',
                amount: 4000,
                status: 'received',
                date: '2024-02-10',
                method: 'Stripe',
                notes: '50% upfront payment'
            },
            {
                id: 4,
                projectId: 1,
                projectName: 'E-commerce Website',
                amount: 2500,
                status: 'pending',
                date: '2024-03-15',
                method: 'Bank Transfer',
                notes: 'Final payment on completion'
            },
            {
                id: 5,
                projectId: 5,
                projectName: 'Dashboard Analytics',
                amount: 3375,
                status: 'received',
                date: '2024-02-20',
                method: 'PayPal',
                notes: '75% payment for completed work'
            },
            {
                id: 6,
                projectId: 6,
                projectName: 'Content Management System',
                amount: 6000,
                status: 'received',
                date: '2024-02-05',
                method: 'Bank Transfer',
                notes: 'Complete project payment'
            }
        ];
    }

    if (activities.length === 0) {
        activities = [
            {
                icon: 'check-circle',
                title: 'Project Completed',
                description: 'Brand Identity Design marked as completed',
                time: '2 hours ago'
            },
            {
                icon: 'dollar-sign',
                title: 'Payment Received',
                description: '$3,375 received for Dashboard Analytics',
                time: '5 hours ago'
            },
            {
                icon: 'folder-plus',
                title: 'New Project Added',
                description: 'SEO Optimization project created',
                time: '1 day ago'
            },
            {
                icon: 'upload',
                title: 'Milestone Completed',
                description: 'Frontend Development for E-commerce Website',
                time: '2 days ago'
            },
            {
                icon: 'bell',
                title: 'Deadline Reminder',
                description: 'Mobile App Development due in 15 days',
                time: '3 days ago'
            }
        ];
    }

    saveToLocalStorage();
}

// ===== Dashboard Functions =====
function updateDashboard() {
    // Calculate stats
    const totalProjects = projects.length;
    const completedProjects = projects.filter(p => p.status === 'completed').length;
    const ongoingProjects = projects.filter(p => p.status === 'ongoing').length;
    const totalEarnings = payments
        .filter(p => p.status === 'received')
        .reduce((sum, p) => sum + p.amount, 0);

    // Update stat cards
    document.getElementById('totalProjects').textContent = totalProjects;
    document.getElementById('completedProjects').textContent = completedProjects;
    document.getElementById('ongoingProjects').textContent = ongoingProjects;
    document.getElementById('totalEarnings').textContent = `$${totalEarnings.toLocaleString()}`;

    // Update payment stats
    const receivedPayments = payments
        .filter(p => p.status === 'received')
        .reduce((sum, p) => sum + p.amount, 0);
    const pendingPayments = payments
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + p.amount, 0);
    
    const currentMonth = new Date().getMonth();
    const thisMonthEarnings = payments
        .filter(p => p.status === 'received' && new Date(p.date).getMonth() === currentMonth)
        .reduce((sum, p) => sum + p.amount, 0);

    document.getElementById('receivedPayments').textContent = `$${receivedPayments.toLocaleString()}`;
    document.getElementById('pendingPayments').textContent = `$${pendingPayments.toLocaleString()}`;
    document.getElementById('thisMonthEarnings').textContent = `$${thisMonthEarnings.toLocaleString()}`;
}

function renderRecentProjects() {
    const container = document.getElementById('recentProjectsList');
    const recentProjects = projects.slice(0, 5);

    if (recentProjects.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-folder-open"></i><p>No projects yet</p></div>';
        return;
    }

    container.innerHTML = recentProjects.map(project => `
        <div class="project-item" onclick="showProjectDetail(${project.id})">
            <div class="project-item-info">
                <h4>${project.name}</h4>
                <p>${project.client}</p>
            </div>
            <span class="project-item-status status-${project.status}">${formatStatus(project.status)}</span>
        </div>
    `).join('');
}

function renderActivityTimeline() {
    const container = document.getElementById('activityTimeline');
    
    if (activities.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-clock"></i><p>No recent activity</p></div>';
        return;
    }

    container.innerHTML = activities.map(activity => `
        <div class="timeline-item">
            <div class="timeline-icon">
                <i class="fas fa-${activity.icon}"></i>
            </div>
            <div class="timeline-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
                <span class="timeline-time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

// ===== Projects Functions =====
function renderProjects(filter = 'all') {
    const container = document.getElementById('projectsGrid');
    let filteredProjects = projects;

    if (filter !== 'all') {
        filteredProjects = projects.filter(p => p.status === filter);
    }

    if (filteredProjects.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-folder-open"></i><h3>No projects found</h3><p>Create a new project to get started</p></div>';
        return;
    }

    container.innerHTML = filteredProjects.map(project => `
        <div class="project-card" onclick="showProjectDetail(${project.id})">
            <div class="project-card-header">
                <div>
                    <h3>${project.name}</h3>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.25rem;">
                        <i class="fas fa-user"></i> ${project.client}
                    </p>
                </div>
                <span class="project-status status-${project.status}">${formatStatus(project.status)}</span>
            </div>
            <div class="project-card-body">
                <p>${project.description}</p>
                <div class="project-meta">
                    <span><i class="fas fa-calendar"></i> ${formatDate(project.startDate)}</span>
                    <span><i class="fas fa-calendar-check"></i> ${formatDate(project.endDate)}</span>
                </div>
                <div class="project-progress">
                    <div class="project-progress-label">
                        <span>Progress</span>
                        <span style="font-weight: 600; color: var(--primary-color);">${project.progress}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                </div>
            </div>
            <div class="project-footer">
                <span class="project-budget">$${project.budget.toLocaleString()}</span>
                <div class="project-actions">
                    <button class="action-btn" onclick="event.stopPropagation(); editProject(${project.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn" onclick="event.stopPropagation(); deleteProject(${project.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function handleFilterChange(e) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    const filter = e.target.getAttribute('data-filter');
    renderProjects(filter);
}

// ===== Project Status Functions =====
function renderProjectStatus() {
    const container = document.getElementById('projectStatusList');
    const activeProjects = projects.filter(p => p.status !== 'completed');

    if (activeProjects.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-chart-line"></i><h3>No active projects</h3><p>All projects are completed</p></div>';
        return;
    }

    container.innerHTML = activeProjects.map(project => `
        <div class="status-item">
            <div class="status-item-header">
                <div>
                    <h3>${project.name}</h3>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.25rem;">
                        ${project.client} • ${formatDate(project.startDate)} - ${formatDate(project.endDate)}
                    </p>
                </div>
                <span class="project-status status-${project.status}">${formatStatus(project.status)}</span>
            </div>
            <div class="status-item-progress">
                <div class="status-progress-bar">
                    <div class="status-progress-fill" style="width: ${project.progress}%"></div>
                </div>
                <div class="status-progress-info">
                    <span>${project.progress}% Complete</span>
                    <span>${getDaysRemaining(project.endDate)} days remaining</span>
                </div>
            </div>
            <div class="status-milestones">
                ${project.milestones.map(milestone => `
                    <div class="milestone ${milestone.completed ? 'completed' : ''}">
                        <h4>
                            <i class="fas fa-${milestone.completed ? 'check-circle' : 'circle'}"></i>
                            ${milestone.name}
                        </h4>
                        <p>${milestone.completed ? 'Completed' : 'In Progress'}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ===== Payment Functions =====
function renderPayments() {
    const tbody = document.getElementById('paymentTableBody');
    
    if (payments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="padding: 3rem;">No payments recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = payments.map(payment => `
        <tr>
            <td>
                <strong>${payment.projectName}</strong>
            </td>
            <td><strong>$${payment.amount.toLocaleString()}</strong></td>
            <td>
                <span class="payment-status ${payment.status}">${formatStatus(payment.status)}</span>
            </td>
            <td>${formatDate(payment.date)}</td>
            <td>${payment.method}</td>
            <td>
                <div class="payment-actions">
                    <button class="payment-action-btn" onclick="editPayment(${payment.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="payment-action-btn" onclick="deletePayment(${payment.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// ===== Modal Functions =====
function showAddProjectModal() {
    document.getElementById('addProjectModal').classList.add('active');
}

function showAddPaymentModal() {
    // Populate project select
    const select = document.getElementById('paymentProjectSelect');
    select.innerHTML = '<option value="">Choose a project...</option>' +
        projects.map(p => `<option value="${p.id}">${p.name} - ${p.client}</option>`).join('');
    
    document.getElementById('addPaymentModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showProjectDetail(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('projectDetailModal');
    document.getElementById('projectDetailTitle').textContent = project.name;
    
    const projectPayments = payments.filter(p => p.projectId === projectId);
    const totalPaid = projectPayments.filter(p => p.status === 'received').reduce((sum, p) => sum + p.amount, 0);
    const totalPending = projectPayments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

    document.getElementById('projectDetailBody').innerHTML = `
        <div style="display: grid; gap: 1.5rem;">
            <div>
                <h3 style="margin-bottom: 0.5rem;">Project Information</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem;">
                    <div>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Client</p>
                        <p style="font-weight: 600;">${project.client}</p>
                    </div>
                    <div>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Status</p>
                        <span class="project-status status-${project.status}">${formatStatus(project.status)}</span>
                    </div>
                    <div>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Budget</p>
                        <p style="font-weight: 600; color: var(--success-color);">$${project.budget.toLocaleString()}</p>
                    </div>
                    <div>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Progress</p>
                        <p style="font-weight: 600;">${project.progress}%</p>
                    </div>
                </div>
                <div style="margin-top: 1rem;">
                    <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Timeline</p>
                    <p style="font-weight: 600;">${formatDate(project.startDate)} - ${formatDate(project.endDate)}</p>
                </div>
                <div style="margin-top: 1rem;">
                    <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Description</p>
                    <p>${project.description}</p>
                </div>
            </div>

            <div>
                <h3 style="margin-bottom: 0.5rem;">Milestones</h3>
                <div style="display: grid; gap: 0.75rem; margin-top: 1rem;">
                    ${project.milestones.map(milestone => `
                        <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: var(--bg-primary); border-radius: 8px;">
                            <i class="fas fa-${milestone.completed ? 'check-circle' : 'circle'}" style="color: ${milestone.completed ? 'var(--success-color)' : 'var(--text-light)'}; font-size: 1.25rem;"></i>
                            <div style="flex: 1;">
                                <p style="font-weight: 600; ${milestone.completed ? 'text-decoration: line-through; color: var(--text-secondary);' : ''}">${milestone.name}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div>
                <h3 style="margin-bottom: 0.5rem;">Payment Summary</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-top: 1rem;">
                    <div style="padding: 1rem; background: var(--bg-primary); border-radius: 8px;">
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Total Budget</p>
                        <p style="font-weight: 700; font-size: 1.25rem;">$${project.budget.toLocaleString()}</p>
                    </div>
                    <div style="padding: 1rem; background: var(--bg-primary); border-radius: 8px;">
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Paid</p>
                        <p style="font-weight: 700; font-size: 1.25rem; color: var(--success-color);">$${totalPaid.toLocaleString()}</p>
                    </div>
                    <div style="padding: 1rem; background: var(--bg-primary); border-radius: 8px;">
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.25rem;">Pending</p>
                        <p style="font-weight: 700; font-size: 1.25rem; color: var(--warning-color);">$${totalPending.toLocaleString()}</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

// ===== Form Handlers =====
function handleAddProject(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const newProject = {
        id: Date.now(),
        name: formData.get('name'),
        client: formData.get('client'),
        budget: parseFloat(formData.get('budget')),
        status: formData.get('status'),
        startDate: formData.get('startDate'),
        endDate: formData.get('endDate'),
        description: formData.get('description'),
        progress: parseInt(formData.get('progress')),
        milestones: [
            { name: 'Planning', completed: false },
            { name: 'Development', completed: false },
            { name: 'Testing', completed: false },
            { name: 'Delivery', completed: false }
        ]
    };

    projects.unshift(newProject);
    
    // Add activity
    activities.unshift({
        icon: 'folder-plus',
        title: 'New Project Added',
        description: `${newProject.name} project created`,
        time: 'Just now'
    });

    saveToLocalStorage();
    updateDashboard();
    renderProjects();
    renderProjectStatus();
    renderRecentProjects();
    renderActivityTimeline();
    
    closeModal('addProjectModal');
    e.target.reset();
    
    showNotification('Project added successfully!', 'success');
}

function handleAddPayment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const projectId = parseInt(formData.get('projectId'));
    const project = projects.find(p => p.id === projectId);
    
    const newPayment = {
        id: Date.now(),
        projectId: projectId,
        projectName: project.name,
        amount: parseFloat(formData.get('amount')),
        status: formData.get('status'),
        date: formData.get('date'),
        method: formData.get('method'),
        notes: formData.get('notes')
    };

    payments.unshift(newPayment);
    
    // Add activity
    activities.unshift({
        icon: 'dollar-sign',
        title: 'Payment Added',
        description: `$${newPayment.amount.toLocaleString()} ${newPayment.status} for ${project.name}`,
        time: 'Just now'
    });

    saveToLocalStorage();
    updateDashboard();
    renderPayments();
    renderActivityTimeline();
    
    closeModal('addPaymentModal');
    e.target.reset();
    
    showNotification('Payment added successfully!', 'success');
}

// ===== CRUD Operations =====
function editProject(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    
    // For simplicity, we'll just show an alert. In a real app, you'd populate a form.
    alert('Edit functionality would open a pre-filled form. For this demo, you can delete and create a new project.');
}

function deleteProject(projectId) {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    const index = projects.findIndex(p => p.id === projectId);
    if (index !== -1) {
        const projectName = projects[index].name;
        projects.splice(index, 1);
        
        // Also delete related payments
        payments = payments.filter(p => p.projectId !== projectId);
        
        // Add activity
        activities.unshift({
            icon: 'trash',
            title: 'Project Deleted',
            description: `${projectName} removed`,
            time: 'Just now'
        });
        
        saveToLocalStorage();
        updateDashboard();
        renderProjects();
        renderProjectStatus();
        renderRecentProjects();
        renderPayments();
        renderActivityTimeline();
        
        showNotification('Project deleted successfully!', 'success');
    }
}

function editPayment(paymentId) {
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) return;
    
    alert('Edit functionality would open a pre-filled form. For this demo, you can delete and create a new payment.');
}

function deletePayment(paymentId) {
    if (!confirm('Are you sure you want to delete this payment?')) return;
    
    const index = payments.findIndex(p => p.id === paymentId);
    if (index !== -1) {
        const paymentAmount = payments[index].amount;
        payments.splice(index, 1);
        
        // Add activity
        activities.unshift({
            icon: 'trash',
            title: 'Payment Deleted',
            description: `$${paymentAmount.toLocaleString()} payment removed`,
            time: 'Just now'
        });
        
        saveToLocalStorage();
        updateDashboard();
        renderPayments();
        renderActivityTimeline();
        
        showNotification('Payment deleted successfully!', 'success');
    }
}

// ===== Utility Functions =====
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function formatStatus(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
}

function getDaysRemaining(endDate) {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
}

function showNotification(message, type = 'info') {
    // Simple notification system
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'var(--success-color)' : 'var(--primary-color)'};
        color: white;
        border-radius: 10px;
        box-shadow: var(--shadow-lg);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== Local Storage =====
function saveToLocalStorage() {
    localStorage.setItem('projects', JSON.stringify(projects));
    localStorage.setItem('payments', JSON.stringify(payments));
    localStorage.setItem('activities', JSON.stringify(activities));
}

function loadFromLocalStorage() {
    const savedProjects = localStorage.getItem('projects');
    const savedPayments = localStorage.getItem('payments');
    const savedActivities = localStorage.getItem('activities');
    
    if (savedProjects) projects = JSON.parse(savedProjects);
    if (savedPayments) payments = JSON.parse(savedPayments);
    if (savedActivities) activities = JSON.parse(savedActivities);
}

// ===== Animation Styles =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
