'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './CinematicLayer.module.css'

export function CinematicLayer() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || !mountRef.current || reducedMotion) return

    const mount = mountRef.current
    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 30 : 90

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      75,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )

    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    })

    renderer.setClearColor(0x000000, 0)

    renderer.setSize(
      mount.clientWidth,
      mount.clientHeight
    )

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2

    mount.appendChild(renderer.domElement)

    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    const frequencies = new Float32Array(particleCount)
    const phases = new Float32Array(particleCount)

    const warmOrange = new THREE.Color(0xe8622a)
    const amber = new THREE.Color(0xf5a623)
    const white = new THREE.Color(0xffffff)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3

      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      const radius = Math.random() * 8

      positions[i3] =
        radius * Math.sin(phi) * Math.cos(theta)

      positions[i3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta)

      positions[i3 + 2] =
        radius * Math.cos(phi)

      const rand = Math.random()

      const color =
        rand < 0.6
          ? warmOrange
          : rand < 0.9
          ? white
          : amber

      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b

      sizes[i] = Math.random() * 4 + 2

      frequencies[i] = Math.random() * 0.5 + 0.3
      phases[i] = Math.random() * Math.PI * 2
    }

    const geometry = new THREE.BufferGeometry()

    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    )

    geometry.setAttribute(
      'color',
      new THREE.BufferAttribute(colors, 3)
    )

    geometry.setAttribute(
      'size',
      new THREE.BufferAttribute(sizes, 1)
    )

    const material = new THREE.PointsMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(
      geometry,
      material
    )

    scene.add(particles)

    const glowGeometry = new THREE.SphereGeometry(
      3,
      32,
      32
    )

    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xe8622a,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
    })

    const glow = new THREE.Mesh(
      glowGeometry,
      glowMaterial
    )

    glow.position.set(-4, 0, -3)

    scene.add(glow)

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }

    window.addEventListener(
      'mousemove',
      handleMouseMove
    )

    const handleResize = () => {
      if (!mountRef.current) return

      const width = mountRef.current.clientWidth
      const height = mountRef.current.clientHeight

      camera.aspect = width / height

      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
    }

    window.addEventListener(
      'resize',
      handleResize
    )

    const clock = new THREE.Clock()

    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)

      if (document.hidden) return

      const time = clock.getElapsedTime()

      const posAttr =
        geometry.attributes.position

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3

        posAttr.array[i3] +=
          Math.cos(
            time * frequencies[i] * 0.7 +
              phases[i]
          ) * 0.002

        posAttr.array[i3 + 1] +=
          Math.sin(
            time * frequencies[i] +
              phases[i]
          ) * 0.003
      }

      posAttr.needsUpdate = true

      camera.position.x +=
        (mouseX * 0.3 - camera.position.x) *
        0.05

      camera.position.y +=
        (-mouseY * 0.2 - camera.position.y) *
        0.05

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)

      window.removeEventListener(
        'mousemove',
        handleMouseMove
      )

      window.removeEventListener(
        'resize',
        handleResize
      )

      renderer.dispose()

      renderer.forceContextLoss()

      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.Points
        ) {
          obj.geometry?.dispose()

          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material?.dispose()
          }
        }
      })

      if (
        mount &&
        renderer.domElement.parentNode === mount
      ) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [mounted, reducedMotion])

  if (!mounted || reducedMotion) return null

  return (
    <div
      ref={mountRef}
      className={styles.canvas}
    />
  )
}