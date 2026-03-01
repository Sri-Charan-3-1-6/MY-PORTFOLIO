import { useRef, useMemo, useEffect, Component, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ─────────────────────────────────────────────────────────
   Error Boundary — catches runtime WebGL/R3F errors
   ───────────────────────────────────────────────────────── */
class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}

/* ─────────────────────────────────────────────────────────
   Generate neural-network–style points on a brain/sphere
   ───────────────────────────────────────────────────────── */

const NODE_COUNT = 150
const CONNECTION_DISTANCE = 1.6

function generateNodes(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i
    const jitter = 0.92 + Math.random() * 0.16

    positions[i * 3] = Math.cos(theta) * r * radius * jitter
    positions[i * 3 + 1] = y * radius * jitter
    positions[i * 3 + 2] = Math.sin(theta) * r * radius * jitter
  }
  return positions
}

function generateEdges(nodes: Float32Array, maxDist: number): Float32Array {
  const segments: number[] = []
  const count = nodes.length / 3

  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const dx = nodes[i * 3] - nodes[j * 3]
      const dy = nodes[i * 3 + 1] - nodes[j * 3 + 1]
      const dz = nodes[i * 3 + 2] - nodes[j * 3 + 2]
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

      if (dist < maxDist) {
        segments.push(
          nodes[i * 3], nodes[i * 3 + 1], nodes[i * 3 + 2],
          nodes[j * 3], nodes[j * 3 + 1], nodes[j * 3 + 2],
        )
      }
    }
  }
  return new Float32Array(segments)
}

/* ─────────────────────────────────────────────────────────
   Nodes — imperative geometry setup for R3F v8 compat
   ───────────────────────────────────────────────────────── */
function Nodes({ positions }: { positions: Float32Array }) {
  const ref = useRef<THREE.Points>(null!)
  const count = positions.length / 3

  const phases = useMemo(
    () => Float32Array.from({ length: count }, () => Math.random() * Math.PI * 2),
    [count],
  )

  const sizes = useMemo(() => new Float32Array(count).fill(3), [count])

  // Track frame count to throttle size updates to every 3rd frame
  const frameCounter = useRef(0)

  useEffect(() => {
    if (!ref.current) return
    const geo = ref.current.geometry
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
  }, [positions, sizes])

  useFrame(({ clock }) => {
    frameCounter.current++
    if (frameCounter.current % 3 !== 0) return // update sizes every 3rd frame (~20fps)
    const t = clock.getElapsedTime()
    for (let i = 0; i < count; i++) {
      sizes[i] = 2.5 + Math.sin(t * 1.2 + phases[i]) * 1.5
    }
    const geo = ref.current?.geometry
    if (geo?.attributes?.size) {
      geo.attributes.size.needsUpdate = true
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry />
      <pointsMaterial
        size={3}
        sizeAttenuation
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        color="#3B82F6"
        opacity={0.85}
      />
    </points>
  )
}

/* ─────────────────────────────────────────────────────────
   Edges (synapses)
   ───────────────────────────────────────────────────────── */
function Edges({ positions }: { positions: Float32Array }) {
  const ref = useRef<THREE.LineSegments>(null!)

  useEffect(() => {
    if (!ref.current) return
    const geo = ref.current.geometry
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  }, [positions])

  return (
    <lineSegments ref={ref}>
      <bufferGeometry />
      <lineBasicMaterial
        color="#3B82F6"
        transparent
        opacity={0.08}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  )
}

/* ─────────────────────────────────────────────────────────
   Scene — rotate the whole neural network slowly
   ───────────────────────────────────────────────────────── */
function NeuralScene() {
  const groupRef = useRef<THREE.Group>(null!)

  const nodePositions = useMemo(() => generateNodes(NODE_COUNT, 3.2), [])
  const edgePositions = useMemo(
    () => generateEdges(nodePositions, CONNECTION_DISTANCE),
    [nodePositions],
  )

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime()
    const g = groupRef.current
    if (!g) return

    g.rotation.y = t * 0.06
    g.rotation.x = Math.sin(t * 0.03) * 0.15
    g.rotation.y += pointer.x * 0.08
    g.rotation.x += pointer.y * 0.04
  })

  return (
    <group ref={groupRef}>
      <Nodes positions={nodePositions} />
      <Edges positions={edgePositions} />
    </group>
  )
}

/* ─────────────────────────────────────────────────────────
   Floating ambient particles
   ───────────────────────────────────────────────────────── */
function AmbientParticles() {
  const count = 60
  const ref = useRef<THREE.Points>(null!)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    return arr
  }, [])

  useEffect(() => {
    if (!ref.current) return
    const geo = ref.current.geometry
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  }, [positions])

  useFrame(({ clock }) => {
    const pts = ref.current
    if (!pts) return
    pts.rotation.y = clock.getElapsedTime() * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry />
      <pointsMaterial
        size={1.5}
        sizeAttenuation
        transparent
        opacity={0.35}
        color="#06B6D4"
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ─────────────────────────────────────────────────────────
   Exported canvas with error boundary
   ───────────────────────────────────────────────────────── */
export default function NeuralNetworkCanvas() {
  return (
    <CanvasErrorBoundary
      fallback={
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-electric/5 to-transparent" />
      }
    >
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 7.5], fov: 55 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
          frameloop="always"
          performance={{ min: 0.5 }}  
        >
          <ambientLight intensity={0.3} />
          <NeuralScene />
          <AmbientParticles />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}
