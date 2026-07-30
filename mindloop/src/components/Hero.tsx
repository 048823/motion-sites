import avatar1 from '@/assets/avatar-1.svg'
import avatar2 from '@/assets/avatar-2.svg'
import avatar3 from '@/assets/avatar-3.svg'
import { Input } from './ui/input'
import { MotionButton } from './ui/button'

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4'

const avatars = [avatar1, avatar2, avatar3]

export function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 flex w-full flex-col items-center px-6 pt-28 text-center md:pt-32">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex -space-x-2">
            {avatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="h-8 w-8 rounded-full border-2 border-background"
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            7,000+ people already subscribed
          </span>
        </div>

        <h1 className="max-w-4xl text-5xl font-medium tracking-[-2px] md:text-7xl lg:text-8xl">
          Get <span className="font-serif text-[1.05em] italic font-normal">Inspired</span> with Us
        </h1>

        <p className="mt-6 max-w-xl text-lg text-hero-subtitle">
          Join our feed for meaningful updates, news around technology and a
          shared journey toward depth and direction.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="liquid-glass mt-10 flex w-full max-w-lg items-center rounded-full p-2"
        >
          <Input
            type="email"
            required
            placeholder="Enter your email"
            className="pl-4"
          />
          <MotionButton
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="whitespace-nowrap rounded-full px-8 py-3"
          >
            SUBSCRIBE
          </MotionButton>
        </form>
      </div>
    </section>
  )
}
