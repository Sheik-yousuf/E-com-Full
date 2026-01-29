// // 

// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import Modal from '../components/Modal';
// import Toast from '../components/Toast';

// const API_URL = 'http://localhost:5000/api';

// const AdminDashboard = () => {
//   const navigate = useNavigate();
//   const [products, setProducts] = useState([]);
//   const [users, setUsers] = useState({ totalUser: 0 });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [formData, setFormData] = useState({
//     id: '',
//     name: '',
//     category: '',
//     price: '',
//     stock: '',
//     status: 'active',
//     image: '',
//     description: '',
//     lastUpdated: new Date().toISOString().split('T')[0]
//   });
//   const [toasts, setToasts] = useState([]);

//   const itemsPerPage = 10;

//   useEffect(() => {
//     checkAdminAccess();
//     fetchData();
//   }, []);

//   const checkAdminAccess = () => {
//     const user = JSON.parse(localStorage.getItem('user') || 'null');
//     if (!user) {
//       showToast('Please login to access admin dashboard', 'warning');
//       navigate('/login');
//       return false;
//     }
//     return true;
//   };

//   const fetchData = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const [productsRes, usersRes] = await Promise.all([
//         axios.get(`${API_URL}/products`),
//         axios.get(`${API_URL}/auth/count`)
//       ]);
//       setProducts(productsRes.data || []);
//       setUsers(usersRes.data || { totalUser: 0 });
//     } catch (error) {
//       console.error('Error fetching data:', error);
//       setError('Failed to fetch data from server. Please check your backend connection.');
//       showToast('Failed to fetch data', 'error');
      
//       // For development, show sample data if API fails
//       const sampleProducts = [
//         {
//           id: 1,
//           name: 'Pro Wireless Controller',
//           category: 'Controllers',
//           price: 129.99,
//           stock: 15,
//           status: 'active',
//           image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db',
//           description: 'Wireless gaming controller',
//           lastUpdated: '2024-01-01'
//         },
//         {
//           id: 2,
//           name: 'Gaming Headset',
//           category: 'Headsets',
//           price: 89.99,
//           stock: 8,
//           status: 'low',
//           image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7',
//           description: 'Surround sound gaming headset',
//           lastUpdated: '2024-01-02'
//         },
//         {
//           id: 3,
//           name: 'Mechanical Keyboard',
//           category: 'Keyboards',
//           price: 149.99,
//           stock: 25,
//           status: 'active',
//           image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae',
//           description: 'RGB mechanical keyboard',
//           lastUpdated: '2024-01-03'
//         }
//       ];
//       setProducts(sampleProducts);
//       setUsers({ totalUser: 3 });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredProducts = useMemo(() => {
//     if (!searchTerm) return products;
//     return products.filter(product =>
//       (product.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
//       (product.category?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
//       (product.id?.toString() || '').includes(searchTerm)
//     );
//   }, [products, searchTerm]);

//   const paginatedProducts = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     const endIndex = startIndex + itemsPerPage;
//     return filteredProducts.slice(startIndex, endIndex);
//   }, [filteredProducts, currentPage, itemsPerPage]);

//   const totalPages = useMemo(() => {
//     return Math.ceil(filteredProducts.length / itemsPerPage) || 1;
//   }, [filteredProducts.length, itemsPerPage]);

//   const openAddModal = () => {
//     setEditingProduct(null);
//     setFormData({
//       id: '',
//       name: '',
//       category: '',
//       price: '',
//       stock: '',
//       status: 'active',
//       image: '',
//       description: '',
//       lastUpdated: new Date().toISOString().split('T')[0]
//     });
//     setShowModal(true);
//   };

//   const openEditModal = (product) => {
//     setEditingProduct(product);
//     setFormData({
//       id: product.id || '',
//       name: product.name || '',
//       category: product.category || '',
//       price: product.price || '',
//       stock: product.stock || '',
//       status: product.status || 'active',
//       image: product.image || '',
//       description: product.description || '',
//       lastUpdated: product.lastUpdated || new Date().toISOString().split('T')[0]
//     });
//     setShowModal(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     try {
//       const productData = {
//         ...formData,
//         price: parseFloat(formData.price) || 0,
//         stock: parseInt(formData.stock) || 0,
//         id: formData.id ? parseInt(formData.id) : undefined
//       };

//       showToast('Saving product...', 'info');



//       // Simulate API call
//       setTimeout(() => {
//         if (editingProduct) {
//           // Update product in local state
//           setProducts(prev => prev.map(p => 
//             p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p
//           ));
//           showToast('Product updated successfully', 'success');
//         } else {
//           // Add new product
//           const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
//           productData.id = newId;
//           setProducts(prev => [...prev, productData]);
//           showToast('Product added successfully', 'success');
//         }
//         setShowModal(false);
//       }, 500);

//     } catch (error) {
//       console.error('Error saving product:', error);
//       showToast('Failed to save product', 'error');
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this product?')) return;

//     try {
//       // Remove product from local state
//       setProducts(prev => prev.filter(p => p.id !== id));
//       showToast('Product deleted successfully', 'success');
//     } catch (error) {
//       console.error('Error deleting product:', error);
//       showToast('Failed to delete product', 'error');
//     }
//   };

//   const showToast = (message, type = 'info') => {
//     const id = Date.now();
//     setToasts(prev => [...prev, { id, message, type }]);
//     setTimeout(() => {
//       setToasts(prev => prev.filter(toast => toast.id !== id));
//     }, 5000);
//   };

//   const getStockClass = (stock) => {
//     if (stock < 10) return 'stock-low';
//     if (stock < 20) return 'stock-medium';
//     return 'stock-high';
//   };

//   const getStatusClass = (status) => {
//     switch(status?.toLowerCase()) {
//       case 'active': return 'status-active';
//       case 'inactive': return 'status-inactive';
//       case 'low': return 'status-pending';
//       default: return 'status-active';
//     }
//   };

//   const getStatusText = (status) => {
//     switch(status?.toLowerCase()) {
//       case 'active': return 'Active';
//       case 'inactive': return 'Inactive';
//       case 'low': return 'Low Stock';
//       default: return 'Active';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
//         <div className="spinner"></div>
//         <p>Loading dashboard...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="container">
//       {/* Show Error Message */}
//       {error && (
//         <div style={{
//           background: 'rgba(255, 71, 87, 0.1)',
//           border: '1px solid var(--danger)',
//           borderRadius: '8px',
//           padding: '15px',
//           marginBottom: '20px',
//           color: 'var(--danger)'
//         }}>
//           <i className="fas fa-exclamation-circle" style={{ marginRight: '10px' }}></i>
//           {error}
//           <br />
//           <small>Using sample data for demonstration. Check if backend is running on http://localhost:5000</small>
//         </div>
//       )}

//       {/* Page Header */}
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Admin Dashboard</h1>
//           <p className="page-subtitle">Manage your products and users</p>
//         </div>
        
//         <div className="action-buttons">
//           <button className="btn btn-primary" onClick={openAddModal}>
//             <i className="fas fa-plus-circle"></i>
//             Add New Product
//           </button>
//           <button className="btn btn-secondary" onClick={fetchData}>
//             <i className="fas fa-sync-alt"></i>
//             Refresh
//           </button>
//         </div>
//       </div>

//       {/* Dashboard Cards */}
//       <div className="dashboard-cards">
//         <div className="stat-card">
//           <div className="stat-icon neon-blue">
//             <i className="fas fa-box"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{products.length}</h3>
//             <p>Total Products</p>
//           </div>
//         </div>

//         <div className="stat-card">
//           <div className="stat-icon neon-pink">
//             <i className="fas fa-users"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{users.totalUser || 0}</h3>
//             <p>Total Users</p>
//           </div>
//         </div>
//       </div>

//       {/* Products Table */}
//       <div className="table-container">
//         <div className="table-header">
//           <div className="table-title">All Products ({filteredProducts.length})</div>
          
//           <div className="table-actions">
//             <div className="search-box">
//               <i className="fas fa-search"></i>
//               <input 
//                 type="text" 
//                 placeholder="Search products..."
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setCurrentPage(1); // Reset to first page when searching
//                 }}
//               />
//             </div>
//           </div>
//         </div>
        
//         <table className="products-table">
//           <thead>
//             <tr>
//               <th style={{ width: '5%' }}>ID</th>
//               <th style={{ width: '25%' }}>Product</th>
//               <th style={{ width: '10%' }}>Category</th>
//               <th style={{ width: '10%' }}>Price</th>
//               <th style={{ width: '10%' }}>Stock</th>
//               <th style={{ width: '10%' }}>Status</th>
//               <th style={{ width: '20%' }}>Last Updated</th>
//               <th style={{ width: '10%' }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedProducts.length === 0 ? (
//               <tr>
//                 <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
//                   <i className="fas fa-box-open" style={{ fontSize: '2rem', marginBottom: '10px', display: 'block' }}></i>
//                   No products found. Try a different search or add a new product.
//                 </td>
//               </tr>
//             ) : (
//               paginatedProducts.map((product) => (
//                 <tr key={product.id}>
//                   <td>#{product.id}</td>
//                   <td>
//                     <div className="product-info">
//                       <img 
//                         src={product.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'} 
//                         alt={product.name} 
//                         className="product-image" 
//                         onError={(e) => {
//                           e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80';
//                         }}
//                       />
//                       <div>
//                         <div className="product-name">{product.name}</div>
//                         <div className="product-category">{product.category}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td>{product.category}</td>
//                   <td className="price">${parseFloat(product.price || 0).toFixed(2)}</td>
//                   <td className={`stock ${getStockClass(product.stock || 0)}`}>
//                     {product.stock || 0} units
//                   </td>
//                   <td>
//                     <span className={`status ${getStatusClass(product.status)}`}>
//                       {getStatusText(product.status)}
//                     </span>
//                   </td>
//                   <td>{product.lastUpdated || 'N/A'}</td>
//                   <td>
//                     <div className="action-buttons-cell">
//                       <button 
//                         className="action-btn edit" 
//                         onClick={() => openEditModal(product)}
//                         title="Edit"
//                       >
//                         <i className="fas fa-edit"></i>
//                       </button>
//                       <button 
//                         className="action-btn delete" 
//                         onClick={() => handleDelete(product.id)}
//                         title="Delete"
//                       >
//                         <i className="fas fa-trash"></i>
//                       </button>
//                       <button 
//                         className="action-btn view" 
//                         onClick={() => showToast(`Viewing ${product.name}`, 'info')}
//                         title="View"
//                       >
//                         <i className="fas fa-eye"></i>
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
        
//         {totalPages > 1 && (
//           <div className="pagination">
//             <button 
//               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//             >
//               <i className="fas fa-chevron-left"></i>
//             </button>
            
//             {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//               let pageNum;
//               if (totalPages <= 5) {
//                 pageNum = i + 1;
//               } else if (currentPage <= 3) {
//                 pageNum = i + 1;
//               } else if (currentPage >= totalPages - 2) {
//                 pageNum = totalPages - 4 + i;
//               } else {
//                 pageNum = currentPage - 2 + i;
//               }
              
//               return (
//                 <button
//                   key={pageNum}
//                   onClick={() => setCurrentPage(pageNum)}
//                   className={currentPage === pageNum ? 'active' : ''}
//                 >
//                   {pageNum}
//                 </button>
//               );
//             })}
            
//             <button 
//               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//               disabled={currentPage === totalPages}
//             >
//               <i className="fas fa-chevron-right"></i>
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Modal */}
//       <Modal 
//         show={showModal} 
//         onClose={() => setShowModal(false)}
//         title={editingProduct ? 'Edit Product' : 'Add New Product'}
//       >
//         <form onSubmit={handleSubmit}>
//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="productName">Product Name *</label>
//               <input 
//                 type="text" 
//                 id="productName" 
//                 className="form-control" 
//                 value={formData.name}
//                 onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 required 
//               />
//             </div>
            
//             <div className="form-group">
//               <label htmlFor="productCategory">Category *</label>
//               <select 
//                 id="productCategory" 
//                 className="form-control" 
//                 value={formData.category}
//                 onChange={(e) => setFormData({...formData, category: e.target.value})}
//                 required
//               >
//                 <option value="">Select Category</option>
//                 <option value="Controllers">Controllers</option>
//                 <option value="Headsets">Headsets</option>
//                 <option value="Keyboards">Keyboards</option>
//                 <option value="Mouse">Mouse</option>
//                 <option value="Consoles">Consoles</option>
//                 <option value="Accessories">Accessories</option>
//               </select>
//             </div>
//           </div>
          
//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="productPrice">Price ($) *</label>
//               <input 
//                 type="number" 
//                 id="productPrice" 
//                 className="form-control" 
//                 step="0.01" 
//                 min="0" 
//                 value={formData.price}
//                 onChange={(e) => setFormData({...formData, price: e.target.value})}
//                 required 
//               />
//             </div>
            
//             <div className="form-group">
//               <label htmlFor="productStock">Stock *</label>
//               <input 
//                 type="number" 
//                 id="productStock" 
//                 className="form-control" 
//                 min="0" 
//                 value={formData.stock}
//                 onChange={(e) => setFormData({...formData, stock: e.target.value})}
//                 required 
//               />
//             </div>
//           </div>
          
//           <div className="form-row">
//             <div className="form-group">
//               <label htmlFor="productStatus">Status *</label>
//               <select 
//                 id="productStatus" 
//                 className="form-control" 
//                 value={formData.status}
//                 onChange={(e) => setFormData({...formData, status: e.target.value})}
//                 required
//               >
//                 <option value="active">Active</option>
//                 <option value="inactive">Inactive</option>
//                 <option value="low">Low Stock</option>
//               </select>
//             </div>
            
//             <div className="form-group">
//               <label htmlFor="productImage">Image URL</label>
//               <input 
//                 type="text" 
//                 id="productImage" 
//                 className="form-control" 
//                 placeholder="https://example.com/image.jpg"
//                 value={formData.image}
//                 onChange={(e) => setFormData({...formData, image: e.target.value})}
//               />
//             </div>
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="productDescription">Description</label>
//             <textarea 
//               id="productDescription" 
//               className="form-control" 
//               rows="4"
//               value={formData.description}
//               onChange={(e) => setFormData({...formData, description: e.target.value})}
//             ></textarea>
//           </div>
          
//           <div className="form-footer">
//             <button 
//               type="button" 
//               className="btn btn-secondary" 
//               onClick={() => setShowModal(false)}
//             >
//               Cancel
//             </button>
//             <button type="submit" className="btn btn-success">
//               <i className="fas fa-save"></i>
//               {editingProduct ? 'Update Product' : 'Save Product'}
//             </button>
//           </div>
//         </form>
//       </Modal>

//       {/* Toast Notifications */}
//       <div className="toast-container">
//         {toasts.map(toast => (
//           <Toast 
//             key={toast.id}
//             message={toast.message}
//             type={toast.type}
//             onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;


import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

const API_URL = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState({ totalUser: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    status: 'active',
    image: '',
    description: ''
  });
  const [toasts, setToasts] = useState([]);

  const itemsPerPage = 10;

  useEffect(() => {
    checkAdminAccess();
    fetchData();
  }, []);

  const checkAdminAccess = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      showToast('Please login to access admin dashboard', 'warning');
      navigate('/');
      return false;
    }
    return true;
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [productsRes, usersRes] = await Promise.all([
        axios.get(`${API_URL}/products`),
        axios.get(`${API_URL}/auth/count`)
      ]);
      setProducts(productsRes.data || []);
      setUsers(usersRes.data || { totalUser: 0 });
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to fetch data from server. Please check your backend connection.');
      showToast('Failed to fetch data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter(product =>
      (product.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (product.category?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (product.id?.toString() || '').includes(searchTerm)
    );
  }, [products, searchTerm]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  }, [filteredProducts.length, itemsPerPage]);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: '',
      price: '',
      stock: '',
      status: 'active',
      image: '',
      description: ''
    });
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      category: product.category || '',
      price: product.price || '',
      stock: product.stock || '',
      status: product.status || 'active',
      image: product.image || '',
      description: product.description || ''
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        stock: parseInt(formData.stock) || 0,
        lastUpdated: new Date().toISOString().split('T')[0]
      };

      showToast('Saving product...', 'info');

      if (editingProduct) {
        // Update product via API
        await axios.put(`${API_URL}/products/${editingProduct.id}`, productData);
        showToast('Product updated successfully', 'success');
      } else {
        // Add new product via API
        await axios.post(`${API_URL}/products`, productData);
        showToast('Product added successfully', 'success');
      }

      setShowModal(false);
      fetchData(); // Refresh data from MongoDB
    } catch (error) {
      console.error('Error saving product:', error);
      showToast(`Failed to save product: ${error.response?.data?.message || error.message}`, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      // Delete product via API
      await axios.delete(`${API_URL}/products/${id}`);
      showToast('Product deleted successfully', 'success');
      fetchData(); // Refresh data from MongoDB
    } catch (error) {
      console.error('Error deleting product:', error);
      showToast(`Failed to delete product: ${error.response?.data?.message || error.message}`, 'error');
    }
  };

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 5000);
  };

  const getStockClass = (stock) => {
    if (stock < 10) return 'stock-low';
    if (stock < 20) return 'stock-medium';
    return 'stock-high';
  };

  const getStatusClass = (status) => {
    switch(status?.toLowerCase()) {
      case 'active': return 'status-active';
      case 'inactive': return 'status-inactive';
      case 'low': return 'status-pending';
      default: return 'status-active';
    }
  };

  const getStatusText = (status) => {
    switch(status?.toLowerCase()) {
      case 'active': return 'Active';
      case 'inactive': return 'Inactive';
      case 'low': return 'Low Stock';
      default: return 'Active';
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Show Error Message */}
      {error && (
        <div style={{
          background: 'rgba(255, 71, 87, 0.1)',
          border: '1px solid var(--danger)',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '20px',
          color: 'var(--danger)'
        }}>
          <i className="fas fa-exclamation-circle" style={{ marginRight: '10px' }}></i>
          {error}
          <br />
          <small>Check if backend is running on http://localhost:5000</small>
        </div>
      )}

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Manage your products and users</p>
        </div>
        
        <div className="action-buttons">
          <button className="btn btn-primary" onClick={openAddModal}>
            <i className="fas fa-plus-circle"></i>
            Add New Product
          </button>
          <button className="btn btn-secondary" onClick={fetchData}>
            <i className="fas fa-sync-alt"></i>
            Refresh
          </button>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">
        <div className="stat-card">
          <div className="stat-icon neon-blue">
            <i className="fas fa-box"></i>
          </div>
          <div className="stat-info">
            <h3>{products.length}</h3>
            <p>Total Products</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon neon-pink">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-info">
            <h3>{users.totalUser || 0}</h3>
            <p>Total Users</p>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="table-container">
        <div className="table-header">
          <div className="table-title">All Products ({filteredProducts.length})</div>
          
          <div className="table-actions">
            <div className="search-box">
              <i className="fas fa-search"></i>
              <input 
                type="text" 
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
        </div>
        
        <table className="products-table">
          <thead>
            <tr>
              <th style={{ width: '5%' }}>ID</th>
              <th style={{ width: '25%' }}>Product</th>
              <th style={{ width: '10%' }}>Category</th>
              <th style={{ width: '10%' }}>Price</th>
              <th style={{ width: '10%' }}>Stock</th>
              <th style={{ width: '10%' }}>Status</th>
              <th style={{ width: '20%' }}>Last Updated</th>
              <th style={{ width: '10%' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                  <i className="fas fa-box-open" style={{ fontSize: '2rem', marginBottom: '10px', display: 'block' }}></i>
                  No products found. Try a different search or add a new product.
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product) => (
                <tr key={product.id}>
                  <td>#{product.id}</td>
                  <td>
                    <div className="product-info">
                      <img 
                        src={product.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f'} 
                        alt={product.name} 
                        className="product-image" 
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f';
                        }}
                      />
                      <div>
                        <div className="product-name">{product.name}</div>
                        <div className="product-category">{product.category}</div>
                      </div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td className="price">${parseFloat(product.price || 0).toFixed(2)}</td>
                  <td className={`stock ${getStockClass(product.stock || 0)}`}>
                    {product.stock || 0} units
                  </td>
                  <td>
                    <span className={`status ${getStatusClass(product.status)}`}>
                      {getStatusText(product.status)}
                    </span>
                  </td>
                  <td>{product.lastUpdated || 'N/A'}</td>
                  <td>
                    <div className="action-buttons-cell">
                      <button 
                        className="action-btn edit" 
                        onClick={() => openEditModal(product)}
                        title="Edit"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="action-btn delete" 
                        onClick={() => handleDelete(product.id)}
                        title="Delete"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                      <button 
                        className="action-btn view" 
                        onClick={() => window.open(`/product/${product.id}`, '_blank')}
                        title="View"
                      >
                        <i className="fas fa-eye"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {totalPages > 1 && (
          <div className="pagination">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={currentPage === pageNum ? 'active' : ''}
                >
                  {pageNum}
                </button>
              );
            })}
            
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal 
        show={showModal} 
        onClose={() => setShowModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="productName">Product Name *</label>
              <input 
                type="text" 
                id="productName" 
                className="form-control" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="productCategory">Category *</label>
              <select 
                id="productCategory" 
                className="form-control" 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                required
              >
                <option value="">Select Category</option>
                <option value="Controllers">Controllers</option>
                <option value="Headsets">Headsets</option>
                <option value="Keyboards">Keyboards</option>
                <option value="Mouse">Mouse</option>
                <option value="Consoles">Consoles</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="productPrice">Price ($) *</label>
              <input 
                type="number" 
                id="productPrice" 
                className="form-control" 
                step="0.01" 
                min="0" 
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="productStock">Stock *</label>
              <input 
                type="number" 
                id="productStock" 
                className="form-control" 
                min="0" 
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                required 
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="productStatus">Status *</label>
              <select 
                id="productStatus" 
                className="form-control" 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                required
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="low">Low Stock</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="productImage">Image URL</label>
              <input 
                type="text" 
                id="productImage" 
                className="form-control" 
                placeholder="https://example.com/image.jpg"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="productDescription">Description</label>
            <textarea 
              id="productDescription" 
              className="form-control" 
              rows="4"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>
          
          <div className="form-footer">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-success">
              <i className="fas fa-save"></i>
              {editingProduct ? 'Update Product' : 'Save Product'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map(toast => (
          <Toast 
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
          />
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;