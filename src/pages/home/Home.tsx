import Sidebar from "../../components/sidebar/Sidebar.tsx";
import Navbar from "../../components/navbar/Navbar.tsx";
import Hero from "../../components/hero/Hero.tsx";

const Home = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] shrink-0">
          <Sidebar />
        </div>

        <div className="flex-1 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Hero />
        </div>
      </div>
    </div>
  );
};

export default Home;
