'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const gallery = images.filter(Boolean);
  const [active, setActive] = useState(0);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {/* Main image . */}
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-100 bg-[#f7f9f5] shadow-sm sm:aspect-[1.08/1]">
        <Swiper
          key={gallery.join('|')}
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActive(instance.activeIndex)}
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          slidesPerView={1}
          className="h-full w-full"
        >
          {gallery.length ? (
            gallery.map((image, index) => (
              <SwiperSlide key={`${image}-${index}`} className="relative">
                <Image
                  src={image}
                  alt={`${title} view ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 100vw, 55vw"
                  className="object-contain p-8 sm:p-12"
                />
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide className="relative">
              {/* Fallback image  */}
              <Image
                src="/file.svg"
                alt={title}
                fill
                sizes="(max-width: 640px) 100vw, 55vw"
                className="object-contain p-12"
              />
            </SwiperSlide>
          )}
        </Swiper>
      </div>

      {/* Image thumbnails  */}
      {gallery.length > 1 && (
        <div className="flex gap-3 overflow-x-auto px-1 pb-1 sm:justify-center">
          {gallery.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => swiper?.slideTo(index)}
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={index === active}
              className={`cursor-pointer relative size-15.5 shrink-0 overflow-hidden rounded-xl border bg-white p-2 shadow-sm transition sm:size-17.5 ${index === active ? 'border-primary ring-2 ring-green-100' : 'border-slate-200 hover:border-green-300'}`}
            >
              <Image
                src={image}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                sizes="70px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
