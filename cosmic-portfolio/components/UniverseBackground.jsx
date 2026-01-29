'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function UniverseBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Adjust star count based on screen size for performance
    const isMobile = window.innerWidth < 768
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024
    
    const starCount = isMobile ? 1000 : isTablet ? 2000 : 3000
    const nebulaCount = isMobile ? 2 : 5

    // Create stars
    const starGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount * 3; i += 3) {
      // Random positions in a sphere
      positions[i] = (Math.random() - 0.5) * 2000
      positions[i + 1] = (Math.random() - 0.5) * 2000
      positions[i + 2] = (Math.random() - 0.5) * 1000

      // Random colors (white to cyan to purple)
      const colorChoice = Math.random()
      if (colorChoice < 0.7) {
        colors[i] = 1
        colors[i + 1] = 1
        colors[i + 2] = 1
      } else if (colorChoice < 0.85) {
        colors[i] = 0
        colors[i + 1] = 0.83
        colors[i + 2] = 1
      } else {
        colors[i] = 0.7
        colors[i + 1] = 0.53
        colors[i + 2] = 1
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const starMaterial = new THREE.PointsMaterial({
      size: isMobile ? 1.5 : 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    })

    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    // Create nebula clouds
    const nebulaGroup = new THREE.Group()
    const nebulaGeometries = []
    const nebulaMaterials = []
    
    for (let i = 0; i < nebulaCount; i++) {
      const geometry = new THREE.SphereGeometry(isMobile ? 30 : 50, 32, 32)
      const material = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x4a148c : 0x1a1a3e,
        transparent: true,
        opacity: isMobile ? 0.05 : 0.1,
        blending: THREE.AdditiveBlending
      })
      
      nebulaGeometries.push(geometry)
      nebulaMaterials.push(material)
      
      const nebulaMesh = new THREE.Mesh(geometry, material)
      nebulaMesh.position.set(
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 500
      )
      
      nebulaGroup.add(nebulaMesh)
    }

    scene.add(nebulaGroup)

    camera.position.z = 100

    // Mouse parallax effect
    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      // Rotate stars slowly
      stars.rotation.y += 0.0002
      stars.rotation.x += 0.0001

      // Rotate nebula
      nebulaGroup.rotation.y += 0.0001
      nebulaGroup.rotation.x += 0.00005

      // Parallax effect
      camera.position.x += (mouseX * 20 - camera.position.x) * 0.05
      camera.position.y += (mouseY * 20 - camera.position.y) * 0.05

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      
      // Dispose of star resources
      starGeometry.dispose()
      starMaterial.dispose()
      
      // Dispose of nebula resources
      nebulaGeometries.forEach(geometry => geometry.dispose())
      nebulaMaterials.forEach(material => material.dispose())
      
      // Dispose of renderer
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
      style={{ background: 'radial-gradient(ellipse at bottom, #1a1a3e 0%, #0a0a0a 100%)' }}
    />
  )
}
