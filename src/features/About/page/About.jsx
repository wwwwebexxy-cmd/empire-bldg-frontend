import "../styles/About.css";
import {
    CoatingSolutionsSection,
    CompanyOverviewSection,
    VisionMissionSection,
    WhyChooseUsSection,
} from "../../company-profile/CompanyProfileSections";

function About() {
    return (
        <main className="ebm-about-page">
            <CompanyOverviewSection isAboutPage />
            <VisionMissionSection />
            <CoatingSolutionsSection />
            <WhyChooseUsSection />
        </main>
    );
}

export default About;
