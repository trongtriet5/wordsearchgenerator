"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import WordInput from "@/components/word-input"
import WordsearchGrid, { type WordPosition } from "@/components/wordsearch-grid"
import ExportOptions from "@/components/export-options"

export default function Home() {
  const [words, setWords] = useState<string[]>([])
  const [gridSize, setGridSize] = useState(15)
  const [grid, setGrid] = useState<string[][] | null>(null)
  const [wordPositions, setWordPositions] = useState<WordPosition[]>([])
  const [showAnswers, setShowAnswers] = useState(false)

  const generateWordsearch = () => {
    if (words.length === 0) {
      alert("Please add at least one word")
      return
    }

    const { grid: newGrid, positions } = buildPuzzle()

    setGrid(newGrid)
    setWordPositions(positions)
    setShowAnswers(false)
  }

  const createEmptyGrid = (size: number): string[][] => {
    return Array(size)
      .fill(null)
      .map(() => Array(size).fill(""))
  }

  const placeWord = (grid: string[][], word: string, existingPositions: WordPosition[]): WordPosition | null => {
    const directions = [
      { x: 1, y: 0 }, // horizontal
      { x: 0, y: 1 }, // vertical
      { x: 1, y: 1 }, // diagonal down-right
      { x: 1, y: -1 }, // diagonal down-left
    ]

    let attempts = 0
    while (attempts < 100) {
      const direction = directions[Math.floor(Math.random() * directions.length)]
      const startRow = Math.floor(Math.random() * gridSize)
      const startCol = Math.floor(Math.random() * gridSize)

      if (canPlaceWord(grid, word, startRow, startCol, direction)) {
        const position = {
          word,
          startRow,
          startCol,
          direction,
          endRow: startRow + direction.y * (word.length - 1),
          endCol: startCol + direction.x * (word.length - 1),
        }

        // Place the word
        for (let i = 0; i < word.length; i++) {
          const row = startRow + direction.y * i
          const col = startCol + direction.x * i
          grid[row][col] = word[i]
        }

        return position
      }

      attempts++
    }

    return null
  }

  const canPlaceWord = (
    grid: string[][],
    word: string,
    startRow: number,
    startCol: number,
    direction: { x: number; y: number },
  ): boolean => {
    for (let i = 0; i < word.length; i++) {
      const row = startRow + direction.y * i
      const col = startCol + direction.x * i

      if (row < 0 || row >= gridSize || col < 0 || col >= gridSize) {
        return false
      }

      if (grid[row][col] !== "" && grid[row][col] !== word[i]) {
        return false
      }
    }

    return true
  }

  const fillRandomLetters = (grid: string[][]): void => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (grid[i][j] === "") {
          grid[i][j] = letters[Math.floor(Math.random() * letters.length)]
        }
      }
    }
  }

  const shuffleGrid = () => {
    if (!grid || words.length === 0) return

    const rebuild = buildPuzzle()
    setGrid(rebuild.grid)
    setWordPositions(rebuild.positions)
  }

  const buildPuzzle = (): { grid: string[][]; positions: WordPosition[] } => {
    const newGrid = createEmptyGrid(gridSize)
    const positions: WordPosition[] = []

    for (const word of words) {
      const placed = placeWord(newGrid, word.toUpperCase(), positions)
      if (placed) {
        positions.push(placed)
      }
    }

    fillRandomLetters(newGrid)

    return { grid: newGrid, positions }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Wordsearch Generator</h1>
          <p className="text-lg text-gray-600">Create custom wordsearch puzzles in seconds</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Input */}
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Setup</h2>

              <div className="space-y-6">
                {/* Grid Size */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Grid Size</label>
                  <Input
                    type="number"
                    min="10"
                    max="25"
                    value={gridSize}
                    onChange={(e) => setGridSize(Number.parseInt(e.target.value))}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {gridSize}x{gridSize} grid
                  </p>
                </div>

                {/* Word Input */}
                <WordInput words={words} setWords={setWords} />

                {/* Generate Button */}
                <Button
                  onClick={generateWordsearch}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  Generate Wordsearch
                </Button>

                {/* Shuffle Button */}
                {grid && (
                  <Button
                    onClick={shuffleGrid}
                    variant="outline"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 rounded-lg transition bg-transparent"
                  >
                    Shuffle Grid
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Right Panel - Grid & Export */}
          <div className="lg:col-span-2">
            {grid ? (
              <div className="space-y-6">
                <Card className="p-8 shadow-lg bg-white">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-bold text-gray-900">Wordsearch Puzzle</h2>
                    <Button
                      variant={showAnswers ? "default" : "outline"}
                      onClick={() => setShowAnswers((prev) => !prev)}
                      className="min-w-[140px]"
                      disabled={wordPositions.length === 0}
                    >
                      {showAnswers ? "Hide Answers" : "Show Answers"}
                    </Button>
                  </div>
                  <WordsearchGrid grid={grid} wordPositions={wordPositions} showAnswers={showAnswers} />
                </Card>

                {/* Word List */}
                <Card className="p-6 shadow-lg bg-white">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Words to Find</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {words.map((word, idx) => (
                      <div key={idx} className="bg-blue-50 px-4 py-2 rounded-lg text-gray-800 font-medium">
                        {word.toUpperCase()}
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Export Options */}
                <ExportOptions grid={grid} words={words} wordPositions={wordPositions} />
              </div>
            ) : (
              <Card className="p-12 shadow-lg bg-white text-center">
                <div className="text-gray-400">
                  <p className="text-lg font-semibold mb-2">No puzzle generated yet</p>
                  <p className="text-sm">Add words and click "Generate Wordsearch" to create your puzzle</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
