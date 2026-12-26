import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import { getImageUrl } from "../../../utils/imageUrl";

function EasyTimeCategorySection({ availableCategories = [] }) {
    const categories = availableCategories
        .filter((category) => category?.id && category?.name && category.is_active !== false)
        .map((category) => ({
            ...category,
            subcategories: (category.subcategories || []).filter((subcategory) => Number(subcategory.product_count) > 0),
        }))
        .filter((category) => category.subcategories.length > 0);

    if (!categories.length) return null;

    return (
        <section className="easytime-categories easytime-section" id="shop-by-category" aria-labelledby="easytime-categories-title">
            <header className="easytime-section-heading">
                <div>
                    <span className="easytime-eyebrow">BROWSE THE CATALOGUE</span>
                    <h2 id="easytime-categories-title">Shop by Category</h2>
                    <p>Choose a main category, then browse the product types within it.</p>
                </div>
                <Link to="/shop" className="easytime-text-link">Shop all products <span aria-hidden="true">→</span></Link>
            </header>

            <div className="shop-category-groups">
                {categories.map((category, categoryIndex) => (
                    <article className="shop-category-group" key={category.id}>
                        <header className="shop-category-group-heading">
                            <Link className="shop-category-main" to={`/shop?category=${encodeURIComponent(category.id)}`}>
                                <span className="shop-category-main-image">
                                    {category.image ? <img src={getImageUrl(category.image)} alt="" loading={categoryIndex === 0 ? "eager" : "lazy"} /> : <FiHome aria-hidden="true" />}
                                </span>
                                <span className="shop-category-main-copy">
                                    <small>MAIN CATEGORY</small>
                                    <strong>{category.name}</strong>
                                    <span>{category.subcategories.length} product types</span>
                                </span>
                            </Link>
                            <Link className="shop-category-main-link" to={`/shop?category=${encodeURIComponent(category.id)}`}>View all <span aria-hidden="true">→</span></Link>
                        </header>
                        <SubcategoryRail category={category} />
                    </article>
                ))}
            </div>
        </section>
    );
}

function SubcategoryRail({ category }) {
    const railRef = useRef(null);
    const trackRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);
    const subcategories = category.subcategories;

    useEffect(() => {
        const rail = railRef.current;
        const track = trackRef.current;
        if (!rail || !track || subcategories.length < 2 || isPaused) return undefined;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

        let frame = 0;
        let previousTime = 0;
        const move = (time) => {
            if (document.visibilityState !== "hidden") {
                const elapsed = previousTime ? Math.min(time - previousTime, 40) : 0;
                previousTime = time;
                const duplicateStart = track.children[subcategories.length];
                const loopWidth = duplicateStart
                    ? duplicateStart.getBoundingClientRect().left - track.getBoundingClientRect().left
                    : 0;
                if (loopWidth > 0) {
                    rail.scrollLeft += 20 * elapsed / 1000;
                    if (rail.scrollLeft >= loopWidth) rail.scrollLeft -= loopWidth;
                }
            } else {
                previousTime = 0;
            }
            frame = window.requestAnimationFrame(move);
        };

        frame = window.requestAnimationFrame(move);
        return () => window.cancelAnimationFrame(frame);
    }, [isPaused, subcategories.length]);

    return (
        <div
            className="shop-subcategory-rail"
            ref={railRef}
            role="region"
            aria-label={`${category.name} subcategories`}
            tabIndex={0}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
        >
            <div className="shop-subcategory-track" ref={trackRef}>
                {[...subcategories, ...subcategories].map((subcategory, index) => {
                    const repeated = index >= subcategories.length;
                    const image = subcategory.image || category.image;
                    const destination = `/shop?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(subcategory.id)}`;
                    return (
                        <Link
                            className="shop-subcategory-card"
                            to={destination}
                            key={`${subcategory.id}-${repeated ? "copy" : "item"}`}
                            aria-hidden={repeated || undefined}
                            tabIndex={repeated ? -1 : undefined}
                        >
                            <span className="shop-subcategory-image">
                                {image ? <img src={getImageUrl(image)} alt="" loading={index < 4 ? "eager" : "lazy"} /> : <FiHome aria-hidden="true" />}
                            </span>
                            <span className="shop-subcategory-copy">
                                <strong>{subcategory.name}</strong>
                                <small>{subcategory.product_count} {Number(subcategory.product_count) === 1 ? "product" : "products"}</small>
                            </span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

export default EasyTimeCategorySection;
