import { Edit3, FolderPlus, Plus, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '../../utils/formatters';
import { ProductForm } from './ProductForm';

export function ProductManagement({
  products = [],
  categories = [],
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
  onCreateCategory,
}) {
  const [editingProduct, setEditingProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [catName, setCatName] = useState('');
  const [catKey, setCatKey] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (editingProduct) {
        await onUpdateProduct(editingProduct.id, payload);
        setStatusMsg(`Updated "${payload.name}".`);
      } else {
        await onCreateProduct(payload);
        setStatusMsg(`Created "${payload.name}".`);
      }
      setIsFormOpen(false);
      setEditingProduct(null);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    await onDeleteProduct(confirmDelete.id, true);
    setStatusMsg(`Deleted "${confirmDelete.name}".`);
    setConfirmDelete(null);
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim() || !catKey.trim()) return;
    await onCreateCategory({ name: catName.trim(), key: catKey.trim() });
    setStatusMsg(`Added category "${catName.trim()}".`);
    setCatName('');
    setCatKey('');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[#A89F91]">
            Manage your RICHKIDD catalog, pricing, descriptions, and featured status.
          </p>
          {statusMsg && (
            <p className="mt-1 font-mono text-xs text-[#C6A15B]">{statusMsg}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingProduct(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center gap-2 bg-[#C6A15B] px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-[#080808] hover:bg-[#D9B878] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Product Grid/List */}
      <div className="grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex gap-4 border border-[#F2EBDD]/10 bg-[#1C1A17] p-5 transition-colors hover:border-[#C6A15B]/45"
          >
            <div className="flex h-28 w-22 shrink-0 items-center justify-center bg-[#080808] p-2">
              <img
                src={product.cutoutImage || product.image}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
                    {product.code} · {product.categoryKey}
                  </span>
                  <div className="flex items-center gap-2">
                    {product.bestSeller && (
                      <span className="bg-[#C6A15B] px-2 py-0.5 font-mono text-[9px] uppercase text-[#080808]">
                        Best Seller
                      </span>
                    )}
                    <span
                      className={`border px-2 py-0.5 font-mono text-[9px] uppercase ${
                        product.isActive
                          ? 'border-emerald-400/40 text-emerald-300'
                          : 'border-red-400/40 text-red-300'
                      }`}
                    >
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>

                <h3 className="mt-1 font-serif text-2xl font-light text-[#F2EBDD]">
                  {product.name}{' '}
                  <span className="text-lg text-[#C6A15B]">
                    {formatCurrency(product.basePrice)}
                  </span>
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#A89F91]">
                  {product.subtitle || product.inspiredBy} · Stock: {product.stock}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#F2EBDD]/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(product);
                    setIsFormOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 border border-[#F2EBDD]/20 px-3 py-1.5 font-mono text-[10px] uppercase text-[#F2EBDD] hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                >
                  <Edit3 className="h-3 w-3" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onUpdateProduct(product.id, { bestSeller: !product.bestSeller })
                  }
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase cursor-pointer ${
                    product.bestSeller
                      ? 'border-[#C6A15B] text-[#C6A15B]'
                      : 'border-[#F2EBDD]/20 text-[#A89F91]'
                  }`}
                >
                  <Star className="h-3 w-3" />
                  <span>{product.bestSeller ? 'Featured' : 'Feature'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onUpdateProduct(product.id, { isActive: !product.isActive })
                  }
                  className="border border-[#F2EBDD]/20 px-3 py-1.5 font-mono text-[10px] uppercase text-[#A89F91] hover:text-[#F2EBDD] cursor-pointer"
                >
                  {product.isActive ? 'Hide' : 'Activate'}
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmDelete(product)}
                  aria-label={`Delete ${product.name}`}
                  className="ml-auto border border-red-400/30 p-1.5 text-red-300 hover:bg-red-950/50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Manager */}
      <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6">
        <h3 className="font-serif text-2xl font-light text-[#F2EBDD]">
          Fragrance Categories ({categories.length})
        </h3>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <span
              key={cat._id}
              className="border border-[#C6A15B]/35 bg-[#080808] px-3.5 py-2 font-mono text-xs text-[#F2EBDD]"
            >
              {cat.name} <span className="text-[#C6A15B]">({cat.key})</span>
            </span>
          ))}
        </div>

        <form onSubmit={handleAddCategory} className="mt-5 flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Category name (e.g. Oud & Musk)"
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            className="border border-[#F2EBDD]/20 bg-[#080808] px-4 py-2.5 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
          />
          <input
            type="text"
            placeholder="Key (e.g. Oud)"
            value={catKey}
            onChange={(e) => setCatKey(e.target.value)}
            className="w-40 border border-[#F2EBDD]/20 bg-[#080808] px-4 py-2.5 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 border border-[#C6A15B] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#080808] cursor-pointer"
          >
            <FolderPlus className="h-3.5 w-3.5" />
            <span>Add Category</span>
          </button>
        </form>
      </div>

      {/* Add / Edit Modal */}
      {isFormOpen && (
        <ProductForm
          initialProduct={editingProduct}
          categories={categories}
          onSubmit={handleSave}
          onClose={() => {
            setIsFormOpen(false);
            setEditingProduct(null);
          }}
          saving={saving}
        />
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md border border-red-400/40 bg-[#1C1A17] p-6">
            <h3 className="font-serif text-2xl text-[#F2EBDD]">
              Delete {confirmDelete.name}?
            </h3>
            <p className="mt-2 text-sm text-[#A89F91]">
              This will permanently remove <strong>{confirmDelete.name}</strong> from
              the database. If you prefer to keep historical references, use Hide
              instead.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="border border-[#F2EBDD]/20 px-4 py-2 font-mono text-xs text-[#A89F91] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="bg-red-500 px-5 py-2 font-mono text-xs uppercase text-white hover:bg-red-600 cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
