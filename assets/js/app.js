let sales = [];
let categories = [];
let products = [];
let currentFilter = { categoryId: '' };

function getEl(id) {
  return document.getElementById(id);
}

function setValue(id, value) {
  const el = getEl(id);
  if (el) el.value = value;
}

function getValue(id) {
  const el = getEl(id);
  return el ? el.value : '';
}

function setHTML(id, html) {
  const el = getEl(id);
  if (el) el.innerHTML = html;
}

function setText(id, text) {
  const el = getEl(id);
  if (el) el.textContent = text;
}

function setDisplay(id, display) {
  const el = getEl(id);
  if (el) el.style.display = display;
}

function initData() {
  const savedSales = localStorage.getItem('sales');
  const savedCategories = localStorage.getItem('categories');
  const savedProducts = localStorage.getItem('products');
  
  sales = savedSales ? JSON.parse(savedSales) : [];
  categories = savedCategories ? JSON.parse(savedCategories) : [];
  products = savedProducts ? JSON.parse(savedProducts) : [];
  
  if (categories.length === 0) {
    categories = [
      { id: 1, name: 'อาหาร' },
      { id: 2, name: 'เครื่องดื่ม' },
      { id: 3, name: 'ของใช้' }
    ];
    saveCategories();
  }
  
  if (products.length === 0) {
    products = [
      { id: 1, name: 'ข้าวผัด' },
      { id: 2, name: 'กาแฟ' },
      { id: 3, name: 'น้ำดื่ม' }
    ];
    saveProducts();
  }
}

function saveSales() {
  try {
    localStorage.setItem('sales', JSON.stringify(sales));
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      showAlert('formAlert', 'พื้นที่จัดเก็บเต็ม ไม่สามารถบันทึกข้อมูลได้', 'error');
    }
    throw e;
  }
}

function saveCategories() {
  try {
    localStorage.setItem('categories', JSON.stringify(categories));
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      showAlert('categoryAlert', 'พื้นที่จัดเก็บเต็ม กรุณาลบรูปภาพบางส่วนหรือลดขนาดรูปภาพ', 'error');
    }
    throw e;
  }
}

function saveProducts() {
  try {
    localStorage.setItem('products', JSON.stringify(products));
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      showAlert('productAlert', 'พื้นที่จัดเก็บเต็ม กรุณาลบรูปภาพบางส่วนหรือลดขนาดรูปภาพ', 'error');
    }
    throw e;
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatMonth(monthStr) {
  if (!monthStr) return '';
  const monthNames = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
                      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  const parts = monthStr.split('-');
  if (parts.length === 2) {
    const monthIndex = parseInt(parts[1], 10) - 1;
    return `${monthNames[monthIndex]} ${parseInt(parts[0]) + 543}`;
  }
  return monthStr;
}

function formatNumber(num) {
  return parseFloat(num || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function showAlert(elementId, message, type) {
  showFloatingNotification(message, type);
}

function showFloatingNotification(message, type) {
  const notification = getEl('floatingNotification');
  const textEl = getEl('notificationText');
  
  if (!notification || !textEl) return;
  
  notification.className = 'floating-notification';
  textEl.textContent = message;
  
  setTimeout(() => {
    notification.classList.add('show', type);
  }, 10);
  
  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
  
  setTimeout(() => {
    notification.classList.remove(type);
  }, 3500);
}

function showConfirm(message, onConfirm) {
  const modal = getEl('confirmModal');
  const messageEl = getEl('confirmMessage');
  const okBtn = getEl('confirmOk');
  const cancelBtn = getEl('confirmCancel');
  const overlay = modal.querySelector('.confirm-overlay');
  
  if (!modal || !messageEl || !okBtn || !cancelBtn) return;
  
  messageEl.textContent = message;
  modal.classList.add('show');
  
  function handleConfirm() {
    modal.classList.remove('show');
    cleanup();
    if (onConfirm) onConfirm();
  }
  
  function handleCancel() {
    modal.classList.remove('show');
    cleanup();
  }
  
  function cleanup() {
    okBtn.removeEventListener('click', handleConfirm);
    cancelBtn.removeEventListener('click', handleCancel);
    overlay.removeEventListener('click', handleCancel);
  }
  
  okBtn.addEventListener('click', handleConfirm);
  cancelBtn.addEventListener('click', handleCancel);
  overlay.addEventListener('click', handleCancel);
}

function showPage(page) {
  setDisplay('homePage', page === 'home' ? 'block' : 'none');
  setDisplay('categoriesPage', page === 'categories' ? 'block' : 'none');
  setDisplay('productsPage', page === 'products' ? 'block' : 'none');
  
  if (page === 'categories') {
    renderCategories();
    renderCategoryOptions();
  } else if (page === 'products') {
    renderProducts();
    renderProductOptions();
  } else {
    renderAll();
  }
}

function renderCategories() {
  const tbody = getEl('categoriesTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  categories.forEach((cat, index) => {
    const imgHtml = cat.image 
      ? `<img src="${cat.image}" class="item-icon" alt="${cat.name}">` 
      : '<div class="item-icon-placeholder">📁</div>';
    
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${imgHtml}</td>
        <td>${cat.name}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary me-1" onclick="editCategory(${cat.id})">แก้ไข</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteCategory(${cat.id})">ลบ</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function renderCategoryOptions() {
  const selects = [getEl('categoryId'), getEl('filterCategory')];
  
  selects.forEach(select => {
    if (!select) return;
    const currentValue = select.value;
    const isFilter = select.id === 'filterCategory';
    
    select.innerHTML = isFilter ? '<option value="">ทุกหมวดหมู่</option>' : '<option value="">-- เลือกหมวดหมู่ --</option>';
    
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat.id;
      option.textContent = cat.name;
      select.appendChild(option);
    });
    
    select.value = currentValue;
  });
}

function renderProducts() {
  const tbody = getEl('productsTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  products.forEach((prod, index) => {
    const imgHtml = prod.image 
      ? `<img src="${prod.image}" class="item-icon" alt="${prod.name}">` 
      : '<div class="item-icon-placeholder">🛍️</div>';
    
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${imgHtml}</td>
        <td>${prod.name}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary me-1" onclick="editProduct(${prod.id})">แก้ไข</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${prod.id})">ลบ</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function renderProductOptions() {
  const select = getEl('saleItem');
  if (!select) return;
  
  const currentValue = select.value;
  
  select.innerHTML = '<option value="">-- เลือกสินค้า --</option>';
  
  products.forEach(prod => {
    const option = document.createElement('option');
    option.value = prod.name;
    option.textContent = prod.name;
    if (prod.image) {
      option.setAttribute('data-image', prod.image);
    }
    select.appendChild(option);
  });
  
  select.value = currentValue;
}

function getProductImage(productName) {
  const product = products.find(p => p.name === productName);
  return product && product.image ? product.image : null;
}

function getFilteredSales() {
  if (!currentFilter.categoryId) {
    return sales;
  }
  return sales.filter(s => s.category_id == currentFilter.categoryId);
}

function getDailySummary(limit = 30) {
  const filteredSales = getFilteredSales();
  const grouped = {};
  
  filteredSales.forEach(s => {
    const date = s.sale_date;
    if (!grouped[date]) {
      grouped[date] = { sale_date: date, total_sales: 0, total_profit: 0, count: 0 };
    }
    grouped[date].total_sales += parseFloat(s.amount || 0);
    grouped[date].total_profit += parseFloat(s.profit || 0);
    grouped[date].count++;
  });
  
  return Object.values(grouped)
    .sort((a, b) => b.sale_date.localeCompare(a.sale_date))
    .slice(0, limit);
}

function getMonthlySummary(limit = 24) {
  const filteredSales = getFilteredSales();
  const grouped = {};
  
  filteredSales.forEach(s => {
    const month = s.sale_date.substring(0, 7);
    if (!grouped[month]) {
      grouped[month] = { month, total_sales: 0, total_profit: 0, count: 0 };
    }
    grouped[month].total_sales += parseFloat(s.amount || 0);
    grouped[month].total_profit += parseFloat(s.profit || 0);
    grouped[month].count++;
  });
  
  return Object.values(grouped)
    .sort((a, b) => b.month.localeCompare(a.month))
    .slice(0, limit);
}

function renderLatestSales() {
  const tbody = getEl('latestSalesBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  const latest = [...sales]
    .sort((a, b) => b.id - a.id)
    .slice(0, 50);
  
  latest.forEach(s => {
    const productImage = getProductImage(s.item);
    const imgHtml = productImage 
      ? `<img src="${productImage}" class="item-icon" alt="${s.item}">` 
      : '<div class="item-icon-placeholder">🛍️</div>';
    
    const row = `
      <tr>
        <td>${s.id}</td>
        <td>${formatDate(s.sale_date)}</td>
        <td>
          <div class="d-flex align-items-center gap-2">
            ${imgHtml}
            <span>${s.item}</span>
          </div>
        </td>
        <td class="text-end">${formatNumber(s.amount)}</td>
        <td class="text-end text-muted">${formatNumber(s.profit)}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-outline-primary me-1" onclick="editSale(${s.id})">แก้ไข</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteSale(${s.id}, '${s.item}')">ลบ</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function renderDailySummary() {
  const list = getEl('dailySummaryList');
  if (!list) return;
  
  list.innerHTML = '';
  
  const daily = getDailySummary(30);
  
  daily.forEach(d => {
    const ts = parseFloat(d.total_sales || 0);
    const tp = parseFloat(d.total_profit || 0);
    const cost = ts - tp;
    
    const daySales = sales.filter(s => s.sale_date === d.sale_date);
    const uniqueProducts = [...new Set(daySales.map(s => s.item))];
    const productImages = uniqueProducts
      .map(productName => {
        const img = getProductImage(productName);
        return img ? `<img src="${img}" class="item-icon-small" alt="${productName}" title="${productName}">` : '';
      })
      .filter(img => img)
      .slice(0, 5)
      .join('');
    
    const item = `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div class="me-auto">
          <a href="#" onclick="viewDayDetail('${d.sale_date}'); return false;" class="text-decoration-none fw-semibold text-dark">${formatDate(d.sale_date)}</a>
          <div class="small text-muted">${d.sale_date}</div>
          ${productImages ? `<div class="mt-1 d-flex gap-1">${productImages}</div>` : ''}
        </div>
        <div class="text-end">
          <div>รวม ${formatNumber(ts)}</div>
          <div class="small text-muted">กำไร ${formatNumber(tp)}</div>
          <div class="small text-muted">เฉพาะทุน ${formatNumber(cost)}</div>
        </div>
      </li>
    `;
    list.innerHTML += item;
  });
}

function renderMonthlySummary() {
  const list = getEl('monthlySummaryList');
  if (!list) return;
  
  list.innerHTML = '';
  
  const monthly = getMonthlySummary(24);
  
  monthly.forEach(m => {
    const mts = parseFloat(m.total_sales || 0);
    const mtp = parseFloat(m.total_profit || 0);
    const mcost = mts - mtp;
    
    const item = `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div class="me-auto">
          <a href="#" onclick="viewMonthDetail('${m.month}'); return false;" class="text-decoration-none fw-semibold text-dark">${formatMonth(m.month)}</a>
          <div class="small text-muted">${m.month}</div>
        </div>
        <div class="text-end">
          <div>รวม ${formatNumber(mts)}</div>
          <div class="small text-muted">กำไร ${formatNumber(mtp)}</div>
          <div class="small text-muted">เฉพาะทุน ${formatNumber(mcost)}</div>
        </div>
      </li>
    `;
    list.innerHTML += item;
  });
}

function renderAll() {
  renderCategoryOptions();
  renderProductOptions();
  renderLatestSales();
  renderDailySummary();
  renderMonthlySummary();
}

function addCategory(name, image) {
  const maxId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) : 0;
  const newCategory = { id: maxId + 1, name, image: image || '' };
  categories.push(newCategory);
  try {
    saveCategories();
    renderCategories();
    renderCategoryOptions();
    showAlert('categoryAlert', 'เพิ่มหมวดหมู่สำเร็จ', 'success');
  } catch (e) {
    categories.pop();
    renderCategories();
  }
}

let editingCategoryImage = null;

function editCategory(id) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return;
  
  setValue('editCategoryId', cat.id);
  setValue('categoryName', cat.name);
  
  editingCategoryImage = cat.image || null;
  
  const preview = getEl('categoryImagePreview');
  if (cat.image && preview) {
    const img = preview.querySelector('img');
    if (img) img.src = cat.image;
    preview.style.display = 'block';
  }
  
  setText('categoryFormLabel', 'แก้ไขหมวดหมู่');
  setText('categorySubmitBtn', 'บันทึกการแก้ไข');
  setDisplay('categoryCancelBtn', 'block');
  
  getEl('categoryName').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditCategory() {
  const form = getEl('addCategoryForm');
  if (form) form.reset();
  
  setValue('editCategoryId', '');
  editingCategoryImage = null;
  setText('categoryFormLabel', 'ชื่อหมวดหมู่ใหม่');
  setText('categorySubmitBtn', 'เพิ่ม');
  setDisplay('categoryCancelBtn', 'none');
  
  const preview = getEl('categoryImagePreview');
  if (preview) preview.style.display = 'none';
}

function removeCategoryImage() {
  editingCategoryImage = null;
  const preview = getEl('categoryImagePreview');
  if (preview) preview.style.display = 'none';
  
  const imageInput = getEl('categoryImage');
  if (imageInput) imageInput.value = '';
}

function updateCategory(id, name, image) {
  const index = categories.findIndex(c => c.id === id);
  if (index !== -1) {
    const oldCategory = { ...categories[index] };
    categories[index] = { id, name, image: image || '' };
    try {
      saveCategories();
      renderCategories();
      renderCategoryOptions();
      showAlert('categoryAlert', 'แก้ไขหมวดหมู่สำเร็จ', 'success');
    } catch (e) {
      categories[index] = oldCategory;
      renderCategories();
    }
  }
}

function deleteCategory(id) {
  showConfirm('คุณแน่ใจที่จะลบหมวดหมู่นี้หรือไม่?', function() {
    categories = categories.filter(c => c.id !== id);
    
    sales.forEach(s => {
      if (s.category_id == id) {
        s.category_id = '';
      }
    });
    
    saveCategories();
    saveSales();
    renderCategories();
    renderCategoryOptions();
    showAlert('categoryAlert', 'ลบหมวดหมู่สำเร็จ', 'success');
  });
}

function addProduct(name, image) {
  const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
  const newProduct = { id: maxId + 1, name, image: image || '' };
  products.push(newProduct);
  try {
    saveProducts();
    renderProducts();
    renderProductOptions();
    showAlert('productAlert', 'เพิ่มสินค้าสำเร็จ', 'success');
  } catch (e) {
    products.pop();
    renderProducts();
  }
}

function readImageFile(file, callback) {
  if (!file) {
    callback(null);
    return;
  }
  
  const maxWidth = 400;
  const maxHeight = 400;
  const quality = 0.7;
  
  const img = new Image();
  const reader = new FileReader();
  
  reader.onload = function(e) {
    img.src = e.target.result;
  };
  
  img.onload = function() {
    let width = img.width;
    let height = img.height;
    
    if (width > maxWidth || height > maxHeight) {
      if (width > height) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      } else {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }
    }
    
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    
    const compressedData = canvas.toDataURL('image/jpeg', quality);
    callback(compressedData);
  };
  
  img.onerror = function() {
    callback(null);
  };
  
  reader.readAsDataURL(file);
}

let editingProductImage = null;

function editProduct(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  
  setValue('editProductId', prod.id);
  setValue('productName', prod.name);
  
  editingProductImage = prod.image || null;
  
  const preview = getEl('productImagePreview');
  if (prod.image && preview) {
    const img = preview.querySelector('img');
    if (img) img.src = prod.image;
    preview.style.display = 'block';
  }
  
  setText('productFormLabel', 'แก้ไขสินค้า');
  setText('productSubmitBtn', 'บันทึกการแก้ไข');
  setDisplay('productCancelBtn', 'block');
  
  getEl('productName').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditProduct() {
  const form = getEl('addProductForm');
  if (form) form.reset();
  
  setValue('editProductId', '');
  editingProductImage = null;
  setText('productFormLabel', 'ชื่อสินค้าใหม่');
  setText('productSubmitBtn', 'เพิ่ม');
  setDisplay('productCancelBtn', 'none');
  
  const preview = getEl('productImagePreview');
  if (preview) preview.style.display = 'none';
}

function removeProductImage() {
  editingProductImage = null;
  const preview = getEl('productImagePreview');
  if (preview) preview.style.display = 'none';
  
  const imageInput = getEl('productImage');
  if (imageInput) imageInput.value = '';
}

function updateProduct(id, name, image) {
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    const oldProduct = { ...products[index] };
    products[index] = { id, name, image: image || '' };
    try {
      saveProducts();
      renderProducts();
      renderProductOptions();
      showAlert('productAlert', 'แก้ไขสินค้าสำเร็จ', 'success');
    } catch (e) {
      products[index] = oldProduct;
      renderProducts();
    }
  }
}

function deleteProduct(id) {
  showConfirm('คุณแน่ใจที่จะลบสินค้านี้หรือไม่?', function() {
    products = products.filter(p => p.id !== id);
    saveProducts();
    renderProducts();
    renderProductOptions();
    showAlert('productAlert', 'ลบสินค้าสำเร็จ', 'success');
  });
}

function addSale(saleData) {
  const maxId = sales.length > 0 ? Math.max(...sales.map(s => s.id)) : 0;
  sales.push({
    id: maxId + 1,
    ...saleData
  });
  saveSales();
  renderAll();
  showAlert('formAlert', 'บันทึกการขายสำเร็จ', 'success');
}

function updateSale(id, saleData) {
  const index = sales.findIndex(s => s.id === id);
  if (index !== -1) {
    sales[index] = { id, ...saleData };
    saveSales();
    renderAll();
    showAlert('formAlert', 'แก้ไขการขายสำเร็จ', 'success');
  }
}

function deleteSale(id, item) {
  showConfirm(`คุณแน่ใจที่จะลบ: "${item}" ?`, function() {
    sales = sales.filter(s => s.id !== id);
    saveSales();
    renderAll();
    showAlert('formAlert', 'ลบการขายสำเร็จ', 'success');
  });
}

function editSale(id) {
  const sale = sales.find(s => s.id === id);
  if (!sale) return;
  
  setValue('editSaleId', sale.id);
  setValue('saleDate', sale.sale_date);
  setValue('categoryId', sale.category_id || '');
  setValue('saleItem', sale.item);
  setValue('saleAmount', sale.amount);
  setValue('saleProfit', sale.profit);
  
  setText('formTitle', 'แก้ไขบันทึกการขาย');
  setText('submitBtn', 'บันทึกการแก้ไข');
  setDisplay('cancelBtn', 'inline-block');
  
  const saleItemEl = getEl('saleItem');
  if (saleItemEl) saleItemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function cancelEdit() {
  const form = getEl('saleForm');
  if (form) form.reset();
  
  setValue('editSaleId', '');
  setText('formTitle', 'เพิ่มบันทึกการขาย');
  setText('submitBtn', 'บันทึก');
  setDisplay('cancelBtn', 'none');
  
  const today = new Date().toISOString().split('T')[0];
  setValue('saleDate', today);
}

function viewDayDetail(date) {
  const filteredSales = getFilteredSales();
  const daySales = filteredSales.filter(s => s.sale_date === date);
  
  if (daySales.length === 0) {
    showAlert('formAlert', 'ไม่มีข้อมูลสำหรับวันนี้', 'warning');
    return;
  }
  
  let sumSales = 0;
  let sumProfit = 0;
  daySales.forEach(s => {
    sumSales += parseFloat(s.amount || 0);
    sumProfit += parseFloat(s.profit || 0);
  });
  const sumCost = sumSales - sumProfit;
  
  setText('detailTitle', `รายละเอียดวันที่ ${formatDate(date)}`);
  setHTML('detailSummary', `
    <strong>รวม ${formatNumber(sumSales)}</strong>
    <div class="small text-muted">กำไร ${formatNumber(sumProfit)} &nbsp; เฉพาะทุน ${formatNumber(sumCost)}</div>
  `);
  
  const tbody = getEl('detailTableBody');
  if (tbody) {
    tbody.innerHTML = '';
    daySales.forEach(s => {
      const productImage = getProductImage(s.item);
      const imgHtml = productImage 
        ? `<img src="${productImage}" class="item-icon" alt="${s.item}">` 
        : '<div class="item-icon-placeholder">🛍️</div>';
      
      tbody.innerHTML += `
        <tr>
          <td>${s.id}</td>
          <td>${formatDate(s.sale_date)}</td>
          <td>
            <div class="d-flex align-items-center gap-2">
              ${imgHtml}
              <span>${s.item}</span>
            </div>
          </td>
          <td class="text-end">${formatNumber(s.amount)}</td>
          <td class="text-end">${formatNumber(s.profit)}</td>
        </tr>
      `;
    });
  }
  
  setDisplay('detailCard', 'block');
  const detailCard = getEl('detailCard');
  if (detailCard) detailCard.scrollIntoView({ behavior: 'smooth' });
}

function viewMonthDetail(month) {
  const filteredSales = getFilteredSales();
  const monthSales = filteredSales.filter(s => s.sale_date.startsWith(month));
  
  if (monthSales.length === 0) {
    showAlert('formAlert', 'ไม่มีข้อมูลสำหรับเดือนนี้', 'warning');
    return;
  }
  
  let sumSales = 0;
  let sumProfit = 0;
  monthSales.forEach(s => {
    sumSales += parseFloat(s.amount || 0);
    sumProfit += parseFloat(s.profit || 0);
  });
  const sumCost = sumSales - sumProfit;
  
  setText('detailTitle', `รายละเอียดเดือน ${formatMonth(month)}`);
  setHTML('detailSummary', `
    <strong>รวม ${formatNumber(sumSales)}</strong>
    <div class="small text-muted">กำไร ${formatNumber(sumProfit)} &nbsp; เฉพาะทุน ${formatNumber(sumCost)}</div>
  `);
  
  const tbody = getEl('detailTableBody');
  if (tbody) {
    tbody.innerHTML = '';
    monthSales.forEach(s => {
      const productImage = getProductImage(s.item);
      const imgHtml = productImage 
        ? `<img src="${productImage}" class="item-icon" alt="${s.item}">` 
        : '<div class="item-icon-placeholder">🛍️</div>';
      
      tbody.innerHTML += `
        <tr>
          <td>${s.id}</td>
          <td>${formatDate(s.sale_date)}</td>
          <td>
            <div class="d-flex align-items-center gap-2">
              ${imgHtml}
              <span>${s.item}</span>
            </div>
          </td>
          <td class="text-end">${formatNumber(s.amount)}</td>
          <td class="text-end">${formatNumber(s.profit)}</td>
        </tr>
      `;
    });
  }
  
  setDisplay('detailCard', 'block');
  const detailCard = getEl('detailCard');
  if (detailCard) detailCard.scrollIntoView({ behavior: 'smooth' });
}

function closeDetail() {
  setDisplay('detailCard', 'none');
}

function showGrandTotal() {
  const filteredSales = getFilteredSales();
  
  let gtSales = 0;
  let gtProfit = 0;
  filteredSales.forEach(s => {
    gtSales += parseFloat(s.amount || 0);
    gtProfit += parseFloat(s.profit || 0);
  });
  const gtCost = gtSales - gtProfit;
  
  setText('gtSales', formatNumber(gtSales));
  setText('gtProfit', formatNumber(gtProfit));
  setText('gtCost', formatNumber(gtCost));
  setText('gtRecords', filteredSales.length);
  
  const daily = getDailySummary(1000);
  const tbody = getEl('allDailySummaryBody');
  if (tbody) {
    tbody.innerHTML = '';
    
    daily.forEach(d => {
      const ts = parseFloat(d.total_sales || 0);
      const tp = parseFloat(d.total_profit || 0);
      const tc = ts - tp;
      
      tbody.innerHTML += `
        <tr>
          <td>${formatDate(d.sale_date)}<br><small class="text-muted">${d.sale_date}</small></td>
          <td class="text-end">${formatNumber(ts)}</td>
          <td class="text-end text-success">${formatNumber(tp)}</td>
          <td class="text-end text-warning">${formatNumber(tc)}</td>
        </tr>
      `;
    });
  }
  
  setDisplay('grandTotalCard', 'block');
  const grandTotalCard = getEl('grandTotalCard');
  if (grandTotalCard) grandTotalCard.scrollIntoView({ behavior: 'smooth' });
}

function closeGrandTotal() {
  setDisplay('grandTotalCard', 'none');
}

function filterByCategory() {
  const categoryId = getValue('filterCategory');
  currentFilter.categoryId = categoryId;
  renderAll();
}

document.addEventListener('DOMContentLoaded', function() {
  initData();
  
  const toggle = getEl('darkToggle');
  const body = document.body;
  
  if (toggle) {
    function applyMode(mode) {
      if (mode === 'dark') {
        body.classList.add('dark-mode');
        toggle.textContent = 'Light';
        toggle.classList.remove('btn-outline-dark');
        toggle.classList.add('btn-outline-light');
        toggle.setAttribute('aria-pressed', 'true');
      } else {
        body.classList.remove('dark-mode');
        toggle.textContent = 'Dark';
        toggle.classList.remove('btn-outline-light');
        toggle.classList.add('btn-outline-dark');
        toggle.setAttribute('aria-pressed', 'false');
      }
    }
    
    const saved = localStorage.getItem('theme') || 'light';
    applyMode(saved);
    
    toggle.addEventListener('click', function() {
      const cur = body.classList.contains('dark-mode') ? 'dark' : 'light';
      const next = cur === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyMode(next);
    });
  }
  
  const today = new Date().toISOString().split('T')[0];
  setValue('saleDate', today);
  
  const currentMonth = today.substring(0, 7);
  setValue('viewMonth', currentMonth);
  
  const saleForm = getEl('saleForm');
  if (saleForm) {
    saleForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const saleData = {
        sale_date: getValue('saleDate'),
        category_id: getValue('categoryId'),
        item: getValue('saleItem'),
        amount: parseFloat(getValue('saleAmount')),
        profit: parseFloat(getValue('saleProfit'))
      };
      
      const editId = getValue('editSaleId');
      
      if (editId) {
        updateSale(parseInt(editId), saleData);
        cancelEdit();
      } else {
        addSale(saleData);
        this.reset();
        setValue('saleDate', today);
      }
    });
  }
  
  const categoryImageInput = getEl('categoryImage');
  if (categoryImageInput) {
    categoryImageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      const preview = getEl('categoryImagePreview');
      if (file) {
        readImageFile(file, function(imageData) {
          if (preview) {
            const img = preview.querySelector('img');
            if (img) img.src = imageData;
            preview.style.display = 'block';
          }
        });
      } else {
        if (preview) preview.style.display = 'none';
      }
    });
  }
  
  const addCategoryForm = getEl('addCategoryForm');
  if (addCategoryForm) {
    addCategoryForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = getValue('categoryName').trim();
      const imageFile = getEl('categoryImage').files[0];
      const editId = getValue('editCategoryId');
      
      if (name) {
        if (editId) {
          if (imageFile) {
            readImageFile(imageFile, function(imageData) {
              updateCategory(parseInt(editId), name, imageData);
              cancelEditCategory();
            });
          } else {
            updateCategory(parseInt(editId), name, editingCategoryImage);
            cancelEditCategory();
          }
        } else {
          if (imageFile) {
            readImageFile(imageFile, function(imageData) {
              addCategory(name, imageData);
              addCategoryForm.reset();
              const preview = getEl('categoryImagePreview');
              if (preview) preview.style.display = 'none';
            });
          } else {
            addCategory(name, null);
            addCategoryForm.reset();
          }
        }
      }
    });
  }
  
  const productImageInput = getEl('productImage');
  if (productImageInput) {
    productImageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      const preview = getEl('productImagePreview');
      if (file) {
        readImageFile(file, function(imageData) {
          if (preview) {
            const img = preview.querySelector('img');
            if (img) img.src = imageData;
            preview.style.display = 'block';
          }
        });
      } else {
        if (preview) preview.style.display = 'none';
      }
    });
  }
  
  const addProductForm = getEl('addProductForm');
  if (addProductForm) {
    addProductForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = getValue('productName').trim();
      const imageFile = getEl('productImage').files[0];
      const editId = getValue('editProductId');
      
      if (name) {
        if (editId) {
          if (imageFile) {
            readImageFile(imageFile, function(imageData) {
              updateProduct(parseInt(editId), name, imageData);
              cancelEditProduct();
            });
          } else {
            updateProduct(parseInt(editId), name, editingProductImage);
            cancelEditProduct();
          }
        } else {
          if (imageFile) {
            readImageFile(imageFile, function(imageData) {
              addProduct(name, imageData);
              addProductForm.reset();
              const preview = getEl('productImagePreview');
              if (preview) preview.style.display = 'none';
            });
          } else {
            addProduct(name, null);
            addProductForm.reset();
          }
        }
      }
    });
  }
  
  const viewDayForm = getEl('viewDayForm');
  if (viewDayForm) {
    viewDayForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const date = getValue('viewDate');
      if (date) {
        viewDayDetail(date);
      }
    });
  }
  
  const viewMonthForm = getEl('viewMonthForm');
  if (viewMonthForm) {
    viewMonthForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const month = getValue('viewMonth');
      if (month) {
        viewMonthDetail(month);
      }
    });
  }
  
  showPage('home');
});
