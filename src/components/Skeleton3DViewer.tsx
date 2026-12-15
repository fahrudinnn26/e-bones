import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  RotateCcw,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  Layers,
  Compass,
  Info,
  ChevronRight,
  Maximize2,
  Sparkles,
  MapPin,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Globe,
  Box
} from 'lucide-react';

export interface AnnotationItem {
  id: string;
  name: string;
  latinName: string;
  type: 'tulang' | 'sendi';
  category: 'aksial' | 'apendikular' | 'diartrosis' | 'sinartrosis' | 'amfiartrosis';
  position: [number, number, number]; // 3D coordinates
  mobility?: string;
  description: string;
  functionText: string;
}

export const ANATOMY_3D_ITEMS: AnnotationItem[] = [
  // TULANG-TULANG UTAMA
  {
    id: 'b-skull',
    name: 'Tulang Tengkorak',
    latinName: 'Cranium & Viscerocranium',
    type: 'tulang',
    category: 'aksial',
    position: [0, 6.2, 0],
    description: 'Kotak pelindung dari 22 tulang pipih yang bertaut kokoh melalui sutura.',
    functionText: 'Melindungi organ otak besar, otak kecil, serta mata, telinga dalam, dan saraf kranial.'
  },
  {
    id: 'b-cervical',
    name: 'Ruas Tulang Leher',
    latinName: 'Vertebrae Cervicales (C1 - C7)',
    type: 'tulang',
    category: 'aksial',
    position: [0, 5.0, 0],
    description: 'Tujuh ruas tulang leher yang fleksibel dan menopang berat kepala.',
    functionText: 'Memungkinkan kepala menoleh, menunduk, dan mendongak, serta melindungi sumsum tulang leher.'
  },
  {
    id: 'b-ribs',
    name: 'Sangkar Rusuk & Tulang Dada',
    latinName: 'Costae & Sternum',
    type: 'tulang',
    category: 'aksial',
    position: [0, 3.8, 0.4],
    description: 'Terdiri atas tulang dada (sternum) dan 12 pasang tulang rusuk yang melengkung sangkar.',
    functionText: 'Melindungi jantung dan paru-paru serta memfasilitasi mekanisme pernapasan dada.'
  },
  {
    id: 'b-spine',
    name: 'Tulang Belakang Punggung & Pinggang',
    latinName: 'Columna Vertebralis (Thoracal & Lumbal)',
    type: 'tulang',
    category: 'aksial',
    position: [0, 2.8, -0.2],
    description: 'Batang poros vertikal fleksibel dengan bantalan cakram kartilago peredam kejut.',
    functionText: 'Menegakkan postur badan, mentransfer beban ke panggul, dan melindungi medula spinalis.'
  },
  {
    id: 'b-clavicle',
    name: 'Tulang Selangka & Belikat (Gelang Bahu)',
    latinName: 'Clavicula & Scapula',
    type: 'tulang',
    category: 'apendikular',
    position: [1.2, 4.6, 0.2],
    description: 'Penyangga gelang bahu yang menghubungkan lengan atas dengan rangka aksial.',
    functionText: 'Memberikan ruang mobilitas luas bagi lengan atas dan tempat lekat otot deltoid & pektoralis.'
  },
  {
    id: 'b-humerus',
    name: 'Tulang Lengan Atas',
    latinName: 'Humerus',
    type: 'tulang',
    category: 'apendikular',
    position: [1.8, 3.4, 0],
    description: 'Tulang pipa panjang anggota gerak atas dengan kepala bulat di sendi bahu.',
    functionText: 'Menghela beban, mengangkat barang, dan menjadi tuas kerja bagi otot bisep dan trisep.'
  },
  {
    id: 'b-forearm',
    name: 'Tulang Pengumpil & Hasta (Lengan Bawah)',
    latinName: 'Radius & Ulna',
    type: 'tulang',
    category: 'apendikular',
    position: [2.3, 1.8, 0.1],
    description: 'Dua tulang sejajar: Radius (sejajar ibu jari) dan Ulna (sejajar kelingking).',
    functionText: 'Menghasilkan gerakan rotasi membalik telapak tangan (pronasi dan supinasi) dan manipulasi benda.'
  },
  {
    id: 'b-pelvis',
    name: 'Gelang Panggul (Pelvis)',
    latinName: 'Os Coxae (Ilium, Ischium, Pubis)',
    type: 'tulang',
    category: 'apendikular',
    position: [0, 1.3, 0],
    description: 'Cincin tulang kokoh berbentuk mangkuk cekung yang menopang organ dalam perut dan pelvis.',
    functionText: 'Mendistribusikan seluruh berat tubuh bagian atas ke kedua tulang paha saat berdiri/berjalan.'
  },
  {
    id: 'b-femur',
    name: 'Tulang Paha',
    latinName: 'Femur',
    type: 'tulang',
    category: 'apendikular',
    position: [0.8, -0.6, 0.1],
    description: 'Tulang pipa terpanjang, terberat, dan terkuat di seluruh tubuh manusia.',
    functionText: 'Menopang gaya vertikal hingga lebih dari 1 ton serta menghasilkan lokomosi melangkah dan berlari.'
  },
  {
    id: 'b-patella',
    name: 'Tempurung Lutut',
    latinName: 'Patella',
    type: 'tulang',
    category: 'apendikular',
    position: [0.9, -2.1, 0.4],
    description: 'Tulang sesamoid pipih segitiga yang tertanam di dalam tendon otot kuadrisep femoris.',
    functionText: 'Melindungi sendi lutut dan meningkatkan efisiensi mekanis gaya ungkit otot paha depan.'
  },
  {
    id: 'b-tibia',
    name: 'Tulang Kering & Betis',
    latinName: 'Tibia & Fibula',
    type: 'tulang',
    category: 'apendikular',
    position: [0.9, -3.4, 0],
    description: 'Tibia adalah tulang utama penopang beban; Fibula menstabilkan pergelangan kaki.',
    functionText: 'Menopang beban tubuh dari lutut ke telapak kaki dan tempat melekatnya otot betis gastroknemius.'
  },

  // PERSENDIAN-PERSENDIAN UTAMA (JOINTS)
  {
    id: 'j-shoulder',
    name: 'Sendi Peluru Bahu',
    latinName: 'Articulatio Humeri (Glenohumeral Joint)',
    type: 'sendi',
    category: 'diartrosis',
    position: [1.6, 4.6, 0.1],
    mobility: 'Bebas 3 Poros ke Segala Arah',
    description: 'Kepala tulang humerus berbentuk bola masuk ke mangkuk sendi glenoid tulang belikat.',
    functionText: 'Memungkinkan lengan berputar, mengangkat ke atas, menyamping, dan sirkumduksi melingkar penuh.'
  },
  {
    id: 'j-elbow',
    name: 'Sendi Engsel Siku',
    latinName: 'Articulatio Cubiti (Hinge Joint)',
    type: 'sendi',
    category: 'diartrosis',
    position: [2.0, 2.6, 0],
    mobility: '1 Poros (Fleksi - Ekstensi)',
    description: 'Pertemuan antara ujung bawah humerus dengan lekukan troklear tulang hasta (ulna).',
    functionText: 'Menghasilkan gerakan menekuk (fleksi oleh bisep) dan meluruskan tangan (ekstensi oleh trisep).'
  },
  {
    id: 'j-atlas',
    name: 'Sendi Putar Leher (Atlas-Aksis)',
    latinName: 'Articulatio Atlantoaxialis (Pivot Joint)',
    type: 'sendi',
    category: 'diartrosis',
    position: [0, 5.3, 0],
    mobility: 'Rotasi 1 Poros Longitudinal',
    description: 'Prosesus odontoid (dens) tulang aksis berputar di dalam cincin tulang atlas.',
    functionText: 'Memungkinkan gerakan menggelengkan kepala ke kiri dan ke kanan secara leluasa.'
  },
  {
    id: 'j-hip',
    name: 'Sendi Peluru Panggul',
    latinName: 'Articulatio Coxae (Hip Joint)',
    type: 'sendi',
    category: 'diartrosis',
    position: [0.8, 0.9, 0.2],
    mobility: 'Bebas 3 Poros (Multiaxial)',
    description: 'Bonggol bola kepala femur masuk pas ke dalam mangkok cekung asetabulum panggul.',
    functionText: 'Menghasilkan gerakan kaki ke depan, belakang, samping, rotasi, sambil menopang bobot tubuh penuh.'
  },
  {
    id: 'j-knee',
    name: 'Sendi Engsel Lutut',
    latinName: 'Articulatio Genus (Knee Joint)',
    type: 'sendi',
    category: 'diartrosis',
    position: [0.9, -2.1, 0.1],
    mobility: '1 Poros Terarah (Fleksi - Ekstensi)',
    description: 'Sendi terbesar tubuh yang diperkuat oleh ligamen krusiatum (ACL/PCL) dan bantalan meniskus.',
    functionText: 'Menekuk dan meluruskan kaki saat berjalan, jongkok, dan melompat.'
  },
  {
    id: 'j-suture',
    name: 'Sendi Mati Sutura Tengkorak',
    latinName: 'Sutura Cranii (Sinartrosis)',
    type: 'sendi',
    category: 'sinartrosis',
    position: [0, 6.7, 0.2],
    mobility: 'Tidak Dapat Bergerak (Immovable)',
    description: 'Lekukan gerigi tulang pipih tengkorak saling mengunci rapat dengan serabut kolagen padat.',
    functionText: 'Membuat kotak kranium menjadi sangat kokoh dan tidak dapat bergeser untuk melindungi otak.'
  },
  {
    id: 'j-intervertebral',
    name: 'Sendi Kaku Bantalan Tulang Belakang',
    latinName: 'Symphysis Intervertebralis (Amfiartrosis)',
    type: 'sendi',
    category: 'amfiartrosis',
    position: [0, 2.3, -0.1],
    mobility: 'Gerak Terbatas & Peredam Kejut',
    description: 'Dihubungkan oleh cakram tulang rawan fibrosa (diskus intervertebralis) yang elastis.',
    functionText: 'Meredam getaran saat melompat dan memberikan kelenturan membungkuk atau meliuk badan.'
  }
];

export const Skeleton3DViewer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [modelSource, setModelSource] = useState<'msd' | 'local'>('msd');
  const [selectedItem, setSelectedItem] = useState<AnnotationItem>(ANATOMY_3D_ITEMS[0]);
  const [filterMode, setFilterMode] = useState<'all' | 'tulang' | 'sendi' | 'aksial' | 'apendikular'>('all');
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(true);
  const [showPins, setShowPins] = useState<boolean>(true);
  const [isCardHighlighted, setIsCardHighlighted] = useState<boolean>(false);
  const [justSelectedNotice, setJustSelectedNotice] = useState<string | null>(null);

  // References for Three.js instances to manipulate on UI events
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const pinsGroupRef = useRef<THREE.Group | null>(null);
  const selectItemByIdRef = useRef<((id: string) => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 520;

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F9F9F7');
    scene.fog = new THREE.FogExp2('#F9F9F7', 0.035);

    // CAMERA
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 14.5);
    cameraRef.current = camera;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // CONTROLS
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.target.set(0, 1.2, 0);
    controls.maxDistance = 24;
    controls.minDistance = 3;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controlsRef.current = controls;

    // LIGHTING RIG
    const ambientLight = new THREE.AmbientLight('#FFFFFF', 0.7);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#EBF2EC', '#CBD5E1', 0.6);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFFDF5', 1.4);
    keyLight.position.set(6, 12, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#93C5FD', 0.5);
    fillLight.position.set(-8, 6, -6);
    scene.add(fillLight);

    // GROUND CONTACT SHADOW PLANE
    const shadowGeo = new THREE.PlaneGeometry(12, 12);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: '#CBD5E1',
      transparent: true,
      opacity: 0.35,
      depthWrite: false
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -4.5;
    scene.add(shadowMesh);

    // MATERIALS FOR SKELETON
    const boneBoneMat = new THREE.MeshStandardMaterial({
      color: '#F4EFEB',
      roughness: 0.35,
      metalness: 0.05
    });

    const axialMat = new THREE.MeshStandardMaterial({
      color: '#6B8E73', // Sage green for axial
      roughness: 0.4,
      metalness: 0.1
    });

    const appendicularMat = new THREE.MeshStandardMaterial({
      color: '#3B5F7D', // Navy blue for appendicular
      roughness: 0.4,
      metalness: 0.1
    });

    const cartilageMat = new THREE.MeshStandardMaterial({
      color: '#A7F3D0',
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85
    });

    // ==========================================
    // PROCEDURAL 3D SKELETON ANATOMY MODEL (CLICKABLE)
    // ==========================================
    const skeletonGroup = new THREE.Group();
    const boneMeshesMap: Record<string, THREE.Mesh[]> = {};

    const createBoneMat = (baseColor = '#F4EFEB') => {
      return new THREE.MeshStandardMaterial({
        color: baseColor,
        roughness: 0.35,
        metalness: 0.05
      });
    };

    const registerBoneMesh = (boneId: string, mesh: THREE.Mesh) => {
      mesh.userData = { boneId };
      if (!boneMeshesMap[boneId]) boneMeshesMap[boneId] = [];
      boneMeshesMap[boneId].push(mesh);
    };

    const highlightBoneMeshes = (boneId: string) => {
      // Reset all meshes
      Object.values(boneMeshesMap).forEach(meshes => {
        meshes.forEach(m => {
          const mat = m.material as THREE.MeshStandardMaterial;
          if (mat && mat.emissive) {
            mat.emissive.set('#000000');
            mat.emissiveIntensity = 0;
          }
        });
      });

      // Illuminate selected bone
      const targets = boneMeshesMap[boneId];
      if (targets) {
        targets.forEach(m => {
          const mat = m.material as THREE.MeshStandardMaterial;
          if (mat && mat.emissive) {
            mat.emissive.set('#D96B5B');
            mat.emissiveIntensity = 0.7;
          }
        });
      }
    };

    // 1. SKULL (Cranium + Mandible) -> 'b-skull'
    const skullGroup = new THREE.Group();
    skullGroup.position.set(0, 6.2, 0);
    skullGroup.userData = { boneId: 'b-skull' };

    const skullMat = createBoneMat();
    const craniumMesh = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 20), skullMat);
    craniumMesh.scale.set(0.9, 1.1, 1.05);
    registerBoneMesh('b-skull', craniumMesh);
    skullGroup.add(craniumMesh);

    // Jaw / Mandible
    const jawMesh = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.35, 0.65), skullMat);
    jawMesh.position.set(0, -0.65, 0.1);
    registerBoneMesh('b-skull', jawMesh);
    skullGroup.add(jawMesh);

    // Eye sockets (subtle indentations)
    const eyeSocketGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const eyeSocketMat = new THREE.MeshBasicMaterial({ color: '#1E2C3A' });
    const eyeL = new THREE.Mesh(eyeSocketGeo, eyeSocketMat);
    eyeL.position.set(-0.25, -0.1, 0.68);
    const eyeR = new THREE.Mesh(eyeSocketGeo, eyeSocketMat);
    eyeR.position.set(0.25, -0.1, 0.68);
    skullGroup.add(eyeL, eyeR);

    skeletonGroup.add(skullGroup);

    // 2. VERTEBRAL COLUMN -> 'b-spine' & 'b-cervical'
    const spineGroup = new THREE.Group();
    const vertebraeCount = 20;
    const spineStartY = 5.3;
    const spineLength = 4.2;

    for (let i = 0; i < vertebraeCount; i++) {
      const t = i / vertebraeCount;
      const y = spineStartY - t * spineLength;
      const zOffset = Math.sin(t * Math.PI * 2) * 0.18 - 0.05;
      const boneId = i < 4 ? 'b-cervical' : 'b-spine';

      const vertMat = createBoneMat();
      const vertMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.24, 0.12, 12),
        vertMat
      );
      vertMesh.position.set(0, y, zOffset);
      registerBoneMesh(boneId, vertMesh);
      spineGroup.add(vertMesh);

      // Cartilage disc
      if (i < vertebraeCount - 1) {
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.23, 0.23, 0.05, 12),
          cartilageMat
        );
        disc.position.set(0, y - 0.09, zOffset);
        disc.userData = { boneId: 'j-intervertebral' };
        spineGroup.add(disc);
      }
    }
    skeletonGroup.add(spineGroup);

    // 3. STERNUM & RIB CAGE -> 'b-ribs'
    const ribCageGroup = new THREE.Group();
    ribCageGroup.position.set(0, 3.8, 0);
    ribCageGroup.userData = { boneId: 'b-ribs' };

    const sternumMat = createBoneMat();
    const sternumMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 1.8, 0.12),
      sternumMat
    );
    sternumMesh.position.set(0, 0, 0.85);
    registerBoneMesh('b-ribs', sternumMesh);
    ribCageGroup.add(sternumMesh);

    // Rib pairs
    const ribsMat = createBoneMat();
    for (let r = 0; r < 7; r++) {
      const ry = 0.7 - r * 0.22;
      const radiusX = 1.05 + r * 0.06;

      const leftRibCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.1, ry, 0.8),
        new THREE.Vector3(-radiusX, ry - 0.1, 0.2),
        new THREE.Vector3(-0.2, ry - 0.15, -0.2)
      );
      const leftRibMesh = new THREE.Mesh(
        new THREE.TubeGeometry(leftRibCurve, 16, 0.045, 6, false),
        ribsMat
      );
      registerBoneMesh('b-ribs', leftRibMesh);
      ribCageGroup.add(leftRibMesh);

      const rightRibCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0.1, ry, 0.8),
        new THREE.Vector3(radiusX, ry - 0.1, 0.2),
        new THREE.Vector3(0.2, ry - 0.15, -0.2)
      );
      const rightRibMesh = new THREE.Mesh(
        new THREE.TubeGeometry(rightRibCurve, 16, 0.045, 6, false),
        ribsMat
      );
      registerBoneMesh('b-ribs', rightRibMesh);
      ribCageGroup.add(rightRibMesh);
    }
    skeletonGroup.add(ribCageGroup);

    // 4. SHOULDER GIRDLE -> 'b-clavicle'
    const shoulderGroup = new THREE.Group();
    shoulderGroup.userData = { boneId: 'b-clavicle' };
    const shoulderMat = createBoneMat();

    const clavicleL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 8), shoulderMat);
    clavicleL.position.set(-0.8, 4.7, 0.55);
    clavicleL.rotation.z = Math.PI / 2.3;
    registerBoneMesh('b-clavicle', clavicleL);

    const clavicleR = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 8), shoulderMat);
    clavicleR.position.set(0.8, 4.7, 0.55);
    clavicleR.rotation.z = -Math.PI / 2.3;
    registerBoneMesh('b-clavicle', clavicleR);
    shoulderGroup.add(clavicleL, clavicleR);

    // Scapulae (back triangular plates)
    const scapulaGeo = new THREE.BufferGeometry();
    const scapulaVertices = new Float32Array([
      0, 0, 0,
      -0.6, -0.8, 0,
      -0.1, -1.0, 0
    ]);
    scapulaGeo.setAttribute('position', new THREE.BufferAttribute(scapulaVertices, 3));
    scapulaGeo.computeVertexNormals();

    const scapulaL = new THREE.Mesh(scapulaGeo, shoulderMat);
    scapulaL.position.set(-0.9, 4.7, -0.4);
    registerBoneMesh('b-clavicle', scapulaL);

    const scapulaR = new THREE.Mesh(scapulaGeo, shoulderMat);
    scapulaR.position.set(0.9, 4.7, -0.4);
    scapulaR.rotation.y = Math.PI;
    registerBoneMesh('b-clavicle', scapulaR);
    shoulderGroup.add(scapulaL, scapulaR);

    skeletonGroup.add(shoulderGroup);

    // 5. UPPER EXTREMITIES (Arms & Hands) -> 'b-humerus', 'j-elbow', 'b-forearm'
    const createArm = (isRight: boolean) => {
      const armGroup = new THREE.Group();
      const sign = isRight ? 1 : -1;
      armGroup.position.set(sign * 1.6, 4.6, 0);

      // Shoulder ball
      const shoulderBallMat = createBoneMat();
      const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), shoulderBallMat);
      registerBoneMesh('j-shoulder', shoulderBall);
      armGroup.add(shoulderBall);

      // Humerus (lengan atas)
      const humerusMat = createBoneMat();
      const humerus = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 1.8, 8), humerusMat);
      humerus.position.set(sign * 0.15, -1.0, 0);
      registerBoneMesh('b-humerus', humerus);
      armGroup.add(humerus);

      // Elbow joint
      const elbowMat = createBoneMat();
      const elbowPivot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), elbowMat);
      elbowPivot.position.set(sign * 0.3, -2.0, 0);
      registerBoneMesh('j-elbow', elbowPivot);
      armGroup.add(elbowPivot);

      // Forearm (Radius + Ulna)
      const forearmMat = createBoneMat();
      const radius = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 8), forearmMat);
      radius.position.set(sign * 0.4, -2.9, 0.08);
      registerBoneMesh('b-forearm', radius);

      const ulna = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 8), forearmMat);
      ulna.position.set(sign * 0.25, -2.9, -0.05);
      registerBoneMesh('b-forearm', ulna);
      armGroup.add(radius, ulna);

      // Hand & fingers
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.45, 0.1), forearmMat);
      hand.position.set(sign * 0.35, -3.9, 0.05);
      registerBoneMesh('b-forearm', hand);
      armGroup.add(hand);

      return armGroup;
    };
    skeletonGroup.add(createArm(false)); // Left arm
    skeletonGroup.add(createArm(true));  // Right arm

    // 6. PELVIC GIRDLE -> 'b-pelvis'
    const pelvisGroup = new THREE.Group();
    pelvisGroup.position.set(0, 1.1, 0);
    pelvisGroup.userData = { boneId: 'b-pelvis' };
    const pelvisMat = createBoneMat();

    const pelvisIliumL = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.6, 0.9, 12, 1, true, 0, Math.PI * 0.8), pelvisMat);
    pelvisIliumL.position.set(-0.6, 0.2, 0);
    pelvisIliumL.rotation.y = Math.PI * 0.2;
    registerBoneMesh('b-pelvis', pelvisIliumL);

    const pelvisIliumR = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.6, 0.9, 12, 1, true, 0, Math.PI * 0.8), pelvisMat);
    pelvisIliumR.position.set(0.6, 0.2, 0);
    pelvisIliumR.rotation.y = Math.PI * 0.8;
    registerBoneMesh('b-pelvis', pelvisIliumR);
    pelvisGroup.add(pelvisIliumL, pelvisIliumR);

    // Sacrum center back
    const sacrumMesh = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.8, 6), pelvisMat);
    sacrumMesh.position.set(0, 0.1, -0.2);
    sacrumMesh.rotation.x = Math.PI;
    registerBoneMesh('b-pelvis', sacrumMesh);
    pelvisGroup.add(sacrumMesh);

    skeletonGroup.add(pelvisGroup);

    // 7. LOWER EXTREMITIES -> 'j-hip', 'b-femur', 'b-patella', 'j-knee', 'b-tibia'
    const createLeg = (isRight: boolean) => {
      const legGroup = new THREE.Group();
      const sign = isRight ? 1 : -1;
      legGroup.position.set(sign * 0.85, 0.9, 0);

      // Hip ball joint
      const hipMat = createBoneMat();
      const hipBall = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), hipMat);
      registerBoneMesh('j-hip', hipBall);
      legGroup.add(hipBall);

      // Femur (Paha)
      const femurMat = createBoneMat();
      const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.8, 10), femurMat);
      femur.position.set(0, -1.5, 0);
      registerBoneMesh('b-femur', femur);
      legGroup.add(femur);

      // Patella (Tempurung lutut)
      const patellaMat = createBoneMat();
      const patella = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), patellaMat);
      patella.scale.set(1, 1.2, 0.6);
      patella.position.set(0, -3.0, 0.22);
      registerBoneMesh('b-patella', patella);
      legGroup.add(patella);

      // Knee Joint
      const kneeMat = createBoneMat();
      const kneeBall = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.25, 12), kneeMat);
      kneeBall.rotation.z = Math.PI / 2;
      kneeBall.position.set(0, -3.0, 0);
      registerBoneMesh('j-knee', kneeBall);
      legGroup.add(kneeBall);

      // Shin (Tibia & Fibula)
      const shinMat = createBoneMat();
      const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 2.5, 8), shinMat);
      tibia.position.set(sign * -0.05, -4.4, 0);
      registerBoneMesh('b-tibia', tibia);

      const fibula = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), shinMat);
      fibula.position.set(sign * 0.16, -4.4, -0.05);
      registerBoneMesh('b-tibia', fibula);
      legGroup.add(tibia, fibula);

      // Foot (Tarsal, Metatarsal, Toes)
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.85), shinMat);
      foot.position.set(0, -5.7, 0.28);
      registerBoneMesh('b-tibia', foot);
      legGroup.add(foot);

      return legGroup;
    };
    skeletonGroup.add(createLeg(false)); // Left leg
    skeletonGroup.add(createLeg(true));  // Right leg

    scene.add(skeletonGroup);

    // ==========================================
    // INTERACTIVE 3D ANNOTATION PINS
    // ==========================================
    const pinsGroup = new THREE.Group();
    pinsGroupRef.current = pinsGroup;

    ANATOMY_3D_ITEMS.forEach(item => {
      const pinHolder = new THREE.Group();
      pinHolder.position.set(...item.position);
      pinHolder.name = item.id;
      pinHolder.userData = { boneId: item.id };

      const isJoint = item.type === 'sendi';
      const pinColor = isJoint ? '#D96B5B' : item.category === 'aksial' ? '#4E6C54' : '#2563EB';

      // Pin core sphere
      const sphereMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshStandardMaterial({
          color: pinColor,
          roughness: 0.2,
          metalness: 0.2,
          emissive: pinColor,
          emissiveIntensity: 0.35
        })
      );
      sphereMesh.userData = { boneId: item.id };

      // Halo ring around pin
      const ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.24, 20),
        new THREE.MeshBasicMaterial({ color: pinColor, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
      );
      ringMesh.lookAt(0, 0, 1);
      ringMesh.userData = { boneId: item.id };

      pinHolder.add(sphereMesh, ringMesh);
      pinsGroup.add(pinHolder);
    });

    scene.add(pinsGroup);

    // SELECTION HANDLER CONNECTED TO EXPLANATION PANEL
    const selectItemById = (id: string) => {
      const found = ANATOMY_3D_ITEMS.find(i => i.id === id);
      if (found) {
        setSelectedItem(found);
        setIsCardHighlighted(true);
        setJustSelectedNotice(found.name);
        setTimeout(() => setIsCardHighlighted(false), 2400);
        setTimeout(() => setJustSelectedNotice(null), 3500);

        // Highlight the 3D mesh
        highlightBoneMeshes(id);

        // Glide camera target
        controls.target.set(found.position[0], found.position[1], found.position[2]);

        // Smooth scroll to the explanation panel below
        const el = document.getElementById('3d-bone-explanation-panel');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    };
    selectItemByIdRef.current = selectItemById;

    // RAYCASTING FOR INTERACTION (CLICKS ON BOTH BONES & PINS)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerDown = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      // Intersect BOTH bone meshes and pins!
      const intersects = raycaster.intersectObjects([...pinsGroup.children, ...skeletonGroup.children], true);

      if (intersects.length > 0) {
        let boneId: string | null = null;

        // Traverse up to find userData.boneId or pin name
        let curr: THREE.Object3D | null = intersects[0].object;
        while (curr && curr !== scene) {
          if (curr.userData && curr.userData.boneId) {
            boneId = curr.userData.boneId;
            break;
          }
          if (curr.parent === pinsGroup && curr.name) {
            boneId = curr.name;
            break;
          }
          curr = curr.parent;
        }

        if (boneId) {
          selectItemById(boneId);
        }
      }
    };

    const handlePointerMove = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects([...pinsGroup.children, ...skeletonGroup.children], true);

      let isHoveringInteractive = false;
      if (intersects.length > 0) {
        let curr: THREE.Object3D | null = intersects[0].object;
        while (curr && curr !== scene) {
          if ((curr.userData && curr.userData.boneId) || (curr.parent === pinsGroup && curr.name)) {
            isHoveringInteractive = true;
            break;
          }
          curr = curr.parent;
        }
      }

      renderer.domElement.style.cursor = isHoveringInteractive ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight || 520;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // ANIMATION LOOP
    let animFrameId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      controls.update();

      // Gentle pulsing of the pins to attract educational attention
      pinsGroup.children.forEach((pin, idx) => {
        const pulse = 1 + Math.sin(elapsedTime * 3 + idx * 0.5) * 0.15;
        pin.scale.set(pulse, pulse, pulse);
      });

      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(tick);
    };

    tick();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update controls autoRotate on state change
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = isAutoRotate;
    }
  }, [isAutoRotate]);

  // Update pin visibility based on filters
  useEffect(() => {
    if (!pinsGroupRef.current) return;

    pinsGroupRef.current.children.forEach(pin => {
      const item = ANATOMY_3D_ITEMS.find(i => i.id === pin.name);
      if (!item) return;

      let visible = showPins;

      if (filterMode === 'tulang' && item.type !== 'tulang') visible = false;
      if (filterMode === 'sendi' && item.type !== 'sendi') visible = false;
      if (filterMode === 'aksial' && item.category !== 'aksial') visible = false;
      if (filterMode === 'apendikular' && item.category !== 'apendikular') visible = false;

      pin.visible = visible;
    });
  }, [filterMode, showPins]);

  // Focus on specific item (connects to explanation and highlights 3D model)
  const handleSelectHotspot = (item: AnnotationItem) => {
    setSelectedItem(item);
    setIsCardHighlighted(true);
    setJustSelectedNotice(item.name);
    setTimeout(() => setIsCardHighlighted(false), 2400);
    setTimeout(() => setJustSelectedNotice(null), 3500);

    if (selectItemByIdRef.current) {
      selectItemByIdRef.current(item.id);
    } else {
      const el = document.getElementById('3d-bone-explanation-panel');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  // Camera Presets
  const setCameraPreset = (view: 'depan' | 'atas' | 'kaki' | 'bahu' | 'reset') => {
    if (!cameraRef.current || !controlsRef.current) return;
    setIsAutoRotate(false);

    if (view === 'depan') {
      cameraRef.current.position.set(0, 1.5, 14.5);
      controlsRef.current.target.set(0, 1.2, 0);
    } else if (view === 'atas') {
      cameraRef.current.position.set(0, 5.5, 5);
      controlsRef.current.target.set(0, 4.8, 0);
    } else if (view === 'bahu') {
      cameraRef.current.position.set(0, 3.8, 6.5);
      controlsRef.current.target.set(0, 3.8, 0);
    } else if (view === 'kaki') {
      cameraRef.current.position.set(0, -1.8, 8);
      controlsRef.current.target.set(0, -1.8, 0);
    } else {
      cameraRef.current.position.set(0, 1.5, 14.5);
      controlsRef.current.target.set(0, 1.2, 0);
    }
  };

  const filteredItems = ANATOMY_3D_ITEMS.filter(item => {
    if (filterMode === 'tulang') return item.type === 'tulang';
    if (filterMode === 'sendi') return item.type === 'sendi';
    if (filterMode === 'aksial') return item.category === 'aksial';
    if (filterMode === 'apendikular') return item.category === 'apendikular';
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-[#DFE3E6] overflow-hidden shadow-sm">
      {/* 3D Model Source Switcher & Header Bar */}
      <div className="p-5 border-b border-[#DFE3E6] bg-white space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EBF2EC] text-[#4E6C54] uppercase tracking-wide">
                Model Visual 3D Interaktif
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Rotasi 360° Bebas & Interaksi Titik Anatomi
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#1E2C3A] mt-0.5">
              Model 3D Rangka Tulang & Persendian Tubuh Manusia
            </h3>
          </div>

          {/* Model Source Tabs: MSD Manuals vs Local Three.js */}
          <div className="flex items-center gap-1.5 bg-[#F9F9F7] p-1.5 rounded-xl border border-[#DFE3E6]">
            <button
              type="button"
              onClick={() => setModelSource('msd')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                modelSource === 'msd'
                  ? 'bg-[#1E2C3A] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#1E2C3A] hover:bg-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>Model MSD Manuals (BioDigital)</span>
            </button>
            <button
              type="button"
              onClick={() => setModelSource('local')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                modelSource === 'local'
                  ? 'bg-[#4E6C54] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#1E2C3A] hover:bg-white'
              }`}
            >
              <Box className="w-3.5 h-3.5 text-amber-300" />
              <span>Model Edukasi IPA Lab (Three.js)</span>
            </button>
          </div>
        </div>

        {/* Secondary Sub-Controls depending on active source */}
        {modelSource === 'msd' ? (
          <div className="flex items-center justify-between bg-[#EBF2EC]/60 p-3 rounded-xl border border-[#6B8E73]/30 flex-wrap gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#1E2C3A]">
              <Sparkles className="w-4 h-4 text-[#4E6C54] flex-shrink-0" />
              <span>
                <strong>Model Medis Resmi MSD Manuals (BioDigital Human):</strong> Putar 360°, zoom, bedah/kupas lapisan (*dissect*), dan klik tulang untuk membaca label medis.
              </span>
            </div>
            <a
              href="https://www.msdmanuals.com/id/home/multimedia/3dmodel/sistem-kerangka"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4E6C54] hover:text-[#1E2C3A] underline underline-offset-2 flex-shrink-0"
            >
              Buka Halaman Asli MSD Manuals <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
            <span className="text-xs text-slate-500 font-medium">
              Filter Penanda Pin 3D Kurikulum Merdeka:
            </span>
            {/* View Mode Filters for Local Three.js */}
            <div className="flex items-center gap-1 bg-[#F9F9F7] p-1 rounded-xl border border-[#DFE3E6] flex-wrap">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  filterMode === 'all'
                    ? 'bg-[#1E2C3A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E2C3A]'
                }`}
              >
                Semua Pin
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('sendi')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  filterMode === 'sendi'
                    ? 'bg-[#D96B5B] text-white shadow-xs'
                    : 'text-rose-700 hover:bg-rose-50'
                }`}
              >
                Khusus Sendi (🔴)
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('tulang')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  filterMode === 'tulang'
                    ? 'bg-[#4E6C54] text-white shadow-xs'
                    : 'text-[#4E6C54] hover:bg-[#EBF2EC]'
                }`}
              >
                Khusus Tulang (🦴)
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('aksial')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  filterMode === 'aksial'
                    ? 'bg-[#6B8E73] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Aksial
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('apendikular')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  filterMode === 'apendikular'
                    ? 'bg-[#3B5F7D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Apendikular
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3D VIEWPORT CONTAINER */}
      {modelSource === 'msd' ? (
        /* OFFICIAL MSD MANUALS BIODIGITAL 3D SKELETAL SYSTEM IFRAME */
        <div className="relative w-full h-[580px] bg-slate-950 flex flex-col justify-center items-center">
          <iframe
            src="https://human.biodigital.com/widget/?be=2Scq&s=female&background.colors=0,0,0,1,0,0,0,1&initial.hand-hint=true&ui-fullscreen=true&ui-center=false&ui-object-tree=false&ui-dissect=true&ui-zoom=true&ui-help=true&ui-tools-display=primary&ui-info=true&uaid=3M4a0"
            title="Model 3D Sistem Kerangka Manusia - MSD Manuals & BioDigital"
            className="w-full h-full border-0"
            allow="fullscreen; xr-spatial-tracking"
            loading="lazy"
          />
          <div className="absolute bottom-3 left-4 pointer-events-none z-10">
            <span className="text-[11px] bg-black/60 text-white/90 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/20 font-medium">
              Model 3D Medis: MSD Manuals (Versi Konsumen) • Didukung BioDigital Human
            </span>
          </div>
        </div>
      ) : (
        /* THREE.JS PROCEDURAL 3D SKELETON WITH INTERACTIVE PINS */
        <div className="relative bg-[#F9F9F7] select-none">
          {/* Three.js Canvas Container */}
          <div ref={mountRef} className="w-full h-[520px] cursor-grab active:cursor-grabbing" />

          {/* Viewport Floating Quick Toolbar (Top-Left) */}
          <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
            <div className="bg-white/90 backdrop-blur-xs p-1.5 rounded-xl border border-[#DFE3E6] shadow-sm flex items-center gap-1.5 text-xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase px-2">Preset:</span>
              <button
                type="button"
                onClick={() => setCameraPreset('depan')}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Depan
              </button>
              <button
                type="button"
                onClick={() => setCameraPreset('atas')}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Kepala
              </button>
              <button
                type="button"
                onClick={() => setCameraPreset('bahu')}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Dada
              </button>
              <button
                type="button"
                onClick={() => setCameraPreset('kaki')}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Kaki
              </button>
            </div>
          </div>

          {/* Viewport Floating Controls (Top-Right) */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10 bg-white/90 backdrop-blur-xs p-1.5 rounded-xl border border-[#DFE3E6] shadow-sm">
            <button
              type="button"
              onClick={() => setIsAutoRotate(!isAutoRotate)}
              className={`p-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 ${
                isAutoRotate ? 'bg-[#EBF2EC] text-[#4E6C54]' : 'bg-slate-100 text-slate-600'
              }`}
              title={isAutoRotate ? 'Jeda Rotasi 360' : 'Mulai Rotasi 360'}
            >
              {isAutoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="text-[11px] hidden sm:inline">{isAutoRotate ? 'Jeda' : 'Putar 360°'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPins(!showPins)}
              className={`p-2 rounded-lg text-xs font-bold transition-colors ${
                showPins ? 'bg-[#1E2C3A] text-white' : 'bg-slate-100 text-slate-600'
              }`}
              title="Sembunyikan / Tampilkan Pin Titik 3D"
            >
              <MapPin className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCameraPreset('reset')}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
              title="Reset Sudut Pandang"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Viewport User Guidance Notice */}
          <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
            <span className="text-[11px] bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 font-medium shadow-2xs">
              💡 Geser layar untuk memutar 3D • Gulir mouse untuk zoom • Klik titik lingkaran untuk memeriksa keterangan
            </span>
          </div>
        </div>
      )}

      {/* Selected Item Detail Inspector Drawer */}
      <div className="p-6 bg-white border-t border-[#DFE3E6]">
        {/* Quick Item Picker Chips */}
        <div className="mb-4">
          {modelSource === 'msd' && (
            <div className="mb-3 p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900 flex items-center gap-2">
              <Globe className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <span className="font-medium">
                Eksplorasi model medis di atas, lalu <strong>klik nama tulang atau sendi di bawah ini</strong> untuk langsung melihat penjelasan fungsi & strukturnya pada panel di bawah:
              </span>
            </div>
          )}

          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Pilih Cepat Bagian Tulang & Persendian ({filteredItems.length} Titik):
            </span>
            <span className="text-[11px] text-[#4E6C54] font-semibold">
              Terpilih: {selectedItem.name}
            </span>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
            {filteredItems.map(item => {
              const isActive = selectedItem.id === item.id;
              const isJoint = item.type === 'sendi';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectHotspot(item)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#1E2C3A] text-white border-[#1E2C3A] shadow-xs'
                      : isJoint
                      ? 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
                      : 'bg-[#F9F9F7] text-slate-700 border-[#DFE3E6] hover:bg-slate-100'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isJoint ? 'bg-[#D96B5B]' : 'bg-[#4E6C54]'}`} />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Item Full Comprehensive Info Card with ID and Connection Highlighting */}
        <div
          id="3d-bone-explanation-panel"
          className={`p-5 rounded-xl border transition-all duration-300 ${
            isCardHighlighted
              ? 'bg-amber-50/70 border-[#D96B5B] ring-4 ring-[#D96B5B]/30 shadow-md'
              : 'bg-[#F9F9F7] border-[#DFE3E6]'
          }`}
        >
          {/* Live Connection Banner when a bone/joint is clicked in 3D */}
          {isCardHighlighted && (
            <div className="mb-3 px-3 py-1.5 rounded-lg bg-[#D96B5B] text-white text-xs font-bold flex items-center justify-between shadow-2xs">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                Tulang/Sendi Terpilih dari Klik Model 3D! Penjelasan terhubung di bawah:
              </span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono">Terkoneksi Langsung</span>
            </div>
          )}

          <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  selectedItem.type === 'sendi'
                    ? 'bg-rose-100 text-rose-900'
                    : 'bg-[#EBF2EC] text-[#4E6C54]'
                }`}>
                  {selectedItem.type === 'sendi' ? 'Persendian (Artikulasi)' : 'Bagian Tulang Rangka'}
                </span>
                <span className="text-xs font-mono font-medium text-slate-500">
                  {selectedItem.latinName}
                </span>
              </div>
              <h4 className="text-xl font-bold text-[#1E2C3A]">
                {selectedItem.name}
              </h4>
            </div>

            {selectedItem.mobility && (
              <div className="text-right bg-white px-3 py-1.5 rounded-lg border border-[#DFE3E6]">
                <span className="text-[10px] text-slate-400 block font-semibold">Tipe Mobilitas</span>
                <span className="text-xs font-bold text-[#D96B5B]">
                  {selectedItem.mobility}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed mt-4">
            <div className="bg-white p-3.5 rounded-xl border border-[#DFE3E6]">
              <strong className="text-slate-900 block font-bold mb-1 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#6B8E73]" />
                Deskripsi Anatomi & Struktur:
              </strong>
              <p className="text-slate-700">{selectedItem.description}</p>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-[#DFE3E6]">
              <strong className="text-[#4E6C54] block font-bold mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6C54]" />
                Fungsi Mekanis & Fisiologis:
              </strong>
              <p className="text-slate-700">{selectedItem.functionText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
