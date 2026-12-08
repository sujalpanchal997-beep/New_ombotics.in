import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  OMBOTICS_INFO,
  buildWhatsAppUrl,
  formatPrice,
  type ShopProduct,
} from '../data/nexobotData';
import { ProductVisual } from './ProductVisual';

export interface CartLineItem {
  key: string;
  product: ShopProduct;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  startAtCheckout: boolean;
  items: CartLineItem[];
  subtotal: number;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 1999;
const SHIPPING_FEE = 79;

export function CartDrawer({
  isOpen,
  startAtCheckout,
  items,
  subtotal,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [paymentMode, setPaymentMode] = useState<'UPI' | 'COD' | 'Card'>('UPI');
  const [gstNumber, setGstNumber] = useState('');
  const [formError, setFormError] = useState('');
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(startAtCheckout && items.length > 0 ? 'checkout' : 'cart');
      setFormError('');
    }
  }, [isOpen, startAtCheckout, items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shippingCost =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const grandTotal = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const whatsappOrderText = [
    `Hello ${OMBOTICS_INFO.brand}! I would like to place an order:`,
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name}${
          item.variantLabel ? ` (${item.variantLabel})` : ''
        } × ${item.quantity} = ${formatPrice(item.unitPrice * item.quantity)}`
    ),
    `Total (Incl. shipping): ${formatPrice(grandTotal)}`,
  ].join('\n');

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanPin = pinCode.replace(/\D/g, '');
    if (
      !fullName.trim() ||
      cleanPhone.length < 10 ||
      !address.trim() ||
      cleanPin.length !== 6
    ) {
      setFormError(
        'Please complete Name, 10-digit Phone, Delivery Address, and 6-digit Pin Code.'
      );
      return;
    }
    setFormError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderId(`OMB-${randomCode}`);
    setStep('confirmed');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#181715]/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="OMBOTICS Shopping Cart"
        className="relative z-10 w-full max-w-md bg-[#FAF7F0] h-full border-l border-[#E3DCCB] flex flex-col shadow-2xl text-[#181715]"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E3DCCB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="p-1.5 rounded-md hover:bg-[#FAF7F0] text-[#5C574E]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#181715]">
              {step === 'cart'
                ? 'Shopping Cart'
                : step === 'checkout'
                ? 'Shipping & Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#5C574E] hover:text-[#181715] hover:bg-[#FAF7F0]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1E3A8A] mx-auto" />
              <h3 className="font-display text-xl font-bold text-[#181715]">
                Order #{orderId} Confirmed
              </h3>
              <p className="text-sm text-[#5C574E] leading-relaxed">
                Preparing pan-India dispatch from Ombotics to{' '}
                <span className="font-semibold text-[#181715]">
                  {fullName} ({pinCode})
                </span>
                . Payment mode: <span className="font-semibold text-[#1E3A8A]">{paymentMode}</span>.
              </p>
              <div className="p-4 bg-white border border-[#E3DCCB] rounded-lg text-left text-xs text-[#5C574E] space-y-1">
                <p>Delivery Address: {address}</p>
                <p>Contact: {phone}</p>
                {gstNumber && <p>GSTIN: {gstNumber}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-base font-bold text-[#181715]">
                Your cart is empty
              </p>
              <p className="mt-1.5 text-sm text-[#5C574E]">
                Browse Ombotics robotics kits, ready-made projects, sensors, and tools.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg"
              >
                Explore Components &amp; Kits
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free Shipping Threshold Indicator */}
              <div className="p-3 bg-white border border-[#E3DCCB] rounded-lg text-xs text-[#5C574E]">
                {remainingForFreeShipping === 0 ? (
                  <span className="font-semibold text-[#1E3A8A]">
                    Eligible for Free Pan-India Shipping
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <span className="font-mono font-semibold text-[#181715] tabular-nums">
                      {formatPrice(remainingForFreeShipping)}
                    </span>{' '}
                    more for Free Pan-India Shipping
                  </span>
                )}
              </div>

              <div className="divide-y divide-[#E3DCCB]">
                {items.map((item) => (
                  <div key={item.key} className="py-4 flex items-start gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F5F0E4] border border-[#E3DCCB] shrink-0">
                      <ProductVisual
                        product={item.product}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#181715] leading-snug">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-[#9A9386] hover:text-red-600 p-1 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {item.variantLabel && (
                        <p className="text-xs text-[#6B655B] mt-0.5">
                          {item.variantLabel}
                        </p>
                      )}
                      <p className="text-xs font-mono text-[#6B655B] mt-0.5 tabular-nums">
                        {formatPrice(item.unitPrice)}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E3DCCB] rounded-md bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#181715] hover:bg-[#FAF7F0] rounded-l-md"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 font-mono text-xs font-semibold tabular-nums text-[#181715]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#181715] hover:bg-[#FAF7F0] rounded-r-md"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-[#181715] tabular-nums">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form
              id="ombotics-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              {formError && (
                <p role="alert" className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {formError}
                </p>
              )}

              <div>
                <label
                  htmlFor="chk-name"
                  className="block text-xs font-semibold text-[#181715] mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Recipient full name"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#9A9386] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="chk-phone"
                    className="block text-xs font-semibold text-[#181715] mb-1"
                  >
                    Phone *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#9A9386] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="chk-pin"
                    className="block text-xs font-semibold text-[#181715] mb-1"
                  >
                    Pin Code *
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="110001"
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#9A9386] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="chk-addr"
                  className="block text-xs font-semibold text-[#181715] mb-1"
                >
                  Delivery Address *
                </label>
                <textarea
                  id="chk-addr"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Lab No., Street, City, State"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#9A9386] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-gst"
                  className="block text-xs font-semibold text-[#181715] mb-1"
                >
                  Institutional GSTIN (Optional)
                </label>
                <input
                  id="chk-gst"
                  type="text"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="For tax invoice claims"
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#9A9386] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#181715] mb-1.5">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['UPI', 'Card', 'COD'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMode(method)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-colors ${
                        paymentMode === method
                          ? 'border-[#1E3A8A] bg-[#1E3A8A]/10 text-[#1E3A8A]'
                          : 'border-[#D5CCB8] bg-white text-[#5C574E]'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery' : method}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E3DCCB] bg-white space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C574E]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#181715]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C574E]">
                <span>Shipping</span>
                <span className="font-mono tabular-nums text-[#181715]">
                  {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-[#181715] pt-2 border-t border-[#EFE9DA]">
                <span>Total (Incl. GST)</span>
                <span className="font-mono tabular-nums text-[#1E3A8A]">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                >
                  Proceed to Checkout
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappOrderText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 text-xs font-semibold text-[#181715] bg-[#FAF7F0] border border-[#E3DCCB] hover:border-[#1E3A8A] rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#1E3A8A]" />
                  <span>Order via WhatsApp ({OMBOTICS_INFO.phone})</span>
                </a>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full py-1.5 text-xs font-medium text-[#8A8377] hover:text-red-600"
                >
                  Clear Cart
                </button>
              </div>
            ) : (
              <button
                type="submit"
                form="ombotics-checkout-form"
                className="w-full py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
              >
                Place Order ({formatPrice(grandTotal)})
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
