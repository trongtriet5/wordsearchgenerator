"use client"

import { useMemo } from "react"

export interface WordPosition {
  word: string
  startRow: number
  startCol: number
  endRow: number
  endCol: number
  direction: {
    x: number
    y: number
  }
}

interface WordsearchGridProps {
  grid: string[][]
  wordPositions: WordPosition[]
  showAnswers?: boolean
}

export default function WordsearchGrid({ grid, wordPositions, showAnswers = false }: WordsearchGridProps) {
  const cellSize = Math.max(30, Math.min(50, 600 / grid.length))

  const highlightedCells = useMemo(() => {
    if (!showAnswers) {
      return new Set<string>()
    }

    const cells = new Set<string>()

    for (const position of wordPositions) {
      const { word, startRow, startCol, direction } = position
      for (let i = 0; i < word.length; i++) {
        const row = startRow + direction.y * i
        const col = startCol + direction.x * i
        cells.add(`${row}-${col}`)
      }
    }

    return cells
  }, [wordPositions, showAnswers])

  return (
    <div className="flex justify-center">
      <div
        className="inline-block border-2 border-gray-800 bg-white"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${grid.length}, ${cellSize}px)`,
          gap: "0",
        }}
      >
        {grid.map((row, rowIdx) =>
          row.map((letter, colIdx) => {
            const cellKey = `${rowIdx}-${colIdx}`
            const isHighlighted = highlightedCells.has(cellKey)

            return (
              <div
                key={cellKey}
                className={`flex items-center justify-center border border-gray-300 font-bold text-gray-800 transition cursor-pointer ${
                  isHighlighted ? "bg-yellow-200 ring-2 ring-yellow-400" : "bg-white hover:bg-blue-100"
                }`}
                style={{
                  width: `${cellSize}px`,
                  height: `${cellSize}px`,
                  fontSize: `${cellSize * 0.5}px`,
                }}
              >
                {letter}
              </div>
            )
          }),
        )}
      </div>
    </div>
  )
}
