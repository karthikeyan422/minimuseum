const rows = [
  ["vintage-cars", "Vintage Cars", "AUTOMOBILE HISTORY", "Antique car", "1492144534655-ae79c964c9d7", "1880s - Present"],
  ["ancient-statues", "Ancient Statues", "SCULPTURE", "Ancient Greek sculpture", "1561214115-f2f134cc4912", "Ancient Era"],
  ["dinosaurs", "Dinosaurs", "PREHISTORIC WORLD", "Dinosaur", "1525877442103-5ddb2089b2bb", "230 - 66 Million Years Ago"],
  ["ancient-civilizations", "Ancient Civilizations", "ANCIENT HISTORY", "Ancient Egypt", "1539650116574-75c0c6d73f6e", "Ancient Era"],
  ["fossils", "Fossils", "NATURAL HISTORY", "Fossil", "1564053489984-317bbd824340", "Millions of Years"],
  ["diamonds-gems", "Diamonds & Gems", "PRECIOUS TREASURES", "Gemstone", "1617038220319-276d3cfab638", "Ancient to Modern"],
  ["aircraft", "Aircraft", "AVIATION HISTORY", "History of aviation", "1474302770737-173ee21bab63", "1903 - Present"],
  ["space-astronomy", "Space & Astronomy", "UNIVERSE", "Astronomy", "1446776811953-b23d57bd21aa", "Beyond Time"],
  ["ancient-coins", "Ancient Coins", "HISTORICAL CURRENCY", "Ancient Greek coinage", "1639762681485-074b7f938ba0", "600 BC Onwards"],
  ["royal-treasures", "Royal Treasures", "ROYAL HERITAGE", "Crown jewels", "1577083552431-6e5fd01aa342", "Royal History"],
  ["historical-armour", "Historical Armour", "HISTORICAL ARTIFACTS", "History of armour", "1590736969955-71cc94901144", "Medieval Era"],
  ["monuments", "Monuments", "WORLD HERITAGE", "Monument", "1564399579883-451a5d44ec08", "Ancient Era"],
  ["wildlife", "Wildlife", "NATURAL WORLD", "Wildlife", "1516026672322-bc52d61a55d5", "Living History"],
  ["ancient-pottery", "Ancient Pottery", "TRADITIONAL CRAFTS", "Pottery", "1578749556568-bc2c40e68b61", "Ancient Era"],
  ["paintings-art", "Paintings & Art", "FINE ART", "Painting", "1579783902614-a3fb3927b6a5", "Renaissance to Modern"],
];

const collections = rows.map(([slug, name, category, wiki, id, year]) => ({
  slug, name, category, wiki, year, image: `photo-${id}`,
}));

export default collections;
