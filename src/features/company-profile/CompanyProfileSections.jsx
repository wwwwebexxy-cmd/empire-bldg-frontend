import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FiCheckCircle, FiClock, FiLayers, FiMapPin, FiShield } from "react-icons/fi";
import sanitarywareShowcase from "../../assets/empire/sanitaryware-showcase.webp";
import bathroomInterior from "../../assets/empire/bathroom-interior.webp";
import coatingMaterials from "../../assets/empire/coating-materials.webp";
import "./companyProfile.css";

const reasons = [
    {
        icon: FiCheckCircle,
        title: "Quality-led supply",
        description: "Carefully sourced products selected for durability, efficiency and performance.",
    },
    {
        icon: FiLayers,
        title: "Project-focused solutions",
        description: "Product supply and coating applications shaped around each project’s requirements.",
    },
    {
        icon: FiShield,
        title: "Specialized coating",
        description: "PVD and powder coating options that help protect surfaces and improve the finish.",
    },
    {
        icon: FiClock,
        title: "Reliable service",
        description: "A dependable UAE partner focused on timely supply and project completion.",
    },
];

export function CompanyHero() {
    return (
        <section className="ebm-hero" aria-labelledby="ebm-hero-title">
            <img className="ebm-hero-image" src={sanitarywareShowcase} alt="" fetchPriority="high" />
            <div className="ebm-hero-shade" aria-hidden="true" />
            <div className="ebm-hero-copy">
                <span className="ebm-eyebrow">EMPIRE BUILDING MATERIAL</span>
                <h1 id="ebm-hero-title">Quality materials.<br /><em>Lasting finishes.</em></h1>
                <p>Reliable sanitaryware and electrical products for residential, commercial and infrastructure projects, with coating solutions tailored to your requirements.</p>
                <div className="ebm-hero-actions">
                    <Link className="ebm-button ebm-button--orange" to="/shop">Explore products <span aria-hidden="true">→</span></Link>
                    <Link className="ebm-button ebm-button--light" to="/about">About EBM</Link>
                </div>
                <div className="ebm-hero-proof"><FiMapPin aria-hidden="true" /><span>Supporting construction projects across the UAE</span></div>
            </div>
        </section>
    );
}

export function CompanyOverviewSection({ showAboutLink = false, isAboutPage = false }) {
    const OverviewHeading = isAboutPage ? "h1" : "h2";
    return (
        <section className="ebm-overview" id="company-overview" aria-labelledby="ebm-overview-title">
            <div className="ebm-overview-image-wrap">
                <img src={bathroomInterior} alt="Modern bathroom interior with sanitaryware and finished surfaces" loading="lazy" />
                <span className="ebm-overview-image-label">Sanitaryware &amp; building material supply</span>
            </div>
            <div className="ebm-overview-copy">
                <span className="ebm-eyebrow">ABOUT OUR COMPANY</span>
                <OverviewHeading id="ebm-overview-title">{isAboutPage ? "About Empire Building Material" : "A dependable partner for construction projects."}</OverviewHeading>
                <p>Empire Building Material is a UAE-based supplier of quality sanitaryware and electrical products for residential, commercial and infrastructure projects.</p>
                <p>We work closely with contractors, MEP companies and developers to provide dependable materials that meet modern construction standards. Our professional coating services help improve durability and finish.</p>
                {showAboutLink && <Link className="ebm-inline-link" to="/about">More about Empire Building Material <span aria-hidden="true">→</span></Link>}
            </div>
        </section>
    );
}

export function VisionMissionSection() {
    return (
        <section className="ebm-vision-mission" id="vision-mission" aria-labelledby="ebm-vision-mission-title">
            <div className="ebm-vision-heading">
                <span className="ebm-eyebrow">THE COMPANY OBJECTIVES</span>
                <h2 id="ebm-vision-mission-title">Built around quality and trust.</h2>
            </div>
            <article className="ebm-purpose-card">
                <span className="ebm-purpose-icon" aria-hidden="true"><FaStar /></span>
                <div><span className="ebm-eyebrow">OUR VISION</span><h3>Become a trusted leader.</h3>
                    <p>To become a trusted leader in supplying quality sanitaryware products and coating solutions in the building materials industry.</p>
                </div>
            </article>
            <article className="ebm-purpose-card">
                <span className="ebm-purpose-icon" aria-hidden="true"><FaStar /></span>
                <div><span className="ebm-eyebrow">OUR MISSION</span><h3>Deliver dependable solutions.</h3>
                    <p>To deliver reliable products and professional services while maintaining high standards of quality and customer satisfaction.</p>
                </div>
            </article>
        </section>
    );
}

export function CoatingSolutionsSection() {
    return (
        <section className="ebm-coating" id="coating-solutions" aria-labelledby="ebm-coating-title">
            <div className="ebm-coating-visual">
                <img src={coatingMaterials} alt="Samples of surface materials and finishes" loading="lazy" />
                <span className="ebm-coating-visual-label">Surface protection, finish and quality</span>
            </div>
            <div className="ebm-coating-copy">
                <span className="ebm-eyebrow">OUR SERVICES</span>
                <h2 id="ebm-coating-title">Coating solutions made for the project.</h2>
                <p>We provide coating services for a range of materials, enhancing durability, resistance and overall finish. Applications are planned around client requirements.</p>
                <div className="ebm-coating-options">
                    <article><span>01</span><div><h3>Electroplate PVD coating</h3><p>Coating applications for sanitary products and building materials, tailored to the required finish.</p></div></article>
                    <article><span>02</span><div><h3>Powder coating</h3><p>Project-specific surface coating to support protection, wear resistance and a durable finish.</p></div></article>
                </div>
                <ul className="ebm-coating-benefits" aria-label="Coating benefits">
                    <li><FiCheckCircle aria-hidden="true" /> Corrosion protection</li>
                    <li><FiCheckCircle aria-hidden="true" /> Wear resistance</li>
                    <li><FiCheckCircle aria-hidden="true" /> Client-specific finish</li>
                </ul>
            </div>
        </section>
    );
}

export function WhyChooseUsSection() {
    return (
        <section className="ebm-why-us" id="why-choose-us" aria-labelledby="ebm-why-us-title">
            <header className="ebm-section-heading">
                <span className="ebm-eyebrow">WHY CHOOSE US</span>
                <h2 id="ebm-why-us-title">Reliable supply. Durable results.</h2>
                <p>Quality, reliability and attention to detail guide every project we support across the UAE.</p>
            </header>
            <div className="ebm-reasons-grid">
                {reasons.map(({ icon: Icon, title, description }, index) => (
                    <article className="ebm-reason-card" key={title}>
                        <span className="ebm-reason-number">0{index + 1}</span>
                        <span className="ebm-reason-icon"><Icon aria-hidden="true" /></span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
