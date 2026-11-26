import { Bounds, OrbitControls } from '@react-three/drei'
import { Model } from './Model'
import { Suspense } from 'react'

function Scene() {
  return (
    <>
      <OrbitControls makeDefault enableDamping minPolarAngle={0.3} maxPolarAngle={Math.PI / 2.2} />

      <Suspense fallback={null}>
        {/* Frames the whole room once it has loaded, from the camera's diagonal view. */}
        <Bounds fit clip margin={1.45}>
          <Model />
        </Bounds>
      </Suspense>
    </>
  )
}

export default Scene
