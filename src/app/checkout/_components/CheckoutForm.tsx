'use client';
import {
  FaHome,
  FaPhoneAlt,
  FaBuilding,
  FaInfoCircle,
  FaMapPin,
  FaCcMastercard,
  FaCcVisa,
  FaCheck,
  FaCreditCard,
  FaMoneyBillWave,
  FaShieldAlt,
} from 'react-icons/fa';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import SectionCard from './SectionCard';
import { Controller, useForm } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { CheckOutSchema, CheckOutSchemaType } from '@/schemas/checkout.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams, useRouter } from 'next/navigation';
import { createCashOrder, onlinePayment } from '@/actions/order.action';

import { useContext } from 'react';
import { CartContext } from '@/context/CartContext';

import { toast } from 'sonner';

export default function CheckoutForm() {
  const { id }: { id: string } = useParams();
  const router = useRouter();
  const { cartCount, setcartCount } = useContext(CartContext);

  function showToast(type: 'success' | 'error', message: string) {
    toast[type](message, {
      duration: 3000,
      position: 'top-center',
      className: 'bg-black! text-white! rounded-md!',
    });
  }

  const form = useForm<CheckOutSchemaType>({
    defaultValues: {
      details: '',
      city: '',
      phone: '',
      paymentMethod: 'cash',
    },
    resolver: zodResolver(CheckOutSchema),
  });

  const { handleSubmit, control } = form;

  async function handlePayment(data: CheckOutSchemaType) {
    try {
      if (data.paymentMethod === 'visa') {
        const res = await onlinePayment(id, '', data);

        if (res.status === 'success') {
          window.location.assign(res.session.url);
        } else {
          showToast('error', res.message ?? 'Payment failed');
        }
      }

      if (data.paymentMethod === 'cash') {
        const res = await createCashOrder(id, data);

        if (res.status === 'success') {
          showToast('success', 'Order Created Successfully');
          setcartCount(0);
          router.push('/allorders');
        } else {
          showToast('error', res.message ?? 'Failed to create order');
        }
      }
    } catch (err: unknown) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Something went wrong',
      );
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(handlePayment)}
        id="checkoutForm"
        className="space-y-5"
      >
        {/* Shipping section captures the delivery location and contact information. */}
        <SectionCard
          icon={FaHome}
          title="Shipping Address"
          subtitle="Where should we deliver your order?"
        >
          <div className="space-y-4 p-4 sm:space-y-5 sm:p-5">
            {/* Delivery guidance appears before the required address fields. */}
            <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <FaInfoCircle size={12} />
              </span>
              <div className="text-xs">
                <p className="font-semibold text-blue-700">
                  Delivery Information
                </p>
                <p className="text-gray-500">
                  Please ensure your address is accurate for smooth delivery
                </p>
              </div>
            </div>

            {/* City, street address, and phone fields are controlled by the checkout schema. */}

            <div>
              <Controller
                name="city"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="city"
                      className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                      City <span className="text-red-500">*</span>
                    </FieldLabel>

                    <div className="relative mb-2">
                      <FaBuilding
                        size={14}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <Input
                        {...field}
                        type="text"
                        id="city"
                        aria-invalid={fieldState.invalid}
                        placeholder="e.g. Cairo, Alexandria, Giza"
                        autoComplete="off"
                        className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm shadow-none placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0"
                      />
                    </div>

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <div>
              <Controller
                name="details"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="details"
                      className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                      Street Address <span className="text-red-500">*</span>
                    </FieldLabel>

                    <div className="relative mb-2">
                      <FaMapPin
                        size={14}
                        className="pointer-events-none absolute left-3.5 top-3.5 text-gray-400"
                      />
                      <Textarea
                        {...field}
                        id="details"
                        rows={3}
                        aria-invalid={fieldState.invalid}
                        placeholder="Street name, building number, floor, apartment..."
                        autoComplete="off"
                        className="min-h-24 w-full resize-none rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm shadow-none placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0"
                      />
                    </div>

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <div>
              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </FieldLabel>

                    <div className="relative">
                      <FaPhoneAlt
                        size={13}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <Input
                        {...field}
                        type="tel"
                        id="phone"
                        aria-invalid={fieldState.invalid}
                        placeholder="01xxxxxxxxx"
                        autoComplete="off"
                        className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm shadow-none placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-0 aria-invalid:border-red-500 aria-invalid:ring-0 sm:pr-36"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 text-[11px] text-gray-400 sm:block">
                        Egyptian numbers only
                      </span>
                    </div>

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-500"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

          </div>
        </SectionCard>

        {/* Payment choice determines which order server action runs on submit. */}
        <SectionCard
          icon={FaCreditCard}
          title="Payment Method"
          subtitle="Choose how you'd like to pay"
        >
          <div className="space-y-3 p-4 sm:p-5">
            <Controller
              name="paymentMethod"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  {/* Cash option submits a cash-on-delivery order. */}
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors has-checked:border-primary has-checked:bg-green-50 sm:p-4">
                    <input
                      type="radio"
                      name={field.name}
                      value="cash"
                      checked={field.value === 'cash'}
                      onChange={() => field.onChange('cash')}
                      onBlur={field.onBlur}
                      className="peer sr-only"
                    />
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-sm shadow-green-900/15">
                      <FaMoneyBillWave size={18} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-gray-900">
                        Cash on Delivery
                      </span>
                      <span className="text-xs text-gray-500">
                        Pay when your order arrives at your doorstep
                      </span>
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-gray-300 text-transparent peer-checked:border-green-600 peer-checked:bg-green-600 peer-checked:text-white">
                      <FaCheck size={10} />
                    </span>
                  </label>

                  {/* Card option creates a hosted payment session and redirects to the provider. */}
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors has-checked:border-primary has-checked:bg-green-50 sm:p-4">
                    <input
                      type="radio"
                      name={field.name}
                      value="visa"
                      checked={field.value === 'visa'}
                      onChange={() => field.onChange('visa')}
                      onBlur={field.onBlur}
                      className="peer sr-only"
                    />
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <FaCreditCard size={18} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-gray-900">
                        Pay Online
                      </span>
                      <span className="text-xs text-gray-500">
                        Secure payment with Credit/Debit Card via Stripe
                      </span>
                      <span className="mt-1.5 flex gap-1.5 text-gray-400">
                        <FaCcVisa size={22} className="text-blue-700" />
                        <FaCcMastercard size={22} className="text-red-500" />
                      </span>
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-gray-300 text-transparent peer-checked:border-green-600 peer-checked:bg-green-600 peer-checked:text-white">
                      <FaCheck size={10} />
                    </span>
                  </label>

                  {fieldState.invalid && (
                    <FieldError
                      className="text-red-500"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            {/* Security note sits below the payment choices. */}
            <div className="flex items-center gap-3 rounded-lg border border-green-100 bg-emerald-50 p-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                <FaShieldAlt size={13} />
              </span>
              <div className="text-xs">
                <p className="font-semibold text-green-700">
                  Secure &amp; Encrypted
                </p>
                <p className="text-gray-500">
                  Your payment info is protected with 256-bit SSL encryption
                </p>
              </div>
            </div>
          </div>
        </SectionCard>
      </form>
    </>
  );
}
