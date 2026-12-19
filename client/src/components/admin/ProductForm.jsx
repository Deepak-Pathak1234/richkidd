import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const ASSET_PRESETS = [
  { label: 'Alpha (Gold Cap)', poster: 'alpha', cutout: 'alpha-cutout' },
  { label: 'Main Character (Silver Cap)', poster: 'main-character', cutout: 'main-character-cutout' },
  { label: 'Soft Petals (Pink Crystal)', poster: 'soft-petals', cutout: 'soft-petals-cutout' },
  { label: 'Badass Diva (Icy Blue)', poster: 'badass-diva', cutout: 'badass-diva-cutout' },
];

export function ProductForm({
  initialProduct = null,
  categories = [],
  onSubmit,
  onClose,
  saving = false,
}) {
  const isEditing = Boolean(initialProduct);

  const [form, setForm] = useState({
    name: '',
    slug: '',
    code: '',
    categoryKey: categories[0]?.key || 'Woody',
    basePrice: '',
    stock: '25',
    inspiredBy: '',
    subtitle: '',
    family: '',
    concentration: 'Eau De Parfum · 20ML',
    batchNo: 'BATCH 001',
    poeticExcerpt: '',
    story: '',
    posterImage: 'alpha',
    cutoutImage: 'alpha-cutout',
    bestSeller: false,
    topNotes: '',
    heartNotes: '',
    baseNotes: '',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (!initialProduct) return;
    setForm({
      name: initialProduct.name || '',
      slug: initialProduct.slug || '',
      code: initialProduct.code || '',
      categoryKey: initialProduct.categoryKey || categories[0]?.key || 'Woody',
      basePrice: String(initialProduct.basePrice ?? initialProduct.variants?.[0]?.price ?? ''),
      stock: String(initialProduct.stock ?? 0),
      inspiredBy: initialProduct.inspiredBy || '',
      subtitle: initialProduct.subtitle || '',
      family: initialProduct.family || '',
      concentration: initialProduct.concentration || 'Eau De Parfum · 20ML',
      batchNo: initialProduct.batchNo || 'BATCH 001',
      poeticExcerpt: initialProduct.poeticExcerpt || '',
      story: initialProduct.story || '',
      posterImage: initialProduct.images?.poster || 'alpha',
      cutoutImage: initialProduct.images?.cutout || 'alpha-cutout',
      bestSeller: Boolean(initialProduct.bestSeller),
      topNotes: (initialProduct.notes?.top || []).map((n) => n.name).join(', '),
      heartNotes: (initialProduct.notes?.heart || []).map((n) => n.name).join(', '),
      baseNotes: (initialProduct.notes?.base || []).map((n) => n.name).join(', '),
    });
  }, [initialProduct, categories]);

  const parseNotes = (csv) =>
    csv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((name) => ({ name, origin: 'Batch 001' }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.slug.trim() || !form.code.trim()) {
      setError('Product name, slug, and code are required.');
      return;
    }

    const price = Number(form.basePrice);
    const stock = Number(form.stock);
    if (!Number.isFinite(price) || price <= 0) {
      setError('Enter a valid price in INR.');
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError('Stock must be 0 or greater.');
      return;
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim().toLowerCase(),
      code: form.code.trim(),
      categoryKey: form.categoryKey,
      basePrice: price,
      stock,
      inspiredBy: form.inspiredBy.trim(),
      subtitle: form.subtitle.trim(),
      family: form.family.trim(),
      concentration: form.concentration.trim(),
      batchNo: form.batchNo.trim(),
      poeticExcerpt: form.poeticExcerpt.trim(),
      story: form.story.trim(),
      bestSeller: form.bestSeller,
      images: {
        poster: form.posterImage.trim() || 'alpha',
        cutout: form.cutoutImage.trim() || 'alpha-cutout',
      },
      notes: {
        top: parseNotes(form.topNotes),
        heart: parseNotes(form.heartNotes),
        base: parseNotes(form.baseNotes),
      },
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to save product.');
    }
  };

  const inputCls =
    'w-full border border-[#F2EBDD]/20 bg-[#080808] px-3.5 py-2.5 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#C6A15B]/35 bg-[#1C1A17] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
              {isEditing ? 'Edit Perfume' : 'Add New Perfume'}
            </span>
            <h2 className="mt-1 font-serif text-2xl font-light text-[#F2EBDD]">
              {isEditing ? initialProduct.name : 'Create Product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product form"
            className="border border-[#F2EBDD]/15 p-2 text-[#A89F91] hover:border-[#C6A15B] hover:text-[#F2EBDD] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm((p) => ({
                    ...p,
                    name,
                    slug: isEditing
                      ? p.slug
                      : name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
                  }));
                }}
                className={inputCls}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                className={inputCls}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Code *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. RK · 05"
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                className={inputCls}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Category *
              </label>
              <select
                value={form.categoryKey}
                onChange={(e) => setForm((p) => ({ ...p, categoryKey: e.target.value }))}
                className={`${inputCls} cursor-pointer`}
              >
                {categories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.name} ({c.key})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Price (INR ₹) *
              </label>
              <input
                type="number"
                min={1}
                required
                value={form.basePrice}
                onChange={(e) => setForm((p) => ({ ...p, basePrice: e.target.value }))}
                className={inputCls}
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Stock Quantity *
              </label>
              <input
                type="number"
                min={0}
                required
                value={form.stock}
                onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Inspired By / Tag
              </label>
              <input
                type="text"
                value={form.inspiredBy}
                onChange={(e) => setForm((p) => ({ ...p, inspiredBy: e.target.value }))}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Subtitle
              </label>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
              Product Description
            </label>
            <textarea
              rows={3}
              value={form.story}
              onChange={(e) => setForm((p) => ({ ...p, story: e.target.value }))}
              className={inputCls}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Top Notes (comma-sep)
              </label>
              <input
                type="text"
                value={form.topNotes}
                onChange={(e) => setForm((p) => ({ ...p, topNotes: e.target.value }))}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Heart Notes
              </label>
              <input
                type="text"
                value={form.heartNotes}
                onChange={(e) => setForm((p) => ({ ...p, heartNotes: e.target.value }))}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                Base Notes
              </label>
              <input
                type="text"
                value={form.baseNotes}
                onChange={(e) => setForm((p) => ({ ...p, baseNotes: e.target.value }))}
                className={inputCls}
              />
            </div>
          </div>

          {/* Image Asset Selector or URL */}
          <div className="border border-[#F2EBDD]/10 bg-[#080808]/60 p-4 space-y-3">
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
              Product Images (Existing Asset Key or HTTPS URL)
            </span>
            <div className="flex flex-wrap gap-2">
              {ASSET_PRESETS.map((preset) => (
                <button
                  key={preset.poster}
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      posterImage: preset.poster,
                      cutoutImage: preset.cutout,
                    }))
                  }
                  className={`border px-2.5 py-1 font-mono text-[10px] cursor-pointer ${
                    form.cutoutImage === preset.cutout
                      ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#C6A15B]'
                      : 'border-[#F2EBDD]/15 text-[#A89F91]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Bottle Cutout key or URL"
                value={form.cutoutImage}
                onChange={(e) => setForm((p) => ({ ...p, cutoutImage: e.target.value }))}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Poster Image key or URL"
                value={form.posterImage}
                onChange={(e) => setForm((p) => ({ ...p, posterImage: e.target.value }))}
                className={inputCls}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-[#F2EBDD] cursor-pointer">
            <input
              type="checkbox"
              checked={form.bestSeller}
              onChange={(e) => setForm((p) => ({ ...p, bestSeller: e.target.checked }))}
              className="h-4 w-4 accent-[#C6A15B]"
            />
            <span>Mark as Featured / Best Seller</span>
          </label>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <div className="flex justify-end gap-3 border-t border-[#F2EBDD]/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#F2EBDD]/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#A89F91] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[#C6A15B] px-6 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#080808] hover:bg-[#D9B878] disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
