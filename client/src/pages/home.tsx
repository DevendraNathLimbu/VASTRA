import AnnouncementBar from "../components/layout/AnnouncementBar";
import Header from "../components/layout/Header"
import Hero from "../components/layout/Hero"
import AttireExpertise from "../components/layout/AttireExpertise";
import NewArrivals from "../components/layout/NewArrivals";
import BrandCollabs from "../components/layout/BrandCollabs";
import Reviews from "../components/layout/Reviews";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/layout/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen">
      <AnnouncementBar />
      <Header/>
      <Hero/>
      <AttireExpertise/>
      <NewArrivals/>
      <BrandCollabs/>
      <Reviews/>
      <Footer/>
      <ScrollToTop/>
      {/* Add your navbar and homepage sections here */}
    </main>
  );
}