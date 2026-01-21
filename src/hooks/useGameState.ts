import { useState } from "react";
import type { GameState, Card } from "../types";
import { cardDeck } from "../data/deck";

export const useGameState = () => {
    const [gameState, setGameState] = useState<GameState>({
        players: [
            { name: "", index: 0 },
            { name: "", index: 1 },
        ],
        currentPlayerIndex: 0,
        deck: [],
        currentCard: null,
        phase: "WELCOME",
    });

    const shuffleDeck = (deck: Card[]): Card[] => {
        const shuffled = [...deck];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };

    const startGame = (player1Name: string, player2Name: string) => {
        setGameState({
            players: [
                { name: player1Name, index: 0 },
                { name: player2Name, index: 1 },
            ],
            currentPlayerIndex: 0,
            deck: shuffleDeck(cardDeck),
            currentCard: null,
            phase: "TURN",
        });
    };

    const drawCard = () => {
        if (gameState.deck.length === 0) return;

        const [drawnCard, ...remainingDeck] = gameState.deck;
        setGameState({
            ...gameState,
            deck: remainingDeck,
            currentCard: drawnCard,
            phase: "REVEAL",
        });
    };

    const nextTurn = () => {
        if (gameState.deck.length === 0) {
            setGameState({
                ...gameState,
                currentCard: null,
                phase: "END",
            });
        } else {
            setGameState({
                ...gameState,
                currentPlayerIndex: gameState.currentPlayerIndex === 0 ? 1 : 0,
                currentCard: null,
                phase: "TURN",
            });
        }
    };

    const restartGame = () => {
        setGameState({
            players: [
                { name: "", index: 0 },
                { name: "", index: 1 },
            ],
            currentPlayerIndex: 0,
            deck: [],
            currentCard: null,
            phase: "WELCOME",
        });
    };

    return {
        gameState,
        startGame,
        drawCard,
        nextTurn,
        restartGame,
    };
};
