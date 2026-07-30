import { useEffect, useRef } from 'react'
import Hls from 'hls.js'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'
import { Logo } from './Logo'
import { Button } from './ui/button'

const CTA_HLS_URL =
  'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8'

export function CTA() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(CTA_HLS_URL)
      hls.attachMedia(video)
      return () => hls.destroy()
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = CTA_HLS_URL
    }
  }, [])

  return (
    <section className="relative overflow-hidden border-t border-border/30 px-6 py-32 md:py-44">
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 z-[1] bg-background/45" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.div {...fadeUp(0)} className="mb-6">
          <Logo outerClassName="w-10 h-10" innerClassName="w-5 h-5" />
        </motion.div>

        <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-6xl">
          Start Your <span className="font-serif italic">Journey</span>
        </motion.h2>

        <motion.p {...fadeUp(0.2)} className="mt-6 max-w-md text-lg text-muted-foreground">
          Subscribe for the ideas shaping tomorrow, or start writing and bring
          your own.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button className="rounded-lg px-8 py-3.5">Subscribe Now</Button>
          <Button variant="glass" className="rounded-lg px-8 py-3.5">
            Start Writing
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
