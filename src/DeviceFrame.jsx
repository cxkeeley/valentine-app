import React from 'react'

const DeviceFrame = ({ children }) => {
  return (
    <div className="min-h-screen bg-valentine-100 flex items-center justify-center p-4">
      {/* Mobile Frame Container */}
      <div className="relative w-full max-w-[375px] h-[812px] bg-white rounded-[40px] shadow-2xl border-8 border-gray-900 overflow-hidden md:h-[800px] sm:h-screen sm:w-full sm:max-w-none sm:rounded-none sm:border-0">
        {/* Notch (Desktop only) */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-900 rounded-b-2xl z-50 hidden md:block"></div>

        {/* Screen Content */}
        <div className="w-full h-full overflow-hidden bg-valentine-50 scrollbar-hide">
          {children}
        </div>

        {/* Home Indicator (Desktop only) */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-900 rounded-full z-50 hidden md:block"></div>
      </div>
    </div>
  )
}

export default DeviceFrame
