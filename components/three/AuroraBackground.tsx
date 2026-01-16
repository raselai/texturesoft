'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function AuroraMesh() {
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `

  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    // Colors - Aurora palette
    vec3 colorMint = vec3(0.0, 1.0, 0.64);      // #00FFA3
    vec3 colorLavender = vec3(0.77, 0.77, 1.0); // #C4C4FF
    vec3 colorCyan = vec3(0.43, 0.84, 0.98);    // #6DD5FA
    vec3 bgColor = vec3(0.976, 0.976, 0.969);   // #F9F9F7 (Bone)

    // Simple noise function
    float noise(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    // Smooth noise
    float smoothNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);

      float a = noise(i);
      float b = noise(i + vec2(1.0, 0.0));
      float c = noise(i + vec2(0.0, 1.0));
      float d = noise(i + vec2(1.0, 1.0));

      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      vec2 uv = vUv;

      // Slow time animation
      float t = uTime * 0.12;

      // Create flowing gradient blobs
      float blob1 = smoothstep(0.45, 0.0, length(uv - vec2(
        0.25 + sin(t) * 0.2,
        0.7 + cos(t * 0.7) * 0.15
      )));

      float blob2 = smoothstep(0.5, 0.0, length(uv - vec2(
        0.75 + cos(t * 0.8) * 0.2,
        0.35 + sin(t * 0.6) * 0.2
      )));

      float blob3 = smoothstep(0.4, 0.0, length(uv - vec2(
        0.5 + sin(t * 0.5) * 0.25,
        0.5 + cos(t) * 0.15
      )));

      // Additional subtle blob
      float blob4 = smoothstep(0.35, 0.0, length(uv - vec2(
        0.3 + cos(t * 0.4) * 0.15,
        0.4 + sin(t * 0.9) * 0.1
      )));

      // Mix colors with background
      vec3 color = bgColor;
      color = mix(color, colorMint, blob1 * 0.35);
      color = mix(color, colorLavender, blob2 * 0.3);
      color = mix(color, colorCyan, blob3 * 0.28);
      color = mix(color, colorMint, blob4 * 0.2);

      // Subtle grain overlay for texture
      float grain = smoothNoise(uv * 400.0 + t * 10.0) * 0.015;
      color += grain;

      gl_FragColor = vec4(color, 1.0);
    }
  `

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [size.width, size.height]
  )

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh scale={[2, 2, 1]}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
        style={{ background: '#F9F9F7' }}
      >
        <AuroraMesh />
      </Canvas>
    </div>
  )
}
