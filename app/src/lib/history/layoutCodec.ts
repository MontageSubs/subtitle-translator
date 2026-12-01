type Piece =
  | [advance: number, key: string, literal: string]
  | [advance: number, key: string, before: string, offset: number, after: string];

interface PieceTable {
  pieces: Piece[];
  order: number[];
  tail: string;
}

export type PackedLayout = PieceTable | string;

export const SLOT_OPEN = "\u0001";
export const SLOT_CLOSE = "\u0002";
export const SLOT_PATTERN = /\u0001(\d+)([a-z]\d*)\u0002/g;

const NUMBERED_LINE_PATTERN = /(\d+)(\n)$/;

export const slotMarker = (index: number, key: string): string => `${SLOT_OPEN}${index}${key}${SLOT_CLOSE}`;

function pieceOf(literal: string, index: number, advance: number, key: string): Piece {
  const numbered = NUMBERED_LINE_PATTERN.exec(literal);
  const value = Number(numbered?.[1]);
  if (!numbered || !Number.isSafeInteger(value) || String(value) !== numbered[1]) return [advance, key, literal];
  return [advance, key, literal.slice(0, numbered.index), value - index, numbered[2]];
}

function expandPieces({ pieces, order, tail }: PieceTable): string {
  let index = 0;
  const body = order.map((id) => {
    const piece = pieces[id];
    index += piece[0];
    const literal = piece.length === 3 ? piece[2] : `${piece[2]}${index + piece[3]}${piece[4]}`;
    return `${literal}${slotMarker(index, piece[1])}`;
  });
  return `${body.join("")}${tail}`;
}

export const unpackLayout = (layout: PackedLayout): string => (typeof layout === "string" ? layout : expandPieces(layout));

export function packLayout(layout: string): PackedLayout {
  const pieces: Piece[] = [];
  const idByPiece = new Map<string, number>();
  const order: number[] = [];
  let cursor = 0;
  let previous = 0;
  for (const match of layout.matchAll(SLOT_PATTERN)) {
    const index = Number(match[1]);
    const piece = pieceOf(layout.slice(cursor, match.index), index, index - previous, match[2]);
    const signature = JSON.stringify(piece);
    let id = idByPiece.get(signature);
    if (id === undefined) {
      id = pieces.push(piece) - 1;
      idByPiece.set(signature, id);
    }
    order.push(id);
    previous = index;
    cursor = match.index! + match[0].length;
  }
  const table: PieceTable = { pieces, order, tail: layout.slice(cursor) };
  return expandPieces(table) === layout ? table : layout;
}
