// WaifuBot Admin Management System - Main JavaScript File
// MongoDB-integrated administration platform

// Global state management
const AppState = {
    currentUser: null,
    currentPage: '',
    mongoConnected: false,
    characters: [],
    users: [],
    admins: [],
    pendingApprovals: [],
    currentFilter: 'all',
    isGridView: true
};

// MongoDB configuration
const MONGO_CONFIG = {
    url: "mongodb+srv://livefree09:livefree09@livefree09.469ikj1.mongodb.net/?retryWrites=true&w=majority&appName=livefree09",
    dbName: "Waifu_Chan_bot",
    collections: {
        characters: "anime_characters_lol",
        userTotals: "user_totals_lmaoooo",
        userCollection: "user_collection_lmaoooo",
        groupUserTotals: "group_user_totalsssssss",
        topGlobalGroups: "top_global_groups",
        pmUsers: "total_pm_users",
        safariUsers: "safari_users",
        safariCooldown: "safari_cooldown",
        redeemCodes: "redeem_codes",
        giftCollection: "gift_transction",
        auctionCollection: "auction_collection",
        powerUsers: "power_users_db",
        protectionStatus: "protection_collection",
        locksCollection: "locks_collection",
        veloraStore: "velora_collection",
        levelRewards: "level_rewards_collection"
    }
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadPageContent();
    initializeParticleBackground();
});

// App initialization
function initializeApp() {
    // Determine current page
    const path = window.location.pathname;
    if (path.includes('admin.html')) {
        AppState.currentPage = 'admin';
    } else if (path.includes('owner.html')) {
        AppState.currentPage = 'owner';
    } else {
        AppState.currentPage = 'index';
    }
    
    // Load mock data for demonstration
    loadMockData();
    
    // Initialize page-specific features
    switch(AppState.currentPage) {
        case 'index':
            initializeIndex();
            break;
        case 'admin':
            initializeAdmin();
            break;
        case 'owner':
            initializeOwner();
            break;
    }
}

// Load mock data for demonstration
function loadMockData() {
    // Mock characters data
    AppState.characters = [
        {
            id: 1,
            name: "Hatsune Miku",
            series: "Vocaloid",
            rarity: "legendary",
            image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/b7c0ca2f7dcc6c9fdd581a4ca3b29fb1f8e4c9d4.jpg",
            tags: ["vocaloid", "blue hair", "twintails"],
            owner: "user123",
            dateAdded: "2024-01-15",
            status: "approved"
        },
        {
            id: 2,
            name: "Asuna Yuuki",
            series: "Sword Art Online",
            rarity: "epic",
            image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/8a759aca8c38818c4a5dcf13b931e6d875d503e6.jpg",
            tags: ["sword art online", "brown hair", "knight"],
            owner: "user123",
            dateAdded: "2024-01-10",
            status: "approved"
        },
        {
            id: 3,
            name: "Rem",
            series: "Re:Zero",
            rarity: "rare",
            image: "https://kimi-web-img.moonshot.cn/img/static.vecteezy.com/b2d99ee55ad269113619b6f8bc159c0df8254755.jpg",
            tags: ["re zero", "blue hair", "maid"],
            owner: "user456",
            dateAdded: "2024-01-08",
            status: "pending"
        }
    ];
    
    // Mock users data
    AppState.users = [
        {
            id: "user123",
            username: "AnimeCollector",
            email: "collector@example.com",
            role: "user",
            characters: 156,
            uploadLimit: 10,
            joinDate: "2023-06-15",
            lastActive: "2025-01-25",
            status: "active"
        },
        {
            id: "user456",
            username: "WaifuHunter",
            email: "hunter@example.com",
            role: "user",
            characters: 89,
            uploadLimit: 10,
            joinDate: "2023-08-20",
            lastActive: "2025-01-24",
            status: "active"
        }
    ];
    
    // Mock admins data
    AppState.admins = [
        {
            id: "admin001",
            username: "SuperAdmin",
            email: "super@example.com",
            role: "super_admin",
            department: "Technical",
            mongoAccess: "admin",
            createdDate: "2023-01-01",
            lastLogin: "2025-01-25"
        },
        {
            id: "admin002",
            username: "ModeratorPro",
            email: "mod@example.com",
            role: "moderator",
            department: "Community",
            mongoAccess: "read-write",
            createdDate: "2023-03-15",
            lastLogin: "2025-01-24"
        }
    ];
    
    // Mock pending approvals
    AppState.pendingApprovals = [
        {
            id: "pending001",
            characterId: 3,
            userId: "user456",
            characterName: "Rem",
            submittedDate: "2025-01-25",
            status: "pending"
        }
    ];
}

// Setup global event listeners
function setupEventListeners() {
    // Navigation and modal controls
    document.addEventListener('click', handleGlobalClicks);
    
    // Form submissions
    document.addEventListener('submit', handleFormSubmissions);
    
    // Search functionality
    const searchInputs = document.querySelectorAll('input[type="text"], textarea');
    searchInputs.forEach(input => {
        if (input.id.includes('search') || input.id.includes('query')) {
            input.addEventListener('input', debounce(handleSearch, 300));
        }
    });
    
    // MongoDB connection
    const connectDbBtn = document.getElementById('connect-db-btn');
    if (connectDbBtn) {
        connectDbBtn.addEventListener('click', connectToMongoDB);
    }
}

// Initialize index page
function initializeIndex() {
    // Typewriter effect for hero text
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: ['WaifuBot Control', 'MongoDB Management', 'Admin Portal'],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true
        });
    }
    
    // Animate stats counters
    animateCounters();
    
    // Update MongoDB status
    updateMongoDBStatus();
}

// Initialize admin page
function initializeAdmin() {
    // Initialize charts
    initializeAdminCharts();
    
    // Populate users table
    populateUsersTable();
    
    // Initialize character approval grid
    populateCharacterApprovalGrid();
    
    // Load activity logs
    populateActivityLogs();
    
    // Update database status
    updateDatabaseStatus();
}

// Initialize owner page
function initializeOwner() {
    // Initialize owner charts
    initializeOwnerCharts();
    
    // Populate admins table
    populateAdminsTable();
    
    // Load audit logs
    populateAuditLogs();
}

// Load page-specific content
function loadPageContent() {
    // Common functionality for all pages
    updateUserInfo();
    
    // Page-specific content loading
    switch(AppState.currentPage) {
        case 'index':
            // Index content already loaded in initializeIndex
            break;
        case 'admin':
            loadAdminContent();
            break;
        case 'owner':
            loadOwnerContent();
            break;
    }
}

// MongoDB Connection Simulation
function connectToMongoDB() {
    const statusElement = document.getElementById('mongo-status');
    const dbStatusElement = document.getElementById('db-connection-status');
    const statusIndicator = document.getElementById('db-status-indicator');
    
    // Simulate connection process
    showNotification('Connecting to MongoDB...', 'info');
    
    setTimeout(() => {
        AppState.mongoConnected = true;
        
        // Update status indicators
        if (statusElement) {
            statusElement.className = 'connection-status connected';
            statusElement.innerHTML = '<div class="w-2 h-2 rounded-full bg-current"></div><span>MongoDB Connected</span>';
        }
        
        if (dbStatusElement) {
            dbStatusElement.className = 'db-status connected';
            dbStatusElement.innerHTML = '<span class="mr-2">🟢</span><span>Connected</span>';
        }
        
        if (statusIndicator) {
            statusIndicator.innerHTML = '<div class="w-3 h-3 rounded-full bg-green-400"></div><span class="text-green-400">Connected</span>';
        }
        
        showNotification('MongoDB connected successfully!', 'success');
        updateDatabaseStatus();
    }, 2000);
}

function updateMongoDBStatus() {
    // Update MongoDB status on page load
    const statusElement = document.getElementById('mongo-status');
    if (statusElement) {
        statusElement.className = 'connection-status disconnected';
        statusElement.innerHTML = '<div class="w-2 h-2 rounded-full bg-current"></div><span>MongoDB Disconnected</span>';
    }
}

function updateDatabaseStatus() {
    if (AppState.mongoConnected) {
        document.getElementById('db-response-time').textContent = '45ms';
        document.getElementById('db-uptime').textContent = '99.8%';
        document.getElementById('db-connections').textContent = '23';
        document.getElementById('db-size').textContent = '2.4 GB';
    }
}

// Login functionality
function handleAdminLogin(form) {
    const username = form.querySelector('#admin-username').value;
    const password = form.querySelector('#admin-password').value;
    const mongoKey = form.querySelector('#admin-mongo-key').value;
    
    if (username && password && mongoKey) {
        // Simulate admin authentication
        AppState.currentUser = { username, role: 'admin' };
        showNotification('Admin login successful!', 'success');
        closeAdminLogin();
        
        // Redirect to admin dashboard
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1000);
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function handleOwnerLogin(form) {
    const username = form.querySelector('#owner-username').value;
    const password = form.querySelector('#owner-password').value;
    const systemToken = form.querySelector('#owner-system-token').value;
    
    if (username && password && systemToken) {
        // Simulate owner authentication
        AppState.currentUser = { username, role: 'owner' };
        showNotification('Owner login successful!', 'success');
        closeOwnerLogin();
        
        // Redirect to owner portal
        setTimeout(() => {
            window.location.href = 'owner.html';
        }, 1000);
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

// Modal management
function openAdminLogin() {
    document.getElementById('admin-login-modal').classList.remove('hidden');
}

function closeAdminLogin() {
    document.getElementById('admin-login-modal').classList.add('hidden');
}

function openOwnerLogin() {
    document.getElementById('owner-login-modal').classList.remove('hidden');
}

function closeOwnerLogin() {
    document.getElementById('owner-login-modal').classList.add('hidden');
}

function switchToOwnerLogin() {
    closeAdminLogin();
    openOwnerLogin();
}

function switchToAdminLogin() {
    closeOwnerLogin();
    openAdminLogin();
}

// Admin creation
function handleCreateAdmin(form) {
    const username = form.querySelector('#admin-username').value;
    const email = form.querySelector('#admin-email').value;
    const password = form.querySelector('#admin-password').value;
    const role = form.querySelector('#admin-role').value;
    const department = form.querySelector('#admin-department').value;
    const mongoAccess = form.querySelector('#admin-mongo-access').value;
    
    if (username && email && password && role) {
        const newAdmin = {
            id: 'admin' + Date.now(),
            username,
            email,
            role,
            department: department || 'General',
            mongoAccess: mongoAccess || 'read-write',
            createdDate: new Date().toISOString().split('T')[0],
            lastLogin: 'Never'
        };
        
        AppState.admins.push(newAdmin);
        showNotification('Admin created successfully!', 'success');
        closeCreateAdminModal();
        populateAdminsTable();
    }
}

// Navigation handling
function handleNavigation(e) {
    e.preventDefault();
    const section = e.target.closest('.nav-item').dataset.section;
    switchSection(section);
}

function switchSection(sectionId) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    // Show corresponding section
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(`${sectionId}-section`).classList.remove('hidden');
}

// MongoDB Query Execution
function executeMongoDBQuery() {
    const queryTextarea = document.getElementById('mongodb-query');
    const resultsDiv = document.getElementById('query-results');
    const resultsCount = document.getElementById('query-results-count');
    
    if (!queryTextarea || !resultsDiv) return;
    
    const query = queryTextarea.value.trim();
    if (!query) {
        showNotification('Please enter a MongoDB query', 'error');
        return;
    }
    
    // Simulate query execution
    showNotification('Executing MongoDB query...', 'info');
    
    setTimeout(() => {
        // Mock query results
        const mockResults = [
            { _id: "507f1f77bcf86cd799439011", name: "Hatsune Miku", rarity: "legendary", owner: "user123" },
            { _id: "507f1f77bcf86cd799439012", name: "Asuna Yuuki", rarity: "epic", owner: "user123" },
            { _id: "507f1f77bcf86cd799439013", name: "Rem", rarity: "rare", owner: "user456" }
        ];
        
        resultsDiv.innerHTML = `<pre class="text-green-400">${JSON.stringify(mockResults, null, 2)}</pre>`;
        resultsCount.textContent = mockResults.length;
        
        showNotification(`Query executed successfully! ${mockResults.length} results returned.`, 'success');
    }, 1500);
}

// Character approval functions
function approveCharacter(characterId) {
    const character = AppState.characters.find(c => c.id === characterId);
    if (character) {
        character.status = 'approved';
        showNotification(`Character "${character.name}" approved successfully!`, 'success');
        populateCharacterApprovalGrid();
    }
}

function rejectCharacter(characterId) {
    const character = AppState.characters.find(c => c.id === characterId);
    if (character) {
        character.status = 'rejected';
        showNotification(`Character "${character.name}" rejected.`, 'warning');
        populateCharacterApprovalGrid();
    }
}

// Bulk operations
function bulkApproveCharacters() {
    const pendingCharacters = AppState.characters.filter(c => c.status === 'pending');
    pendingCharacters.forEach(character => {
        character.status = 'approved';
    });
    showNotification(`Approved ${pendingCharacters.length} characters in bulk!`, 'success');
    populateCharacterApprovalGrid();
}

function bulkRejectCharacters() {
    const pendingCharacters = AppState.characters.filter(c => c.status === 'pending');
    pendingCharacters.forEach(character => {
        character.status = 'rejected';
    });
    showNotification(`Rejected ${pendingCharacters.length} characters in bulk!`, 'warning');
    populateCharacterApprovalGrid();
}

// User management functions
function viewUserDetails(userId) {
    const user = AppState.users.find(u => u.id === userId);
    if (user) {
        showUserDetailsModal(user);
    }
}

function editUser(userId) {
    showNotification('Edit user functionality coming soon!', 'info');
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        AppState.users = AppState.users.filter(u => u.id !== userId);
        populateUsersTable();
        showNotification('User deleted successfully!', 'success');
    }
}

function editAdmin(adminId) {
    showNotification('Edit admin functionality coming soon!', 'info');
}

function deleteAdmin(adminId) {
    if (confirm('Are you sure you want to delete this admin?')) {
        AppState.admins = AppState.admins.filter(a => a.id !== adminId);
        populateAdminsTable();
        showNotification('Admin deleted successfully!', 'success');
    }
}

// Modal functions
function openCreateAdminModal() {
    document.getElementById('create-admin-modal').classList.remove('hidden');
}

function closeCreateAdminModal() {
    document.getElementById('create-admin-modal').classList.add('hidden');
    document.getElementById('create-admin-form').reset();
}

function closeUserModal() {
    document.getElementById('user-modal').classList.add('hidden');
}

function closeCharacterApprovalModal() {
    document.getElementById('character-approval-modal').classList.add('hidden');
}

// Data population functions
function populateUsersTable() {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    AppState.users.forEach(user => {
        const row = document.createElement('tr');
        row.className = 'table-row';
        row.innerHTML = `
            <td class="px-6 py-4 text-gray-300 font-mono">${user.id}</td>
            <td class="px-6 py-4 text-white font-medium">${user.username}</td>
            <td class="px-6 py-4 text-gray-300">${user.email}</td>
            <td class="px-6 py-4 text-blue-400">${user.characters}</td>
            <td class="px-6 py-4 text-orange-400">${user.uploadLimit}/day</td>
            <td class="px-6 py-4 text-gray-300">${user.lastActive}</td>
            <td class="px-6 py-4">
                <div class="flex space-x-2">
                    <button onclick="viewUserDetails('${user.id}')" class="text-blue-400 hover:text-blue-300 text-sm">
                        View
                    </button>
                    <button onclick="editUser('${user.id}')" class="text-green-400 hover:text-green-300 text-sm">
                        Edit
                    </button>
                    <button onclick="deleteUser('${user.id}')" class="text-red-400 hover:text-red-300 text-sm">
                        Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populateAdminsTable() {
    const tbody = document.getElementById('admins-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    AppState.admins.forEach(admin => {
        const row = document.createElement('tr');
        row.className = 'table-row';
        row.innerHTML = `
            <td class="px-6 py-4 text-gray-300 font-mono">${admin.id}</td>
            <td class="px-6 py-4 text-white font-medium">${admin.username}</td>
            <td class="px-6 py-4 text-gray-300">${admin.email}</td>
            <td class="px-6 py-4">
                <span class="px-2 py-1 rounded text-xs font-medium ${getRoleBadgeClass(admin.role)}">
                    ${admin.role.replace('_', ' ')}
                </span>
            </td>
            <td class="px-6 py-4 text-gray-300">${admin.department}</td>
            <td class="px-6 py-4 text-gray-300">${admin.createdDate}</td>
            <td class="px-6 py-4 text-gray-300">${admin.lastLogin}</td>
            <td class="px-6 py-4">
                <div class="flex space-x-2">
                    <button onclick="editAdmin('${admin.id}')" class="text-blue-400 hover:text-blue-300 text-sm">
                        Edit
                    </button>
                    <button onclick="deleteAdmin('${admin.id}')" class="text-red-400 hover:text-red-300 text-sm">
                        Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populateCharacterApprovalGrid() {
    const grid = document.getElementById('character-approval-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const filteredCharacters = AppState.currentFilter === 'all' 
        ? AppState.characters 
        : AppState.characters.filter(c => c.status === AppState.currentFilter);
    
    filteredCharacters.forEach(character => {
        const card = createCharacterApprovalCard(character);
        grid.appendChild(card);
    });
}

function createCharacterApprovalCard(character) {
    const card = document.createElement('div');
    card.className = `character-card ${character.status} rounded-xl overflow-hidden floating-animation`;
    card.dataset.characterId = character.id;
    
    card.innerHTML = `
        <img src="${character.image}" alt="${character.name}" class="w-full h-32 object-cover">
        <div class="p-4">
            <h3 class="text-white font-semibold text-lg mb-1">${character.name}</h3>
            <p class="text-gray-400 text-sm mb-2">${character.series || 'Unknown Series'}</p>
            <div class="flex items-center justify-between mb-3">
                <span class="px-2 py-1 rounded text-xs font-medium ${getRarityBadgeClass(character.rarity)}">
                    ${character.rarity.toUpperCase()}
                </span>
                <span class="px-2 py-1 rounded text-xs font-medium ${getStatusBadgeClass(character.status)}">
                    ${character.status.toUpperCase()}
                </span>
            </div>
            <div class="text-xs text-gray-400 mb-3">Owner: ${character.owner}</div>
            ${character.status === 'pending' ? `
                <div class="flex gap-2">
                    <button onclick="approveCharacter(${character.id})" class="btn-approve flex-1 py-2 rounded text-white text-xs font-medium">
                        Approve
                    </button>
                    <button onclick="rejectCharacter(${character.id})" class="btn-reject flex-1 py-2 rounded text-white text-xs font-medium">
                        Reject
                    </button>
                </div>
            ` : ''}
        </div>
    `;
    
    return card;
}

function showUserDetailsModal(user) {
    const modal = document.getElementById('user-modal');
    const content = document.getElementById('user-modal-content');
    
    if (!modal || !content) return;
    
    const userCharacters = AppState.characters.filter(c => c.owner === user.id);
    
    content.innerHTML = `
        <div class="flex items-center mb-6">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                <span class="text-white font-bold text-xl">${user.username.charAt(0).toUpperCase()}</span>
            </div>
            <div>
                <h2 class="text-2xl font-bold text-white">${user.username}</h2>
                <p class="text-gray-300">${user.email}</p>
            </div>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div class="glass-effect p-4 rounded-lg text-center">
                <div class="text-2xl font-bold text-blue-400">${user.characters}</div>
                <div class="text-gray-300 text-sm">Characters</div>
            </div>
            <div class="glass-effect p-4 rounded-lg text-center">
                <div class="text-2xl font-bold text-purple-400">${userCharacters.filter(c => c.rarity === 'legendary').length}</div>
                <div class="text-gray-300 text-sm">Legendary</div>
            </div>
            <div class="glass-effect p-4 rounded-lg text-center">
                <div class="text-2xl font-bold text-green-400">${userCharacters.filter(c => c.rarity === 'epic').length}</div>
                <div class="text-gray-300 text-sm">Epic</div>
            </div>
            <div class="glass-effect p-4 rounded-lg text-center">
                <div class="text-2xl font-bold text-orange-400">${Math.floor(Math.random() * 100)}%</div>
                <div class="text-gray-300 text-sm">Complete</div>
            </div>
        </div>
        
        <div class="mb-6">
            <h3 class="text-xl font-semibold text-white mb-4">Recent Characters</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${userCharacters.slice(0, 8).map(char => `
                    <div class="character-card rounded-lg overflow-hidden">
                        <img src="${char.image}" alt="${char.name}" class="w-full h-20 object-cover">
                        <div class="p-2">
                            <p class="text-white text-sm font-medium truncate">${char.name}</p>
                            <p class="text-gray-400 text-xs">${char.rarity}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="flex space-x-4">
            <button onclick="editUser('${user.id}')" class="btn-admin px-6 py-2 rounded-lg text-white font-medium">
                Edit User
            </button>
            <button onclick="addCharacterToUser('${user.id}')" class="glass-effect px-6 py-2 rounded-lg text-white font-medium hover:bg-white hover:bg-opacity-20">
                Add Character
            </button>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function populateActivityLogs() {
    const tbody = document.getElementById('logs-table-body');
    if (!tbody) return;
    
    const mockLogs = [
        { timestamp: '2025-01-25 14:30:15', user: 'admin001', action: 'CHARACTER_APPROVE', details: 'Approved character Rem', status: 'SUCCESS' },
        { timestamp: '2025-01-25 13:45:22', user: 'user123', action: 'CHARACTER_UPLOAD', details: 'Uploaded Hatsune Miku', status: 'PENDING' },
        { timestamp: '2025-01-25 12:15:33', user: 'admin002', action: 'USER_EDIT', details: 'Modified user permissions', status: 'SUCCESS' },
        { timestamp: '2025-01-25 11:20:45', user: 'user456', action: 'LOGIN', details: 'Successful login', status: 'SUCCESS' },
        { timestamp: '2025-01-25 10:05:12', user: 'admin001', action: 'DATABASE_BACKUP', details: 'Created system backup', status: 'SUCCESS' }
    ];
    
    tbody.innerHTML = '';
    
    mockLogs.forEach(log => {
        const row = document.createElement('tr');
        row.className = 'table-row';
        row.innerHTML = `
            <td class="px-6 py-4 text-gray-300 font-mono">${log.timestamp}</td>
            <td class="px-6 py-4 text-white font-medium">${log.user}</td>
            <td class="px-6 py-4 text-blue-400">${log.action}</td>
            <td class="px-6 py-4 text-gray-300">${log.details}</td>
            <td class="px-6 py-4">
                <span class="px-2 py-1 rounded text-xs font-medium ${log.status === 'SUCCESS' ? 'bg-green-500 text-white' : log.status === 'PENDING' ? 'bg-yellow-500 text-black' : 'bg-red-500 text-white'}">
                    ${log.status}
                </span>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populateAuditLogs() {
    const tbody = document.getElementById('audit-logs-table-body');
    if (!tbody) return;
    
    const mockAuditLogs = [
        { timestamp: '2025-01-25 14:30:15', actor: 'owner001', action: 'CREATE_ADMIN', target: 'admin004', details: 'Created new super admin', ip: '192.168.1.1', status: 'SUCCESS' },
        { timestamp: '2025-01-25 13:45:22', actor: 'admin001', action: 'USER_EDIT', target: 'user123', details: 'Modified user permissions', ip: '192.168.1.2', status: 'SUCCESS' },
        { timestamp: '2025-01-25 12:15:33', actor: 'admin002', action: 'CHARACTER_DELETE', target: 'char_456', details: 'Removed inappropriate content', ip: '192.168.1.3', status: 'SUCCESS' },
        { timestamp: '2025-01-25 11:20:45', actor: 'user123', action: 'LOGIN_ATTEMPT', target: 'user123', details: 'Successful login', ip: '192.168.1.4', status: 'SUCCESS' },
        { timestamp: '2025-01-25 10:05:12', actor: 'owner001', action: 'SYSTEM_BACKUP', target: 'database', details: 'Scheduled backup completed', ip: '192.168.1.5', status: 'SUCCESS' }
    ];
    
    tbody.innerHTML = '';
    
    mockAuditLogs.forEach(log => {
        const row = document.createElement('tr');
        row.className = 'table-row';
        row.innerHTML = `
            <td class="px-6 py-4 text-gray-300 font-mono">${log.timestamp}</td>
            <td class="px-6 py-4 text-white font-medium">${log.actor}</td>
            <td class="px-6 py-4 text-blue-400">${log.action}</td>
            <td class="px-6 py-4 text-gray-300">${log.target}</td>
            <td class="px-6 py-4 text-gray-300">${log.details}</td>
            <td class="px-6 py-4 text-gray-300 font-mono">${log.ip}</td>
            <td class="px-6 py-4">
                <span class="px-2 py-1 rounded text-xs font-medium ${log.status === 'SUCCESS' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}">
                    ${log.status}
                </span>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Chart initialization functions
function initializeAdminCharts() {
    // Upload Trends Chart
    const uploadChart = echarts.init(document.getElementById('upload-trends-chart'));
    if (uploadChart) {
        uploadChart.setOption({
            backgroundColor: 'transparent',
            textStyle: { color: '#ffffff' },
            xAxis: {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                axisLine: { lineStyle: { color: '#374151' } },
                axisLabel: { color: '#9ca3af' }
            },
            yAxis: {
                type: 'value',
                axisLine: { lineStyle: { color: '#374151' } },
                axisLabel: { color: '#9ca3af' },
                splitLine: { lineStyle: { color: '#374151' } }
            },
            series: [{
                data: [23, 45, 67, 89, 123, 156, 134],
                type: 'line',
                smooth: true,
                lineStyle: { color: '#f97316' },
                itemStyle: { color: '#f97316' },
                areaStyle: { color: 'rgba(249, 115, 22, 0.1)' }
            }]
        });
    }
    
    // User Activity Chart
    const activityChart = echarts.init(document.getElementById('user-activity-chart'));
    if (activityChart) {
        activityChart.setOption({
            backgroundColor: 'transparent',
            textStyle: { color: '#ffffff' },
            series: [{
                type: 'pie',
                radius: '70%',
                data: [
                    { value: 1048, name: 'Active Users', itemStyle: { color: '#f97316' } },
                    { value: 735, name: 'New Users', itemStyle: { color: '#ef4444' } },
                    { value: 580, name: 'Inactive Users', itemStyle: { color: '#6b7280' } }
                ],
                label: { color: '#ffffff' },
                labelLine: { lineStyle: { color: '#374151' } }
            }]
        });
    }
    
    // Performance Chart
    const performanceChart = echarts.init(document.getElementById('performance-chart'));
    if (performanceChart) {
        performanceChart.setOption({
            backgroundColor: 'transparent',
            textStyle: { color: '#ffffff' },
            xAxis: {
                type: 'category',
                data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                axisLine: { lineStyle: { color: '#374151' } },
                axisLabel: { color: '#9ca3af' }
            },
            yAxis: {
                type: 'value',
                axisLine: { lineStyle: { color: '#374151' } },
                axisLabel: { color: '#9ca3af' },
                splitLine: { lineStyle: { color: '#374151' } }
            },
            series: [{
                data: [120, 200, 150, 80, 70, 110],
                type: 'bar',
                itemStyle: { color: '#f97316' }
            }]
        });
    }
}

function initializeOwnerCharts() {
    // Admin Activity Chart
    const adminActivityChart = echarts.init(document.getElementById('admin-activity-chart'));
    if (adminActivityChart) {
        adminActivityChart.setOption({
            backgroundColor: 'transparent',
            textStyle: { color: '#ffffff' },
            xAxis: {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                axisLine: { lineStyle: { color: '#374151' } },
                axisLabel: { color: '#9ca3af' }
            },
            yAxis: {
                type: 'value',
                axisLine: { lineStyle: { color: '#374151' } },
                axisLabel: { color: '#9ca3af' },
                splitLine: { lineStyle: { color: '#374151' } }
            },
            series: [{
                data: [45, 67, 89, 123, 156, 178, 134],
                type: 'bar',
                itemStyle: { color: '#f59e0b' }
            }]
        });
    }
    
    // System Resources Chart
    const systemResourcesChart = echarts.init(document.getElementById('system-resources-chart'));
    if (systemResourcesChart) {
        systemResourcesChart.setOption({
            backgroundColor: 'transparent',
            textStyle: { color: '#ffffff' },
            series: [{
                type: 'gauge',
                radius: '80%',
                axisLine: {
                    lineStyle: {
                        width: 30,
                        color: [
                            [0.3, '#10b981'],
                            [0.7, '#f59e0b'],
                            [1, '#ef4444']
                        ]
                    }
                },
                pointer: { itemStyle: { color: '#f59e0b' } },
                axisTick: { distance: -30, length: 8, lineStyle: { color: '#fff', width: 2 } },
                splitLine: { distance: -30, length: 30, lineStyle: { color: '#fff', width: 4 } },
                axisLabel: { color: '#ffffff', distance: 40, fontSize: 12 },
                detail: { valueAnimation: true, formatter: '{value}%', color: '#ffffff' },
                data: [{ value: 70, name: 'CPU Usage' }]
            }]
        });
    }
}

// Utility functions
function getRoleBadgeClass(role) {
    switch(role) {
        case 'owner':
            return 'bg-yellow-500 text-black';
        case 'admin':
        case 'super_admin':
            return 'bg-red-500 text-white';
        case 'moderator':
            return 'bg-orange-500 text-white';
        case 'support':
            return 'bg-blue-500 text-white';
        default:
            return 'bg-gray-500 text-white';
    }
}

function getRarityBadgeClass(rarity) {
    switch(rarity) {
        case 'legendary':
            return 'bg-yellow-500 text-black';
        case 'epic':
            return 'bg-purple-500 text-white';
        case 'rare':
            return 'bg-blue-500 text-white';
        case 'uncommon':
            return 'bg-green-500 text-white';
        default:
            return 'bg-gray-500 text-white';
    }
}

function getStatusBadgeClass(status) {
    switch(status) {
        case 'approved':
            return 'bg-green-500 text-white';
        case 'pending':
            return 'bg-yellow-500 text-black';
        case 'rejected':
            return 'bg-red-500 text-white';
        default:
            return 'bg-gray-500 text-white';
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg text-white transition-all duration-300 transform translate-x-full`;
    
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-500');
            break;
        case 'error':
            notification.classList.add('bg-red-500');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-500', 'text-black');
            break;
        default:
            notification.classList.add('bg-blue-500');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function animateCounters() {
    const counters = [
        { id: 'total-users', target: 1247 },
        { id: 'total-characters', target: 8956 },
        { id: 'pending-approvals', target: 23 }
    ];
    
    counters.forEach(counter => {
        const element = document.getElementById(counter.id);
        if (element) {
            animateCounter(element, counter.target);
        }
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 20);
}

function updateUserInfo() {
    if (AppState.currentUser) {
        const userElements = document.querySelectorAll('.user-info');
        userElements.forEach(element => {
            element.textContent = `Welcome, ${AppState.currentUser.username}`;
        });
    }
}

// Global event handlers
function handleGlobalClicks(e) {
    // Navigation menu items
    if (e.target.closest('.nav-item')) {
        handleNavigation(e);
    }
    
    // Filter buttons
    if (e.target.closest('.filter-btn')) {
        handleFilterClick(e);
    }
    
    // Character cards
    if (e.target.closest('.character-card')) {
        handleCharacterClick(e);
    }
    
    // Modal close buttons
    if (e.target.closest('[onclick*="close"]')) {
        handleModalClose(e);
    }
}

function handleFormSubmissions(e) {
    const form = e.target;
    
    if (form.id === 'admin-login-form') {
        e.preventDefault();
        handleAdminLogin(form);
    } else if (form.id === 'owner-login-form') {
        e.preventDefault();
        handleOwnerLogin(form);
    } else if (form.id === 'create-admin-form') {
        e.preventDefault();
        handleCreateAdmin(form);
    }
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const searchType = e.target.id;
    
    switch(searchType) {
        case 'user-search':
            searchUsers(query);
            break;
        case 'character-approval-search':
            searchCharacters(query);
            break;
        case 'mongodb-query':
            // Don't execute on input, wait for execute button
            break;
    }
}

function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    AppState.currentFilter = filter;
    
    // Update active filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-orange-500');
        btn.classList.add('hover:bg-white', 'hover:bg-opacity-20');
    });
    e.target.classList.add('active', 'bg-orange-500');
    e.target.classList.remove('hover:bg-white', 'hover:bg-opacity-20');
    
    // Apply filter
    populateCharacterApprovalGrid();
}

function handleCharacterClick(e) {
    const characterCard = e.target.closest('.character-card');
    const characterId = parseInt(characterCard.dataset.characterId);
    const character = AppState.characters.find(c => c.id === characterId);
    
    if (character && AppState.currentPage === 'admin') {
        showCharacterApprovalModal(character);
    }
}

function showCharacterApprovalModal(character) {
    const modal = document.getElementById('character-approval-modal');
    const content = document.getElementById('character-approval-content');
    
    if (!modal || !content) return;
    
    content.innerHTML = `
        <div class="flex flex-col md:flex-row gap-6">
            <div class="md:w-1/2">
                <img src="${character.image}" alt="${character.name}" class="w-full rounded-lg">
            </div>
            <div class="md:w-1/2">
                <h2 class="text-3xl font-bold text-white mb-2">${character.name}</h2>
                <p class="text-gray-300 text-lg mb-4">${character.series || 'Unknown Series'}</p>
                
                <div class="space-y-4">
                    <div>
                        <span class="px-3 py-1 rounded text-sm font-medium ${getRarityBadgeClass(character.rarity)}">
                            ${character.rarity.toUpperCase()}
                        </span>
                    </div>
                    
                    <div>
                        <h3 class="text-white font-semibold mb-2">Status</h3>
                        <span class="px-3 py-1 rounded text-sm font-medium ${getStatusBadgeClass(character.status)}">
                            ${character.status.toUpperCase()}
                        </span>
                    </div>
                    
                    <div>
                        <h3 class="text-white font-semibold mb-2">Owner</h3>
                        <p class="text-gray-300">${character.owner}</p>
                    </div>
                    
                    <div>
                        <h3 class="text-white font-semibold mb-2">Submitted</h3>
                        <p class="text-gray-300">${character.dateAdded}</p>
                    </div>
                </div>
                
                ${character.status === 'pending' ? `
                    <div class="mt-6 flex space-x-4">
                        <button onclick="approveCharacter(${character.id})" class="btn-approve px-6 py-2 rounded-lg text-white font-medium">
                            Approve Character
                        </button>
                        <button onclick="rejectCharacter(${character.id})" class="btn-reject px-6 py-2 rounded-lg text-white font-medium">
                            Reject Character
                        </button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function handleModalClose(e) {
    // Handle modal close events
    if (e.target.getAttribute('onclick')?.includes('close')) {
        const modalId = e.target.getAttribute('onclick').match(/close(\w+)/)?.[1];
        if (modalId) {
            const modal = document.getElementById(modalId.toLowerCase() + '-modal');
            if (modal) {
                modal.classList.add('hidden');
            }
        }
    }
}

// Particle background initialization
function initializeParticleBackground() {
    const particleBg = document.getElementById('particle-bg');
    if (!particleBg) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(59, 130, 246, 0.5);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${5 + Math.random() * 10}s infinite linear;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleBg.appendChild(particle);
    }
}

// Search functions
function searchUsers(query) {
    const filteredUsers = AppState.users.filter(user => 
        user.username.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.id.toLowerCase().includes(query)
    );
    
    // Update UI with filtered results
    console.log(`Found ${filteredUsers.length} users matching "${query}"`);
}

function searchCharacters(query) {
    const filteredCharacters = AppState.characters.filter(character => 
        character.name.toLowerCase().includes(query) ||
        character.series.toLowerCase().includes(query) ||
        character.owner.toLowerCase().includes(query)
    );
    
    // Update UI with filtered results
    console.log(`Found ${filteredCharacters.length} characters matching "${query}"`);
}

// Load page content functions
function loadAdminContent() {
    // Additional admin-specific content loading
    updatePendingApprovalsCount();
}

function loadOwnerContent() {
    // Additional owner-specific content loading
    updateSystemMetrics();
}

function updatePendingApprovalsCount() {
    const count = AppState.characters.filter(c => c.status === 'pending').length;
    const element = document.getElementById('pending-approvals-count');
    if (element) {
        element.textContent = count;
    }
}

function updateSystemMetrics() {
    // Update system-wide metrics for owner view
    const metrics = {
        totalAdmins: AppState.admins.length,
        activeSessions: 127,
        databaseSize: '2.4 GB',
        apiUptime: '99.95%'
    };
    
    Object.entries(metrics).forEach(([key, value]) => {
        const element = document.getElementById(key.replace(/([A-Z])/g, '-$1').toLowerCase());
        if (element) {
            element.textContent = value;
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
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
        
        .fade-in-up {
            animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .slide-in-right {
            animation: slideInRight 0.6s ease-out;
        }
    `;
    document.head.appendChild(style);
    
    // Add fade-in animation to main content
    const mainContent = document.querySelector('main, .flex-1, .max-w-7xl');
    if (mainContent) {
        mainContent.classList.add('fade-in-up');
    }
});

// Export functions for global access
window.openAdminLogin = openAdminLogin;
window.closeAdminLogin = closeAdminLogin;
window.openOwnerLogin = openOwnerLogin;
window.closeOwnerLogin = closeOwnerLogin;
window.switchToOwnerLogin = switchToOwnerLogin;
window.switchToAdminLogin = switchToAdminLogin;
window.closeUserModal = closeUserModal;
window.closeCharacterApprovalModal = closeCharacterApprovalModal;
window.viewUserDetails = viewUserDetails;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.editAdmin = editAdmin;
window.deleteAdmin = deleteAdmin;
window.approveCharacter = approveCharacter;
window.rejectCharacter = rejectCharacter;
window.bulkApproveCharacters = bulkApproveCharacters;
window.bulkRejectCharacters = bulkRejectCharacters;
window.executeMongoDBQuery = executeMongoDBQuery;
window.openCreateAdminModal = openCreateAdminModal;
window.closeCreateAdminModal = closeCreateAdminModal;
window.connectToMongoDB = connectToMongoDB;