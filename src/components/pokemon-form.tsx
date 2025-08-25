import { useState } from "react";
import type { GameState } from "../hooks/use-game-manager";

interface Props {
  gameState: GameState;
  handlePokemonNameSubmit: (userInput: string) => void;
}

const PokemonForm = ({ handlePokemonNameSubmit, gameState }: Props) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      console.log("Input is emphy");
      return;
    }
    handlePokemonNameSubmit(inputValue.trim().toLowerCase());
    setInputValue("");
  };

  return (
    <form className="input-group mb-4 mt-4" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control border border-success"
        placeholder="Name of the Pokemon"
        aria-label="Name of the Pokemon"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        autoFocus
        disabled={gameState !== "playing"}
      />
      <button
        className="btn btn-outline-dark border border-success"
        type="submit"
        disabled={!inputValue.trim() || gameState !== "playing"} //disable the button
      >
        Guess!
      </button>
    </form>
  );
};

export default PokemonForm;
