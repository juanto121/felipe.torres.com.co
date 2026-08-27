import type { Tile as TileData } from "../data/tiles";

export default function Tile({ tile }: { tile: TileData }) {
  const isPlaceholder = !tile.href || tile.href === "#";
  const labelHidden = Boolean(tile.glyph) && !tile.showLabel && !tile.headline;

  const className = [
    "tile",
    tile.headline ? "tile--headline" : "",
    isPlaceholder ? "tile--placeholder" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const labelClass = [
    "tile__label",
    tile.labelTopLeft ? "tile__label--tl" : "",
    labelHidden ? "tile__label--hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {tile.image && (
        <img className="tile__bg" src={tile.image} alt="" aria-hidden="true" />
      )}
      {tile.pattern && (
        <span className="tile__pattern" aria-hidden="true">
          {tile.pattern}
        </span>
      )}
      {tile.glyph && (
        <img className="tile__glyph" src={tile.glyph} alt="" aria-hidden="true" />
      )}
      <span className={labelClass}>{tile.label}</span>
    </>
  );

  if (isPlaceholder) {
    return (
      <div className={className} aria-label={`${tile.label} (coming soon)`}>
        {inner}
      </div>
    );
  }

  const external = tile.href!.startsWith("http");
  return (
    <a
      className={className}
      href={tile.href}
      aria-label={tile.label}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {inner}
    </a>
  );
}
