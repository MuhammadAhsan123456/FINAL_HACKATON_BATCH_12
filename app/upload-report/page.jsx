"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function UploadReportPage() {
  const router = useRouter()
  const [file, setFile] = useState(null)
  const [reportType, setReportType] = useState("blood-test")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleFileChange = (e) => {
    if (e.target.files) setFile(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError("Please select a file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("token="))
        ?.split("=")[1]

      if (!token) {
        router.push("/login")
        return
      }

      const formData = new FormData()
      formData.append("file", file)
      formData.append("reportType", reportType)

      const res = await fetch("/api/reports/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Upload failed")
        return
      }

      setSuccess("Report uploaded successfully!")
      setTimeout(() => router.push("/dashboard"), 2000)
    } catch (err) {
      setError("An error occurred during upload")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 p-6">
      <div className="max-w-2xl mx-auto">
        <Link href="/dashboard" className="text-purple-600 hover:underline mb-6 inline-block font-medium">
          ← Back to Dashboard
        </Link>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-10 transition-all">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Upload Medical Report</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Upload your medical reports (PDF, JPG, PNG) for AI analysis</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-5 py-3 border border-gray-300 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition shadow-sm"
              >
                <option value="blood-test">Blood Test</option>
                <option value="xray">X-Ray</option>
                <option value="ultrasound">Ultrasound</option>
                <option value="prescription">Prescription</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Select File</label>
              <div
                className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-8 text-center cursor-pointer hover:border-purple-500 transition relative"
                onClick={() => document.getElementById("file-input")?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                />
                <div className="text-5xl mb-2">📁</div>
                <p className="font-medium text-gray-700 dark:text-gray-300">{file ? file.name : "Click to upload or drag and drop"}</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">PDF, JPG, or PNG</p>
              </div>
            </div>

            {error && <div className="bg-red-100 text-red-700 px-4 py-2 rounded-2xl text-sm border border-red-200 shadow-sm">{error}</div>}

            {success && <div className="bg-green-100 text-green-700 px-4 py-2 rounded-2xl text-sm border border-green-200 shadow-sm">{success}</div>}

            <button
              type="submit"
              disabled={loading || !file}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-semibold py-3 rounded-2xl transition-all shadow-lg disabled:opacity-50"
            >
              {loading ? "Uploading..." : "Upload & Analyze"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
