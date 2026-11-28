'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Slider({ listOfImages }: { listOfImages: string[] }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      pagination={{ clickable: true }}
      navigation
      observer
      observeParents
      resizeObserver
      className="h-full! min-h-0 w-full"
      slidesPerView={1}
    >
      {listOfImages.map((src) => (
        <SwiperSlide key={src} className="relative h-full">
          <Image
            src={src}
            alt="FreshCart seasonal grocery selection"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-green-600/60"></div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
