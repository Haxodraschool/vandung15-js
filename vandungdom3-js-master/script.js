// =====================================================
// BÀI TẬP: SỬ DỤNG localStorage ĐỂ LƯU TRỮ DỮ LIỆU
// =====================================================

// ----- SO SÁNH localStorage VÀ sessionStorage -----
// 
// 1. Thời gian lưu trữ:
//    - localStorage: luu tru du lieu vinh vien, nghia la du minh tat trinh duyet roi mo lai thi du lieu van con
//    - sessionStorage: chi luu tru tam thoi trong phien lam viec, khi dong tab hoac trinh duyet thi mat het
// 
// 2. Pham vi chia se:
//    - localStorage: tat ca cac tab cung trang web deu truy cap duoc chung du lieu
//    - sessionStorage: moi tab co du lieu rieng, tab nay khong thay du lieu tab kia
// 
// 3. Dung luong:
//    - ca hai deu cho phep luu khoang 5-10MB tuy trinh duyet
//    - nhieu hon cookie (cookie chi duoc 4KB thoi)
// 
// 4. Cach su dung:
//    - localStorage.setItem('key', 'value') - de luu
//    - localStorage.getItem('key') - de lay du lieu
//    - localStorage.removeItem('key') - de xoa 1 muc
//    - localStorage.clear() - de xoa het
//    - sessionStorage cung tuong tu y het cach dung
// 
// 5. Khi nao dung cai nao:
//    - localStorage: khi can luu thong tin lau dai nhu gio hang, cai dat nguoi dung
//    - sessionStorage: khi chi can luu tam trong 1 phien nhu form dang dien do, du lieu tam thoi
//
// ----- KET THUC PHAN SO SANH -----


// Lấy các phần tử DOM
const productNameInput = document.getElementById('product-name-input');
const productPriceInput = document.getElementById('product-price-input');
const productIdToEdit = document.getElementById('product-id-to-edit');
const addProductBtn = document.getElementById('add-product-btn');
const updateProductBtn = document.getElementById('update-product-btn');
const productTableBody = document.querySelector('#product-table tbody');

// Biến đếm ID sản phẩm
let productIdCounter = 2;

// Mang chua du lieu san pham
// minh dung mang de de quan ly hon, roi moi luu vao localStorage
let products = [];

// KEY de luu tru trong localStorage
// dat thanh hang so de khong bi go sai ten
const STORAGE_KEY = 'products_data';

// =====================================================
// CAC HAM LAM VIEC VOI localStorage
// =====================================================

// Ham luu du lieu vao localStorage
// localStorage chi luu duoc chuoi (string) nen phai doi mang thanh JSON
function saveToLocalStorage() {
  // JSON.stringify doi mang/object thanh chuoi de luu
  // vi localStorage chi luu duoc text thoi, khong luu truc tiep mang duoc
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  
  // neu dung sessionStorage thi thay bang:
  // sessionStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  // nhung khi do du lieu se mat khi dong tab
}

// Ham tai du lieu tu localStorage khi trang web load
function loadFromLocalStorage() {
  // lay du lieu tu localStorage ra
  const data = localStorage.getItem(STORAGE_KEY);
  
  // neu co du lieu thi parse lai thanh mang
  // JSON.parse doi chuoi JSON nguoc lai thanh mang/object
  if (data) {
    products = JSON.parse(data);
    
    // tim id lon nhat de tiep tuc dem
    // tranh truong hop id bi trung khi them san pham moi
    if (products.length > 0) {
      const maxId = Math.max(...products.map(p => p.id));
      productIdCounter = maxId + 1;
    }
    
    // hien thi lai cac san pham len bang
    renderProducts();
  } else {
    // neu chua co du lieu trong localStorage thi lay san pham mac dinh tu HTML
    loadDefaultProducts();
  }
}

// Ham lay san pham mac dinh tu bang HTML (neu chua co trong localStorage)
function loadDefaultProducts() {
  const rows = productTableBody.querySelectorAll('tr');
  rows.forEach(row => {
    const id = parseInt(row.getAttribute('data-id'));
    const name = row.querySelector('.product-name').textContent;
    const price = row.querySelector('.product-price').textContent;
    products.push({ id, name, price });
  });
  
  // luu luon vao localStorage
  saveToLocalStorage();
}

// Ham hien thi danh sach san pham len bang
function renderProducts() {
  // xoa het noi dung cu trong bang truoc
  productTableBody.innerHTML = '';
  
  // lap qua tung san pham va tao dong moi
  products.forEach(product => {
    const newRow = document.createElement('tr');
    newRow.setAttribute('data-id', product.id);
    newRow.className = 'border-b border-gray-200 hover:bg-gray-50';
    newRow.innerHTML = `
      <td class="px-4 py-3">${product.id}</td>
      <td class="product-name px-4 py-3">${product.name}</td>
      <td class="product-price px-4 py-3">${product.price}</td>
      <td class="px-4 py-3">
        <button class="edit-btn px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition mr-2">Sửa</button>
        <button class="delete-btn px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">Xóa</button>
      </td>
    `;
    productTableBody.appendChild(newRow);
  });
}

// =====================================================
// CAC HAM CRUD (THEM, SUA, XOA)
// =====================================================

// Hàm thêm sản phẩm mới
function addProduct() {
  const name = productNameInput.value.trim();
  const price = productPriceInput.value.trim();

  if (!name || !price) {
    alert('Vui lòng nhập đầy đủ thông tin sản phẩm!');
    return;
  }

  // tao doi tuong san pham moi
  const newProduct = {
    id: productIdCounter,
    name: name,
    price: price
  };
  
  // them vao mang
  products.push(newProduct);
  
  // luu vao localStorage - day la buoc quan trong
  // moi khi du lieu thay doi thi phai luu lai
  saveToLocalStorage();

  // Tăng ID counter
  productIdCounter++;

  // hien thi lai bang
  renderProducts();

  // Reset form
  productNameInput.value = '';
  productPriceInput.value = '';
}

// Hàm sửa sản phẩm
function editProduct(button) {
  const row = button.closest('tr');
  const id = row.getAttribute('data-id');
  const name = row.querySelector('.product-name').textContent;
  const price = row.querySelector('.product-price').textContent;

  // Điền thông tin vào form
  productNameInput.value = name;
  productPriceInput.value = price;
  productIdToEdit.value = id;

  // Hiển thị nút "Lưu Thay đổi" và ẩn nút "Thêm"
  addProductBtn.style.display = 'none';
  updateProductBtn.style.display = 'inline-block';
}

// Hàm cập nhật sản phẩm
function updateProduct() {
  const name = productNameInput.value.trim();
  const price = productPriceInput.value.trim();
  const id = parseInt(productIdToEdit.value);

  if (!name || !price) {
    alert('Vui lòng nhập đầy đủ thông tin sản phẩm!');
    return;
  }

  // tim san pham trong mang va cap nhat
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex !== -1) {
    products[productIndex].name = name;
    products[productIndex].price = price;
    
    // luu lai vao localStorage sau khi sua
    saveToLocalStorage();
    
    // hien thi lai bang
    renderProducts();
  }

  // Reset form
  productNameInput.value = '';
  productPriceInput.value = '';
  productIdToEdit.value = '';

  // Hiển thị nút "Thêm" và ẩn nút "Lưu Thay đổi"
  addProductBtn.style.display = 'inline-block';
  updateProductBtn.style.display = 'none';
}

// Hàm xóa sản phẩm
function deleteProduct(button) {
  if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
    const row = button.closest('tr');
    const id = parseInt(row.getAttribute('data-id'));
    
    // xoa san pham khoi mang
    // dung filter de tao mang moi khong chua san pham can xoa
    products = products.filter(p => p.id !== id);
    
    // luu lai vao localStorage sau khi xoa
    saveToLocalStorage();
    
    // hien thi lai bang
    renderProducts();
  }
}

// =====================================================
// EVENT LISTENERS VA KHOI DONG
// =====================================================

// Event listeners
addProductBtn.addEventListener('click', addProduct);
updateProductBtn.addEventListener('click', updateProduct);

// Event delegation cho các nút Sửa và Xóa
productTableBody.addEventListener('click', function(event) {
  if (event.target.classList.contains('edit-btn')) {
    editProduct(event.target);
  } else if (event.target.classList.contains('delete-btn')) {
    deleteProduct(event.target);
  }
});

// Khi trang web load xong thi tai du lieu tu localStorage
// day la su kien quan trong, chay dau tien khi mo trang
// neu khong co dong nay thi du lieu se khong hien thi lai sau khi refresh
window.addEventListener('DOMContentLoaded', loadFromLocalStorage);

// =====================================================
// GHI CHU BO SUNG VE localStorage
// =====================================================
// 
// Mot so loi thuong gap khi lam viec voi localStorage:
// 1. Quen JSON.stringify khi luu - se bi loi vi localStorage chi nhan string
// 2. Quen JSON.parse khi doc - se lay ve string thay vi mang/object
// 3. Luu qua nhieu du lieu - se bi day bo nho (khoang 5-10MB)
// 4. Luu thong tin nhay cam nhu mat khau - khong nen vi localStorage khong bao mat
//
// Uu diem cua localStorage so voi cookie:
// - dung luong lon hon (5-10MB so voi 4KB)
// - khong gui len server moi request nhu cookie
// - de su dung hon voi JavaScript
//
// Nhuoc diem:
// - chi luu duoc string, phai dung JSON de luu object/array
// - dong bo (synchronous) nen co the cham neu luu nhieu du lieu
// - khong bao mat, nguoi dung co the doc duoc trong DevTools
