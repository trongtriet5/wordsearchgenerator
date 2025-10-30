"use client"

import { useRef } from "react"
import { toPng } from "html-to-image"
import { Download, FileImage, FileText, Image } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import WordsearchGrid, { type WordPosition } from "@/components/wordsearch-grid"

interface ExportOptionsProps {
  grid: string[][]
  words: string[]
  wordPositions: WordPosition[]
}

export default function ExportOptions({ grid, words, wordPositions }: ExportOptionsProps) {
  const puzzleImageRef = useRef<HTMLDivElement>(null)
  const answerImageRef = useRef<HTMLDivElement>(null)

  const exportAsCSV = () => {
    let csv = ""
    grid.forEach((row) => {
      csv += row.join(",") + "\n"
    })

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/csv;charset=utf-8," + encodeURIComponent(csv))
    element.setAttribute("download", "wordsearch.csv")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const exportAsText = () => {
    let text = "WORDSEARCH PUZZLE\n"
    text += "=".repeat(50) + "\n\n"

    text += "PUZZLE:\n"
    grid.forEach((row) => {
      text += row.join(" ") + "\n"
    })

    text += "\n" + "=".repeat(50) + "\n"
    text += "WORDS TO FIND:\n"
    words.forEach((word) => {
      text += "- " + word + "\n"
    })

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(text))
    element.setAttribute("download", "wordsearch.txt")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const exportAsPDF = () => {
    let pdfContent = "WORDSEARCH PUZZLE\n\n"

    grid.forEach((row) => {
      pdfContent += row.join("  ") + "\n"
    })

    pdfContent += "\n\nWORDS TO FIND:\n"
    words.forEach((word) => {
      pdfContent += word + "\n"
    })

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(pdfContent))
    element.setAttribute("download", "wordsearch.pdf")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const exportImage = async (target: HTMLDivElement | null, filename: string) => {
    if (!target) return

    try {
      const pixelRatio = typeof window === "undefined" ? 2 : Math.max(2, window.devicePixelRatio || 1)
      const dataUrl = await toPng(target, {
        cacheBust: true,
        pixelRatio,
        backgroundColor: "#ffffff",
      })

      const link = document.createElement("a")
      link.href = dataUrl
      link.download = filename
      link.click()
    } catch (error) {
      console.error("Failed to export image", error)
    }
  }

  return (
    <Card className="p-6 shadow-lg bg-white relative">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Download size={20} />
        Export Puzzle
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Button
          onClick={exportAsText}
          variant="outline"
          className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
        >
          <FileText size={16} className="mr-2" />
          Text
        </Button>
        <Button
          onClick={exportAsCSV}
          variant="outline"
          className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
        >
          <FileText size={16} className="mr-2" />
          CSV
        </Button>
        <Button
          onClick={exportAsPDF}
          variant="outline"
          className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
        >
          <FileText size={16} className="mr-2" />
          PDF
        </Button>
        <Button
          onClick={() => exportImage(puzzleImageRef.current, "wordsearch-puzzle.png")}
          variant="outline"
          className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
        >
          <Image size={16} className="mr-2" />
          Puzzle Image
        </Button>
        <Button
          onClick={() => exportImage(answerImageRef.current, "wordsearch-answer-key.png")}
          variant="outline"
          className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
        >
          <FileImage size={16} className="mr-2" />
          Answer Image
        </Button>
      </div>

      <div
        aria-hidden="true"
        style={{ position: "fixed", top: "-10000px", left: "-10000px" }}
        className="flex flex-col gap-6 bg-white p-6"
      >
        <div ref={puzzleImageRef} className="flex flex-col gap-6 bg-white p-6 border border-gray-200 rounded-lg w-fit">
          <ExportHeading title="Wordsearch Puzzle" subtitle="Puzzle Only" />
          <WordsearchGrid grid={grid} wordPositions={wordPositions} showAnswers={false} />
          <ExportWordList words={words} />
        </div>

        <div ref={answerImageRef} className="flex flex-col gap-6 bg-white p-6 border border-gray-200 rounded-lg w-fit">
          <ExportHeading title="Wordsearch Puzzle" subtitle="Answer Key" />
          <WordsearchGrid grid={grid} wordPositions={wordPositions} showAnswers />
          <ExportWordList words={words} />
        </div>
      </div>
    </Card>
  )
}

function ExportHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{subtitle}</p>
    </div>
  )
}

function ExportWordList({ words }: { words: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-semibold text-gray-900">Words to Find</h3>
      <div className="grid grid-cols-2 gap-3">
        {words.map((word) => (
          <div key={word} className="bg-blue-50 px-4 py-2 rounded-lg text-gray-800 font-medium">
            {word.toUpperCase()}
          </div>
        ))}
      </div>
    </div>
  )
}
