import React from 'react'
import { Sphere, Float } from '@react-three/drei'

/**
 * Static floating particles component for ambient background effect
 * Creates randomly positioned and colored particles that float gently
 */
const FloatingParticles = React.memo(() => {
  // Generate static particle data
  const particles = React.useMemo(() => 
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ],
      scale: Math.random() * 0.08 + 0.03,
      color: Math.random() > 0.5 ? "#0072CE" : "#58B947",
      speed: Math.random() * 1.5 + 0.5
    })), []
  )

  return (
    <>
      {particles.map((particle) => (
        <Float key={particle.id} speed={particle.speed}>
          <Sphere args={[particle.scale]} position={particle.position}>
            <meshBasicMaterial 
              color={particle.color} 
              opacity={0.6} 
              transparent 
            />
          </Sphere>
        </Float>
      ))}
    </>
  )
})

FloatingParticles.displayName = 'FloatingParticles'

export default FloatingParticles
