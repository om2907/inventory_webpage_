import { useState } from "react";
import { useEffect } from "react";
import "./App.css";



function App(){
  const [products, setProducts] = useState(productsData);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const itemsPerPage = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
  
    return () => clearTimeout(timer);
  }, [search]);
  
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );
  
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });
  
  const [errors, setErrors] = useState({});

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.price) errs.price = "Price is required";
    if (!formData.category.trim()) errs.category = "Category is required";
    return errs;
  };
  

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const v = validate();
    setErrors(v);
  
    if (Object.keys(v).length !== 0){
    const firstErrorMessage = Object.values(v)[0];
    alert(firstErrorMessage);
    return;}
  
    if (formData.id) {
      setProducts(products.map(p => p.id === formData.id ? formData : p));
    } else {
      setProducts([...products, { ...formData, id: Date.now() }]);
    }
    
    // Show success state
    setIsSaved(true);
    
    // Reset form and hide success message after 1.5 seconds
    setTimeout(() => {
      setIsSaved(false);
      setShowForm(false); // Smoothly close the form
      setFormData({ id: null, name: "", price: "", category: "", stock: "", description: "" });
    }, 1500);
  };

  const handleEdit = (product) => {
    setFormData(product);
    setShowForm(true);
    window.scrollTo(0, 0); 
  };
  
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);
  
  const startIndex = (page - 1) * itemsPerPage;
const currentProducts = filteredProducts.slice(
  startIndex,
  startIndex + itemsPerPage

  
);

const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);


  return(

    
    <div>

      <div className="app-container">
        <header className="main-header">
        <h1>Products Management System</h1>
        </header>
      </div>
      {/* <button onClick={() => {
  // reset form for fresh add
      setFormData({
        id: null,
        name: "",
        price: "",
        category: "",
        stock: "",
        description: ""
      });
        setShowForm(true);
      }}>
  + Add Product
</button> */}
{/* Updated Form Section: Removed the {showForm &&} wrapper to allow CSS animations */}
<div className={`form-wrapper ${showForm ? "show" : ""}`}>
  <div className="form-content">
    <h3>{formData.id ? "Edit Product" : "Add Product"}</h3>
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name*"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      {/* {errors.name && <p className="error-text">{errors.name}</p>} */}

      <input
        type="number"
        placeholder="Price*"
        value={formData.price}
        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
      />
      {/* {errors.price && <p className="error-text">{errors.price}</p>} */}

      <input
        placeholder="Category*"
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
      />
      {/* {errors.category && <p className="error-text">{errors.category}</p>} */}

      <input
        type="number"
        placeholder="Stock"
        value={formData.stock}
        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {isSaved ? "Saved! ✓" : (formData.id ? "Update Product" : "Save Product")}
        </button>
        <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
          Cancel
        </button>
      </div>
    </form>
  </div>
</div>

      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            className="google-search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
        </div>
      </div>

      {/* <button onClick={() => setView(view === "list" ? "card" : "list")}>
        {view === "list" ? "Switch to Card View" : "Switch to List View"}
      </button> */}

        <div className="toolbar">
              <button 
                className={showForm ? "btn-close" : "add-btn"} 
                onClick={() => setShowForm(!showForm)}
                >
                {showForm ? "✕ Close Form" : "+ Add Product"}
              </button>
              <div className="toggle-container">
                <span>List</span>
                  <label className="switch">
                    <input type="checkbox" onChange={() => setView(view === "list" ? "card" : "list")} />
                    <span className="slider"></span>
                  </label>
                <span>Card</span>
              </div>
        </div>


      {view === "list" && (
  <div className="view-animate">
  <table class="table" border="0" width="100%">
    <thead>
      <tr>
        <th>Name</th>
        <th>Price</th>
        <th>Category</th>
        <th>Stock</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {currentProducts.map(p => (
        <tr key={p.id}>
          <td  id="prod_name">{p.name}</td>
          <td>{p.price}</td>
          <td>{p.category}</td>
          <td>{p.stock}</td>
          <td>
            <button class="edit_btn" onClick={() => handleEdit(p)}>Edit Record</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
  </div>
      )}
      {view === "card" && (
        <div className="view-animate card-grid">
        {currentProducts.map(p => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>{p.category}</p>
            <p>Stock: {p.stock}</p>
            <button  onClick={() => handleEdit(p)}>Edit Record</button>
          </div>
        ))}
      </div>
      
      )}

  <div className="pagination">
    <button
      disabled={page === 1}
      onClick={() => setPage(page - 1)}
    >
    Prev
    </button>
      
    <span> Page {page} of {totalPages} </span>

    <button
      disabled={page === totalPages || totalPages === 0}
      onClick={() => setPage(page + 1)}
    >
      Next
    </button>
  </div>


    </div>
    
  );
}

export default App;

const productsData = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics", stock: 5 },
  { id: 2, name: "Shoes", price: 2000, category: "Fashion", stock: 20 },
  { id: 3, name: "Phone", price: 30000, category: "Electronics", stock: 8 },
  { id: 4, name: "Headphones", price: 2500, category: "Electronics", stock: 15 },
  { id: 5, name: "Watch", price: 1500, category: "Fashion", stock: 12 },
  { id: 6, name: "Backpack", price: 1200, category: "Accessories", stock: 18 },
  { id: 7, name: "Keyboard", price: 1800, category: "Electronics", stock: 10 },
  { id: 8, name: "Mouse", price: 700, category: "Electronics", stock: 25 },
  { id: 9, name: "T-Shirt", price: 600, category: "Fashion", stock: 30 },
  { id: 10, name: "Jeans", price: 1800, category: "Fashion", stock: 14 },
  { id: 11, name: "Tablet", price: 22000, category: "Electronics", stock: 6 },
  { id: 12, name: "Camera", price: 40000, category: "Electronics", stock: 4 },
  { id: 13, name: "Charger", price: 500, category: "Electronics", stock: 40 },
  { id: 14, name: "Power Bank", price: 1400, category: "Electronics", stock: 22 },
  { id: 15, name: "Sunglasses", price: 900, category: "Fashion", stock: 16 },
  { id: 16, name: "Earbuds", price: 3200, category: "Electronics", stock: 9 },
  { id: 17, name: "Smartwatch", price: 4500, category: "Electronics", stock: 7 },
  { id: 18, name: "Water Bottle", price: 400, category: "Home", stock: 35 },
  { id: 19, name: "Notebook", price: 120, category: "Stationery", stock: 50 },
  { id: 20, name: "Pen Drive", price: 900, category: "Electronics", stock: 13 }
];


