import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import DeviceFrame from './DeviceFrame'

// Placeholder/Internet assets since generation failed
const ASSETS = {
  requestGif: '/quby_request.gif', // Quby Pentol Sticker (local)
  successGif: '/bear_kiss.gif', // Bears kissing (local preferred)
  // Fallback if the above fail, user can replace these
}

const PHRASES = [
  'No',
  'Are you sure?',
  'Please?',
  "Don't do this to me!",
  "You're breaking my heart!",
  "I'm gonna cry...",
  'Look at this face!',
  'Pretty please with a cherry on top?',
  'Have a heart!',
  "I'll be so sad...",
  'Why are you being like this?',
  'Just say YES!',
]

function App() {
  const [noCount, setNoCount] = useState(0)
  const [isValentine, setIsValentine] = useState(false)

  const handleNoClick = () => {
    setNoCount(noCount + 1)
  }

  const handleYesClick = () => {
    setIsValentine(true)
  }

  const getNoButtonText = () => {
    return PHRASES[Math.min(noCount, PHRASES.length - 1)]
  }

  const [hearts] = useState(() => {
    return [...Array(10)].map((_, i) => ({
      id: i,
      x: Math.random() * 300,
      scale: Math.random() * 0.5 + 0.5,
      sway: Math.random() > 0.5,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      size: Math.random() * 30 + 20,
    }))
  })

  return (
    <DeviceFrame>
      <div className="flex flex-col items-center justify-center h-full p-6 text-center heart-bg relative">
        <AnimatePresence mode="wait">
          {isValentine ? (
            <motion.div
              key="success"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="flex flex-col items-center gap-6"
            >
              <img
                src={ASSETS.successGif}
                alt="Bears Kissing"
                className="w-64 h-64 object-cover rounded-2xl shadow-lg border-4 border-valentine-400"
              />
              <h1 className="text-4xl font-bold text-valentine-600">Yay!!!</h1>
              <p className="text-xl text-valentine-800 font-medium">
                See you on the 14th! ❤️
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="request"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex flex-col items-center gap-6 w-full"
            >
              {/* Added Love PNG as requested */}
              <img
                src="/be_mine_be_mine.gif"
                alt="Be Mine Valentine"
                className="w-48 h-auto object-contain"
                style={{ mixBlendMode: 'multiply' }}
              />

              <div className="relative">
                <img
                  src={ASSETS.requestGif}
                  alt="Cute request"
                  className="w-56 h-56 object-cover rounded-2xl shadow-md border-4 border-valentine-200"
                />
                <motion.div
                  className="absolute -top-4 -right-4 text-valentine-500"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Heart fill="currentColor" size={32} />
                </motion.div>
              </div>

              <h1 className="text-3xl font-bold text-valentine-800 leading-tight">
                Will you be my Valentine?
              </h1>

              <div className="flex flex-col items-center gap-4 w-full">
                <motion.button
                  className={`bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-colors z-10`}
                  style={{
                    fontSize: `${Math.min(16 + noCount * 20, 150)}px`, // Cap size
                    padding: `${Math.min(12 + noCount * 10, 80)}px ${Math.min(24 + noCount * 10, 100)}px`,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYesClick}
                >
                  Yes
                </motion.button>

                <motion.button
                  className="bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-colors"
                  onClick={handleNoClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ x: [0, -5, 5, -5, 5, 0] }} // Shake effect on click could go here, but doing hover for now
                >
                  {getNoButtonText()}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating hearts background elements */}
        {!isValentine && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
              <motion.div
                key={heart.id}
                className="absolute text-valentine-200 opacity-50"
                initial={{
                  x: heart.x,
                  y: 800,
                  scale: heart.scale,
                }}
                animate={{
                  y: -100,
                  x: heart.x + (heart.sway ? 50 : -50),
                }}
                transition={{
                  duration: heart.duration,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: heart.delay,
                }}
              >
                <Heart fill="currentColor" size={heart.size} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DeviceFrame>
  )
}

export default App
