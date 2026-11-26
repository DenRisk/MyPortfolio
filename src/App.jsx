import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import './App.css'
import Scene from './components/Scene'

function LoadingNote() {
  const { active, progress } = useProgress()
  if (!active) return null
  return <p className="room-loading">Raum wird geladen … {Math.round(progress)} %</p>
}

function App() {
  return (
    <main className="room">
      <header className="room-header">
        <h1>Mein Raum</h1>
        <p>Modelliert in Blender, dargestellt mit Three.js und React Three Fiber</p>
      </header>

      <Canvas className="room-canvas" camera={{ position: [-7, 5.5, -7], fov: 35 }} dpr={[1, 2]}>
        <Scene />
      </Canvas>

      <LoadingNote />
      <p className="room-hint">Ziehen zum Drehen · Scrollen zum Zoomen</p>
    </main>
  )
}

export default App
