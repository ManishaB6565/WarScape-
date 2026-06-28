'use client'

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

// Terrain component
function Terrain() {
  const meshRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!meshRef.current) return

    // Create terrain with multiple elements
    const terrainGroup = new THREE.Group()

    // Mountain peaks
    const mountainGeometry = new THREE.ConeGeometry(30, 40, 32)
    const mountainMaterial = new THREE.MeshPhongMaterial({ color: 0x2d5016 })
    const mountain1 = new THREE.Mesh(mountainGeometry, mountainMaterial)
    mountain1.position.set(-80, 0, -50)
    terrainGroup.add(mountain1)

    const mountain2 = new THREE.Mesh(mountainGeometry, mountainMaterial)
    mountain2.position.set(80, 0, 80)
    mountain2.scale.set(0.8, 0.8, 0.8)
    terrainGroup.add(mountain2)

    // Ground plane
    const groundGeometry = new THREE.PlaneGeometry(400, 400)
    const groundMaterial = new THREE.MeshPhongMaterial({ color: 0x1a3a2a })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -20
    ground.receiveShadow = true
    terrainGroup.add(ground)

    // Rivers (wavy planes)
    const riverGeometry = new THREE.PlaneGeometry(20, 150)
    const riverMaterial = new THREE.MeshPhongMaterial({ color: 0x4da6ff })
    const river = new THREE.Mesh(riverGeometry, riverMaterial)
    river.rotation.x = -Math.PI / 2
    river.position.set(0, -18, 0)
    terrainGroup.add(river)

    // Trees
    for (let i = 0; i < 15; i++) {
      const trunkGeometry = new THREE.CylinderGeometry(3, 4, 15, 8)
      const trunkMaterial = new THREE.MeshPhongMaterial({ color: 0x3d2817 })
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
      trunk.position.set(Math.random() * 200 - 100, -10, Math.random() * 200 - 100)
      trunk.castShadow = true
      terrainGroup.add(trunk)

      const foliageGeometry = new THREE.SphereGeometry(8, 8, 8)
      const foliageMaterial = new THREE.MeshPhongMaterial({ color: 0x2d5016 })
      const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial)
      foliage.position.copy(trunk.position)
      foliage.position.y += 20
      foliage.castShadow = true
      terrainGroup.add(foliage)
    }

    meshRef.current.add(terrainGroup)
  }, [])

  return <group ref={meshRef} />
}

// Friendly unit component
function FriendlyUnit({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!meshRef.current) return

    const unitGroup = new THREE.Group()

    // Main body (cube)
    const bodyGeometry = new THREE.BoxGeometry(4, 4, 4)
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x00aa00 })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    body.castShadow = true
    unitGroup.add(body)

    // Turret
    const turretGeometry = new THREE.CylinderGeometry(2, 2, 3, 16)
    const turretMaterial = new THREE.MeshPhongMaterial({ color: 0x00ff00 })
    const turret = new THREE.Mesh(turretGeometry, turretMaterial)
    turret.position.y = 3
    turret.castShadow = true
    unitGroup.add(turret)

    // Gun barrel
    const barrelGeometry = new THREE.CylinderGeometry(0.5, 0.5, 6, 8)
    const barrelMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 })
    const barrel = new THREE.Mesh(barrelGeometry, barrelMaterial)
    barrel.rotation.z = Math.PI / 2.5
    barrel.position.set(3, 3, 0)
    barrel.castShadow = true
    unitGroup.add(barrel)

    meshRef.current.add(unitGroup)
  }, [])

  return <group ref={meshRef} position={position} />
}

// Enemy unit component
function EnemyUnit({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!meshRef.current) return

    const unitGroup = new THREE.Group()

    // Main body
    const bodyGeometry = new THREE.BoxGeometry(3.5, 3.5, 3.5)
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0xff4444 })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    body.castShadow = true
    unitGroup.add(body)

    // Sensor array
    const sensorGeometry = new THREE.SphereGeometry(2, 8, 8)
    const sensorMaterial = new THREE.MeshPhongMaterial({ color: 0xff6666 })
    const sensor = new THREE.Mesh(sensorGeometry, sensorMaterial)
    sensor.position.y = 3
    sensor.castShadow = true
    unitGroup.add(sensor)

    meshRef.current.add(unitGroup)
  }, [])

  return <group ref={meshRef} position={position} />
}

// Waypoint marker
function Waypoint({ position, index }: { position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[2, 8, 8]} />
      <meshPhongMaterial color={0x00d9ff} emissive={0x00d9ff} emissiveIntensity={0.5} />
    </mesh>
  )
}

// Radar station
function RadarStation({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)
  const radarRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (radarRef.current) {
      radarRef.current.rotation.y += 0.02
    }
  })

  useEffect(() => {
    if (!meshRef.current) return

    const stationGroup = new THREE.Group()

    // Base tower
    const towerGeometry = new THREE.CylinderGeometry(2, 3, 20, 8)
    const towerMaterial = new THREE.MeshPhongMaterial({ color: 0x666666 })
    const tower = new THREE.Mesh(towerGeometry, towerMaterial)
    tower.castShadow = true
    stationGroup.add(tower)

    // Radar dish
    const dishGeometry = new THREE.CylinderGeometry(8, 8, 1, 32)
    const dishMaterial = new THREE.MeshPhongMaterial({ color: 0xffaa00 })
    const dish = new THREE.Mesh(dishGeometry, dishMaterial)
    dish.position.y = 12
    dish.castShadow = true
    stationGroup.add(dish)

    meshRef.current.add(stationGroup)
  }, [])

  return (
    <group ref={meshRef} position={position}>
      <mesh ref={radarRef}>
        <cylinderGeometry args={[8, 8, 1, 32]} />
        <meshPhongMaterial color={0xffaa00} emissive={0xffaa00} emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

// Lighting component
function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} color={0x88ccff} />
      <directionalLight position={[100, 100, 50]} intensity={1} castShadow color={0xffffff} />
      <pointLight position={[0, 50, 0]} intensity={0.5} color={0x00d9ff} />
    </>
  )
}

// Main canvas scene
export function ARScene() {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[150, 100, 150]} fov={75} />
      <OrbitControls
        autoRotate={false}
        autoRotateSpeed={0}
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
      />

      <Lights />

      {/* Terrain */}
      <Terrain />

      {/* Friendly Units */}
      <FriendlyUnit position={[0, 0, 0]} />
      <FriendlyUnit position={[50, 0, 30]} />
      <FriendlyUnit position={[-40, 0, 40]} />

      {/* Enemy Units */}
      <EnemyUnit position={[120, 0, 100]} />
      <EnemyUnit position={[100, 0, 150]} />

      {/* Waypoints */}
      <Waypoint position={[30, 5, 30]} index={1} />
      <Waypoint position={[80, 5, 60]} index={2} />
      <Waypoint position={[120, 5, 100]} index={3} />

      {/* Radar Stations */}
      <RadarStation position={[-100, 0, -100]} />
      <RadarStation position={[150, 0, -150]} />

      {/* Grid helper for reference */}
      <gridHelper args={[400, 40]} position={[0, -20, 0]} />
    </Canvas>
  )
}
