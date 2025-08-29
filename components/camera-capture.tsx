"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Square, RotateCcw, Check, X } from "lucide-react"

interface CameraCaptureProps {
  isOpen: boolean
  onClose: () => void
  onCapture: (imageData: string) => void
  title?: string
}

export function CameraCapture({ isOpen, onClose, onCapture, title = "Capture Employee Photo" }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [faceDetected, setFaceDetected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Start camera stream
  const startCamera = useCallback(async () => {
    try {
      setError(null)
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: false,
      })

      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (err) {
      setError("Unable to access camera. Please check permissions.")
      console.error("Camera access error:", err)
    }
  }, [])

  // Stop camera stream
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }, [stream])

  // Simple face detection simulation (in real implementation, use face-api.js or similar)
  const detectFace = useCallback(() => {
    if (videoRef.current && videoRef.current.videoWidth > 0) {
      // Simulate face detection - in real app, implement actual face detection
      const hasGoodLighting = Math.random() > 0.3
      const faceInFrame = Math.random() > 0.2
      setFaceDetected(hasGoodLighting && faceInFrame)
    }
  }, [])

  // Capture photo
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext("2d")

    if (!context) return

    setIsCapturing(true)

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Add face detection overlay (green rectangle if face detected)
    if (faceDetected) {
      context.strokeStyle = "#22c55e"
      context.lineWidth = 3
      context.strokeRect(canvas.width * 0.25, canvas.height * 0.2, canvas.width * 0.5, canvas.height * 0.6)
    }

    // Convert to base64
    const imageData = canvas.toDataURL("image/jpeg", 0.8)
    setCapturedImage(imageData)
    setIsCapturing(false)
  }, [faceDetected])

  // Confirm capture
  const confirmCapture = useCallback(() => {
    if (capturedImage) {
      onCapture(capturedImage)
      setCapturedImage(null)
      stopCamera()
      onClose()
    }
  }, [capturedImage, onCapture, stopCamera, onClose])

  // Retake photo
  const retakePhoto = useCallback(() => {
    setCapturedImage(null)
  }, [])

  // Start camera when dialog opens
  useEffect(() => {
    if (isOpen) {
      startCamera()
      // Start face detection interval
      const interval = setInterval(detectFace, 500)
      return () => clearInterval(interval)
    } else {
      stopCamera()
      setCapturedImage(null)
      setError(null)
    }
  }, [isOpen, startCamera, stopCamera, detectFace])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {error ? (
            <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
              <CardContent className="p-4">
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                <Button onClick={startCamera} className="mt-2" size="sm">
                  Try Again
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="relative">
              {!capturedImage ? (
                <div className="relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-64 bg-black rounded-lg object-cover"
                  />

                  {/* Face detection overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="relative w-full h-full">
                      <div
                        className={`absolute border-2 rounded-lg transition-colors duration-300 ${
                          faceDetected
                            ? "border-green-500 shadow-lg shadow-green-500/20"
                            : "border-red-500 border-dashed"
                        }`}
                        style={{
                          left: "25%",
                          top: "20%",
                          width: "50%",
                          height: "60%",
                        }}
                      />
                      <div className="absolute top-2 left-2">
                        <div
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            faceDetected ? "bg-green-500 text-white" : "bg-red-500 text-white"
                          }`}
                        >
                          {faceDetected ? "Face Detected" : "Position Face in Frame"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={capturedImage || "/placeholder.svg"}
                    alt="Captured"
                    className="w-full h-64 bg-black rounded-lg object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <div className="px-2 py-1 rounded text-xs font-medium bg-green-500 text-white">Photo Captured</div>
                  </div>
                </div>
              )}

              <canvas ref={canvasRef} className="hidden" />
            </div>
          )}

          <div className="flex justify-center gap-2">
            {!capturedImage ? (
              <>
                <Button onClick={capturePhoto} disabled={!stream || isCapturing} className="flex items-center gap-2">
                  <Square className="h-4 w-4" />
                  {isCapturing ? "Capturing..." : "Capture Photo"}
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button onClick={confirmCapture} className="flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  Use This Photo
                </Button>
                <Button variant="outline" onClick={retakePhoto} className="flex items-center gap-2 bg-transparent">
                  <RotateCcw className="h-4 w-4" />
                  Retake
                </Button>
                <Button variant="outline" onClick={onClose}>
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              </>
            )}
          </div>

          {!capturedImage && (
            <div className="text-center space-y-1">
              <p className="text-sm text-muted-foreground">
                Position your face within the frame for optimal recognition
              </p>
              <p className="text-xs text-muted-foreground">Ensure good lighting and look directly at the camera</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
