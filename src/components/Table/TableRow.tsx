import { Character } from "../../types/Character";
import { useSelection } from "../../store/selection.store";

export const TableRow = ({
  character,
  style,
}: {
  character: Character;
  style: any;
}) => {
  const toggle = useSelection((s) => s.toggle);

  return (
    <div style={style} role="row">
      <input
        aria-label="row-checkbox"
        type="checkbox"
        onChange={() => toggle(character.id)}
      />
      <span>{character.name}</span>
      <span>{character.location}</span>
      <span>{character.health}</span>
      <span>{character.power}</span>
    </div>
  );
};
