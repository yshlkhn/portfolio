import BG from "@/public/portfolio.jpg";

export default function Hero() {
  return (

    

    <div
      className="relative flex flex-col h-screen w-full bg-cover bg-center scroll-smooth"
      style={{ backgroundImage: `url(${BG.src})` }}
    >
      {/* If you want Header floating on top */}
      {/* <Header /> */}

      <div className="flex-1 flex items-center justify-center text-white">
        <h1 className="text-[7rem] md:text-[10rem] lg:text-[10rem] italic  font-bold leading-none text-center drop-shadow-lg">
          yshl Cosmo
        </h1>
      </div>
    </div>
  );
}
