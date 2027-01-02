import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import collections from "../Data/Collections";

function CollectionPage() {
  const { slug } = useParams();
  const item = collections.find((c) => c.slug === slug);
  const [about, setAbout] = useState("Loading...");

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!item) return;
    setAbout("Loading...");

    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(item.wiki)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => setAbout(data.extract))
      .catch(() => setAbout("Details are not available right now."));
  }, [item]);

  if (!item) {
    return (
      <div className="min-h-screen bg-[#090909] p-10 text-white">
        <p>Collection not found.</p>
        <Link to="/home" className="text-amber-400">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] px-6 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <Link to="/home" className="text-amber-400">← Back to Home</Link>

        <img
          src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1200&q=85`}
          alt={item.name}
          className="mt-8 h-96 w-full object-cover"
        />

        <p className="mt-8 text-xs tracking-[5px] text-amber-400">{item.category}</p>
        <h1 className="mt-3 font-serif text-5xl">{item.name}</h1>
        <p className="mt-3 text-gray-500">{item.year}</p>
        <p className="mt-6 leading-8 text-gray-300">{about}</p>
      </div>
    </div>
  );
}

export default CollectionPage;
