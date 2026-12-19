const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export function CheckoutForm({
  formData,
  errors,
  onChange,
  onSubmit,
  isSubmitting = false,
}) {
  const inputClass = (hasError) =>
    `w-full border bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] placeholder:text-[#A89F91]/55 focus:outline-none transition-colors ${
      hasError
        ? 'border-red-400/80 focus:border-red-400'
        : 'border-[#F2EBDD]/20 focus:border-[#C6A15B]'
    }`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-6 border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 sm:p-8"
    >
      <div className="border-b border-[#F2EBDD]/10 pb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C6A15B]">
          Delivery Details
        </span>
        <h2 className="mt-1 font-serif text-2xl font-light text-[#F2EBDD]">
          Customer &amp; Shipping Information
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="checkout-fullName" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            Full Name *
          </label>
          <input
            id="checkout-fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={onChange}
            placeholder="e.g. Aarav Sharma"
            className={inputClass(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkout-email" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            Email Address *
          </label>
          <input
            id="checkout-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            placeholder="you@example.com"
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkout-phone" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            Phone Number (India 10-digit) *
          </label>
          <input
            id="checkout-phone"
            name="phone"
            type="tel"
            maxLength={10}
            value={formData.phone}
            onChange={onChange}
            placeholder="9876543210"
            className={inputClass(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="checkout-address" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            Complete Address *
          </label>
          <textarea
            id="checkout-address"
            name="address"
            rows={3}
            value={formData.address}
            onChange={onChange}
            placeholder="Flat / House No., Building, Street, Landmark"
            className={inputClass(errors.address)}
          />
          {errors.address && (
            <p className="mt-1.5 text-xs text-red-400">{errors.address}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkout-city" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            City *
          </label>
          <input
            id="checkout-city"
            name="city"
            type="text"
            value={formData.city}
            onChange={onChange}
            placeholder="e.g. Mumbai"
            className={inputClass(errors.city)}
          />
          {errors.city && (
            <p className="mt-1.5 text-xs text-red-400">{errors.city}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkout-state" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            State *
          </label>
          <select
            id="checkout-state"
            name="state"
            value={formData.state}
            onChange={onChange}
            className={`${inputClass(errors.state)} cursor-pointer`}
          >
            <option value="">Select State</option>
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="mt-1.5 text-xs text-red-400">{errors.state}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkout-pinCode" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            PIN Code (6 Digits) *
          </label>
          <input
            id="checkout-pinCode"
            name="pinCode"
            type="text"
            maxLength={6}
            value={formData.pinCode}
            onChange={onChange}
            placeholder="400001"
            className={inputClass(errors.pinCode)}
          />
          {errors.pinCode && (
            <p className="mt-1.5 text-xs text-red-400">{errors.pinCode}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#C6A15B] px-6 py-4 font-mono text-xs uppercase tracking-[0.24em] text-[#080808] transition-colors hover:bg-[#D9B878] disabled:opacity-50 cursor-pointer"
      >
        {isSubmitting ? 'Initializing Razorpay...' : 'Proceed to Pay with Razorpay'}
      </button>
    </form>
  );
}
