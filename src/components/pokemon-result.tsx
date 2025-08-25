import { GameState } from "../hooks/use-game-manager";

interface Props {
  loadNewPokemon: () => void;
  gameState: GameState;
}

const PokemonResult = ({ loadNewPokemon, gameState }: Props) => {
  if (gameState === GameState.Playing) {
    return null;
  }

  return (
    <div
      className={`alert alert-${
        gameState === GameState.Correct ? "success" : "danger"
      } text-center`}
    >
      {gameState === GameState.Correct ? (
        <h2>
          Correct! <i className="bi bi-arrow-through-heart-fill"></i>{" "}
        </h2>
      ) : (
        <h2>
          Wrong! <i className="bi bi-bookmark-x"></i>
        </h2>
      )}
      <button className="btn btn-dark m3" onClick={loadNewPokemon}>
        Play Again!
      </button>
    </div>
  );
};

export default PokemonResult;
