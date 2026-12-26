import { Chess } from "chess.js";

export type RPiece = {
    id: number;
    color: "w" | "b";

    type: string;
    square: string;
}

export function startPieces(): RPiece [] {
    const out: RPiece[] = [];
    const board = new Chess().board();
    for (const row of board) {
        for (const sq of row) {
            if (sq) {
                out.push({
                    id: out.length,
                    color: sq.color,
                    type: sq.type,
                    square: sq.square
                })
            }
        }
    }
    return out;

} 

export function applyMove(pieces: RPiece[], from: string, to: string): RPiece[] {
    return pieces
        .filter((p) =>p.square !== to)
        .map((p) => (p.square === from ? { ...p, square: to } : p));
}

export buildFrames(sans) (){
    
}