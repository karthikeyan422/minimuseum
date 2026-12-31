
import React from "react";
import { Link } from "react-router-dom";
import collections from "../Data/Collections";

function Home() {
    return (
        <div className="bg-[#080808] text-white min-h-screen overflow-hidden">

            {/* NAVBAR */}
            <nav className="fixed top-0 left-0 z-50 w-full
        flex items-center justify-between px-6 md:px-16 py-6
        bg-black/70 backdrop-blur-xl border-b border-white/10">

                <Link to="/home"
                    className="font-serif text-2xl tracking-widest">
                    MUSEUM<span className="text-amber-400">.</span>
                </Link>

                <div className="hidden lg:flex items-center gap-9
          text-[11px] tracking-[3px] text-gray-300">
                    <a href="#home" className="hover:text-amber-400">HOME</a>
                    <a href="#collection" className="hover:text-amber-400">COLLECTION</a>
                    <a href="#artists" className="hover:text-amber-400">ARTISTS</a>
                    <a href="#events" className="hover:text-amber-400">EVENTS</a>
                    <a href="#visit" className="hover:text-amber-400">VISIT</a>
                </div>

                <Link to="/login"
                    className="border border-white/30 px-5 py-3 text-xs
          tracking-widest hover:bg-white hover:text-black transition">
                    LOGOUT ↗
                </Link>
            </nav>

            {/* HERO */}
            <section id="home"
                className="relative min-h-screen flex items-center
        bg-cover bg-center"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, rgba(0,0,0,.82), rgba(0,0,0,.15)), url('/images/ancient-museum.png')"
                }}>

                <div className="absolute inset-0 bg-black/10"></div>

                <div className="relative z-10 px-8 md:px-24 pt-24
          max-w-5xl">

                    <p className="text-amber-400 text-xs tracking-[6px] mb-8">
                        A JOURNEY THROUGH HISTORY
                    </p>

                    <h1 className="font-serif text-6xl sm:text-7xl
            md:text-9xl leading-[.95]">
                        Museum
                        <br />
                        <span className="italic ml-8 md:ml-20">
                            of Ancient
                        </span>
                        <br />
                        <span className="ml-20 md:ml-48">
                            Art.
                        </span>
                    </h1>

                    <p className="text-gray-300 mt-10 max-w-md
            leading-8 text-sm md:text-base">
                        Discover extraordinary masterpieces, explore ancient
                        civilizations and experience the beauty of human creativity.
                    </p>

                    <a href="#collection"
                        className="inline-block mt-9 bg-amber-500 text-black
            px-9 py-4 text-xs tracking-[3px] font-semibold
            hover:bg-white transition">
                        EXPLORE COLLECTION ↗
                    </a>
                </div>

                <div className="absolute bottom-8 left-8 md:left-16
          text-xs tracking-[4px] text-gray-400">
                    ART • CULTURE • HISTORY
                </div>

                <a href="#collection"
                    className="absolute bottom-8 right-8 z-20
          border border-white/40 rounded-full px-5 py-3
          text-xs tracking-widest hover:bg-white hover:text-black
          transition">
                    DISCOVER ↓
                </a>
            </section>

            {/* INTRODUCTION */}
            <section className="py-28 px-8 md:px-24
        grid md:grid-cols-2 gap-14 items-center">

                <div>
                    <p className="text-amber-400 tracking-[5px] text-xs mb-6">
                        WELCOME TO OUR WORLD
                    </p>

                    <h2 className="font-serif text-5xl md:text-7xl
            leading-tight">
                        Where History
                        <br />
                        Meets <i>Art.</i>
                    </h2>

                    <p className="text-gray-400 leading-8 mt-8 max-w-lg">
                        Every artwork has a story. Every sculpture holds a memory.
                        Our museum celebrates the creativity, culture and history
                        that connect generations.
                    </p>

                    <a href="#visit"
                        className="inline-block mt-8 border-b border-amber-400
            pb-3 text-sm tracking-widest hover:text-amber-400">
                        DISCOVER OUR MUSEUM ↗
                    </a>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000"
                        alt="Museum artwork"
                        className="w-full h-[420px] object-cover"
                    />
                    <p className="text-xs tracking-[4px] text-gray-500 mt-4">
                        PRESERVING ART THROUGH GENERATIONS
                    </p>
                </div>
            </section>

            {/* COLLECTIONS - 15 ITEMS */}
            <section id="collection"
               <Link to={`/collection/${item.slug}`}key={item.slug} className="group cursor-pointer block"></Link>
             
      </section >

        {/* FEATURED EXHIBITION */ }
        < section className = "relative min-h-[600px] flex items-center
    bg - cover bg - center px - 8 md: px - 24"
    style = {{
        backgroundImage:
        "linear-gradient(90deg, #000 0%, rgba(0,0,0,.8) 45%, rgba(0,0,0,.2)), url('https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1600')"
    }
}>

    <div className="max-w-xl py-24">
        <p className="text-amber-400 text-xs tracking-[5px]">
            FEATURED EXHIBITION
        </p>

        <h2 className="font-serif text-5xl md:text-7xl
            leading-tight mt-7">
            Eternal
            <br />
            Harmony.
        </h2>

        <p className="text-gray-300 leading-8 mt-7">
            Experience the extraordinary beauty of ancient
            masterpieces and discover the stories behind
            timeless artistic creations.
        </p>

        <a href="#events"
            className="inline-block mt-9 border border-white/50
            px-8 py-4 text-xs tracking-widest
            hover:bg-white hover:text-black transition">
            DISCOVER EXHIBITION ↗
        </a>
    </div>
      </section >

    {/* ARTISTS */ }
    < section id = "artists" className = "py-28 px-8 md:px-24" >

        <p className="text-amber-400 text-xs tracking-[5px] mb-5">
          THE CREATIVE MINDS
        </p>

        <div className="flex flex-col md:flex-row
          md:justify-between md:items-end gap-5 mb-14">

          <h2 className="font-serif text-5xl md:text-7xl">
            Legendary Artists
          </h2>

          <p className="text-gray-500 text-sm max-w-sm leading-7">
            Celebrating the visionaries whose creativity
            shaped the history of art.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

          {[
            ["Leonardo da Vinci", "MASTER OF RENAISSANCE",
              "photo-1579783900882-c0d3dad7b119"],
            ["Michelangelo", "MASTER SCULPTOR",
              "photo-1561214115-f2f134cc4912"],
            ["Vincent van Gogh", "POST-IMPRESSIONIST",
              "photo-1578301978693-85fa9c0320b9"]
          ].map((artist) => (
            <div key={artist[0]} className="group">
              <img
                src={`https://images.unsplash.com/${artist[2]}?w=800`}
                alt={artist[0]}
                className="w-full h-[350px] object-cover
                grayscale group-hover:grayscale-0 transition duration-700"
              />
              <p className="text-amber-400 text-[10px]
                tracking-[3px] mt-6">
                {artist[1]}
              </p>
              <h3 className="font-serif text-2xl mt-3">
                {artist[0]}
              </h3>
            </div>
          ))}

        </div>
      </section >

    {/* EVENTS */ }
    < section id = "events" className = "bg-[#111] py-28 px-8 md:px-24" >

        <p className="text-amber-400 text-xs tracking-[5px] mb-5">
          WHAT'S HAPPENING
        </p>

        <h2 className="font-serif text-5xl md:text-7xl mb-16">
          Museum Events
        </h2>

        <div className="border-t border-white/20">

          {[
            ["01", "Ancient Art Exhibition",
              "Explore the beauty of ancient masterpieces.",
              "ART EXHIBITION"],
            ["02", "The World of Sculptures",
              "A closer look at timeless sculptural art.",
              "SPECIAL SHOWCASE"],
            ["03", "History & Culture Evening",
              "An inspiring celebration of art and heritage.",
              "CULTURAL EVENT"]
          ].map((event) => (
            <div key={event[0]}
              className="grid md:grid-cols-[80px_1fr_200px]
              gap-5 items-center py-9 border-b border-white/20
              group">

              <span className="text-gray-500 text-sm">
                {event[0]}
              </span>

              <div>
                <h3 className="font-serif text-2xl md:text-3xl
                  group-hover:text-amber-400 transition">
                  {event[1]}
                </h3>
                <p className="text-gray-500 text-sm mt-3">
                  {event[2]}
                </p>
              </div>

              <p className="text-amber-400 text-xs tracking-widest">
                {event[3]}
              </p>

            </div>
          ))}

        </div>
      </section >

    {/* VISIT */ }
    < section id = "visit"
className = "py-28 px-8 md:px-24 text-center" >

        <p className="text-amber-400 text-xs tracking-[5px] mb-6">
          YOUR JOURNEY STARTS HERE
        </p>

        <h2 className="font-serif text-5xl md:text-8xl
          leading-tight">
          Experience Art.
          <br />
          <i>Experience History.</i>
        </h2>

        <p className="text-gray-400 max-w-lg mx-auto
          leading-8 mt-8">
          Step inside and discover a world of imagination,
          extraordinary stories and timeless beauty.
        </p>

        <a href="#home"
          className="inline-block mt-10 bg-amber-500 text-black
          px-10 py-4 text-xs tracking-[3px] font-semibold
          hover:bg-white transition">
          BACK TO TOP ↑
        </a>

      </section >

    {/* PREMIUM FOOTER */ }
    < footer className = "bg-[#050505] border-t border-white/10
px - 8 md: px - 20 pt - 20 pb - 8">

    < div className = "grid grid-cols-1 sm:grid-cols-2
lg: grid - cols - 4 gap - 14 pb - 16">

    < div >
            <h2 className="font-serif text-3xl tracking-widest">
              MUSEUM<span className="text-amber-400">.</span>
            </h2>

            <p className="text-gray-500 text-sm leading-7 mt-6
              max-w-xs">
              Celebrating the beauty of art, culture and history.
              Discover the stories that connect our past and future.
            </p>
          </div >

          <div>
            <h3 className="text-xs tracking-[3px] text-amber-400 mb-7">
              EXPLORE
            </h3>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#collection" className="hover:text-white">Collections</a>
              <a href="#artists" className="hover:text-white">Artists</a>
              <a href="#events" className="hover:text-white">Events</a>
            </div>
          </div>

          <div>
            <h3 className="text-xs tracking-[3px] text-amber-400 mb-7">
              INFORMATION
            </h3>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <a href="#visit" className="hover:text-white">Visit Museum</a>
              <a href="#visit" className="hover:text-white">Opening Hours</a>
              <a href="#visit" className="hover:text-white">About Us</a>
              <a href="#visit" className="hover:text-white">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="text-xs tracking-[3px] text-amber-400 mb-7">
              STAY CONNECTED
            </h3>

            <p className="text-gray-500 text-sm leading-7">
              Discover more stories, exhibitions and artistic
              inspiration.
            </p>

            <div className="flex gap-5 mt-6 text-sm text-gray-400">
              <a href="#home" className="hover:text-amber-400">Instagram</a>
              <a href="#home" className="hover:text-amber-400">Facebook</a>
            </div>
          </div>

        </div >

    <div className="border-t border-white/10 pt-8
          flex flex-col md:flex-row justify-between gap-5
          text-xs text-gray-500 tracking-wider">

        <p>© 2026 MUSEUM. ALL RIGHTS RESERVED.</p>

        <p>ART IS TIMELESS. HISTORY IS FOREVER.</p>

        <a href="#home" className="hover:text-amber-400">
            BACK TO TOP ↑
        </a>

    </div>

      </footer >

    </div >
  );
}

export default Home;
