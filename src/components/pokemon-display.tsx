import { GameState } from "../hooks/use-game-manager";
import type { Pokemon } from "../types/pokemon.interface";
import Spinner from "./spinner";

interface Props {
  pokemon: Pokemon | null;
  isLoading: Boolean;
  gameState: GameState;
}

const PokemonDisplay = ({ pokemon, isLoading, gameState }: Props) => {
  const showAnswer = gameState !== GameState.Playing;
  // const image =
  //   "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png";
  const image = pokemon?.image;
  const name = pokemon?.name;
  console.log(`Pokemon: ${name}`);

  return (
    <div className="card">
      <div className="card-header bg-success">
        <h1 className="text-center text-light">
          {showAnswer ? name?.toUpperCase() : "Which Pokémon is this?"}
        </h1>
      </div>
      <div className="card-body">
        {isLoading ? (
          <Spinner />
        ) : (
          <img
            src={image}
            alt="Pokemon"
            className="img-fluid mx-auto d-block"
            style={{
              maxHeight: "300px",
              filter: showAnswer ? "none" : "brightness(0)",
              transition: "filter 0.3s ease-in-out",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default PokemonDisplay;
