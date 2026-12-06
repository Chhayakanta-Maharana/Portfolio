"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Building, PatrolRoute, TimeOfDay, TownNPC } from "@/types/portfolio";

interface KonohaTownCanvasProps {
  buildings: Building[];
  npcs: TownNPC[];
  activeBuilding: Building | null;
  timeOfDay: TimeOfDay;
  followPerson: boolean;
  resetSignal: number;
  npcTriggerRequest: { slug: string; nonce: number } | null;
  walkToBuildingRequest: { slug: string; nonce: number } | null;
  onSelectBuilding: (building: Building) => void;
  onPersonUpdate: (info: {
    npc: TownNPC;
    route: PatrolRoute;
    status: "walking" | "arrived";
  }) => void;
}

interface CharacterRig {
  group: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  ring: THREE.Mesh;
  hitMesh: THREE.Mesh;
}

interface RuntimeNPC {
  data: TownNPC;
  rig: CharacterRig;
  routeIndex: number;
  waypoints: THREE.Vector3[];
  waypointCursor: number;
  walking: boolean;
  activeRoute: PatrolRoute | null;
  walkPhase: number;
  bubbleText: string;
}

interface RuntimeBuilding {
  data: Building;
  beaconGroup: THREE.Group;
  ringMesh: THREE.Mesh;
  crystalMesh: THREE.Mesh;
  lanternBulb: THREE.Mesh;
  lanternLight: THREE.PointLight;
  hitMeshes: THREE.Mesh[];
}

const OVERVIEW_CAM_POS = new THREE.Vector3(0, 14.5, 16.5);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0.7, -2.5);

const SKY_PRESETS: Record<
  TimeOfDay,
  {
    bg: number;
    fog: number;
    ambientColor: number;
    ambientIntensity: number;
    sunColor: number;
    sunIntensity: number;
    sunPos: [number, number, number];
    lanternIntensity: number;
  }
> = {
  day: {
    bg: 0x87ceeb,
    fog: 0xaad8ec,
    ambientColor: 0xfff5e4,
    ambientIntensity: 1.35,
    sunColor: 0xfff2d6,
    sunIntensity: 2.1,
    sunPos: [-14, 24, 16],
    lanternIntensity: 0.4,
  },
  dusk: {
    bg: 0x3b1f3a,
    fog: 0x5c2e46,
    ambientColor: 0xffb38a,
    ambientIntensity: 0.95,
    sunColor: 0xff7b47,
    sunIntensity: 1.9,
    sunPos: [-20, 9, -15],
    lanternIntensity: 2.2,
  },
  night: {
    bg: 0x090f24,
    fog: 0x0f172a,
    ambientColor: 0x64748b,
    ambientIntensity: 0.65,
    sunColor: 0x93c5fd,
    sunIntensity: 0.9,
    sunPos: [14, 22, -16],
    lanternIntensity: 3.4,
  },
};

function createCharacterRig(options: {
  outfitColor: string;
  accentColor: string;
  hairColor: string;
  isPlayer?: boolean;
}): CharacterRig {
  const group = new THREE.Group();

  const outfitMat = new THREE.MeshStandardMaterial({
    color: options.outfitColor,
    roughness: 0.6,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: options.accentColor,
    roughness: 0.7,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xf6d0b1,
    roughness: 0.65,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: options.hairColor,
    roughness: 0.7,
  });

  // Ground selection halo
  const ringGeo = new THREE.RingGeometry(0.26, 0.36, 28);
  const ringMat = new THREE.MeshBasicMaterial({
    color: options.isPlayer ? 0x38bdf8 : new THREE.Color(options.outfitColor),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: options.isPlayer ? 0.85 : 0.65,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  group.add(ring);

  // Legs
  const legGeo = new THREE.BoxGeometry(0.11, 0.28, 0.11);
  const leftLeg = new THREE.Mesh(legGeo, accentMat);
  leftLeg.position.set(-0.08, 0.14, 0);
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, accentMat);
  rightLeg.position.set(0.08, 0.14, 0);
  rightLeg.castShadow = true;
  group.add(rightLeg);

  // Torso (Japanese Haori jacket)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.18), outfitMat);
  torso.position.y = 0.45;
  torso.castShadow = true;
  group.add(torso);

  // Sash / belt
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.07, 0.19), accentMat);
  sash.position.y = 0.32;
  group.add(sash);

  // Arms
  const armGeo = new THREE.BoxGeometry(0.09, 0.28, 0.09);
  const leftArm = new THREE.Mesh(armGeo, outfitMat);
  leftArm.position.set(-0.21, 0.45, 0);
  leftArm.castShadow = true;
  group.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, outfitMat);
  rightArm.position.set(0.21, 0.45, 0);
  rightArm.castShadow = true;
  group.add(rightArm);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), skinMat);
  head.position.y = 0.78;
  head.castShadow = true;
  group.add(head);

  // Hair cap
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hair.position.y = 0.8;
  group.add(hair);

  // Shinobi headband / accent crown
  const headband = new THREE.Mesh(
    new THREE.CylinderGeometry(0.168, 0.168, 0.055, 16),
    new THREE.MeshStandardMaterial({
      color: options.isPlayer ? 0x0ea5e9 : 0x1e293b,
      metalness: 0.35,
      roughness: 0.4,
    })
  );
  headband.position.y = 0.84;
  group.add(headband);

  // Generous invisible hit cylinder for effortless clicking
  const hitMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.3, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 0.65;
  group.add(hitMesh);

  return { group, leftLeg, rightLeg, leftArm, rightArm, ring, hitMesh };
}

export default function KonohaTownCanvas({
  buildings,
  npcs,
  activeBuilding,
  timeOfDay,
  followPerson,
  resetSignal,
  npcTriggerRequest,
  walkToBuildingRequest,
  onSelectBuilding,
  onPersonUpdate,
}: KonohaTownCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const badgeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const bubbleRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [loadProgress, setLoadProgress] = useState(0);
  const [modelReady, setModelReady] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  // Live mutable refs so the Three.js loop stays decoupled from React renders
  const followPersonRef = useRef(followPerson);
  followPersonRef.current = followPerson;

  const onSelectBuildingRef = useRef(onSelectBuilding);
  onSelectBuildingRef.current = onSelectBuilding;

  const onPersonUpdateRef = useRef(onPersonUpdate);
  onPersonUpdateRef.current = onPersonUpdate;

  const sceneRefs = useRef<{
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    controls?: OrbitControls;
    ambientLight?: THREE.AmbientLight;
    sunLight?: THREE.DirectionalLight;
    runtimeNPCs: RuntimeNPC[];
    runtimeBuildings: RuntimeBuilding[];
    playerRig?: CharacterRig;
    playerTarget: THREE.Vector3 | null;
    playerPendingBuilding: Building | null;
    cameraGoalPos: THREE.Vector3 | null;
    cameraGoalTarget: THREE.Vector3 | null;
    followNpcSlug: string | null;
    triggerNPCBySlug: (slug: string) => void;
    walkPlayerToBuilding: (slug: string) => void;
    focusOverview: () => void;
  }>({
    runtimeNPCs: [],
    runtimeBuildings: [],
    playerTarget: null,
    playerPendingBuilding: null,
    cameraGoalPos: null,
    cameraGoalTarget: null,
    followNpcSlug: null,
    triggerNPCBySlug: () => {},
    walkPlayerToBuilding: () => {},
    focusOverview: () => {},
  });

  // Initialize Three.js Scene once buildings & npcs are available
  useEffect(() => {
    const container = mountRef.current;
    if (!container || buildings.length === 0) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const preset = SKY_PRESETS[timeOfDay];
    scene.background = new THREE.Color(preset.bg);
    scene.fog = new THREE.FogExp2(preset.fog, 0.015);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 180);
    // Start slightly wider for a cinematic opening glide into the full town overview
    camera.position.set(6.5, 18.5, 22.0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(OVERVIEW_TARGET);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.maxPolarAngle = Math.PI * 0.465;
    controls.minPolarAngle = 0.22;
    controls.minDistance = 3.2;
    controls.maxDistance = 36;
    controls.panSpeed = 0.85;
    controls.rotateSpeed = 0.75;

    // Cancel automatic camera glide if the user manually grabs OrbitControls
    const handleControlStart = () => {
      sceneRefs.current.cameraGoalPos = null;
      sceneRefs.current.cameraGoalTarget = null;
      sceneRefs.current.followNpcSlug = null;
    };
    controls.addEventListener("start", handleControlStart);

    // Lighting
    const ambientLight = new THREE.AmbientLight(preset.ambientColor, preset.ambientIntensity);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3f2e21, 0.55);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(preset.sunColor, preset.sunIntensity);
    sunLight.position.set(...preset.sunPos);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 70;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 22;
    sunLight.shadow.camera.bottom = -22;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Subtle ground apron underneath the Konoha town perimeter
    const baseGround = new THREE.Mesh(
      new THREE.CircleGeometry(42, 64),
      new THREE.MeshStandardMaterial({ color: 0x3b4d2b, roughness: 0.95 })
    );
    baseGround.rotation.x = -Math.PI / 2;
    baseGround.position.set(0, -0.18, -5);
    baseGround.receiveShadow = true;
    scene.add(baseGround);

    // Load Konoha Japanese Town GLB
    const groundHitMeshes: THREE.Mesh[] = [baseGround];
    const loader = new GLTFLoader();
    loader.load(
      "/models/konoha.glb",
      (gltf) => {
        const townModel = gltf.scene;
        townModel.scale.set(10, 10, 10);

        townModel.traverse((obj) => {
          const name = (obj.name || "").toLowerCase();
          // Replace static 2D sprite billboards ('hito') with our real 3D animated villagers
          if (name.includes("hito")) {
            obj.visible = false;
            return;
          }
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat) => {
              if (!mat) return;
              const mName = (mat.name || "").toLowerCase();
              if (
                mName.startsWith("ki") ||
                mName.includes("mori") ||
                mName.includes("saku") ||
                mName.includes("ring")
              ) {
                mat.alphaTest = 0.42;
                mat.transparent = false;
                mat.side = THREE.DoubleSide;
              }
              if (mName.includes("sora") || mName.includes("enkei")) {
                mat.side = THREE.DoubleSide;
              }
              mat.needsUpdate = true;
            });

            // Collect walkable ground & road meshes for click-to-walk
            if (
              name.includes("yuka") ||
              name.includes("tuti") ||
              (mesh.material &&
                !Array.isArray(mesh.material) &&
                ((mesh.material.name || "").includes("yuka") ||
                  (mesh.material.name || "").includes("tuti")))
            ) {
              groundHitMeshes.push(mesh);
            }
          }
        });

        scene.add(townModel);
        setModelReady(true);
      },
      (xhr) => {
        if (xhr.total > 0) {
          setLoadProgress(Math.round((xhr.loaded / xhr.total) * 100));
        }
      },
      (err) => {
        console.error("Failed to load Konoha GLB:", err);
        setModelReady(true);
      }
    );

    // Sakura Cherry Blossom Particles
    const petalCount = 240;
    const petalPositions = new Float32Array(petalCount * 3);
    const petalSpeeds = new Float32Array(petalCount);
    for (let i = 0; i < petalCount; i++) {
      petalPositions[i * 3] = (Math.random() - 0.5) * 28;
      petalPositions[i * 3 + 1] = Math.random() * 12 + 0.5;
      petalPositions[i * 3 + 2] = (Math.random() - 0.5) * 32 - 3;
      petalSpeeds[i] = 0.4 + Math.random() * 0.7;
    }
    const petalGeo = new THREE.BufferGeometry();
    petalGeo.setAttribute("position", new THREE.BufferAttribute(petalPositions, 3));
    const petalMat = new THREE.PointsMaterial({
      color: 0xfbcfe8,
      size: 0.19,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const sakuraPoints = new THREE.Points(petalGeo, petalMat);
    scene.add(sakuraPoints);

    // Drifting Stylized Low-Poly Clouds above Hokage Rock
    const clouds: { mesh: THREE.Group; speed: number; baseZ: number }[] = [];
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      transparent: true,
      opacity: 0.86,
    });
    for (let c = 0; c < 6; c++) {
      const cloudGroup = new THREE.Group();
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(0.9 + (p === 1 ? 0.45 : 0), 10, 10),
          cloudMat
        );
        puff.scale.set(1.6, 0.72, 1.1);
        puff.position.set((p - 1) * 1.15, p === 1 ? 0.25 : 0, 0);
        cloudGroup.add(puff);
      }
      const cz = -22 + c * 4.5;
      cloudGroup.position.set(-22 + c * 9, 9.5 + (c % 3) * 1.2, cz);
      scene.add(cloudGroup);
      clouds.push({ mesh: cloudGroup, speed: 0.35 + (c % 3) * 0.14, baseZ: cz });
    }

    // Ground Click Ripple Indicator
    const clickRipple = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.28, 24),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      })
    );
    clickRipple.rotation.x = -Math.PI / 2;
    clickRipple.position.y = 0.05;
    scene.add(clickRipple);
    let rippleAge = 1;

    // Spawn Building Beacons, Japanese Lanterns, and Click Zones
    const runtimeBuildings: RuntimeBuilding[] = [];
    const clickableMeshes: { mesh: THREE.Object3D; type: "building" | "npc"; id: string }[] = [];

    buildings.forEach((b) => {
      const beaconGroup = new THREE.Group();
      beaconGroup.position.set(b.door_x, 0, b.door_z);

      const accent = new THREE.Color(b.accent_color || "#f97316");

      // Glowing Entrance Ring on street
      const ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.58, 32),
        new THREE.MeshBasicMaterial({
          color: accent,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
        })
      );
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.04;
      beaconGroup.add(ringMesh);

      // Japanese Wooden Lantern Post + Chochin Lantern at Entrance
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.05, 1.15, 8),
        new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 })
      );
      post.position.set(0.42, 0.57, 0);
      beaconGroup.add(post);

      const lanternBulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 12, 12),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: 1.4,
          roughness: 0.3,
        })
      );
      lanternBulb.scale.set(1, 1.35, 1);
      lanternBulb.position.set(0.42, 1.18, 0);
      beaconGroup.add(lanternBulb);

      // Floating Spinning 3D Origami/Diamond Beacon Crystal above Entrance
      const crystalMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.19, 0),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: 0.9,
          metalness: 0.3,
          roughness: 0.2,
        })
      );
      crystalMesh.position.set(0, 1.85, 0);
      beaconGroup.add(crystalMesh);

      const lanternLight = new THREE.PointLight(
        accent,
        preset.lanternIntensity,
        5.5,
        1.6
      );
      lanternLight.position.set(0.42, 1.35, 0);
      beaconGroup.add(lanternLight);

      // Door Hitbox
      const doorHit = new THREE.Mesh(
        new THREE.CylinderGeometry(0.7, 0.7, 1.8, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      doorHit.position.y = 0.9;
      beaconGroup.add(doorHit);

      // Building Footprint Hitbox (so clicking the building itself also works!)
      const roofHit = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 2.4, 2.4),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      roofHit.position.set(b.position_x - b.door_x, b.position_y, b.position_z - b.door_z);
      beaconGroup.add(roofHit);

      scene.add(beaconGroup);
      runtimeBuildings.push({
        data: b,
        beaconGroup,
        ringMesh,
        crystalMesh,
        lanternBulb,
        lanternLight,
        hitMeshes: [doorHit, roofHit],
      });
      clickableMeshes.push({ mesh: doorHit, type: "building", id: b.slug });
      clickableMeshes.push({ mesh: roofHit, type: "building", id: b.slug });
    });

    // Spawn Player Explorer Avatar (Chhayakanta's Shinobi Explorer)
    const playerRig = createCharacterRig({
      outfitColor: "#0ea5e9",
      accentColor: "#0f172a",
      hairColor: "#111827",
      isPlayer: true,
    });
    playerRig.group.position.set(0, 0, 1.2);
    scene.add(playerRig.group);

    // Spawn 6 Clickable Town Persons (TownNPCs)
    const runtimeNPCs: RuntimeNPC[] = [];
    npcs.forEach((npc) => {
      const rig = createCharacterRig({
        outfitColor: npc.outfit_color,
        accentColor: npc.accent_color,
        hairColor: npc.hair_color,
      });
      rig.group.position.set(npc.start_x, 0, npc.start_z);
      scene.add(rig.group);

      runtimeNPCs.push({
        data: npc,
        rig,
        routeIndex: -1,
        waypoints: [],
        waypointCursor: 0,
        walking: false,
        activeRoute: null,
        walkPhase: Math.random() * Math.PI * 2,
        bubbleText: "",
      });
      clickableMeshes.push({ mesh: rig.hitMesh, type: "npc", id: npc.slug });
    });

    // Helper: Trigger a Person to walk in a different direction to a shop/building
    const triggerNPCBySlug = (slug: string) => {
      const item = runtimeNPCs.find((n) => n.data.slug === slug);
      if (!item || item.data.patrol_routes.length === 0) return;

      item.routeIndex = (item.routeIndex + 1) % item.data.patrol_routes.length;
      const route = item.data.patrol_routes[item.routeIndex];
      item.activeRoute = route;
      item.waypoints = route.path.map(([wx, wz]) => new THREE.Vector3(wx, 0, wz));
      item.waypointCursor = 0;
      item.walking = true;
      item.bubbleText = route.direction_hint;

      if (followPersonRef.current) {
        sceneRefs.current.followNpcSlug = item.data.slug;
      }

      onPersonUpdateRef.current({
        npc: item.data,
        route,
        status: "walking",
      });
    };

    // Helper: Walk Player Explorer to a building entrance and open it
    const walkPlayerToBuilding = (slug: string) => {
      const b = buildings.find((item) => item.slug === slug);
      if (!b) return;
      sceneRefs.current.followNpcSlug = null;
      sceneRefs.current.playerTarget = new THREE.Vector3(b.door_x, 0, b.door_z);
      sceneRefs.current.playerPendingBuilding = b;
      sceneRefs.current.cameraGoalPos = new THREE.Vector3(
        b.camera_x,
        b.camera_y,
        b.camera_z
      );
      sceneRefs.current.cameraGoalTarget = new THREE.Vector3(
        b.position_x,
        b.position_y * 0.7,
        b.position_z
      );
    };

    const focusOverview = () => {
      sceneRefs.current.followNpcSlug = null;
      sceneRefs.current.playerPendingBuilding = null;
      sceneRefs.current.cameraGoalPos = OVERVIEW_CAM_POS.clone();
      sceneRefs.current.cameraGoalTarget = OVERVIEW_TARGET.clone();
    };

    sceneRefs.current = {
      scene,
      camera,
      controls,
      ambientLight,
      sunLight,
      runtimeNPCs,
      runtimeBuildings,
      playerRig,
      playerTarget: null,
      playerPendingBuilding: null,
      cameraGoalPos: OVERVIEW_CAM_POS.clone(),
      cameraGoalTarget: OVERVIEW_TARGET.clone(),
      followNpcSlug: null,
      triggerNPCBySlug,
      walkPlayerToBuilding,
      focusOverview,
    };

    // Pointer Interaction (Distinguish clean clicks from camera orbit drags)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const targets = clickableMeshes.map((c) => c.mesh);
      const hits = raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const match = clickableMeshes.find((c) => c.mesh === hits[0].object);
        renderer.domElement.style.cursor = "pointer";
        if (match?.type === "npc") {
          const npc = runtimeNPCs.find((n) => n.data.slug === match.id);
          setHoveredLabel(
            npc ? `Click ${npc.data.name} to walk toward a shop` : null
          );
        } else if (match?.type === "building") {
          const b = buildings.find((item) => item.slug === match.id);
          setHoveredLabel(b ? `Click to enter ${b.name}` : null);
        }
      } else {
        renderer.domElement.style.cursor = "grab";
        setHoveredLabel(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Was a drag/orbit

      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);

      // 1. Check Persons & Buildings first
      const hits = raycaster.intersectObjects(
        clickableMeshes.map((c) => c.mesh),
        false
      );
      if (hits.length > 0) {
        const match = clickableMeshes.find((c) => c.mesh === hits[0].object);
        if (match?.type === "npc") {
          triggerNPCBySlug(match.id);
          return;
        }
        if (match?.type === "building") {
          walkPlayerToBuilding(match.id);
          return;
        }
      }

      // 2. Otherwise click ground/street to walk the Explorer Avatar there
      const groundHits = raycaster.intersectObjects(groundHitMeshes, false);
      if (groundHits.length > 0) {
        const pt = groundHits[0].point;
        if (Math.abs(pt.x) <= 13 && pt.z >= -16 && pt.z <= 10) {
          sceneRefs.current.followNpcSlug = null;
          sceneRefs.current.playerPendingBuilding = null;
          sceneRefs.current.playerTarget = new THREE.Vector3(pt.x, 0, pt.z);
          clickRipple.position.set(pt.x, 0.05, pt.z);
          rippleAge = 0;
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    let animFrameId = 0;

    const animateCharacter = (
      rig: CharacterRig,
      isMoving: boolean,
      phase: number
    ) => {
      if (isMoving) {
        rig.leftLeg.rotation.x = Math.sin(phase) * 0.65;
        rig.rightLeg.rotation.x = -Math.sin(phase) * 0.65;
        rig.leftArm.rotation.x = -Math.sin(phase) * 0.55;
        rig.rightArm.rotation.x = Math.sin(phase) * 0.55;
        rig.group.position.y = Math.abs(Math.sin(phase * 2)) * 0.04;
      } else {
        rig.leftLeg.rotation.x *= 0.85;
        rig.rightLeg.rotation.x *= 0.85;
        rig.leftArm.rotation.x *= 0.85;
        rig.rightArm.rotation.x *= 0.85;
        rig.group.position.y = 0;
      }
    };

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // 1. Drift Sakura petals
      const posAttr = petalGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < petalCount; i++) {
        let px = posAttr.getX(i) + Math.sin(elapsed * 0.7 + i) * dt * 0.35;
        let py = posAttr.getY(i) - petalSpeeds[i] * dt;
        let pz = posAttr.getZ(i) + Math.cos(elapsed * 0.5 + i) * dt * 0.25;
        if (py < 0.05) {
          py = 11 + Math.random() * 2;
          px = (Math.random() - 0.5) * 28;
          pz = (Math.random() - 0.5) * 32 - 3;
        }
        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;

      // 2. Pulse building door beacons, spin floating crystals, drift clouds, animate street click ripple
      runtimeBuildings.forEach((rb, idx) => {
        const s = 1 + Math.sin(elapsed * 2.6 + idx) * 0.09;
        rb.ringMesh.scale.set(s, s, 1);
        rb.crystalMesh.rotation.y = elapsed * 1.6 + idx;
        rb.crystalMesh.position.y = 1.85 + Math.sin(elapsed * 2.4 + idx) * 0.14;
        rb.lanternBulb.position.x = 0.42 + Math.sin(elapsed * 1.9 + idx) * 0.025;
      });

      clouds.forEach((cl) => {
        cl.mesh.position.x += cl.speed * dt;
        if (cl.mesh.position.x > 26) {
          cl.mesh.position.x = -26;
        }
      });

      if (rippleAge < 1) {
        rippleAge += dt * 1.8;
        const scale = 1 + rippleAge * 2.6;
        clickRipple.scale.set(scale, scale, 1);
        (clickRipple.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 * (1 - rippleAge));
      }

      // 3. Update Player Explorer walking
      if (sceneRefs.current.playerTarget && playerRig) {
        const pos = playerRig.group.position;
        const target = sceneRefs.current.playerTarget;
        const dir = new THREE.Vector3().subVectors(target, pos);
        dir.y = 0;
        const dist = dir.length();
        if (dist > 0.14) {
          dir.normalize();
          pos.addScaledVector(dir, Math.min(dist, dt * 3.8));
          const targetAngle = Math.atan2(dir.x, dir.z);
          playerRig.group.rotation.y = targetAngle;
          animateCharacter(playerRig, true, elapsed * 10);
        } else {
          sceneRefs.current.playerTarget = null;
          animateCharacter(playerRig, false, 0);
          if (sceneRefs.current.playerPendingBuilding) {
            const b = sceneRefs.current.playerPendingBuilding;
            sceneRefs.current.playerPendingBuilding = null;
            onSelectBuildingRef.current(b);
          }
        }
      } else if (playerRig) {
        animateCharacter(playerRig, false, 0);
      }

      // 4. Update Town NPCs walking along directional routes
      runtimeNPCs.forEach((npc) => {
        if (npc.walking && npc.waypointCursor < npc.waypoints.length) {
          const pos = npc.rig.group.position;
          const wp = npc.waypoints[npc.waypointCursor];
          const dir = new THREE.Vector3().subVectors(wp, pos);
          dir.y = 0;
          const dist = dir.length();
          if (dist > 0.15) {
            dir.normalize();
            pos.addScaledVector(dir, Math.min(dist, dt * 2.55));
            npc.rig.group.rotation.y = Math.atan2(dir.x, dir.z);
            npc.walkPhase += dt * 9.5;
            animateCharacter(npc.rig, true, npc.walkPhase);
          } else {
            npc.waypointCursor += 1;
            if (npc.waypointCursor >= npc.waypoints.length) {
              npc.walking = false;
              animateCharacter(npc.rig, false, 0);
              if (npc.activeRoute) {
                npc.bubbleText = `Arrived at ${npc.activeRoute.building_name}! Click to enter.`;
                onPersonUpdateRef.current({
                  npc: npc.data,
                  route: npc.activeRoute,
                  status: "arrived",
                });
              }
            }
          }
        } else {
          // Subtle idle breathing, gentle gaze turn, and ring pulse
          animateCharacter(npc.rig, false, 0);
          npc.rig.group.rotation.y += Math.sin(elapsed * 0.7 + npc.data.order) * 0.002;
          const s = 1 + Math.sin(elapsed * 3 + npc.data.order) * 0.06;
          npc.rig.ring.scale.set(s, s, 1);
        }
      });

      // 5. Camera smooth following or fly-to transition
      if (sceneRefs.current.followNpcSlug && followPersonRef.current) {
        const followed = runtimeNPCs.find(
          (n) => n.data.slug === sceneRefs.current.followNpcSlug
        );
        if (followed) {
          const p = followed.rig.group.position;
          const desiredTarget = new THREE.Vector3(p.x, 0.7, p.z);
          controls.target.lerp(desiredTarget, 0.06);
          const desiredCam = new THREE.Vector3(p.x + 2.8, 5.2, p.z + 6.2);
          camera.position.lerp(desiredCam, 0.04);
        }
      } else if (sceneRefs.current.cameraGoalPos && sceneRefs.current.cameraGoalTarget) {
        camera.position.lerp(sceneRefs.current.cameraGoalPos, 0.065);
        controls.target.lerp(sceneRefs.current.cameraGoalTarget, 0.065);
        if (
          camera.position.distanceTo(sceneRefs.current.cameraGoalPos) < 0.08 &&
          controls.target.distanceTo(sceneRefs.current.cameraGoalTarget) < 0.08
        ) {
          sceneRefs.current.cameraGoalPos = null;
          sceneRefs.current.cameraGoalTarget = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      // 6. Project 3D shop signboards & person speech bubbles to 2D DOM overlays at 60fps without React re-renders
      const cw = container.clientWidth;
      const ch = container.clientHeight;

      runtimeBuildings.forEach((rb) => {
        const el = badgeRefs.current[rb.data.slug];
        if (!el) return;
        projVec.set(rb.data.position_x, rb.data.position_y + 1.35, rb.data.position_z);
        projVec.project(camera);
        if (projVec.z > 1) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        const x = (projVec.x * 0.5 + 0.5) * cw;
        const y = (-projVec.y * 0.5 + 0.5) * ch;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
        el.style.opacity = "1";
        el.style.pointerEvents = "auto";
      });

      runtimeNPCs.forEach((npc) => {
        const el = bubbleRefs.current[npc.data.slug];
        if (!el) return;
        const p = npc.rig.group.position;
        projVec.set(p.x, 1.38, p.z);
        projVec.project(camera);
        if (projVec.z > 1) {
          el.style.opacity = "0";
          return;
        }
        const x = (projVec.x * 0.5 + 0.5) * cw;
        const y = (-projVec.y * 0.5 + 0.5) * ch;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
        el.style.opacity = "1";
      });
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", handleResize);
      controls.removeEventListener("start", handleControlStart);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      renderer.dispose();
    };
  }, [buildings, npcs]);

  // Update lighting dynamically when TimeOfDay changes without recreating WebGL context
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs.scene || !refs.ambientLight || !refs.sunLight) return;
    const preset = SKY_PRESETS[timeOfDay];
    refs.scene.background = new THREE.Color(preset.bg);
    refs.scene.fog = new THREE.FogExp2(preset.fog, 0.015);
    refs.ambientLight.color.setHex(preset.ambientColor);
    refs.ambientLight.intensity = preset.ambientIntensity;
    refs.sunLight.color.setHex(preset.sunColor);
    refs.sunLight.intensity = preset.sunIntensity;
    refs.sunLight.position.set(...preset.sunPos);
    refs.runtimeBuildings.forEach((rb) => {
      rb.lanternLight.intensity = preset.lanternIntensity;
    });
  }, [timeOfDay]);

  // Respond to external Reset Overview button
  useEffect(() => {
    if (resetSignal > 0) {
      sceneRefs.current.focusOverview();
    }
  }, [resetSignal]);

  // Respond to external NPC click from HUD dock
  useEffect(() => {
    if (npcTriggerRequest) {
      sceneRefs.current.triggerNPCBySlug(npcTriggerRequest.slug);
    }
  }, [npcTriggerRequest]);

  // Respond to external Building click from HUD directory
  useEffect(() => {
    if (walkToBuildingRequest) {
      sceneRefs.current.walkPlayerToBuilding(walkToBuildingRequest.slug);
    }
  }, [walkToBuildingRequest]);

  return (
    <div className="relative h-full w-full overflow-hidden select-none">
      {/* Three.js WebGL Mount */}
      <div ref={mountRef} className="h-full w-full" />

      {/* 3D Projected Building Signboards */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {buildings.map((b) => {
          const isSelected = activeBuilding?.slug === b.slug;
          const totalItems =
            b.projects.length + b.experiences.length + b.achievements.length;
          return (
            <button
              key={b.slug}
              ref={(el) => {
                badgeRefs.current[b.slug] = el;
              }}
              onClick={() => sceneRefs.current.walkPlayerToBuilding(b.slug)}
              style={{ opacity: 0 }}
              className={`group absolute left-0 top-0 pointer-events-auto transition-colors duration-200 rounded-xl border px-2.5 py-1.5 shadow-xl backdrop-blur-md ${
                isSelected
                  ? "border-orange-400 bg-slate-950/95 ring-2 ring-orange-400/50"
                  : "border-white/20 bg-slate-950/80 hover:border-orange-400/80 hover:bg-slate-900/95"
              }`}
            >
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span
                  className="h-2.5 w-2.5 rounded-full shadow-sm"
                  style={{
                    backgroundColor: b.accent_color,
                    boxShadow: `0 0 8px ${b.accent_color}`,
                  }}
                />
                <div className="text-left leading-tight">
                  <div className="font-jp text-[10px] tracking-wider text-amber-300/90">
                    {b.japanese_name}
                  </div>
                  <div className="text-xs font-bold text-white group-hover:text-orange-200">
                    {b.name}
                  </div>
                </div>
                {totalItems > 0 && (
                  <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                    {totalItems}
                  </span>
                )}
              </div>
            </button>
          );
        })}

        {/* 3D Projected Clickable Person Labels */}
        {npcs.map((npc) => (
          <div
            key={npc.slug}
            ref={(el) => {
              bubbleRefs.current[npc.slug] = el;
            }}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-0"
          >
            <button
              onClick={() => sceneRefs.current.triggerNPCBySlug(npc.slug)}
              className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-sm transition hover:scale-105 hover:border-orange-400"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: npc.outfit_color }}
              />
              <span>{npc.name.split(" ")[0]}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Hover Tooltip Pill */}
      {hoveredLabel && (
        <div className="pointer-events-none fixed left-1/2 top-20 z-20 -translate-x-1/2 rounded-full border border-orange-400/40 bg-slate-950/85 px-4 py-1.5 text-xs font-medium text-orange-100 shadow-lg backdrop-blur-md">
          {hoveredLabel}
        </div>
      )}

      {/* Initial GLB Loading Overlay */}
      {!modelReady && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-md">
          <div className="font-jp text-2xl font-bold tracking-widest text-orange-400">
            木ノ葉隠れの里 • KONOHA TOWN
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Loading 3D Japanese Village ({loadProgress}%)...
          </p>
          <div className="mt-4 h-1.5 w-56 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-200"
              style={{ width: `${Math.max(12, loadProgress)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
