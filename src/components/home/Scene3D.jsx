import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 2000 }) {
    const points = useRef();

    // Create the initial sphere shape
    const particles = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);
            p[i * 3] = 1.5 * Math.sin(theta) * Math.cos(phi);
            p[i * 3 + 1] = 1.5 * Math.sin(theta) * Math.sin(phi);
            p[i * 3 + 2] = 1.5 * Math.cos(theta);
        }
        return p;
    }, [count]);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        points.current.rotation.y = t * 0.1;
        points.current.rotation.x = t * 0.05;

        // Add the "push away" mouse interaction
        const { x, y } = state.mouse;
        points.current.position.x = THREE.MathUtils.lerp(points.current.position.x, x * 0.5, 0.1);
        points.current.position.y = THREE.MathUtils.lerp(points.current.position.y, y * 0.5, 0.1);
    });

    return (
        <Points ref={points} positions={particles} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#8B5CF6"
                size={0.015}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    );
}

export default function Scene3D() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <ambientLight intensity={0.5} />
                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                    <Particles />
                </Float>
            </Canvas>
        </div>
    );
}
