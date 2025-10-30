"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

interface WordInputProps {
  words: string[]
  setWords: (words: string[]) => void
}

export default function WordInput({ words, setWords }: WordInputProps) {
  const [inputValue, setInputValue] = useState("")

  const addWord = () => {
    const trimmed = inputValue.trim().toUpperCase()
    if (trimmed && trimmed.length > 1 && !words.includes(trimmed)) {
      setWords([...words, trimmed])
      setInputValue("")
    }
  }

  const removeWord = (index: number) => {
    setWords(words.filter((_, i) => i !== index))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addWord()
    }
  }

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">Add Words</label>
      <div className="flex gap-2 mb-3">
        <Input
          type="text"
          placeholder="Enter a word..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1"
        />
        <Button onClick={addWord} className="bg-blue-600 hover:bg-blue-700 text-white px-4">
          Add
        </Button>
      </div>

      {/* Word List */}
      <div className="space-y-2">
        {words.map((word, idx) => (
          <div key={idx} className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg">
            <span className="text-sm font-medium text-gray-800">{word}</span>
            <button onClick={() => removeWord(idx)} className="text-red-500 hover:text-red-700 transition">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      {words.length === 0 && <p className="text-xs text-gray-500 mt-2">No words added yet</p>}
    </div>
  )
}
