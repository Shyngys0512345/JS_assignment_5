import React, { useState, useEffect } from "react";
import CharacterCard from "./CharacterCard";
import "./CharacterList.css";

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchCharacters = async () => {
    setLoading(true);
    const response = await fetch("https://rickandmortyapi.com/api/character");
    const data = await response.json();
    setCharacters(data.results);
    setLoading(false);
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  const clearSearch = () => setSearch("");

  return (
    <div className="character-list">
      <button onClick={fetchCharacters} disabled={loading}>
        {loading ? "Loading..." : "Reload Characters"}
      </button>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="clear-btn" onClick={clearSearch}>
            Clear
          </button>
        )}
      </div>

      <ul>
        {filteredCharacters.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </ul>

      {characters.length > 0 && filteredCharacters.length === 0 && (
        <p>No characters found.</p>
      )}
    </div>
  );
};

export default CharacterList;
