'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import SectionLabel from './ui/SectionLabel'

const testimonials = [
  {
    quote: 'The attention to detail was remarkable. Every interaction felt intentional, every animation purposeful. This is what happens when someone actually cares about the craft.',
    name: 'Sarah K.',
    context: 'CEO, Stack Ventures',
  },
  {
    quote: 'We needed someone who could take a vague concept and turn it into something real, fast. Communication was clear, delivery was on time, and the result exceeded what we imagined.',
    name: 'Marcus A.',
    context: 'Founder, Ripple Health',
  },
  {
    quote: 'Technical skill is one thing. Understanding what the product needs to feel like is another. It is rare to find both in the same person.',
    name: 'Tunde B.',
    context: 'Product Lead, Kredita',
  },
  {
    quote: 'From the first conversation to the final deployment, everything was handled with clarity. No surprises, no delays. Just good work delivered well.',
    name: 'Ngozi O.',
    context: 'CTO, Pivot Software',
  },
  {
    quote: 'The project scoper alone saved us weeks of back-and-forth. We knew exactly what we were getting and when. That should not be rare, but it is.',
    name: 'David L.',
    context: 'Operations, Byte Studio',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface-overlay py-20 md:py-[80px] px-6 md:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel>From clients</SectionLabel>
        <h2 className="font-accent text-4xl text-text-primary mb-10">Kind words.</h2>

        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          className="w-full pb-12 [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:h-2 [&_.swiper-pagination-bullet]:bg-[rgba(0,0,0,0.08)] [&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet-active]:bg-accent [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300"
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="max-w-[680px] mx-auto px-4">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  className="mx-auto mb-6 opacity-30"
                  fill="none"
                >
                  <path
                    d="M12 26h8l-4 12h-8v-12zm20 0h8l-4 12h-8v-12z"
                    fill="#1B3A5C"
                    opacity="0.3"
                  />
                </svg>
                <p className="font-accent text-xl md:text-2xl text-text-primary leading-relaxed mb-6">
                  {item.quote}
                </p>
                <p className="text-sm text-accent font-medium font-primary">{item.name}</p>
                <p className="text-xs text-text-muted font-primary">{item.context}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
