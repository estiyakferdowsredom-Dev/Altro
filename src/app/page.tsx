import { Banner } from "@/components/site/banner";
import { CommunityGallery } from "@/components/site/community-gallery";
import { Navbar } from "@/components/site/navbar";
import { Newsletter } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { WhySection } from "@/components/site/why-section";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Banner />
        <WhySection />
        <CommunityGallery />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  );
}
