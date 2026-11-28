'use client';

import { useState } from 'react';
import type { ProductType } from '@/api/types/product.type';

type InformationTab = 'description' | 'specifications';

export default function ProductInformation({
  product,
}: {
  product: ProductType;
}) {
  const [activeTab, setActiveTab] = useState<InformationTab>('description');
  const facts: Array<[string, string]> = [
    ...(product.category?.name
      ? [['Category', product.category.name] as [string, string]]
      : []),
    ...(product.brand?.name
      ? [['Brand', product.brand.name] as [string, string]]
      : []),
    ...(product.subcategory?.length
      ? [
          [
            'Subcategory',
            product.subcategory.map((item) => item.name).join(', '),
          ] as [string, string],
        ]
      : []),
    ['Availability', product.quantity > 0 ? 'In stock' : 'Out of stock'],
    ['Product ID', product.id || product._id],
  ];

  return (
    <section
      className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:mt-16"
      aria-label="Product information"
    >
      {/* Tabs switch  */}
      <div className="flex gap-7 border-b border-slate-200 px-5 sm:px-8">
        {(['description', 'specifications'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            aria-selected={activeTab === tab}
            role="tab"
            className={`relative py-4 text-sm font-semibold capitalize transition-colors ${activeTab === tab ? 'text-primary' : 'text-slate-500 hover:text-slate-900'}`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>
      <div className="p-5 sm:p-8" role="tabpanel">
        {activeTab === 'description' ? (
          <p className="max-w-4xl whitespace-pre-line text-sm leading-7 text-slate-600">
            {product.description ||
              'No description is available for this product yet.'}
          </p>
        ) : (
          <dl className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-1 border-b border-slate-100 pb-3 sm:flex-row sm:justify-between"
              >
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="break-all text-sm font-medium text-slate-800 sm:max-w-[65%] sm:text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
