
import { Link } from "react-router-dom";
import collections from "../museumData";
 
const links = [
  ["home", "Home"],
  ["collections", "Collections"],
  ["exhibition", "Exhibition"],
  ["about", "About"],
  ["visit", "Visit Us"],
];
 
const label = "mb-5 text-xs tracking-[5px] text-amber-400";
const button =
  "mt-9 inline-block bg-amber-400 px-8 py-4 text-xs font-semibold tracking-widest text-black transition hover:bg-white";
 
function Home() {
  return (
    <div className="min-h-screen bg-[#090909] text-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/home" className="font-serif text-2xl tracking-[4px]">
            MUSEUM<span className="text-amber-400">.</span>
          </Link>
 
          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            {links.map(([id, text]) => (
              <a key={id} href={`#${id}`} className="hover:text-amber-400">
                {text}
              </a>
            ))}
          </div>
 
          <a href="#collections" className="border border-amber-400 px-5 py-2 text-xs tracking-widest text-amber-400 hover:bg-amber-400 hover:text-black">
            EXPLORE
          </a>
        </div>
      </nav>
 
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.25)), url('/images/ancient-museum.png')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 pt-20">
          <p className={label}>A JOURNEY THROUGH TIME</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
            Discover The
            <br />
            <span className="text-amber-400">Extraordinary</span>
            <br />
            World Of History.
          </h1>
          <p className="mt-7 max-w-xl leading-8 text-gray-300">
            Explore extraordinary treasures, ancient civilizations, rare
            discoveries and remarkable creations from across the world.
          </p>
          <a href="#collections" className={button}>EXPLORE COLLECTIONS →</a>
        </div>
      </section>
 
      {/* ABOUT */}
      <section id="about" className="px-6 py-24 text-center">
        <p className={label}>WELCOME TO OUR WORLD</p>
        <h2 className="font-serif text-4xl md:text-5xl">
          More Than A Museum.
          <br />
          <span className="text-amber-400">A World Of Discovery.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-3xl leading-8 text-gray-400">
          From vintage automobiles to ancient statues, rare diamonds,
          prehistoric fossils and the wonders of space, discover the stories
          behind the objects that shaped our world.
        </p>
      </section>
 
      {/* COLLECTIONS */}
      <section id="collections" className="bg-[#101010] px-6 py-24">
        <h2 className="mb-14 text-center font-serif text-4xl md:text-5xl">
          Our <span className="text-amber-400">Collections.</span>
        </h2>
 
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((item) => (
            <Link to={`/collection/${item.slug}`} key={item.slug} className="group block">
              <div className="overflow-hidden border border-white/10">
                <img
                  src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=85`}
                  alt={item.name}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="mt-5 font-serif text-xl group-hover:text-amber-400">
                {item.name}
              </h3>
              <p className="mt-3 text-xs tracking-widest text-gray-500">DISCOVER MORE →</p>
            </Link>
          ))}
        </div>
      </section>
 
      {/* EXHIBITION */}
      <section id="exhibition" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=85"
            alt="Museum art exhibition"
            className="h-[450px] w-full object-cover"
          />
          <div>
            <p className={label}>FEATURED EXPERIENCE</p>
            <h2 className="font-serif text-4xl md:text-5xl">
              Every Object
              <br />
              Has A Story.
            </h2>
            <p className="mt-7 leading-8 text-gray-400">
              Behind every discovery is a story of people, creativity,
              technology and history.
            </p>
            <a href="#collections" className={button}>DISCOVER MORE →</a>
          </div>
        </div>
      </section>
 
      {/* HIGHLIGHTS */}
      <section className="grid gap-12 border-y border-white/10 bg-[#101010] px-6 py-20 text-center md:grid-cols-3">
        {[
          ["15", "UNIQUE COLLECTIONS"],
          ["1000+", "STORIES TO DISCOVER"],
          ["∞", "WONDERS TO EXPLORE"],
        ].map(([number, text]) => (
          <div key={text}>
            <h3 className="font-serif text-4xl text-amber-400">{number}</h3>
            <p className="mt-3 text-xs tracking-[3px] text-gray-400">{text}</p>
          </div>
        ))}
      </section>
 
      {/* VISIT */}
      <section id="visit" className="px-6 py-24 text-center">
        <p className={label}>YOUR JOURNEY STARTS HERE</p>
        <h2 className="font-serif text-4xl md:text-5xl">
          Step Into The World
          <br />
          Of <span className="text-amber-400">Wonder.</span>
        </h2>
        <a href="#collections" className={button}>START EXPLORING →</a>
      </section>
 
      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10 text-center">
        <h2 className="font-serif text-2xl tracking-[4px]">
          MUSEUM<span className="text-amber-400">.</span>
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          {links.map(([id, text]) => (
            <a key={id} href={`#${id}`} className="hover:text-amber-400">
              {text}
            </a>
          ))}
        </div>
        <p className="mt-6 text-xs text-gray-600">© 2026 MUSEUM. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
 
export default Home;
