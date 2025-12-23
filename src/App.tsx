import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import logoAssembly from './assets/glb/lego_assembly.glb?url'
import './App.css'

function Model() {
  const { scene } = useGLTF(logoAssembly)
  return <primitive object={scene} />
}

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Model />
        <OrbitControls />
      </Canvas>
    </div>
  )
}

export default App
