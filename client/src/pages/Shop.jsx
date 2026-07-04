import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Fetch Categories on mount
  useEffect(() => {
    axios.get('http://localhost:5000/api/v1/categories')
      .then((res) => {
        if (res.data && res.data.success) {
          setCategories(res.data.categories);
        }
      })
      .catch((err) => console.error('Error fetching categories:', err));
  }, []);

  // Fetch products when filters, sorts, or pages change
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let url = `http://localhost:5000/api/v1/products?page=${page}&limit=8&sort=${sort}`;

        if (search) {
          url += `&search=${search}`;
        }
        if (categoryFilter) {
          url += `&category=${categoryFilter}`;
        }

        const res = await axios.get(url);
        if (res.data && res.data.success) {
          setProducts(res.data.products);
          setTotalCount(res.data.total);
          setTotalPages(Math.ceil(res.data.total / 8));
        }
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, categoryFilter, sort, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1); // Reset page on new search
  };

  const handleCategorySelect = (id) => {
    setCategoryFilter(id);
    setPage(1); // Reset page on category swap
  };

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Left Side: Filter Sidebar */}
        <div className="col-lg-3 col-md-4 col-12">
          <div className="card border-0 shadow-sm p-4 rounded-4 bg-white sticky-top" style={{ top: '90px', zIndex: 10 }}>
            <h5 className="fw-bold mb-4">Refine Catalog</h5>

            {/* Keyword Search */}
            <div className="mb-4">
              <label className="form-label small fw-semibold text-slate-700">Search Keywords</label>
              <form onSubmit={handleSearchSubmit}>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control bg-light border-end-0 border-slate"
                    placeholder="Type name, brand..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ borderRadius: '8px 0 0 8px', fontSize: '0.85rem' }}
                  />
                  <button className="btn btn-outline-secondary border-start-0 bg-light" type="submit" style={{ borderRadius: '0 8px 8px 0' }}>
                    <i className="bi bi-search text-muted"></i>
                  </button>
                </div>
              </form>
            </div>

            {/* Category Filter */}
            <div className="mb-4">
              <label className="form-label small fw-semibold text-slate-700">Filter Category</label>
              <div className="d-flex flex-column gap-2 mt-1">
                <button
                  onClick={() => handleCategorySelect('')}
                  className={`btn btn-sm text-start rounded-3 px-3 py-2 border-0 ${categoryFilter === '' ? 'btn-primary' : 'bg-light text-dark'}`}
                  style={{ fontSize: '0.85rem', fontWeight: '500' }}
                >
                  All Collections
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat._id}
                    onClick={() => handleCategorySelect(cat._id)}
                    className={`btn btn-sm text-start rounded-3 px-3 py-2 border-0 ${categoryFilter === cat._id ? 'btn-primary' : 'bg-light text-dark'}`}
                    style={{ fontSize: '0.85rem', fontWeight: '500' }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting */}
            <div>
              <label className="form-label small fw-semibold text-slate-700">Sort Products By</label>
              <select
                className="form-select bg-light border-slate"
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                style={{ borderRadius: '8px', fontSize: '0.85rem' }}
              >
                <option value="-createdAt">Newest Arrivals</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="-ratings">Highest Ratings</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Side: Feed Grid */}
        <div className="col-lg-9 col-md-8 col-12">
          {/* Header Stats */}
          <div className="d-flex align-items-center justify-content-between mb-4 bg-white p-3 rounded-4 shadow-sm border border-light">
            <span className="text-muted small">Showing <strong>{products.length}</strong> of <strong>{totalCount}</strong> products</span>
            <span className="badge bg-indigo-subtle text-indigo px-3 py-2 text-dark rounded-3" style={{ fontSize: '0.8rem' }}>Page {page} of {totalPages || 1}</span>
          </div>

          {loading ? (
            /* Loading Skeletons Feed Grid */
            <div className="row g-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="col-lg-4 col-sm-6 col-12">
                  <div className="card glass-card border-0 shadow-sm overflow-hidden" style={{ minHeight: '380px' }}>
                    <div className="bg-light skeleton-item" style={{ height: '240px' }}></div>
                    <div className="card-body p-4">
                      <div className="bg-light skeleton-item mb-2" style={{ height: '14px', width: '40%' }}></div>
                      <div className="bg-light skeleton-item mb-3" style={{ height: '20px', width: '80%' }}></div>
                      <div className="d-flex justify-content-between mt-auto">
                        <div className="bg-light skeleton-item" style={{ height: '24px', width: '30%' }}></div>
                        <div className="bg-light skeleton-item rounded-circle" style={{ height: '36px', width: '36px' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            /* Empty Search Notice */
            <div className="card border-0 shadow-sm text-center py-5 rounded-4 bg-white p-4">
              <i className="bi bi-inbox text-muted display-2 mb-3"></i>
              <h4 className="fw-bold">No Products Found</h4>
              <p className="text-muted col-md-6 mx-auto small mb-0">We couldn't find any products matching your search criteria. Try modifying your filters or checking your spelling!</p>
            </div>
          ) : (
            /* Products Grid Feed */
            <>
              <div className="row g-4">
                {products.map((product) => (
                  <div key={product._id} className="col-lg-4 col-sm-6 col-12">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center gap-2 mt-5">
                  <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className="btn btn-outline-primary px-3 py-2 rounded-3 border-0 bg-white shadow-sm"
                  >
                    <i className="bi bi-chevron-left me-1"></i> Prev
                  </button>
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setPage(index + 1)}
                      className={`btn px-3 py-2 rounded-3 border-0 shadow-sm ${page === index + 1 ? 'btn-primary' : 'bg-white text-dark'}`}
                    >
                      {index + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={page === totalPages}
                    className="btn btn-outline-primary px-3 py-2 rounded-3 border-0 bg-white shadow-sm"
                  >
                    Next <i className="bi bi-chevron-right ms-1"></i>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Loading Skeleton Keyframes */}
      <style>{`
        @keyframes skeleton-loading {
          0% { background-color: #cbd5e1; }
          50% { background-color: #f1f5f9; }
          100% { background-color: #cbd5e1; }
        }
        .skeleton-item {
          animation: skeleton-loading 1.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
