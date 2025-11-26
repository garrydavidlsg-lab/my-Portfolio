import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import './ThreeBackground.css'

// Floating ambient particles
const Points = ({ count, color }) => {
  const ref = useRef()
  
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const time = state.clock.getElapsedTime()
    
    ref.current.rotation.x = time * 0.05
    ref.current.rotation.y = time * 0.075
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={color}
        transparent={true}
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  )
}

// Main scene component
const Scene = () => {
  const color = '#7EC8E3' // Morning Dew sky blue

  return <Points count={100} color={color} />
}

const ThreeBackground = () => {
  return (
    <div className="three-background">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <Scene />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
