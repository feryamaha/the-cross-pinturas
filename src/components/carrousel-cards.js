"use client";
import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { CardItem } from "./card-item";
import Arrow from "@/assets/arrow.svg";

export function CarrouselCards({ data }) {
    const swiperRef = useRef();

    return (
        <div className="w-full relative">
            <button
                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center absolute z-10 top-1/2 -left-6 -mt-6
             hover:bg-gray-hover-btn-slide hover:border hover:border-primary hover:border-opacity-40 transition-all ease-linear hidden @desktop:flex"
                onClick={() => {
                    swiperRef.current?.slidePrev();
                }}
                aria-label="Slides anteriores"
            >
                <Image src={Arrow} alt="" aria-hidden="true" />
            </button>

            <Swiper
                slidesPerView={4}
                spaceBetween={33}
                speed={800}
                loop={data.length > 6}
                modules={[Navigation]}
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}

                breakpoints={{
                    320: {
                        slidesPerView: 1.3,
                        spaceBetween: 24
                    },
                    640: {
                        slidesPerView: 2.5,
                    },
                    1024: {
                        slidesPerView: 3.3,
                    },
                    1250: {
                        slidesPerView: 4,
                        spaceBetween: 32
                    },
                }}
                className="!px-3"
            >

                {
                    data.map(({ image, icon, title, description, badge }, index) => (
                        <SwiperSlide key={index} className="h-auto">
                            <CardItem
                                image={image}
                                icon={icon}
                                title={title}
                                description={description}
                                badge={badge}
                            />
                        </SwiperSlide>
                    ))
                }


            </Swiper>
            <button
                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center rotate-180 absolute z-10 top-1/2 -right-6 -mt-6
            hover:bg-gray-hover-btn-slide hover:border hover:border-primary hover:border-opacity-40 transition-all ease-linear hidden @desktop:flex "
                onClick={() => {
                    swiperRef.current?.slideNext();
                }}
                aria-label="Próximos slides"
            >
                <Image src={Arrow} alt="" aria-hidden="true" />
            </button>
        </div>
    );
}
