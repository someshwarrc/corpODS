import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Interactive 3D sphere component with cursor tracking
 * Responds to mouse movement with rotation and elongation effects
 */
const InteractiveSphere = React.memo(() => {
  const meshRef = useRef()
  const groupRef = useRef()

  useFrame((state) => {
    if (meshRef.current && groupRef.current) {
      // Base rotation animation
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2

      // Get current mouse position from Three.js state
      const mouseX = state.mouse.x
      const mouseY = state.mouse.y
      
      // Check if mouse is over the canvas container
      const isMouseOver = Math.abs(mouseX) < 1 && Math.abs(mouseY) < 1

      if (isMouseOver) {
        // Convert normalized device coordinates to rotation
        const rotationX = mouseY * Math.PI * 0.15
        const rotationY = mouseX * Math.PI * 0.15
        
        // Smooth rotation toward cursor
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x, 
          -rotationX, 
          0.05
        )
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y, 
          rotationY, 
          0.05
        )
        
        // Elongate sphere toward cursor
        const elongationX = 1 + Math.abs(mouseX) * 0.15
        const elongationY = 1 + Math.abs(mouseY) * 0.15
        const elongationZ = 1 - (Math.abs(mouseX) + Math.abs(mouseY)) * 0.1
        
        meshRef.current.scale.x = THREE.MathUtils.lerp(
          meshRef.current.scale.x, 
          elongationX, 
          0.05
        )
        meshRef.current.scale.y = THREE.MathUtils.lerp(
          meshRef.current.scale.y, 
          elongationY, 
          0.05
        )
        meshRef.current.scale.z = THREE.MathUtils.lerp(
          meshRef.current.scale.z, 
          Math.max(0.9, elongationZ), 
          0.05
        )
      } else {
        // Return to normal state when mouse leaves
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.05)
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.05)
        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, 1, 0.05)
        meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, 1, 0.05)
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, 1, 0.05)
      }
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.8}>
        <Sphere ref={meshRef} args={[1.25, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#0078D4"
            roughness={0.1}
            metalness={0.8}
            distort={0.3}
            speed={2}
            transparent
            opacity={0.9}
          />
        </Sphere>
        {/* Inner glow sphere */}
        <Sphere args={[1.1, 32, 32]} position={[0, 0, 0]}>
          <meshBasicMaterial
            color="#0072CE"
            transparent
            opacity={0.2}
          />
        </Sphere>
      </Float>
    </group>
  )
})

InteractiveSphere.displayName = 'InteractiveSphere'

export default InteractiveSphere
