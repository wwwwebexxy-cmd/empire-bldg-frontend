import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { getImageUrl } from "../../../utils/imageUrl";

function EasyTimeHero({ banners = [] }) {
    const slides = useMemo(() => {
        const activeBanners = Array.isArray(banners)
            ? banners.filter((banner) => banner?.image && banner.is_active !== false)
            : [];
        return activeBanners.slice(0, 3);
    }, [banners]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const mediaRef = useRef(null);

    useEffect(() => {
        setCurrentIndex(0);
    }, [slides.length]);

    useEffect(() => {
        if (slides.length < 2 || isPaused) return undefined;
        const timer = window.setInterval(() => setCurrentIndex((index) => (index + 1) % slides.length), 5500);
        return () => window.clearInterval(timer);
    }, [isPaused, slides.length]);

    useEffect(() => {
        const media = mediaRef.current;
        if (!media || !slides.length) return;
        const slideWidth = media.clientWidth;
        media.scrollTo({
            left: slideWidth * currentIndex,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
    }, [currentIndex, slides.length]);

    if (!slides.length) return null;

    const activeSlide = slides[currentIndex] || slides[0];
    return (
        <section
            className="easytime-hero"
            aria-label="Featured Empire Building Material collections"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
        >
            <div
                className="easytime-hero-media"
                ref={mediaRef}
                role="region"
                aria-label="Hero banners. Swipe or scroll horizontally to browse."
                onScroll={(event) => {
                    const width = event.currentTarget.clientWidth;
                    if (!width) return;
                    const nextIndex = Math.round(event.currentTarget.scrollLeft / width);
                    setCurrentIndex((index) => index === nextIndex ? index : nextIndex);
                }}
            >
                {slides.map((slide, index) => {
                    const image = getImageUrl(slide.image);
                    return (
                        <div className={`easytime-hero-slide ${index === currentIndex ? "is-active" : ""}`} key={slide.id ?? index}>
                            <img src={image} alt="" loading={index === 0 ? "eager" : "lazy"} />
                        </div>
                    );
                })}
            </div>

            <div className="easytime-hero-copy" key={activeSlide.id ?? currentIndex}>
                {activeSlide.subtitle && <span className="easytime-eyebrow"><i aria-hidden="true">✦</i> {activeSlide.subtitle}</span>}
                {activeSlide.title && <h1 id="easytime-hero-title">{activeSlide.title}</h1>}
                {activeSlide.description && <p>{activeSlide.description}</p>}
                {activeSlide.button_text && <div className="easytime-hero-actions">
                        <Link className="easytime-button easytime-button--primary" to="/#shop-by-collection">
                        {activeSlide.button_text} <FaArrowRight aria-hidden="true" />
                    </Link>
                </div>}
            </div>

            {slides.length > 1 && (
                <nav className="easytime-hero-controls" aria-label="Hero banners">
                    <div className="easytime-hero-dots">
                        {slides.map((slide, index) => (
                            <button
                                type="button"
                                className={`easytime-hero-dot ${index === currentIndex ? "is-active" : ""}`}
                                key={slide.id ?? index}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Show hero banner ${index + 1}`}
                                aria-pressed={index === currentIndex}
                            />
                        ))}
                    </div>
                </nav>
            )}
        </section>
    );
}

export default EasyTimeHero;
