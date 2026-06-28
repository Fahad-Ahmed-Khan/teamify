// app/page.tsx
import Header from "../components/marketing/Header";
import Hero from "../components/marketing/Hero";
import Trustbar from "@/components/marketing/Trustbar";
import TalentRecruitment from "@/components/marketing/TalentRecruitment";
import Footer from "@/components/marketing/Footer";
import SuccessStories from "@/components/marketing/SuccessStories";
export const metadata = {
  title:
    "Find Business Partners & Startup Talent | Co-Founders, Investors, Skillers",
  description:
    "Connect with potential co-founders, investors, and skilled professionals for your startup or business venture. Find the right partners to grow your idea into a successful company.",
};

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Trustbar />
      <TalentRecruitment />
      <SuccessStories />
      <Footer />
    </div>
  );
};

export default Home;
