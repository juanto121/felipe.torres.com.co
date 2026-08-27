import { tiles } from "../data/tiles";
import Tile from "./Tile";

export default function TileGrid() {
  return (
    <nav className="grid" aria-label="Things Felipe makes and enjoys">
      {tiles.map((tile) => (
        <Tile key={tile.label} tile={tile} />
      ))}
    </nav>
  );
}
