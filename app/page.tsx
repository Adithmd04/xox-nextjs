"use client";
import React, { useState, useEffect } from "react";
import { X, Circle, RotateCcw, Trophy } from "lucide-react";

const calculateWinner = (squares: string[]) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
};

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [gameStatus, setGameStatus] = useState("active");
  const [winData, setWinData] = useState<{
    winner: string;
    line: number[];
  } | null>(null);

  const handleClick = (i: number) => {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setGameStatus("active");
    setWinData(null);
  };

  useEffect(() => {
    const result = calculateWinner(squares);
    if (result) {
      setTimeout(() => {
        setGameStatus("won");
      }, 0);
      setTimeout(() => {
        setWinData(result);
      }, 0);
    } else if (!squares.includes(null)) {
      setTimeout(() => {
        setGameStatus("draw");
      }, 0);
    } else {
      setTimeout(() => {
        setGameStatus("active");
      }, 0);
    }
  }, [squares]);

  const Square = ({
    value,
    onClick,
    isWinningSquare,
  }: {
    value: string;
    onClick: () => void;
    isWinningSquare: boolean;
  }) => {
    return (
      <button
        className={`
          h-24 w-24 sm:h-32 sm:w-32 border-2 rounded-xl text-4xl sm:text-6xl flex items-center justify-center transition-all duration-200
          ${
            value === null
              ? "bg-white hover:bg-gray-50 border-gray-200"
              : "border-transparent shadow-sm"
          }
          ${
            isWinningSquare
              ? value === "X"
                ? "bg-blue-100 ring-4 ring-blue-200"
                : "bg-rose-100 ring-4 ring-rose-200"
              : value !== null
              ? "bg-gray-50"
              : ""
          }
        `}
        onClick={onClick}
        disabled={value !== null || gameStatus !== "active"}
      >
        {value === "X" && (
          <X
            className={`w-12 h-12 sm:w-16 sm:h-16 ${
              isWinningSquare ? "text-blue-600" : "text-blue-500"
            } transition-all duration-300 transform ${
              isWinningSquare ? "scale-110" : "scale-100"
            }`}
            strokeWidth={2.5}
          />
        )}
        {value === "O" && (
          <Circle
            className={`w-10 h-10 sm:w-14 sm:h-14 ${
              isWinningSquare ? "text-rose-600" : "text-rose-500"
            } transition-all duration-300 transform ${
              isWinningSquare ? "scale-110" : "scale-100"
            }`}
            strokeWidth={3}
          />
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans text-slate-800">
      {/* Card Container */}
      <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-2xl max-w-lg w-full flex flex-col items-center space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
            Tic Tac Toe
          </h1>
          <div className="h-8 flex items-center justify-center space-x-2 text-slate-500 font-medium">
            {gameStatus === "active" && (
              <span className="flex items-center gap-2">
                {xIsNext ? (
                  <X className="w-4 h-4 text-blue-500" />
                ) : (
                  <Circle className="w-4 h-4 text-rose-500" />
                )}
                Current Turn
              </span>
            )}
            {gameStatus === "draw" && <span>It&apos;s a Draw!</span>}
            {gameStatus === "won" && (
              <span className="flex items-center gap-2 font-bold text-amber-500">
                <Trophy className="w-5 h-5" />
                Winner!
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-slate-100 p-3 sm:p-4 rounded-2xl">
          {squares.map((square, i) => (
            <Square
              key={i}
              value={square}
              onClick={() => handleClick(i)}
              isWinningSquare={winData?.line.includes(i) ?? false}
            />
          ))}
        </div>

        <div className="w-full flex flex-col items-center space-y-4">
          <div
            className={`
            w-full py-3 px-6 rounded-xl text-center font-bold transition-all duration-500
            ${
              gameStatus === "active"
                ? "bg-slate-50 text-slate-400 opacity-0 scale-95 h-0 py-0 overflow-hidden"
                : "opacity-100 scale-100 h-auto"
            }
            ${
              gameStatus === "won" && winData?.winner === "X"
                ? "bg-blue-100 text-blue-700"
                : ""
            }
            ${
              gameStatus === "won" && winData?.winner === "O"
                ? "bg-rose-100 text-rose-700"
                : ""
            }
            ${gameStatus === "draw" ? "bg-gray-100 text-gray-600" : ""}
          `}
          >
            {gameStatus === "won"
              ? `Player ${winData?.winner} takes the round!`
              : "No moves left!"}
          </div>

          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all duration-200 font-semibold shadow-lg shadow-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
            Restart Game
          </button>
        </div>
      </div>

      <div className="mt-8 text-slate-400 text-sm">
        Simple • Fast • Responsive
      </div>
    </div>
  );
}
