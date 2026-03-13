import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ParticleSphere() {
    const meshRef = useRef()

    // Custom shader for the "gravity" wave effect
    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#8B5CF6") } // Your brand purple
    }), [])

    useFrame((state) => {
        const { clock } = state
        meshRef.current.material.uniforms.uTime.value = clock.getElapsedTime()
        // Subtle rotation like in the video
        meshRef.current.rotation.y += 0.001
    })

    return (
        <mesh ref={meshRef}>
            <sphereGeometry args={[2, 64, 64]} />
            <shaderMaterial
                wireframe={true} // For the particle-grid look
                uniforms={uniforms}
                vertexShader={`
          uniform float uTime;
          varying vec3 vNormal;
          void main() {
            vNormal = normal;
            vec3 pos = position;
            // Deform vertices to create waves
            pos.z += sin(pos.x * 2.0 + uTime) * 0.1;
            pos.y += cos(pos.x * 2.0 + uTime) * 0.1;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
                fragmentShader={`
          uniform vec3 uColor;
          varying vec3 vNormal;
          void main() {
            gl_FragColor = vec4(uColor, 1.0);
          }
        `}
            />
        </mesh>
    )
}
