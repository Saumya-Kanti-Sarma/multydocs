import { useEffect, useRef, useState } from "react"
import "./App.css"

const certificate = {
  imageURL:
    "https://r2objs.multydocs.in/33432039-8ce1-47cf-b8ea-013b57bc22a9",
  values: [
    {
      fieldName: "Sakshi Bhandari",
      x: 31.5,
      y: 36.6 + 2,
      font: "Inter",
      style: "300",
      size: 32
    },
    {
      fieldName: "Pillai College of Arts, Science and Commerce",
      x: 31.1,
      y: 2 + 51.5,
      font: "Inter",
      style: "600",
      size: 32
    },
    {
      fieldName: "Team MultyDocs",
      x: 15.2,
      y: 2 + 85.6,
      font: "Inter",
      style: "600",
      size: 32
    },
    {
      fieldName: "Saumya Kanti Sarma",
      x: 68.5,
      y: 2 + 84.5,
      font: "Inter",
      style: "600",
      size: 32
    }
  ],
  createdAt: "Jan 21 2025",
  organization: "MultyDocs",
  event: "Build with AI hacakathon",
  rank: "certificate of participation",
  issuedBy: "Saumya Sarma, Founder of MultyDocs"
}

const App = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    const image = new Image()
    image.crossOrigin = "anonymous"

    image.onload = () => {
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight

      context.drawImage(image, 0, 0, canvas.width, canvas.height)

      context.fillStyle = "#000000"
      context.textBaseline = "middle"

      certificate.values.forEach((field) => {
        const x = (field.x / 100) * canvas.width
        const y = (field.y / 100) * canvas.height

        context.font = `${field.style} ${field.size}px "${field.font}", sans-serif`

        context.fillText(field.fieldName, x, y)
      })
    }

    image.onerror = () => {
      console.error("Failed to load certificate image")
    }

    image.src = certificate.imageURL

    return () => {
      image.onload = null
      image.onerror = null
    }
  }, [])

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const url = canvas.toDataURL("image/png")
    const link = document.createElement("a")
    link.download = "certificate.png"
    link.href = url
    link.click()
  }

  const handleShare = async () => {
    const canvas = canvasRef.current
    if (!canvas) return

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      )
      if (blob && navigator.canShare && navigator.canShare({ files: [new File([blob], "certificate.png")] })) {
        await navigator.share({
          files: [new File([blob], "certificate.png")],
          title: certificate.event,
          text: `View my certificate: ${certificate.event}`
        })
        return
      }
    } catch {
      // fall through to clipboard fallback
    }

    navigator.clipboard.writeText(window.location.href).then(() => {
      alert("Certificate link copied to clipboard")
    })
  }

  return (
    <main className="main">
      <div className="certificate-card">
        <div
          className="canvas-wrapper"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          <canvas className="canvas" ref={canvasRef} />
          {hovering && (
            <button
              className="info-btn"
              aria-label="Show certificate details"
              onClick={() => setDetailsOpen((prev) => !prev)}
            >
              i
            </button>
          )}
        </div>

        <div className="actions">
          <button className="btn btn-download" onClick={handleDownload}>
            Download Certificate
          </button>
          <button className="btn btn-share" onClick={handleShare}>
            Share
          </button>
        </div>
      </div>

      {detailsOpen && (
        <div className="overlay" onClick={() => setDetailsOpen(false)}>
          <div className="details-panel" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setDetailsOpen(false)}>×</button>
            <h2>Certificate Details</h2>
            <dl>
              <dt>Organization</dt>
              <dd>{certificate.organization}</dd>
              <dt>Event</dt>
              <dd>{certificate.event}</dd>
              <dt>Rank / Title</dt>
              <dd>{certificate.rank}</dd>
              <dt>Issued By</dt>
              <dd>{certificate.issuedBy}</dd>
              <dt>Created At</dt>
              <dd>{certificate.createdAt}</dd>
            </dl>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
