export type ResponseType = "OTHER" | "BOTH";

export interface Card {
    id: string;
    text: string;
    responseType: ResponseType;
}

export interface Player {
    name: string;
    index: number;
}

export type Phase = "WELCOME" | "TURN" | "REVEAL" | "END";

export interface GameState {
    players: [Player, Player];
    currentPlayerIndex: number;
    deck: Card[];
    currentCard: Card | null;
    phase: Phase;
}
