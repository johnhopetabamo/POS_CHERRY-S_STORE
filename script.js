// ==========================================
// DATABASE & CONFIG
// ==========================================

const BRANCHES = {
    'B001': { name: 'Main Branch - Manila', address: '123 Rizal Ave, Manila' },
    'B002': { name: 'Branch 2 - Quezon City', address: '456 QC Blvd, Quezon City' },
    'B003': { name: 'Branch 3 - Makati', address: '789 Ayala Ave, Makati' }
};

const USERS = {
    'admin': { password: 'admin123', name: 'System', role: 'admin', branch: 'B001', baseRate: 650 },
    'manager_qc': { password: 'mgr123', name: 'Juan Dela Cruz', role: 'manager', branch: 'B002', baseRate: 520 },
    'manager_makati': { password: 'mgr456', name: 'Anna Reyes', role: 'manager', branch: 'B003', baseRate: 550 },
    'cashier_qc1': { password: 'csh001', name: 'Maria Santos', role: 'cashier', branch: 'B002', baseRate: 420 },
    'cashier_qc2': { password: 'csh002', name: 'Pedro Garcia', role: 'cashier', branch: 'B002', baseRate: 400 },
    'cashier_makati1': { password: 'csh003', name: 'Lisa Tan', role: 'cashier', branch: 'B003', baseRate: 450 },
    'cashier_makati2': { password: 'csh004', name: 'Roberto Cruz', role: 'cashier', branch: 'B003', baseRate: 430 },
    'cashier_main1': { password: 'csh005', name: 'Jose Rizal', role: 'cashier', branch: 'B001', baseRate: 480 },
    'cashier_main2': { password: 'csh006', name: 'Elena Diaz', role: 'cashier', branch: 'B001', baseRate: 460 }
};

// EXPANDED PRODUCT CATALOG
const PRODUCT_TEMPLATES = [
    { category: 'candies', unit: 'pc', priceRange: [1, 15], margin: [0.15, 0.35] },
    { category: 'rice', unit: 'kg', priceRange: [40, 65], margin: [0.08, 0.15] },
    { category: 'charcoal', unit: 'pc', priceRange: [5, 20], margin: [0.20, 0.40] },
    { category: 'water', unit: 'gal', priceRange: [25, 40], margin: [0.10, 0.20] },
    { category: 'cigarette', unit: 'stick', priceRange: [5, 12], margin: [0.05, 0.10] },
    { category: 'condiments', unit: 'sachet', priceRange: [3, 15], margin: [0.25, 0.50] },
    { category: 'perishables', unit: 'pc', priceRange: [20, 120], margin: [0.20, 0.40] },
    { category: 'snacks', unit: 'pc', priceRange: [10, 50], margin: [0.20, 0.35] },
    { category: 'beverages', unit: 'bottle', priceRange: [15, 80], margin: [0.15, 0.30] },
    { category: 'household', unit: 'pc', priceRange: [25, 200], margin: [0.15, 0.25] }
];

const PRODUCT_NAMES = {
    candies: ['Choc-Nut', 'Hany', 'White Rabbit', 'Viva', 'Flat Tops', 'Haw Flakes', 'Mentos', 'Starr', 'Potchi', 'Nips', 'Choc-O', 'Frutos', 'Maxx'],
    rice: ['Jasmine Rice', '7-Tonner Rice', 'Corn Rice', 'Brown Rice', 'Sticky Rice', 'Basmati', 'Sinandomeng', 'Milagrosa', 'Dinorado', 'Wag-Wag'],
    charcoal: ['Charcoal Briq. (S)', 'Charcoal Briq. (M)', 'Charcoal Briq. (L)', 'Premium Charcoal', 'Coconut Charcoal', 'Hardwood Charcoal'],
    water: ['Mineral Water (5gal)', 'Purified Water (5gal)', 'Alkaline Water', 'Distilled Water', 'Spring Water', 'Fluoride Water'],
    cigarette: ['Marlboro Red', 'Marlboro Gold', 'Fortune Red', 'Fortune Menthol', 'Mighty', 'Champion', 'Hope', 'More', 'L&M', 'Winston'],
    condiments: ['Soy Sauce (sachet)', 'Vinegar (sachet)', 'Cooking Oil (sachet)', 'Fish Sauce', 'Oyster Sauce', 'Ketchup', 'Hot Sauce', 'BBQ Sauce'],
    perishables: ['Fresh Milk 1L', 'Fresh Milk 500ml', 'White Bread', 'Wheat Bread', 'Hotdog Bun', 'Cake Slice', 'Yogurt', 'Cheese', 'Butter', 'Cream'],
    snacks: ['Potato Chips', 'Tortilla Chips', 'Popcorn', 'Pretzels', 'Nuts Mix', 'Biscuits', 'Crackers', 'Cup Noodles', 'Candy Bar', 'Gummy Bears'],
    beverages: ['Coke 1.5L', 'Sprite 1.5L', 'Royal 1.5L', 'Pepsi 1.5L', '7Up 1.5L', 'Mountain Dew', 'Iced Tea', 'Juice Box', 'Energy Drink', 'Sports Drink'],
    household: ['Dishwashing Liquid', 'Laundry Bar', 'Fabric Conditioner', 'All-Purpose Cleaner', 'Bleach', 'Trash Bag', 'Aluminum Foil', 'Plastic Wrap', 'Sponge', 'Broom']
};

// GENERATE MASSIVE INVENTORY WITH BUYING/SELLING PRICES
function generateInventory(branchId) {
    const inventory = [];
    let idCounter = 1;
    
    PRODUCT_TEMPLATES.forEach(template => {
        const names = PRODUCT_NAMES[template.category];
        const count = Math.floor(Math.random() * 5) + 3;
        
        for (let i = 0; i < Math.min(count, names.length); i++) {
            const baseSelling = template.priceRange[0] + Math.random() * (template.priceRange[1] - template.priceRange[0]);
            const sellingPrice = Math.round(baseSelling * 100) / 100;
            const marginRange = template.margin;
            const targetMargin = marginRange[0] + Math.random() * (marginRange[1] - marginRange[0]);
            const buyingPrice = Math.round((sellingPrice / (1 + targetMargin)) * 100) / 100;
            const stock = Math.floor(Math.random() * 200) + 10;
            const reorderPoint = Math.floor(Math.random() * 30) + 5;
            const originalStock = stock + Math.floor(Math.random() * 100) + 20;
            const daysOffset = Math.floor(Math.random() * 180) - 45;
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + daysOffset);
            const batchBuyingTotal = Math.round(buyingPrice * originalStock * 100) / 100;
            const batchSellingTotal = Math.round(sellingPrice * originalStock * 100) / 100;
            const batchRevenue = Math.round((batchSellingTotal - batchBuyingTotal) * 100) / 100;
            
            inventory.push({
                id: `${branchId}-${String(idCounter).padStart(3, '0')}`,
                name: names[i],
                buyingPrice: buyingPrice,
                sellingPrice: sellingPrice,
                revenuePerUnit: Math.round((sellingPrice - buyingPrice) * 100) / 100,
                marginPercent: Math.round(targetMargin * 1000) / 10,
                stock: stock,
                originalStock: originalStock,
                reorderPoint: reorderPoint,
                category: template.category,
                unit: template.unit,
                batch: `B${branchId.slice(-1)}-${2024}-${String(Math.floor(Math.random() * 99) + 1).padStart(2, '0')}`,
                expiry: expiryDate.toISOString().split('T')[0],
                batchBuyingTotal: batchBuyingTotal,
                batchSellingTotal: batchSellingTotal,
                batchRevenue: batchRevenue,
                soldToDate: originalStock - stock,
                branch: branchId
            });
            
            idCounter++;
        }
    });
    
    return inventory;
}

// Initialize branch inventories
const BRANCH_INVENTORY = {
    'B001': generateInventory('B001'),
    'B002': generateInventory('B002'),
    'B003': generateInventory('B003')
};

// Transaction storage
const BRANCH_TRANSACTIONS = {
    'B001': [],
    'B002': [],
    'B003': []
};

// Stock movement log
const STOCK_MOVEMENTS = [];

const PAYROLL_RECORDS = [];
const MESSAGES = [];
const ONLINE_USERS = new Set();
let currentReportPeriod = 'today';
let currentPLPeriod = 'today';
let currentCashflowPeriod = 'today';
let currentBIRPeriod = 'today';
let messageInterval = null;

// ==========================================
// FLOOD DATA GENERATOR (3 MONTHS BACK)
// ==========================================

function floodHistoricalData() {
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setDate(threeMonthsAgo.getDate() - 90);
    
    const userList = Object.keys(USERS);
    const paymentMethods = ['Cash', 'E-Wallet', 'E-Wallet', 'Cash', 'Cash'];
    
    Object.keys(BRANCHES).forEach(branchId => {
        const txCount = 800 + Math.floor(Math.random() * 400);
        
        for (let i = 0; i < txCount; i++) {
            const randomDate = new Date(threeMonthsAgo.getTime() + Math.random() * (Date.now() - threeMonthsAgo.getTime()));
            const randomUser = userList[Math.floor(Math.random() * userList.length)];
            const userData = USERS[randomUser];
            
            if (userData.branch !== branchId && Math.random() > 0.1) continue;
            
            const itemCount = Math.floor(Math.random() * 6) + 1;
            const items = [];
            const branchInv = BRANCH_INVENTORY[branchId];
            
            let total = 0;
            for (let j = 0; j < itemCount; j++) {
                const randomItem = branchInv[Math.floor(Math.random() * branchInv.length)];
                const qty = Math.floor(Math.random() * 4) + 1;
                const itemTotal = randomItem.sellingPrice * qty;
                total += itemTotal;
                
                items.push({
                    name: randomItem.name,
                    productId: randomItem.id,
                    quantity: qty,
                    price: randomItem.sellingPrice,
                    buyingPrice: randomItem.buyingPrice,
                    total: itemTotal
                });
            }
            
            const tax = total * 0.12;
            const finalTotal = total + tax;
            const method = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
            const tendered = method === 'Cash' ? finalTotal + Math.floor(Math.random() * 200) + 10 : finalTotal;
            const change = tendered - finalTotal;
            
            BRANCH_TRANSACTIONS[branchId].push({
                id: `TXN-${branchId}-${Date.now().toString(36)}-${i}`,
                items: items,
                total: finalTotal,
                subtotal: total,
                tax: tax,
                method: method,
                tendered: tendered,
                change: Math.max(0, change),
                cashier: userData.name,
                username: randomUser,
                branch: branchId,
                shift: `${branchId}-${randomDate.toISOString().split('T')[0]}`,
                time: randomDate,
                status: Math.random() > 0.97 ? 'Refunded' : 'Completed'
            });
        }
    });
    
    Object.keys(BRANCHES).forEach(branchId => {
        const voidCount = Math.floor(BRANCH_TRANSACTIONS[branchId].length * 0.03);
        for (let i = 0; i < voidCount; i++) {
            const randomTx = BRANCH_TRANSACTIONS[branchId][Math.floor(Math.random() * BRANCH_TRANSACTIONS[branchId].length)];
            const voidDate = new Date(randomTx.time.getTime() + Math.random() * 3600000);
            PAYROLL_RECORDS.push({
                type: 'void',
                originalTx: randomTx.id,
                items: randomTx.items,
                amount: randomTx.total,
                voidedBy: randomTx.cashier,
                voidedAt: voidDate,
                branch: branchId,
                reason: ['Customer changed mind', 'Wrong item scanned', 'Price dispute', 'Duplicate entry', 'Item damaged'][Math.floor(Math.random() * 5)]
            });
        }
    });
    
    userList.forEach(username => {
        const user = USERS[username];
        for (let day = 0; day < 90; day++) {
            if (Math.random() > 0.82) continue;
            const logDate = new Date(threeMonthsAgo);
            logDate.setDate(logDate.getDate() + day);
            const timeIn = new Date(logDate);
            timeIn.setHours(7 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));
            const timeOut = new Date(logDate);
            timeOut.setHours(16 + Math.floor(Math.random() * 5), Math.floor(Math.random() * 60));
            
            PAYROLL_RECORDS.push({
                username: username,
                type: 'in',
                timestamp: timeIn,
                branch: user.branch
            });
            PAYROLL_RECORDS.push({
                username: username,
                type: 'out',
                timestamp: timeOut,
                branch: user.branch
            });
        }
    });
    
    const messageTexts = [
        'Hey team, how are sales today?', 'Need restock on rice ASAP!', 
        'Customer asking for discount, approved?', 'Printer jammed, need help!',
        'Shift change in 30 mins', 'Lunch break now', 'Back from break',
        'New promo starts tomorrow', 'Inventory check needed', 
        'System running slow?', 'Great job today team!', 'Any voids today?',
        'Cash drawer balancing...', 'E-wallet down?', 'All good here!',
        'Need to leave early today', 'Overtime approved', 'Thanks everyone!',
        'Rice delivery arrived', 'Check the expiry dates', 'Milk spoiled, removed'
    ];
    
    for (let i = 0; i < 200; i++) {
        const randomDate = new Date(threeMonthsAgo.getTime() + Math.random() * (Date.now() - threeMonthsAgo.getTime()));
        const randomSender = userList[Math.floor(Math.random() * userList.length)];
        const senderData = USERS[randomSender];
        
        MESSAGES.push({
            id: i + 1,
            sender: randomSender,
            senderName: senderData.name,
            branch: senderData.branch,
            text: messageTexts[Math.floor(Math.random() * messageTexts.length)],
            timestamp: randomDate,
            readBy: userList.filter(() => Math.random() > 0.3)
        });
    }
    
    MESSAGES.sort((a, b) => a.timestamp - b.timestamp);
}

// ==========================================
// STATE
// ==========================================

let currentUser = null;
let currentBranch = null;
let cart = [];
let voidedHistory = [];
let voidMode = false;
let currentTotal = 0;
let loginTime = null;
let currentLogFilter = 'all';
let unreadMessages = 0;
let clockInterval = null;
let taxEnabled = true; // Tax toggle state

// ==========================================
// AUTHENTICATION
// ==========================================

function attemptLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    const user = USERS[username];
    
    if (user && user.password === password) {
        currentUser = { username, ...user };
        currentBranch = user.branch;
        loginTime = new Date();
        
        recordTimeLog(username, 'in');
        ONLINE_USERS.add(username);
        
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-app').style.display = 'flex';
        
        initializeApp();
        showToast(`Welcome, ${user.name}!`, 'success');
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
}

function logout() {
    if (currentUser) {
        recordTimeLog(currentUser.username, 'out');
        ONLINE_USERS.delete(currentUser.username);
    }
    
    currentUser = null;
    currentBranch = null;
    cart = [];
    loginTime = null;
    
    if (messageInterval) {
        clearInterval(messageInterval);
        messageInterval = null;
    }
    if (clockInterval) {
        clearInterval(clockInterval);
        clockInterval = null;
    }
    
    document.getElementById('main-app').style.display = 'none';
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('login-error').style.display = 'none';
}

function recordTimeLog(username, type) {
    PAYROLL_RECORDS.push({
        username,
        type,
        timestamp: new Date(),
        branch: USERS[username].branch
    });
}

// ==========================================
// APP INITIALIZATION
// ==========================================

function initializeApp() {
    document.getElementById('header-username').textContent = currentUser.name;
    document.getElementById('header-role').textContent = currentUser.role;
    document.getElementById('header-role').className = `role-badge role-${currentUser.role}`;
    
    const branchInfo = BRANCHES[currentBranch];
    document.getElementById('branch-name').textContent = branchInfo.name;
    document.getElementById('branch-badge').textContent = currentBranch;

    updateButtonAccess();
    updateDate();
    startClock();
    renderProducts();
    updateCartDisplay();
    checkInventory();
    setupAutocomplete();
    updateUnreadBadge();
    
    // Initialize tax toggle
    taxEnabled = true;
    updateTaxToggleUI();
    
    // Setup mobile cart toggle
    setupMobileCart();
    
    // Setup window resize handler
    window.addEventListener('resize', handleResize);
}

function setupMobileCart() {
    const leftPanel = document.querySelector('.left-panel');
    if (leftPanel && window.innerWidth <= 1024) {
        leftPanel.addEventListener('click', function(e) {
            if (e.target === this || e.target.closest('.cart-header')) {
                this.classList.toggle('expanded');
            }
        });
    }
}

function handleResize() {
    // Re-render products on resize for responsive grid
    renderProducts();
}

function updateButtonAccess() {
    const isAdmin = currentUser.role === 'admin';
    
    // Admin only buttons - Row 3 (inventory, productlist, profitloss, payroll, bir)
    const adminOnlyButtons = ['btn-inventory', 'btn-product-list', 'btn-profit-loss', 'btn-payroll', 'btn-bir'];
    adminOnlyButtons.forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (btn) {
            if (!isAdmin) {
                btn.disabled = true;
                btn.title = 'Admin access only';
            } else {
                btn.disabled = false;
                btn.title = '';
            }
        }
    });

    // Manager/Admin buttons - Row 2
    const isManager = currentUser.role === 'manager';
    const managerButtons = ['btn-reports', 'btn-cashflow', 'btn-daily-sold', 'btn-logs'];
    managerButtons.forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (btn) {
            if (!isAdmin && !isManager) {
                btn.disabled = true;
                btn.title = 'Admin/Manager access only';
            } else {
                btn.disabled = false;
                btn.title = '';
            }
        }
    });
}

function checkAuthAndOpen(modalType) {
    const isAdmin = currentUser.role === 'admin';
    const isManager = currentUser.role === 'manager';
    
    // Admin only
    const adminOnly = ['inventory', 'productList', 'profitLoss', 'payroll', 'bir'];
    if (adminOnly.includes(modalType) && !isAdmin) {
        showToast('Access Denied: Admin only', 'error');
        return;
    }
    
    // Manager and Admin
    const managerAllowed = ['reports', 'cashflow', 'dailySold', 'logs'];
    if (managerAllowed.includes(modalType) && !isAdmin && !isManager) {
        showToast('Access Denied: Admin/Manager only', 'error');
        return;
    }

    if (modalType === 'inventory') openInventoryModal();
    else if (modalType === 'reports') openReportsModal();
    else if (modalType === 'payroll') openPayrollModal();
    else if (modalType === 'productList') openProductListModal();
    else if (modalType === 'profitLoss') openProfitLossModal();
    else if (modalType === 'dailySold') openDailySoldModal();
    else if (modalType === 'cashflow') openCashflowModal();
    else if (modalType === 'logs') openTransactionLog();
}

// ==========================================
// TAX TOGGLE FUNCTIONS
// ==========================================

function toggleTax() {
    taxEnabled = !taxEnabled;
    updateTaxToggleUI();
    calculateTotals();
    showToast(taxEnabled ? 'Tax calculation enabled (12%)' : 'Tax calculation disabled', 'info');
}

function updateTaxToggleUI() {
    const toggle = document.getElementById('tax-toggle');
    if (taxEnabled) {
        toggle.classList.add('active');
        document.getElementById('tax-row').style.display = 'flex';
    } else {
        toggle.classList.remove('active');
        document.getElementById('tax-row').style.display = 'none';
    }
}

// ==========================================
// CASH IN/OUT FUNCTIONS
// ==========================================

function openCashInOutModal() {
    document.getElementById('cash-in-out-modal').classList.add('active');
    // Reset fields
    document.getElementById('cio-provider').value = 'gcash_cashin';
    document.getElementById('cio-amount').value = '';
    document.getElementById('cio-fee').value = '';
    document.getElementById('cio-ref').value = '';
    calculateCashInOutTotal();
}

function calculateCashInOutTotal() {
    const amount = parseFloat(document.getElementById('cio-amount').value) || 0;
    const fee = parseFloat(document.getElementById('cio-fee').value) || 0;
    const type = document.getElementById('cio-provider').value;
    
    let total = 0;
    
    // Logic: 
    // Cash-in: User gives cash to receive e-wallet balance. Total = Amount + Fee (cost to user)
    // Cash-out: User receives cash from e-wallet. Total = Amount - Fee (deducted from received)
    if (type.includes('cashin')) {
        total = amount + fee;
    } else {
        total = amount - fee;
    }
    
    document.getElementById('cio-total').textContent = total.toFixed(2);
}

function confirmCashInOut() {
    const providerSelect = document.getElementById('cio-provider');
    const type = providerSelect.value;
    const provider = providerSelect.options[providerSelect.selectedIndex].text;
    const amount = parseFloat(document.getElementById('cio-amount').value);
    const fee = parseFloat(document.getElementById('cio-fee').value) || 0;
    const refNumber = document.getElementById('cio-ref').value.trim();
    
    if (!amount || amount <= 0) {
        showToast('Please enter a valid amount', 'error');
        return;
    }
    
    if (!refNumber) {
        showToast('Reference Number is required', 'error');
        return;
    }
    
    // Log the transaction
    const total = parseFloat(document.getElementById('cio-total').textContent);
    
    BRANCH_TRANSACTIONS[currentBranch].push({
        id: `TXN-${currentBranch}-${Date.now().toString(36)}`,
        items: [{ name: `${provider} - Ref: ${refNumber}`, quantity: 1, price: amount, total: amount }],
        total: total,
        subtotal: amount,
        tax: 0,
        method: 'E-Wallet',
        tendered: type.includes('cashin') ? total : amount,
        change: type.includes('cashout') ? total : 0,
        cashier: currentUser.name,
        username: currentUser.username,
        branch: currentBranch,
        shift: `${currentBranch}-${new Date().toISOString().split('T')[0]}`,
        time: new Date(),
        status: 'Completed',
        isCashInOut: true,
        details: {
            provider: provider,
            type: type.includes('cashin') ? 'Cash-in' : 'Cash-out',
            fee: fee,
            refNumber: refNumber
        }
    });
    
    closeModal('cash-in-out-modal');
    showToast(`${provider} transaction completed!`, 'success');
}

// ==========================================
// BIR FUNCTIONS
// ==========================================

function openBIRModal() {
    const isAdmin = currentUser.role === 'admin';
    if (!isAdmin) {
        showToast('Access Denied: Admin only', 'error');
        return;
    }
    
    const select = document.getElementById('bir-branch');
    select.innerHTML = Object.entries(BRANCHES).map(([id, info]) => 
        `<option value="${id}" ${id === currentBranch ? 'selected' : ''}>${info.name}</option>`
    ).join('');
    
    currentBIRPeriod = 'today';
    updateBIRPeriodButtons();
    loadBIRData();
    document.getElementById('bir-modal').classList.add('active');
}

function setBIRPeriod(period) {
    currentBIRPeriod = period;
    updateBIRPeriodButtons();
    loadBIRData();
}

function updateBIRPeriodButtons() {
    const periodMap = {
        'today': 'today',
        'weekly': 'week',
        'monthly': 'month',
        'yearly': 'year'
    };
    
    document.querySelectorAll('#bir-modal .period-btn').forEach(btn => {
        btn.classList.remove('active');
        const btnText = btn.textContent.toLowerCase();
        const targetText = periodMap[currentBIRPeriod];
        if (btnText.includes(targetText)) {
            btn.classList.add('active');
        }
    });
}

function loadBIRData() {
    const branchId = document.getElementById('bir-branch').value;
    const transactions = BRANCH_TRANSACTIONS[branchId] || [];
    
    let cutoffDate = new Date();
    switch(currentBIRPeriod) {
        case 'today': cutoffDate.setHours(0, 0, 0, 0); break;
        case 'weekly': cutoffDate.setDate(cutoffDate.getDate() - 7); break;
        case 'monthly': cutoffDate.setMonth(cutoffDate.getMonth() - 1); break;
        case 'yearly': cutoffDate.setFullYear(cutoffDate.getFullYear() - 1); break;
    }
    
    const filtered = transactions.filter(t => new Date(t.time) >= cutoffDate && t.status === 'Completed');
    
    let grossSales = 0;
    let vatAmount = 0;
    let netSales = 0;
    
    filtered.forEach(t => {
        grossSales += t.total;
        vatAmount += t.tax;
        netSales += t.subtotal;
    });
    
    const vatableSales = netSales;
    
    document.getElementById('bir-gross').textContent = '?' + grossSales.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('bir-vatable').textContent = '?' + vatableSales.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('bir-vat').textContent = '?' + vatAmount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('bir-net').textContent = '?' + netSales.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('bir-zero').textContent = '?0.00';
    document.getElementById('bir-exempt').textContent = '?0.00';
    document.getElementById('bir-count').textContent = filtered.length;
    
    const tbody = document.getElementById('bir-body');
    tbody.innerHTML = filtered.slice(0, 50).map(t => `
        <tr>
            <td>${new Date(t.time).toLocaleDateString()}</td>
            <td>${t.id.slice(-8)}</td>
            <td>Walk-in Customer</td>
            <td>?${t.total.toFixed(2)}</td>
            <td>?${t.tax.toFixed(2)}</td>
            <td>?${t.subtotal.toFixed(2)}</td>
        </tr>
    `).join('');
}

// ==========================================
// CORE POS FUNCTIONS
// ==========================================

function getInventory() {
    return BRANCH_INVENTORY[currentBranch] || [];
}

function renderProducts(filter = null) {
    const grid = document.getElementById('products-grid');
    const inventory = getInventory();
    const items = filter ? inventory.filter(p => p.category === filter) : inventory;
    
    grid.innerHTML = items.map(p => {
        const isLow = p.stock <= p.reorderPoint;
        const isExpired = new Date(p.expiry) < new Date();
        const isNearExpiry = !isExpired && (new Date(p.expiry) - new Date()) < (7 * 24 * 60 * 60 * 1000);
        
        let statusClass = '';
        if (isExpired) statusClass = 'critical-stock';
        else if (isNearExpiry || isLow) statusClass = 'critical-stock';
        
        return `
            <div class="product-card ${statusClass}" onclick="addToCartById('${p.id}')">
                <div class="product-name">${p.name}</div>
                <div class="product-price">?${p.sellingPrice.toFixed(2)}</div>
                <div class="product-stock">
                    Stock: ${p.stock} ${isExpired ? '?? EXPIRED' : isNearExpiry ? '? Expires Soon' : ''}
                </div>
            </div>
        `;
    }).join('');
}

function filterCategory(cat) {
    renderProducts(cat);
    showToast(cat ? `Filtered: ${cat}` : 'Showing all products', 'info');
}

function addToCartById(id) {
    const inventory = getInventory();
    const product = inventory.find(p => p.id === id);
    if (product) addToCart(product);
}

function addToCart(product) {
    if (product.stock <= 0) { showToast('Out of Stock!', 'error'); return; }

    product.stock--;
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1, addedAt: new Date() });
    }
    
    renderProducts();
    updateCartDisplay();
    showToast(`Added ${product.name}`, 'success');
    checkInventory();
}

function updateCartDisplay() {
    const container = document.getElementById('cart-items');
    const inventory = getInventory();
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div style="padding: 40px; text-align: center; color: var(--text-muted);">
                <div style="font-size: 48px; margin-bottom: 16px; opacity: 0.3;">??</div>
                <div>Cart is empty</div>
            </div>`;
    } else {
        container.innerHTML = cart.map((item, index) => {
            const currentStock = inventory.find(p => p.id === item.id)?.stock || 0;
            const isLow = currentStock <= 5;
            return `
            <div class="cart-item ${voidMode ? 'void-mode' : ''}" onclick="handleCartClick(${index})">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <div class="item-meta">?${item.sellingPrice.toFixed(2)} / ${item.unit}</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-weight: bold;">x${item.quantity}</div>
                </div>
                <div style="text-align: right; font-weight: bold;">
                    ?${(item.sellingPrice * item.quantity).toFixed(2)}
                </div>
                <div class="item-stock-tag ${isLow ? 'low' : ''}">
                    Stock: ${currentStock}
                </div>
            </div>
        `}).join('');
    }
    calculateTotals();
}

function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.sellingPrice * item.quantity), 0);
    let tax = 0;
    let total = subtotal;
    
    if (taxEnabled) {
        tax = subtotal * 0.12;
        total = subtotal + tax;
    }
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
    document.getElementById('item-count').textContent = `${cart.length} items`;
    currentTotal = total;
}

function handleCartClick(index) {
    if (voidMode) {
        const item = cart[index];
        const inventory = getInventory();
        const product = inventory.find(p => p.id === item.id);
        if (product) product.stock += item.quantity;
        
        cart.splice(index, 1);
        renderProducts();
        updateCartDisplay();
        showToast('Item removed', 'warning');
        if (cart.length === 0) toggleVoidMode();
    }
}

function toggleVoidMode() {
    if (cart.length === 0 && !voidMode) { showToast('Cart is empty', 'error'); return; }
    voidMode = !voidMode;
    const btn = document.querySelector('.btn-void');
    const txt = document.getElementById('void-text');
    
    if (voidMode) {
        btn.style.background = '#7c3aed';
        txt.textContent = "DONE";
        showToast('Click item to remove', 'warning');
    } else {
        btn.style.background = '';
        txt.textContent = "VOID ITEMS";
    }
    updateCartDisplay();
}

// ==========================================
// CASH MODAL - FIXED
// ==========================================

function openCashModal() {
    if (cart.length === 0) { showToast('Cart is empty', 'error'); return; }
    document.getElementById('cash-due').textContent = currentTotal.toFixed(2);
    document.getElementById('cash-modal').classList.add('active');
    document.getElementById('cash-input').value = '';
    document.getElementById('cash-input').focus();
    calculateChange();
}

function addCash(amount) {
    const input = document.getElementById('cash-input');
    let current = parseFloat(input.value) || 0;
    input.value = (current + amount).toFixed(2);
    calculateChange();
}

function exactAmount() {
    document.getElementById('cash-input').value = currentTotal.toFixed(2);
    calculateChange();
}

function clearCash() {
    document.getElementById('cash-input').value = '';
    calculateChange();
}

function calculateChange() {
    const input = document.getElementById('cash-input');
    const tendered = parseFloat(input.value) || 0;
    const change = tendered - currentTotal;
    const changeEl = document.getElementById('cash-change');
    
    if (tendered === 0) {
        changeEl.textContent = "0.00";
        changeEl.style.color = 'var(--text-main)';
    } else if (change < 0) {
        changeEl.textContent = "Short " + Math.abs(change).toFixed(2);
        changeEl.style.color = 'var(--danger)';
    } else {
        changeEl.textContent = change.toFixed(2);
        changeEl.style.color = 'var(--success)';
    }
}

function confirmCashPayment() {
    const tendered = parseFloat(document.getElementById('cash-input').value) || 0;
    if (tendered < currentTotal) { 
        showToast('Insufficient amount!', 'error'); 
        return; 
    }
    
    const change = tendered - currentTotal;
    closeModal('cash-modal');
    
    logTransaction('Cash', tendered, change);
    showToast(`Payment Complete! Change: ?${change.toFixed(2)}`, 'success');
    resetCart();
}

function processPayment(method, btn) {
    if (cart.length === 0) { showToast('Cart is empty', 'error'); return; }
    
    const original = btn.innerHTML;
    btn.innerHTML = `<span>PROCESSING...</span>`;
    
    setTimeout(() => {
        btn.innerHTML = original;
        logTransaction(method, currentTotal, 0);
        showToast(`${method === 'ewallet' ? 'E-Wallet' : 'QR'} Payment Successful!`, 'success');
        resetCart();
    }, 800);
}

function logTransaction(method, tendered, change) {
    const subtotal = cart.reduce((sum, item) => sum + (item.sellingPrice * item.quantity), 0);
    const tax = taxEnabled ? subtotal * 0.12 : 0;
    
    BRANCH_TRANSACTIONS[currentBranch].push({
        id: `TXN-${currentBranch}-${Date.now().toString(36)}`,
        items: [...cart],
        total: currentTotal,
        subtotal: subtotal,
        tax: tax,
        method: method,
        tendered: tendered,
        change: Math.max(0, change),
        cashier: currentUser.name,
        username: currentUser.username,
        branch: currentBranch,
        shift: `${currentBranch}-${new Date().toISOString().split('T')[0]}`,
        time: new Date(),
        status: 'Completed'
    });
}

function resetCart() {
    cart = [];
    updateCartDisplay();
    renderProducts();
    checkInventory();
    document.getElementById('txn-id').textContent = (parseInt(document.getElementById('txn-id').textContent) + 1).toString().padStart(4, '0');
}

function checkInventory() {
    const inventory = getInventory();
    const low = inventory.filter(i => i.stock <= i.reorderPoint || new Date(i.expiry) < new Date());
    const alert = document.getElementById('reorder-alert');
    if (alert) {
        alert.style.display = low.length ? 'block' : 'none';
    }
}

// ==========================================
// STOCK IN/OUT FUNCTIONS
// ==========================================

let currentStockTab = 'view';

function switchStockTab(tab) {
    currentStockTab = tab;
    document.querySelectorAll('.stock-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    document.getElementById('inventory-view').style.display = tab === 'view' ? 'block' : 'none';
    document.getElementById('stock-in-form').style.display = tab === 'in' ? 'block' : 'none';
    document.getElementById('stock-out-form').style.display = tab === 'out' ? 'block' : 'none';
    
    if (tab === 'out') {
        loadStockOutProducts();
    }
}

function saveStockIn() {
    const branchId = document.getElementById('inventory-branch-select').value;
    const name = document.getElementById('stock-in-name').value.trim();
    const category = document.getElementById('stock-in-category').value;
    const unit = document.getElementById('stock-in-unit').value;
    const buyingPrice = parseFloat(document.getElementById('stock-in-buying').value);
    const sellingPrice = parseFloat(document.getElementById('stock-in-selling').value);
    const quantity = parseInt(document.getElementById('stock-in-quantity').value);
    const reorderPoint = parseInt(document.getElementById('stock-in-reorder').value) || 10;
    const batch = document.getElementById('stock-in-batch').value.trim();
    const expiry = document.getElementById('stock-in-expiry').value;

    if (!name || !category || !buyingPrice || !sellingPrice || !quantity || !batch || !expiry) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    if (sellingPrice <= buyingPrice) {
        showToast('Selling price must be higher than buying price', 'error');
        return;
    }

    const inventory = BRANCH_INVENTORY[branchId];
    const existingProduct = inventory.find(p => p.name.toLowerCase() === name.toLowerCase());

    if (existingProduct) {
        // Update existing product with new batch
        existingProduct.stock += quantity;
        existingProduct.originalStock += quantity;
        existingProduct.batch = batch;
        existingProduct.expiry = expiry;
        existingProduct.buyingPrice = buyingPrice;
        existingProduct.sellingPrice = sellingPrice;
        existingProduct.revenuePerUnit = sellingPrice - buyingPrice;
        existingProduct.marginPercent = Math.round(((sellingPrice - buyingPrice) / buyingPrice) * 1000) / 10;
        existingProduct.batchBuyingTotal = buyingPrice * existingProduct.originalStock;
        existingProduct.batchSellingTotal = sellingPrice * existingProduct.originalStock;
        existingProduct.batchRevenue = (sellingPrice - buyingPrice) * existingProduct.originalStock;
        
        showToast(`Updated existing product: ${name}. New stock: ${existingProduct.stock}`, 'success');
    } else {
        // Create new product
        const newId = `${branchId}-${String(inventory.length + 1).padStart(3, '0')}`;
        const newProduct = {
            id: newId,
            name: name,
            buyingPrice: buyingPrice,
            sellingPrice: sellingPrice,
            revenuePerUnit: Math.round((sellingPrice - buyingPrice) * 100) / 100,
            marginPercent: Math.round(((sellingPrice - buyingPrice) / buyingPrice) * 1000) / 10,
            stock: quantity,
            originalStock: quantity,
            reorderPoint: reorderPoint,
            category: category,
            unit: unit,
            batch: batch,
            expiry: expiry,
            batchBuyingTotal: Math.round(buyingPrice * quantity * 100) / 100,
            batchSellingTotal: Math.round(sellingPrice * quantity * 100) / 100,
            batchRevenue: Math.round((sellingPrice - buyingPrice) * quantity * 100) / 100,
            soldToDate: 0,
            branch: branchId
        };
        
        inventory.push(newProduct);
        showToast(`New product added: ${name}`, 'success');
    }

    // Log stock movement
    STOCK_MOVEMENTS.push({
        type: 'in',
        productName: name,
        quantity: quantity,
        buyingPrice: buyingPrice,
        sellingPrice: sellingPrice,
        batch: batch,
        expiry: expiry,
        branch: branchId,
        timestamp: new Date(),
        user: currentUser.name
    });

    clearStockInForm();
    switchStockTab('view');
    loadBranchInventory();
    renderProducts();
}

function clearStockInForm() {
    document.getElementById('stock-in-name').value = '';
    document.getElementById('stock-in-category').value = '';
    document.getElementById('stock-in-unit').value = 'pc';
    document.getElementById('stock-in-buying').value = '';
    document.getElementById('stock-in-selling').value = '';
    document.getElementById('stock-in-quantity').value = '';
    document.getElementById('stock-in-reorder').value = '';
    document.getElementById('stock-in-batch').value = '';
    document.getElementById('stock-in-expiry').value = '';
}

function loadStockOutProducts() {
    const branchId = document.getElementById('inventory-branch-select').value;
    const inventory = BRANCH_INVENTORY[branchId] || [];
    const select = document.getElementById('stock-out-product');
    
    select.innerHTML = '<option value="">Select a product...</option>' +
        inventory.map(p => `<option value="${p.id}">${p.name} (Stock: ${p.stock})</option>`).join('');
}

function loadStockOutDetails() {
    const branchId = document.getElementById('inventory-branch-select').value;
    const productId = document.getElementById('stock-out-product').value;
    const inventory = BRANCH_INVENTORY[branchId] || [];
    const product = inventory.find(p => p.id === productId);
    
    if (product) {
        document.getElementById('stock-out-current').value = product.stock;
    } else {
        document.getElementById('stock-out-current').value = '';
    }
}

function saveStockOut() {
    const branchId = document.getElementById('inventory-branch-select').value;
    const productId = document.getElementById('stock-out-product').value;
    const quantity = parseInt(document.getElementById('stock-out-quantity').value);
    const reason = document.getElementById('stock-out-reason').value;
    const notes = document.getElementById('stock-out-notes').value.trim();

    if (!productId || !quantity) {
        showToast('Please select a product and enter quantity', 'error');
        return;
    }

    const inventory = BRANCH_INVENTORY[branchId];
    const product = inventory.find(p => p.id === productId);

    if (!product) {
        showToast('Product not found', 'error');
        return;
    }

    if (quantity > product.stock) {
        showToast(`Cannot remove ${quantity}. Only ${product.stock} in stock.`, 'error');
        return;
    }

    product.stock -= quantity;
    product.soldToDate += quantity;

    STOCK_MOVEMENTS.push({
        type: 'out',
        productId: productId,
        productName: product.name,
        quantity: quantity,
        reason: reason,
        notes: notes,
        branch: branchId,
        timestamp: new Date(),
        user: currentUser.name
    });

    showToast(`Removed ${quantity} ${product.unit} of ${product.name}`, 'success');
    clearStockOutForm();
    loadStockOutProducts();
    loadBranchInventory();
    renderProducts();
}

function clearStockOutForm() {
    document.getElementById('stock-out-product').value = '';
    document.getElementById('stock-out-current').value = '';
    document.getElementById('stock-out-quantity').value = '';
    document.getElementById('stock-out-reason').value = 'damaged';
    document.getElementById('stock-out-notes').value = '';
}

// ==========================================
// PRODUCT LIST MODAL
// ==========================================

function openProductListModal() {
    const select = document.getElementById('product-list-branch');
    select.innerHTML = '<option value="all">All Branches</option>' +
        Object.entries(BRANCHES).map(([id, info]) => 
            `<option value="${id}">${info.name}</option>`
        ).join('');
    
    loadProductList();
    document.getElementById('product-list-modal').classList.add('active');
}

let currentProductFilter = 'all';

function filterProductList(filter) {
    currentProductFilter = filter;
    document.querySelectorAll('#product-list-modal .log-filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(filter.replace('-', ' '))) {
            btn.classList.add('active');
        }
    });
    loadProductList();
}

function loadProductList() {
    const branchId = document.getElementById('product-list-branch').value;
    let allProducts = [];
    
    if (branchId === 'all') {
        Object.values(BRANCH_INVENTORY).forEach(inv => {
            allProducts = allProducts.concat(inv);
        });
    } else {
        allProducts = BRANCH_INVENTORY[branchId] || [];
    }

    // Apply filters
    if (currentProductFilter === 'low') {
        allProducts = allProducts.filter(p => p.stock <= p.reorderPoint);
    } else if (currentProductFilter === 'expired') {
        allProducts = allProducts.filter(p => new Date(p.expiry) < new Date());
    } else if (currentProductFilter === 'near-expiry') {
        allProducts = allProducts.filter(p => {
            const days = Math.ceil((new Date(p.expiry) - new Date()) / (1000 * 60 * 60 * 24));
            return days >= 0 && days <= 7;
        });
    }

    const tbody = document.getElementById('product-list-body');
    tbody.innerHTML = allProducts.map(p => {
        const isLow = p.stock <= p.reorderPoint;
        const isExpired = new Date(p.expiry) < new Date();
        const daysUntil = Math.ceil((new Date(p.expiry) - new Date()) / (1000 * 60 * 60 * 24));
        
        let status = '<span style="color: var(--success);">OK</span>';
        if (isExpired) status = '<span style="color: var(--danger); font-weight: bold;">EXPIRED</span>';
        else if (daysUntil <= 7) status = '<span style="color: var(--warning);">Near Expiry</span>';
        else if (isLow) status = '<span style="color: var(--warning);">Low Stock</span>';

        return `
            <tr>
                <td>${p.id}</td>
                <td><strong>${p.name}</strong></td>
                <td>${p.category}</td>
                <td>${BRANCHES[p.branch].name.split(' - ')[0]}</td>
                <td>${p.stock} ${p.unit}</td>
                <td>?${p.buyingPrice.toFixed(2)}</td>
                <td>?${p.sellingPrice.toFixed(2)}</td>
                <td>${p.marginPercent}%</td>
                <td>${status}</td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// PROFIT & LOSS MODAL
// ==========================================

function openProfitLossModal() {
    const select = document.getElementById('pl-branch-select');
    select.innerHTML = Object.entries(BRANCHES).map(([id, info]) => 
        `<option value="${id}" ${id === currentBranch ? 'selected' : ''}>${info.name}</option>`
    ).join('');
    
    currentPLPeriod = 'today';
    updatePLPeriodButtons();
    loadProfitLoss();
    document.getElementById('profit-loss-modal').classList.add('active');
}

function setPLPeriod(period) {
    currentPLPeriod = period;
    updatePLPeriodButtons();
    loadProfitLoss();
}

function updatePLPeriodButtons() {
    const periodMap = {
        'today': 'today',
        'weekly': 'week',
        'monthly': 'month',
        'yearly': 'year'
    };
    
    document.querySelectorAll('#profit-loss-modal .period-btn').forEach(btn => {
        btn.classList.remove('active');
        const btnText = btn.textContent.toLowerCase();
        const targetText = periodMap[currentPLPeriod];
        if (btnText.includes(targetText)) {
            btn.classList.add('active');
        }
    });
}

function loadProfitLoss() {
    const branchId = document.getElementById('pl-branch-select').value;
    const transactions = BRANCH_TRANSACTIONS[branchId] || [];
    
    let cutoffDate = new Date();
    switch(currentPLPeriod) {
        case 'today': cutoffDate.setHours(0, 0, 0, 0); break;
        case 'weekly': cutoffDate.setDate(cutoffDate.getDate() - 7); break;
        case 'monthly': cutoffDate.setMonth(cutoffDate.getMonth() - 1); break;
        case 'yearly': cutoffDate.setFullYear(cutoffDate.getFullYear() - 1); break;
    }
    
    const filtered = transactions.filter(t => new Date(t.time) >= cutoffDate && t.status === 'Completed');
    
    let totalRevenue = 0;
    let totalCOGS = 0;
    const productStats = {};
    
    filtered.forEach(t => {
        totalRevenue += t.total;
        t.items.forEach(item => {
            const itemCOGS = item.buyingPrice * item.quantity;
            totalCOGS += itemCOGS;
            
            if (!productStats[item.name]) {
                productStats[item.name] = {
                    name: item.name,
                    qty: 0,
                    revenue: 0,
                    cost: 0,
                    profit: 0
                };
            }
            productStats[item.name].qty += item.quantity;
            productStats[item.name].revenue += item.total;
            productStats[item.name].cost += itemCOGS;
            productStats[item.name].profit += (item.total - itemCOGS);
        });
    });
    
    const grossProfit = totalRevenue - totalCOGS;
    const margin = totalRevenue > 0 ? ((grossProfit / totalRevenue) * 100).toFixed(2) : 0;
    
    document.getElementById('pl-revenue').textContent = '?' + totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('pl-cogs').textContent = '?' + totalCOGS.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('pl-gross').textContent = '?' + grossProfit.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('pl-margin').textContent = margin + '%';
    document.getElementById('pl-margin').style.color = margin > 0 ? 'var(--success)' : 'var(--danger)';
    
    const sortedProducts = Object.values(productStats).sort((a, b) => b.profit - a.profit);
    const tbody = document.getElementById('pl-body');
    tbody.innerHTML = sortedProducts.slice(0, 20).map(p => {
        const itemMargin = p.revenue > 0 ? ((p.profit / p.revenue) * 100).toFixed(1) : 0;
        return `
            <tr>
                <td>${p.name}</td>
                <td>${p.qty}</td>
                <td>?${p.revenue.toFixed(2)}</td>
                <td>?${p.cost.toFixed(2)}</td>
                <td style="color: ${p.profit >= 0 ? 'var(--success)' : 'var(--danger)'};">?${p.profit.toFixed(2)}</td>
                <td>${itemMargin}%</td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// DAILY SOLD ITEMS MODAL - FIXED
// ==========================================

function openDailySoldModal() {
    const select = document.getElementById('daily-sold-branch-select');
    select.innerHTML = Object.entries(BRANCHES).map(([id, info]) => 
        `<option value="${id}" ${id === currentBranch ? 'selected' : ''}>${info.name}</option>`
    ).join('');
    
    loadDailySold();
    document.getElementById('daily-sold-modal').classList.add('active');
}

function loadDailySold() {
    const branchId = document.getElementById('daily-sold-branch-select').value;
    const transactions = BRANCH_TRANSACTIONS[branchId] || [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todaysTransactions = transactions.filter(t => {
        const txDate = new Date(t.time);
        return txDate >= today && t.status === 'Completed';
    });
    
    let totalItems = 0;
    let totalSales = 0;
    const uniqueProducts = new Set();
    const soldItems = [];
    
    todaysTransactions.forEach(t => {
        totalSales += t.total;
        t.items.forEach(item => {
            totalItems += item.quantity;
            uniqueProducts.add(item.name);
            soldItems.push({
                time: t.time,
                name: item.name,
                qty: item.quantity,
                price: item.price,
                total: item.total,
                cashier: t.cashier
            });
        });
    });
    
    document.getElementById('daily-total-items').textContent = totalItems;
    document.getElementById('daily-unique-items').textContent = uniqueProducts.size;
    document.getElementById('daily-total-sales').textContent = totalSales.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
    const tbody = document.getElementById('daily-sold-body');
    tbody.innerHTML = soldItems.sort((a, b) => new Date(b.time) - new Date(a.time)).map(item => `
        <tr>
            <td>${new Date(item.time).toLocaleTimeString()}</td>
            <td>${item.name}</td>
            <td>${item.qty}</td>
            <td>?${item.price.toFixed(2)}</td>
            <td>?${item.total.toFixed(2)}</td>
            <td>${item.cashier}</td>
        </tr>
    `).join('');
}

// ==========================================
// CASHFLOW MODAL
// ==========================================

function openCashflowModal() {
    const select = document.getElementById('cashflow-branch');
    select.innerHTML = Object.entries(BRANCHES).map(([id, info]) => 
        `<option value="${id}" ${id === currentBranch ? 'selected' : ''}>${info.name}</option>`
    ).join('');
    
    currentCashflowPeriod = 'today';
    updateCashflowPeriodButtons();
    loadCashflow();
    document.getElementById('cashflow-modal').classList.add('active');
}

function setCashflowPeriod(period) {
    currentCashflowPeriod = period;
    updateCashflowPeriodButtons();
    loadCashflow();
}

function updateCashflowPeriodButtons() {
    const periodMap = {
        'today': 'today',
        'weekly': 'week',
        'monthly': 'month'
    };
    
    document.querySelectorAll('#cashflow-modal .period-btn').forEach(btn => {
        btn.classList.remove('active');
        const btnText = btn.textContent.toLowerCase();
        const targetText = periodMap[currentCashflowPeriod];
        if (btnText.includes(targetText)) {
            btn.classList.add('active');
        }
    });
}

function loadCashflow() {
    const branchId = document.getElementById('cashflow-branch').value;
    const transactions = BRANCH_TRANSACTIONS[branchId] || [];
    
    let cutoffDate = new Date();
    switch(currentCashflowPeriod) {
        case 'today': cutoffDate.setHours(0, 0, 0, 0); break;
        case 'weekly': cutoffDate.setDate(cutoffDate.getDate() - 7); break;
        case 'monthly': cutoffDate.setMonth(cutoffDate.getMonth() - 1); break;
    }
    
    const filtered = transactions.filter(t => new Date(t.time) >= cutoffDate && t.status === 'Completed');
    
    let cashIn = 0;
    let cashOut = 0;
    let ewalletTotal = 0;
    const movements = [];
    
    filtered.forEach(t => {
        if (t.method === 'Cash') {
            cashIn += t.tendered;
            cashOut += t.change;
            movements.push({
                time: t.time,
                type: 'Cash Sale',
                desc: `Transaction ${t.id.slice(-8)}`,
                in: t.tendered,
                out: t.change,
                balance: cashIn - cashOut
            });
        } else {
            ewalletTotal += t.total;
            movements.push({
                time: t.time,
                type: 'E-Wallet',
                desc: `Transaction ${t.id.slice(-8)}`,
                in: t.total,
                out: 0,
                balance: cashIn - cashOut + ewalletTotal
            });
        }
    });
    
    const netCashflow = cashIn - cashOut;
    
    document.getElementById('cf-cash-in').textContent = '?' + cashIn.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('cf-cash-out').textContent = '?' + cashOut.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('cf-net').textContent = '?' + netCashflow.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('cf-net').style.color = netCashflow >= 0 ? 'var(--success)' : 'var(--danger)';
    document.getElementById('cf-ewallet').textContent = '?' + ewalletTotal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
    const tbody = document.getElementById('cashflow-body');
    tbody.innerHTML = movements.sort((a, b) => new Date(b.time) - new Date(a.time)).map(m => `
        <tr>
            <td>${new Date(m.time).toLocaleTimeString()}</td>
            <td>${m.type}</td>
            <td>${m.desc}</td>
            <td style="color: var(--success);">${m.in > 0 ? '?' + m.in.toFixed(2) : '-'}</td>
            <td style="color: var(--danger);">${m.out > 0 ? '?' + m.out.toFixed(2) : '-'}</td>
            <td style="font-weight: bold;">?${m.balance.toFixed(2)}</td>
        </tr>
    `).join('');
}

// ==========================================
// TRANSACTION LOG (Admin/Manager Only)
// ==========================================

function openTransactionLog() {
    renderTransactionLog();
    document.getElementById('transaction-log-modal').classList.add('active');
}

function renderTransactionLog(filter = 'all') {
    currentLogFilter = filter;
    
    document.querySelectorAll('.log-filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(filter) || (filter === 'all' && btn.textContent === 'All')) {
            btn.classList.add('active');
        }
    });

    const allTransactions = BRANCH_TRANSACTIONS[currentBranch] || [];
    const sorted = allTransactions.sort((a, b) => b.time - a.time);
    
    let filtered = sorted;
    if (filter !== 'all') {
        filtered = sorted.filter(t => t.method.toLowerCase() === filter);
    }

    const display = filtered.slice(0, 100);

    const tbody = document.getElementById('transaction-log-body');
    tbody.innerHTML = display.map(t => {
        const isVoid = t.status === 'Refunded';
        const rowClass = isVoid ? 'voided-row' : '';
        const methodColor = t.method === 'Cash' ? 'var(--success)' : t.method === 'E-Wallet' ? 'var(--primary)' : 'var(--danger)';
        
        return `
            <tr class="${rowClass}">
                <td>${new Date(t.time).toLocaleDateString()} ${new Date(t.time).toLocaleTimeString()}</td>
                <td>${t.id.slice(-8)}</td>
                <td>${t.cashier}</td>
                <td style="color: ${methodColor}; font-weight: 600;">${t.method}</td>
                <td>${t.items.length} item(s)</td>
                <td style="text-align: right; font-weight: bold;">?${t.total.toFixed(2)}</td>
                <td><span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; background: ${isVoid ? 'var(--danger)' : 'var(--success)'}; color: white;">${t.status}</span></td>
            </tr>
        `;
    }).join('');
}

function filterLogs(type) {
    renderTransactionLog(type);
}

// ==========================================
// MESSENGER
// ==========================================

function openMessenger() {
    renderMessages();
    renderOnlineUsers();
    document.getElementById('messenger-modal').classList.add('active');
    
    MESSAGES.forEach(m => {
        if (!m.readBy.includes(currentUser.username)) {
            m.readBy.push(currentUser.username);
        }
    });
    unreadMessages = 0;
    updateUnreadBadge();
}

function closeMessenger() {
    document.getElementById('messenger-modal').classList.remove('active');
}

function renderMessages() {
    const container = document.getElementById('chat-messages');
    const recent = MESSAGES.slice(-50);
    
    container.innerHTML = recent.map(m => {
        const isOwn = m.sender === currentUser.username;
        const isRead = m.readBy.length > 1;
        const readText = isRead ? '?? Read' : '? Sent';
        
        const dateStr = new Date(m.timestamp).toLocaleDateString() === new Date().toLocaleDateString() 
            ? new Date(m.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
            : new Date(m.timestamp).toLocaleDateString() + ' ' + new Date(m.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        return `
            <div class="message ${isOwn ? 'own' : 'other'}">
                <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 4px;">
                    ${m.senderName} • ${BRANCHES[m.branch].name.split(' - ')[0]}
                </div>
                <div class="message-bubble">${m.text}</div>
                <div class="message-meta">
                    ${dateStr}
                    ${isOwn ? `<span class="read-receipt">${readText} by ${m.readBy.length - 1}</span>` : ''}
                </div>
            </div>
        `;
    }).join('');
    
    container.scrollTop = container.scrollHeight;
}

function renderOnlineUsers() {
    const container = document.getElementById('online-users-list');
    const users = Array.from(ONLINE_USERS).map(u => {
        const user = USERS[u];
        return { username: u, ...user };
    });
    
    container.innerHTML = users.map(u => `
        <div class="online-user">
            <div class="online-indicator"></div>
            <div>
                <div style="font-weight: 600;">${u.name}</div>
                <div style="font-size: 10px; color: var(--text-muted);">${BRANCHES[u.branch].name.split(' - ')[0]}</div>
            </div>
        </div>
    `).join('');
}

function handleChatKeypress(e) {
    if (e.key === 'Enter') sendMessage();
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    
    if (!text) return;
    
    const newMessage = {
        id: Date.now(),
        sender: currentUser.username,
        senderName: currentUser.name,
        branch: currentBranch,
        text: text,
        timestamp: new Date(),
        readBy: [currentUser.username]
    };
    
    MESSAGES.push(newMessage);
    input.value = '';
    renderMessages();
}

function updateUnreadBadge() {
    const badge = document.getElementById('messenger-badge');
    const unread = MESSAGES.filter(m => !m.readBy.includes(currentUser.username)).length;
    
    if (unread > 0) {
        badge.textContent = unread > 99 ? '99+' : unread;
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }
}

// ==========================================
// INVENTORY MODAL - ENHANCED WITH FINANCIALS
// ==========================================

function openInventoryModal() {
    const select = document.getElementById('inventory-branch-select');
    select.innerHTML = Object.entries(BRANCHES).map(([id, info]) => 
        `<option value="${id}" ${id === currentBranch ? 'selected' : ''}>${info.name}</option>`
    ).join('');
    
    // Reset to view tab
    switchStockTab('view');
    loadBranchInventory();
    document.getElementById('inventory-modal').classList.add('active');
}

function loadBranchInventory() {
    const branchId = document.getElementById('inventory-branch-select').value;
    const inventory = BRANCH_INVENTORY[branchId] || [];
    
    let totalBuying = 0;
    let totalSelling = 0;
    
    inventory.forEach(item => {
        totalBuying += item.buyingPrice * item.stock;
        totalSelling += item.sellingPrice * item.stock;
    });
    
    const totalRevenue = totalSelling - totalBuying;
    
    document.getElementById('inv-total-buying').textContent = '?' + totalBuying.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('inv-total-selling').textContent = '?' + totalSelling.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('inv-total-revenue').textContent = '?' + totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
    const sorted = [...inventory].sort((a, b) => {
        const aExpired = new Date(a.expiry) < new Date();
        const bExpired = new Date(b.expiry) < new Date();
        const aUrgent = !aExpired && (new Date(a.expiry) - new Date()) < (3 * 24 * 60 * 60 * 1000);
        const bUrgent = !bExpired && (new Date(b.expiry) - new Date()) < (3 * 24 * 60 * 60 * 1000);
        const aWarning = !aExpired && !aUrgent && (new Date(a.expiry) - new Date()) < (7 * 24 * 60 * 60 * 1000);
        const bWarning = !bExpired && !bUrgent && (new Date(b.expiry) - new Date()) < (7 * 24 * 60 * 60 * 1000);
        
        if (aExpired && !bExpired) return -1;
        if (!aExpired && bExpired) return 1;
        if (aUrgent && !bUrgent) return -1;
        if (!aUrgent && bUrgent) return 1;
        if (aWarning && !bWarning) return -1;
        if (!aWarning && bWarning) return 1;
        return new Date(a.expiry) - new Date(b.expiry);
    });

    const tbody = document.getElementById('inventory-body');
    tbody.innerHTML = sorted.map(item => {
        const daysUntil = Math.ceil((new Date(item.expiry) - new Date()) / (1000 * 60 * 60 * 24));
        let statusBadge = '';
        
        if (daysUntil < 0) {
            statusBadge = `<span class="fefo-badge fefo-expired">EXPIRED (${Math.abs(daysUntil)}d ago)</span>`;
        } else if (daysUntil <= 3) {
            statusBadge = `<span class="fefo-badge fefo-urgent">URGENT (${daysUntil}d left)</span>`;
        } else if (daysUntil <= 7) {
            statusBadge = `<span class="fefo-badge fefo-warning">USE FIRST (${daysUntil}d left)</span>`;
        } else if (daysUntil <= 30) {
            statusBadge = `<span class="fefo-badge fefo-good">Good (${daysUntil}d)</span>`;
        } else {
            statusBadge = `<span class="fefo-badge fefo-future">Fresh (${daysUntil}d)</span>`;
        }

        const stockClass = item.stock <= item.reorderPoint ? 'style="color:var(--danger); font-weight:bold;"' : '';
        const currentRevenue = (item.sellingPrice - item.buyingPrice) * item.stock;

        return `
            <tr>
                <td><strong>${item.name}</strong><br><small style="color:var(--text-muted);">Margin: ${item.marginPercent}%</small></td>
                <td><span style="text-transform: capitalize; font-size: 12px;">${item.category}</span></td>
                <td>?${item.buyingPrice.toFixed(2)}</td>
                <td style="color:var(--success); font-weight:600;">?${item.sellingPrice.toFixed(2)}</td>
                <td ${stockClass}>${item.stock}</td>
                <td>${item.reorderPoint}</td>
                <td><span class="batch-tag">${item.batch}</span></td>
                <td>${item.expiry}</td>
                <td>${statusBadge}</td>
                <td style="color:var(--success); font-weight:600;">?${currentRevenue.toFixed(2)}</td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// REPORTS MODAL - ENHANCED WITH TIME PERIODS
// ==========================================

function openReportsModal() {
    const select = document.getElementById('reports-branch-select');
    select.innerHTML = Object.entries(BRANCHES).map(([id, info]) => 
        `<option value="${id}" ${id === currentBranch ? 'selected' : ''}>${info.name}</option>`
    ).join('');
    
    currentReportPeriod = 'today';
    updatePeriodButtons();
    loadBranchReports();
    document.getElementById('reports-modal').classList.add('active');
}

function setReportPeriod(period) {
    currentReportPeriod = period;
    updatePeriodButtons();
    loadBranchReports();
}

function updatePeriodButtons() {
    const periodMap = {
        'today': 'today',
        'weekly': 'week',
        'monthly': 'month',
        'yearly': 'year'
    };
    
    document.querySelectorAll('#reports-modal .period-btn').forEach(btn => {
        btn.classList.remove('active');
        const btnText = btn.textContent.toLowerCase();
        const targetText = periodMap[currentReportPeriod];
        if (btnText.includes(targetText)) {
            btn.classList.add('active');
        }
    });
}

function loadBranchReports() {
    const branchId = document.getElementById('reports-branch-select').value;
    const allTransactions = BRANCH_TRANSACTIONS[branchId] || [];
    
    const now = new Date();
    let cutoffDate = new Date();
    
    switch(currentReportPeriod) {
        case 'today': cutoffDate.setHours(0, 0, 0, 0); break;
        case 'weekly': cutoffDate.setDate(cutoffDate.getDate() - 7); break;
        case 'monthly': cutoffDate.setMonth(cutoffDate.getMonth() - 1); break;
        case 'yearly': cutoffDate.setFullYear(cutoffDate.getFullYear() - 1); break;
    }
    
    const filteredTransactions = allTransactions.filter(t => new Date(t.time) >= cutoffDate);
    
    let totalSales = 0;
    let totalCashIn = 0;
    let totalChangeOut = 0;
    let voidCount = 0;
    
    filteredTransactions.forEach(t => {
        if (t.status === 'Completed') {
            totalSales += t.total;
            if (t.method === 'Cash') {
                totalCashIn += t.tendered;
                totalChangeOut += t.change;
            }
        } else {
            voidCount++;
        }
    });

    const cashFlow = totalCashIn - totalChangeOut;

    document.getElementById('report-sales').textContent = totalSales.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('report-count').textContent = filteredTransactions.length;
    document.getElementById('report-cashflow').textContent = cashFlow.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('report-voids').textContent = voidCount;

    const tbody = document.getElementById('report-body');
    const sorted = filteredTransactions.sort((a, b) => b.time - a.time).slice(0, 100);
    
    tbody.innerHTML = sorted.map(t => {
        const isVoid = t.status !== 'Completed';
        const rowClass = isVoid ? 'voided-row' : '';
        
        return `
            <tr class="${rowClass}">
                <td>${new Date(t.time).toLocaleDateString()}</td>
                <td>${new Date(t.time).toLocaleTimeString()}</td>
                <td>${t.cashier}</td>
                <td>${t.branch}</td>
                <td>${t.method}</td>
                <td>${t.items.length}</td>
                <td style="text-align: right; font-weight: bold;">?${t.total.toFixed(2)}</td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// PAYROLL MODAL
// ==========================================

function openPayrollModal() {
    switchPayrollTab('current', null);
    document.getElementById('payroll-modal').classList.add('active');
}

function switchPayrollTab(tab, event) {
    if (event && event.target) {
        document.querySelectorAll('.payroll-tab').forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');
    } else {
        const tabs = document.querySelectorAll('.payroll-tab');
        tabs.forEach(t => t.classList.remove('active'));
        if (tabs.length > 0) tabs[0].classList.add('active');
    }
    
    if (tab === 'current') renderCurrentPayroll();
    else renderPayrollHistory();
}

function renderCurrentPayroll() {
    const container = document.getElementById('payroll-content');
    
    const isAdmin = currentUser.role === 'admin';
    const relevantUsers = Object.entries(USERS).filter(([uname, u]) => {
        if (isAdmin) return true;
        return u.branch === currentBranch;
    });

    container.innerHTML = '<div class="payroll-grid">' + relevantUsers.map(([uname, user]) => {
        const today = new Date().toDateString();
        const userLogs = PAYROLL_RECORDS.filter(r => 
            r.username === uname && 
            new Date(r.timestamp).toDateString() === today
        );
        
        const timeIn = userLogs.find(r => r.type === 'in');
        const timeOut = userLogs.find(r => r.type === 'out');
        
        let hoursWorked = 0;
        let status = 'Not Clocked In';
        
        if (timeIn) {
            const endTime = timeOut ? new Date(timeOut.timestamp) : new Date();
            hoursWorked = (endTime - new Date(timeIn.timestamp)) / (1000 * 60 * 60);
            status = timeOut ? 'Completed' : 'On Duty';
        }

        const dailyRate = user.baseRate;
        const grossPay = hoursWorked > 0 ? Math.floor(hoursWorked / 8 * dailyRate) : 0;
        const sss = grossPay > 0 ? Math.floor(grossPay * 0.045) : 0;
        const philhealth = grossPay > 0 ? Math.floor(grossPay * 0.03) : 0;
        const pagibig = grossPay > 0 ? 100 : 0;
        const tax = grossPay > 0 ? Math.floor(grossPay * 0.05) : 0;
        const totalDeductions = sss + philhealth + pagibig + tax;
        const netPay = grossPay - totalDeductions;

        const canEdit = currentUser.role === 'admin' || (currentUser.role === 'manager' && user.branch === currentBranch);

        return `
            <div class="payroll-card">
                <div class="payroll-header">
                    <div>
                        <div class="payroll-name">${user.name}</div>
                        <div class="payroll-role">${user.role} • ${BRANCHES[user.branch].name}</div>
                    </div>
                    <span class="role-badge role-${user.role}">${status}</span>
                </div>
                
                <div class="time-log">
                    <div class="time-box">
                        <div class="time-label">Time In</div>
                        <div class="time-value">${timeIn ? new Date(timeIn.timestamp).toLocaleTimeString() : '--:--'}</div>
                    </div>
                    <div class="time-box">
                        <div class="time-label">Time Out</div>
                        <div class="time-value">${timeOut ? new Date(timeOut.timestamp).toLocaleTimeString() : '--:--'}</div>
                    </div>
                </div>

                <div class="payroll-calc">
                    <div class="calc-row">
                        <span>Hours Worked</span>
                        <span>${hoursWorked.toFixed(2)} hrs</span>
                    </div>
                    <div class="calc-row">
                        <span>Daily Rate</span>
                        <span>?${dailyRate}</span>
                    </div>
                    <div class="calc-row">
                        <span>Gross Pay</span>
                        <span>?${grossPay}</span>
                    </div>
                    <div class="calc-row">
                        <span style="color: var(--danger);">SSS (4.5%)</span>
                        <span style="color: var(--danger);">-?${sss}</span>
                    </div>
                    <div class="calc-row">
                        <span style="color: var(--danger);">PhilHealth (3%)</span>
                        <span style="color: var(--danger);">-?${philhealth}</span>
                    </div>
                    <div class="calc-row">
                        <span style="color: var(--danger);">Pag-IBIG</span>
                        <span style="color: var(--danger);">-?${pagibig}</span>
                    </div>
                    <div class="calc-row">
                        <span style="color: var(--danger);">Withholding Tax (5%)</span>
                        <span style="color: var(--danger);">-?${tax}</span>
                    </div>
                    <div class="calc-row total">
                        <span>NET PAY</span>
                        <span>?${netPay}</span>
                    </div>
                    <div class="deduction-note">* Deductions are estimates. Final computation by accounting.</div>
                </div>

                ${canEdit ? `
                    <div class="rate-override">
                        <input type="number" id="rate-${uname}" placeholder="Override Rate" value="${dailyRate}">
                        <button onclick="updateRate('${uname}')">Update</button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('') + '</div>';
}

function renderPayrollHistory() {
    const container = document.getElementById('payroll-content');
    const isAdmin = currentUser.role === 'admin';
    
    const userStats = {};
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    Object.keys(USERS).forEach(uname => {
        if (!isAdmin && USERS[uname].branch !== currentBranch) return;
        
        const logs = PAYROLL_RECORDS.filter(r => 
            r.username === uname && 
            r.timestamp > thirtyDaysAgo
        );
        
        const daysWorked = new Set(logs.filter(r => r.type === 'in').map(r => r.timestamp.toDateString())).size;
        const totalHours = logs.filter(r => r.type === 'out').reduce((sum, r) => {
            const timeIn = logs.find(l => l.type === 'in' && l.timestamp.toDateString() === r.timestamp.toDateString());
            return sum + (timeIn ? (r.timestamp - timeIn.timestamp) / (1000 * 60 * 60) : 0);
        }, 0);
        
        userStats[uname] = {
            user: USERS[uname],
            daysWorked,
            totalHours: totalHours.toFixed(1),
            estimatedPay: Math.floor(totalHours / 8 * USERS[uname].baseRate)
        };
    });
    
    container.innerHTML = `
        <div style="margin-bottom: 20px; padding: 16px; background: rgba(0,0,0,0.2); border-radius: 12px;">
            <h3 style="margin-bottom: 12px;">Last 30 Days Summary</h3>
            <div class="table-scroll-container">
                <table class="report-table">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Branch</th>
                            <th>Days Worked</th>
                            <th>Total Hours</th>
                            <th>Est. Pay</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${Object.values(userStats).map(s => `
                            <tr>
                                <td>${s.user.name}</td>
                                <td>${BRANCHES[s.user.branch].name.split(' - ')[0]}</td>
                                <td>${s.daysWorked}</td>
                                <td>${s.totalHours}</td>
                                <td style="text-align: right; font-weight: bold;">?${s.estimatedPay}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function updateRate(username) {
    const newRate = parseFloat(document.getElementById(`rate-${username}`).value);
    if (newRate && newRate > 0) {
        USERS[username].baseRate = newRate;
        showToast(`Rate updated for ${USERS[username].name}`, 'success');
        renderCurrentPayroll();
    }
}

// ==========================================
// UTILITIES
// ==========================================

function setupAutocomplete() {
    const input = document.getElementById('barcode-input');
    const list = document.getElementById('autocomplete-list');

    input.addEventListener('input', function() {
        const val = this.value.toLowerCase();
        const inventory = getInventory();
        list.innerHTML = '';
        
        if (!val) { list.style.display = 'none'; return; }

        const matches = inventory.filter(item => 
            item.name.toLowerCase().includes(val) || 
            item.id.toLowerCase().includes(val)
        );

        if (matches.length > 0) {
            list.style.display = 'block';
            matches.slice(0, 5).forEach(item => {
                const div = document.createElement('div');
                div.className = 'autocomplete-item';
                div.innerHTML = `<span>${item.name}</span><span>?${item.sellingPrice.toFixed(2)} | Stock: ${item.stock}</span>`;
                div.onclick = () => {
                    addToCart(item);
                    input.value = '';
                    list.style.display = 'none';
                };
                list.appendChild(div);
            });
        } else {
            list.style.display = 'none';
        }
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !list.contains(e.target)) {
            list.style.display = 'none';
        }
    });
}

function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options).toUpperCase();
}

function startClock() {
    updateClock();
    clockInterval = setInterval(updateClock, 1000);
}

function updateClock() {
    const now = new Date();
    document.getElementById('live-clock').textContent = now.toLocaleTimeString('en-US', { hour12: false });
}

let toastTimeout;
function showToast(message, type = 'info') {
    const container = document.getElementById('header-notify-area');
    container.innerHTML = '';
    clearTimeout(toastTimeout);

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '?', error: '?', warning: '?', info: '?' };
    
    toast.innerHTML = `<span style="font-size: 16px;">${icons[type]}</span><span>${message}</span>`;
    container.appendChild(toast);

    toastTimeout = setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => container.innerHTML = '', 300);
    }, 3000);
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Hotkeys - Updated for new button layout
document.addEventListener('keydown', (e) => {
    if(document.getElementById('cash-modal').classList.contains('active')) {
        if(e.key === 'Enter') confirmCashPayment();
        if(e.key === 'Escape') closeModal('cash-modal');
        return;
    }
    if(document.getElementById('messenger-modal').classList.contains('active')) {
        if(e.key === 'Enter') sendMessage();
        if(e.key === 'Escape') closeMessenger();
        return;
    }
    if(document.getElementById('login-screen').style.display !== 'none') return;
    
    // Row 1 - Primary Operations
    switch(e.key) {
        case 'F1': e.preventDefault(); openCashModal(); break;
        case 'F2': e.preventDefault(); processPayment('ewallet', document.querySelector('.btn-ewallet')); break;
        case 'F3': e.preventDefault(); openCashInOutModal(); break;
        case 'F5': e.preventDefault(); toggleVoidMode(); break;
        case 'F10': e.preventDefault(); openMessenger(); break;
        
        // Row 2 - Daily Reports
        case 'F6': e.preventDefault(); checkAuthAndOpen('reports'); break;
        case 'F7': e.preventDefault(); checkAuthAndOpen('dailySold'); break;
        case 'F8': e.preventDefault(); checkAuthAndOpen('cashflow'); break;
        case 'F9': e.preventDefault(); checkAuthAndOpen('logs'); break;
        
        // Row 3 - Admin Only
        case 'F11': e.preventDefault(); checkAuthAndOpen('inventory'); break;
        case 'F12': e.preventDefault(); checkAuthAndOpen('productList'); break;
    }
    
    // Ctrl + Function keys for additional admin features
    if (e.ctrlKey) {
        switch(e.key) {
            case 'F1': e.preventDefault(); checkAuthAndOpen('profitLoss'); break;
            case 'F2': e.preventDefault(); checkAuthAndOpen('payroll'); break;
            case 'F3': e.preventDefault(); openBIRModal(); break;
        }
    }
});

// Update login info text
document.getElementById('login-username').addEventListener('input', function() {
    const username = this.value.trim();
    if (USERS[username]) {
        document.getElementById('login-info').textContent = `Logging in as ${USERS[username].name}`;
    } else {
        document.getElementById('login-info').textContent = 'Logging in as...';
    }
});

setInterval(updateDate, 60000);

floodHistoricalData();

messageInterval = setInterval(() => {
    if (Math.random() > 0.8 && currentUser) {
        const senders = Object.keys(USERS).filter(u => u !== currentUser.username);
        const randomSender = senders[Math.floor(Math.random() * senders.length)];
        const senderData = USERS[randomSender];
        
        const messages = [
            'Hey, how are sales today?', 'Do we need restock?', 
            'Customer issue, need help', 'Shift change soon', 
            'Great job team!', 'Printer ok?', 'Cash balance check'
        ];
        
        const newMsg = {
            id: Date.now(),
            sender: randomSender,
            senderName: senderData.name,
            branch: senderData.branch,
            text: messages[Math.floor(Math.random() * messages.length)],
            timestamp: new Date(),
            readBy: []
        };
        
        MESSAGES.push(newMsg);
        updateUnreadBadge();
        
        if (!document.getElementById('messenger-modal').classList.contains('active')) {
            showToast(`New message from ${senderData.name}`, 'info');
        } else {
            renderMessages();
        }
    }
}, 20000);