import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Home.css";
import "./easyTimeHome.css";
import EasyTimeHero from "./components/EasyTimeHero";
import EasyTimeCategorySection from "./components/EasyTimeCategorySection";
import HomepageBrandSection from "./components/HomepageBrandSection";
import HomepageProductSection from "./components/HomepageProductSection";
import Homepage_Query from "./queries/Homepage_Query";
import ContactUs from "../../components/Contact";
import {
    CoatingSolutionsSection,
    VisionMissionSection,
    WhyChooseUsSection,
} from "../company-profile/CompanyProfileSections";

const asArray = (value) => {
    if (Array.isArray(value)) return value;
    if (Array.isArray(value?.results)) return value.results;
    if (Array.isArray(value?.items)) return value.items;
    return [];
};

function Home() {
    const { data: homepageData = {} } = Homepage_Query();
    const { hash } = useLocation();

    useEffect(() => {
        const targetId = hash === "#contact"
            ? "contact"
            : hash === "#shop-by-category"
                ? "shop-by-category"
                : null;
        if (!targetId) return;
        window.requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: "auto", block: "start" });
        });
    }, [hash]);

    const shopByBrand = asArray(homepageData.shop_by_brand);
    const categories = asArray(homepageData.categories);
    const heroBanners = asArray(homepageData.hero_banners);
    const newArrivals = asArray(homepageData.new_arrivals);
    const trendingNow = asArray(homepageData.trending_now);
    const justForYou = asArray(homepageData.just_for_you);
    return (
        <main className="homepage-discovery easytime-home">
            <EasyTimeHero banners={heroBanners} />
            <EasyTimeCategorySection availableCategories={categories} />
            <HomepageProductSection
                id="new-arrivals"
                title="New Arrivals"
                eyebrow="JUST ADDED"
                subtitle="Explore the latest products added to our catalogue."
                section={newArrivals}
                viewAllTo="/shop?sort=new"
                showNewBadge
            />
            <HomepageProductSection
                id="trending-now"
                title="Trending Now"
                eyebrow="POPULAR PICKS"
                subtitle="Products getting attention across current projects."
                section={trendingNow}
                viewAllTo="/shop"
                tone="trending"
            />
            <HomepageProductSection
                id="just-for-you"
                title="Just For You"
                eyebrow="CURATED FOR YOU"
                subtitle="A focused selection from the EBM product catalogue."
                section={justForYou}
                viewAllTo="/shop"
            />
            <HomepageBrandSection brands={shopByBrand} />
            <VisionMissionSection />
            <CoatingSolutionsSection />
            <WhyChooseUsSection />
            <ContactUs />
        </main>
    );
}

export default Home;
