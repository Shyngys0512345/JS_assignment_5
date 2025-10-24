import React from "react";
import "./CharacterCard.css";

const CharacterCard = ({ character }) => {
  return (
    <li className="character-card">
      <img src={character.image} alt={character.name} />
      <div>
        <h3>{character.name}</h3>
        <p>Status: {character.status}</p>
        <p>Species: {character.species}</p>
      </div>
    </li>
  );
};

export default CharacterCard;
