import { FixedSizeList as List } from "react-window";
import { Character } from "../../types/Character";
import { TableRow } from "./TableRow";

export const Table = ({ data }: { data: Character[] }) => {
  return (
    <List
      height={500}
      width="100%"
      itemCount={data.length}
      itemSize={50}
    >
      {({ index, style }) => (
        <TableRow character={data[index]} style={style} />
      )}
    </List>
  );
};
