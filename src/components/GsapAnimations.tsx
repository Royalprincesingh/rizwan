'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function GsapAnimations() {
  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined') return;

    // Respect user motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Setup gsap context for React cleanup
    const ctx = gsap.context(() => {
      // ----------------------------------------------------------------------
      // 1. Top Reading Scroll Progress Bar
      // ----------------------------------------------------------------------
      const progressBar = document.querySelector('.ref-scroll-progress-bar');
      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
          },
        });
      }

      // ----------------------------------------------------------------------
      // 2. Amenities Highlight Strip Stagger
      // ----------------------------------------------------------------------
      const amenityCols = gsap.utils.toArray<HTMLElement>('.ref-amenity-col');
      if (amenityCols.length > 0) {
        gsap.fromTo(
          amenityCols,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ref-amenities-strip',
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // ----------------------------------------------------------------------
      // 3. Three Editorial Introduction Cards Stagger
      // ----------------------------------------------------------------------
      const refCards = gsap.utils.toArray<HTMLElement>('.ref-card');
      if (refCards.length > 0) {
        gsap.fromTo(
          refCards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ref-cards-container',
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // ----------------------------------------------------------------------
      // 4. Section Headings Reveal
      // ----------------------------------------------------------------------
      const sectionHeadings = gsap.utils.toArray<HTMLElement>('.section-heading, .photo-heading');
      sectionHeadings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ----------------------------------------------------------------------
      // 5. Experience Comfort / Story Section Two-Column Reveal
      // ----------------------------------------------------------------------
      const editorialSection = document.querySelector('.editorial');
      if (editorialSection) {
        const archImg = editorialSection.querySelector('.arch-image');
        const editorialCopy = editorialSection.querySelector('.editorial-copy');

        if (archImg) {
          gsap.fromTo(
            archImg,
            { x: -25, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: editorialSection,
                start: 'top 96%',
                toggleActions: 'play none none none',
              },
            }
          );
        }

        if (editorialCopy) {
          gsap.fromTo(
            editorialCopy,
            { x: 25, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: editorialSection,
                start: 'top 96%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }

      // ----------------------------------------------------------------------
      // 6. Room Cards Stagger
      // ----------------------------------------------------------------------
      const roomCards = gsap.utils.toArray<HTMLElement>('.room-card');
      if (roomCards.length > 0) {
        gsap.fromTo(
          roomCards,
          { y: 25, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.room-cards-grid',
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // ----------------------------------------------------------------------
      // 7. Verified Facilities Grid Stagger
      // ----------------------------------------------------------------------
      const facilityArticles = gsap.utils.toArray<HTMLElement>('.facility-grid article');
      if (facilityArticles.length > 0) {
        gsap.fromTo(
          facilityArticles,
          { y: 25, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.facility-grid',
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // ----------------------------------------------------------------------
      // 8. Photo Gallery Tiles Stagger
      // ----------------------------------------------------------------------
      const galleryPhotos = gsap.utils.toArray<HTMLElement>('.property-gallery .property-photo');
      if (galleryPhotos.length > 0) {
        gsap.fromTo(
          galleryPhotos,
          { scale: 0.96, opacity: 0.2 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.property-gallery',
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // ----------------------------------------------------------------------
      // 9. Testimonial Cards Stagger
      // ----------------------------------------------------------------------
      const testimonialCards = gsap.utils.toArray<HTMLElement>('.testimonial-card');
      if (testimonialCards.length > 0) {
        gsap.fromTo(
          testimonialCards,
          { y: 25, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.testimonials-grid',
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // ----------------------------------------------------------------------
      // 10. Explore Lucknow Monument Cards Stagger & Travel Banner Reveal
      // ----------------------------------------------------------------------
      const destCards = gsap.utils.toArray<HTMLElement>('.ref-destination-card');
      if (destCards.length > 0) {
        gsap.fromTo(
          destCards,
          { y: 30, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ref-destination-grid',
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      const travelBanner = document.querySelector('.ref-travel-banner');
      if (travelBanner) {
        gsap.fromTo(
          travelBanner,
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: travelBanner,
              start: 'top 96%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    // Cleanup on unmount
    return () => ctx.revert();
  }, []);

  return <div className="ref-scroll-progress-bar" aria-hidden="true" />;
}
