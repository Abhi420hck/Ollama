import React from 'react'
import HeroBg from '../Background-Hero/HeroBg.jsx'

const Hero = () => {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <HeroBg
        hoverIntensity={0.5}
        rotateOnHover={true}
        hue={0}
        forceHoverState={false}
        sentence="True Friend For You"
        manualMode={false}
        blurAmount={5}
        borderColor="red"
        animationDuration={2}
        pauseBetweenAnimations={1}
      />
    </div>
  )
}

export default Hero
