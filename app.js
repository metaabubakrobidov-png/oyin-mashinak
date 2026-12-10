function startCosmos() {
  const loading = document.getElementById("loading");

  try {
    const THREE = window.THREE;

    if (!THREE) {
      throw new Error("Three.js yuklanmadi. Internet aloqasini tekshiring.");
    }

    const OrbitControls = THREE.OrbitControls;

    if (!OrbitControls) {
      throw new Error("OrbitControls yuklanmadi. Sahifani qayta oching.");
    }

    const container = document.getElementById("space");

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050711);
    scene.fog = new THREE.FogExp2(0x050711, 0.0007);

    // CAMERA
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      3000
    );

    camera.position.set(0, 75, 155);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    container.appendChild(renderer.domElement);

    // CONTROLS
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 12;
    controls.maxDistance = 500;
    controls.maxPolarAngle = Math.PI * 0.92;

    // LIGHTS
    const ambientLight = new THREE.AmbientLight(0x536080, 0.65);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xffffff, 2.8, 1000);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // STAR FIELD
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 7000; i++) {
      const radius = 400 + Math.random() * 900;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      starPositions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    }

    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.1,
      sizeAttenuation: true
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // SUN
    const sunGeometry = new THREE.SphereGeometry(5.5, 48, 48);

    const sunMaterial = new THREE.MeshBasicMaterial({
      color: 0xffbd43
    });

    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);

    const sunGlow = new THREE.PointLight(0xffa52e, 1.4, 80);
    sunGlow.position.set(0, 0, 0);
    scene.add(sunGlow);

    // SUN GLOW
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 128;
    glowCanvas.height = 128;

    const glowContext = glowCanvas.getContext("2d");
    const gradient = glowContext.createRadialGradient(64, 64, 5, 64, 64, 64);

    gradient.addColorStop(0, "rgba(255,190,65,0.8)");
    gradient.addColorStop(0.3, "rgba(255,145,35,0.3)");
    gradient.addColorStop(1, "rgba(255,120,20,0)");

    glowContext.fillStyle = gradient;
    glowContext.fillRect(0, 0, 128, 128);

    const glowTexture = new THREE.CanvasTexture(glowCanvas);

    const sunGlowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );

    sunGlowSprite.scale.set(25, 25, 1);
    scene.add(sunGlowSprite);

    // PLANET DATA
    const planetData = [
      {
        name: "Merkuriy",
        color: 0x9b948b,
        size: 0.75,
        distance: 10,
        speed: 0.047,
        diameter: "4 879 km",
        period: "88 kun",
        velocity: "47.4 km/s",
        moons: "0",
        description: "Quyoshga eng yaqin va Quyosh tizimidagi eng kichik sayyora."
      },
      {
        name: "Venera",
        color: 0xe7b879,
        size: 1.25,
        distance: 15,
        speed: 0.035,
        diameter: "12 104 km",
        period: "225 kun",
        velocity: "35 km/s",
        moons: "0",
        description: "Qalin atmosferaga ega, Quyosh tizimidagi eng issiq sayyora."
      },
      {
        name: "Yer",
        color: 0x287bd8,
        size: 1.35,
        distance: 21,
        speed: 0.029,
        diameter: "12 742 km",
        period: "365 kun",
        velocity: "29.8 km/s",
        moons: "1",
        description: "Biz yashaydigan sayyora. Hozircha hayot mavjudligi ma’lum bo‘lgan yagona dunyo."
      },
      {
        name: "Mars",
        color: 0xc85b3c,
        size: 1.05,
        distance: 28,
        speed: 0.024,
        diameter: "6 779 km",
        period: "687 kun",
        velocity: "24.1 km/s",
        moons: "2",
        description: "Qizil sayyora. Unda ulkan vulqonlar va qadimgi daryo izlari mavjud."
      },
      {
        name: "Yupiter",
        color: 0xd5a879,
        size: 3.7,
        distance: 43,
        speed: 0.013,
        diameter: "139 820 km",
        period: "11.86 yil",
        velocity: "13.1 km/s",
        moons: "95+",
        description: "Quyosh tizimidagi eng katta sayyora. Unda ulkan qizil bo‘ron mavjud."
      },
      {
        name: "Saturn",
        color: 0xd8c18b,
        size: 3.1,
        distance: 61,
        speed: 0.009,
        diameter: "116 460 km",
        period: "29.4 yil",
        velocity: "9.7 km/s",
        moons: "140+",
        description: "Ajoyib muz va chang halqalari bilan mashhur gaz giganti."
      },
      {
        name: "Uran",
        color: 0x80d6db,
        size: 2.2,
        distance: 78,
        speed: 0.006,
        diameter: "50 724 km",
        period: "84 yil",
        velocity: "6.8 km/s",
        moons: "28",
        description: "Muz giganti. Uning aylanish o‘qi juda katta burchakka egilgan."
      },
      {
        name: "Neptun",
        color: 0x416be2,
        size: 2.15,
        distance: 95,
        speed: 0.004,
        diameter: "49 244 km",
        period: "165 yil",
        velocity: "5.4 km/s",
        moons: "16",
        description: "Quyoshdan eng uzoqdagi asosiy sayyora. Kuchli shamollari bilan tanilgan."
      }
    ];

    const planets = [];
    const orbitLines = [];
    const labels = [];

    // TEXT LABEL
    function createLabel(text) {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 64;

      const ctx = canvas.getContext("2d");
      ctx.font = "bold 27px Arial";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.shadowColor = "#6a8cff";
      ctx.shadowBlur = 12;
      ctx.fillText(text, 128, 42);

      const texture = new THREE.CanvasTexture(canvas);

      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          depthWrite: false
        })
      );

      sprite.scale.set(10, 2.5, 1);
      return sprite;
    }

    // ORBIT LINE
    function createOrbit(distance) {
      const points = [];

      for (let i = 0; i <= 180; i++) {
        const angle = (i / 180) * Math.PI * 2;

        points.push(
          new THREE.Vector3(
            Math.cos(angle) * distance,
            0,
            Math.sin(angle) * distance
          )
        );
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points);

      const material = new THREE.LineBasicMaterial({
        color: 0x445276,
        transparent: true,
        opacity: 0.38
      });

      const line = new THREE.Line(geometry, material);
      scene.add(line);
      orbitLines.push(line);
    }

    // CREATE PLANETS
    planetData.forEach((data, index) => {
      createOrbit(data.distance);

      const geometry = new THREE.SphereGeometry(data.size, 40, 40);

      const material = new THREE.MeshStandardMaterial({
        color: data.color,
        roughness: 0.9,
        metalness: 0.02
      });

      const mesh = new THREE.Mesh(geometry, material);

      const angle = Math.random() * Math.PI * 2;

      mesh.position.set(
        Math.cos(angle) * data.distance,
        0,
        Math.sin(angle) * data.distance
      );

      scene.add(mesh);

      // PLANET GROUP
      const group = new THREE.Group();
      scene.add(group);
      group.add(mesh);

      // SATURN RINGS
      if (data.name === "Saturn") {
        const ringGeometry = new THREE.RingGeometry(
          data.size * 1.35,
          data.size * 2.1,
          80
        );

        const ringMaterial = new THREE.MeshBasicMaterial({
          color: 0xd9c69a,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75
        });

        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.PI / 2.35;
        mesh.add(ring);
      }

      // EARTH MOON
      if (data.name === "Yer") {
        const moonGeometry = new THREE.SphereGeometry(0.35, 20, 20);

        const moonMaterial = new THREE.MeshStandardMaterial({
          color: 0xd1d1d1,
          roughness: 1
        });

        const moon = new THREE.Mesh(moonGeometry, moonMaterial);
        moon.position.set(2.8, 0, 0);
        mesh.add(moon);

        mesh.userData.moon = moon;
      }

      const label = createLabel(data.name);
      label.position.set(mesh.position.x, data.size + 2.5, mesh.position.z);
      scene.add(label);

      const planet = {
        data,
        mesh,
        group,
        label,
        angle,
        index
      };

      planets.push(planet);
      labels.push(label);
    });

    // ASTEROID BELT
    const asteroidGroup = new THREE.Group();

    const asteroidGeometry = new THREE.DodecahedronGeometry(0.22, 0);
    const asteroidMaterial = new THREE.MeshStandardMaterial({
      color: 0x8c8274,
      roughness: 1
    });

    for (let i = 0; i < 1100; i++) {
      const asteroid = new THREE.Mesh(
        asteroidGeometry,
        asteroidMaterial
      );

      const angle = Math.random() * Math.PI * 2;
      const radius = 34 + Math.random() * 4;

      asteroid.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 1.5,
        Math.sin(angle) * radius
      );

      const scale = 0.35 + Math.random() * 1.4;
      asteroid.scale.setScalar(scale);

      asteroid.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      asteroidGroup.add(asteroid);
    }

    scene.add(asteroidGroup);

    // DWARF PLANETS
    const dwarfData = [
      { name: "Pluton", distance: 110, color: 0xc8a68a, size: 0.65 },
      { name: "Ceres", distance: 37, color: 0x99918a, size: 0.45 },
      { name: "Eris", distance: 120, color: 0xd5d5d5, size: 0.6 },
      { name: "Makemake", distance: 115, color: 0xb76b50, size: 0.55 }
    ];

    const dwarfPlanets = [];

    dwarfData.forEach((data) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(data.size, 24, 24),
        new THREE.MeshStandardMaterial({ color: data.color })
      );

      const angle = Math.random() * Math.PI * 2;

      mesh.position.set(
        Math.cos(angle) * data.distance,
        0,
        Math.sin(angle) * data.distance
      );

      scene.add(mesh);

      dwarfPlanets.push({
        mesh,
        angle,
        data
      });
    });

    // COMET
    const comet = new THREE.Group();

    const cometHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xc9f5ff })
    );

    comet.add(cometHead);

    const tailGeometry = new THREE.BufferGeometry();
    const tailPositions = new Float32Array([
      0, 0, 0,
      -3, 0.4, 0,
      -6, 0.8, 0,
      -9, 1.2, 0
    ]);

    tailGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(tailPositions, 3)
    );

    const tail = new THREE.Line(
      tailGeometry,
      new THREE.LineBasicMaterial({
        color: 0x6bdcff,
        transparent: true,
        opacity: 0.6
      })
    );

    comet.add(tail);
    scene.add(comet);

    // SELECTED OBJECT
    let selectedObject = {
      name: "Quyosh",
      mesh: sun,
      data: {
        name: "Quyosh",
        description: "Quyosh tizimining markazidagi yulduz. U o‘zidan yorug‘lik va issiqlik tarqatadi.",
        diameter: "1 392 700 km",
        period: "Taxminan 225–250 mln yil (Galaktika atrofida)",
        velocity: "220 km/s (Galaktika atrofida)",
        moons: "8 ta sayyora",
        type: "Yulduz"
      }
    };

    function updateInfo(object) {
      selectedObject = object;

      const data = object.data;

      document.getElementById("objectName").textContent = data.name;
      document.getElementById("objectDescription").textContent = data.description;
      document.getElementById("objectType").textContent = data.type || "Sayyora";
      document.getElementById("objectDiameter").textContent = data.diameter || "Noma’lum";
      document.getElementById("objectDistance").textContent =
        data.distance ? data.distance + " mln km (taxminan)" : "Markaz";
      document.getElementById("objectPeriod").textContent = data.period || "Noma’lum";
      document.getElementById("objectVelocity").textContent = data.velocity || "Noma’lum";
      document.getElementById("objectMoons").textContent = data.moons || "Noma’lum";

      document.getElementById("objectSymbol").textContent =
        data.name === "Quyosh" ? "☀" : "✦";

      document.querySelectorAll(".planet-item").forEach((item) => {
        item.classList.toggle(
          "selected",
          item.dataset.name === data.name
        );
      });
    }

    // PLANET LIST
    const planetList = document.getElementById("planetList");

    planetData.forEach((data) => {
      const button = document.createElement("button");
      button.className = "planet-item";
      button.dataset.name = data.name;

      button.innerHTML = `
        <span class="planet-dot" style="background:#${data.color.toString(16).padStart(6, "0")}"></span>
        <span>${data.name}</span>
      `;

      button.addEventListener("click", () => {
        const planet = planets.find((p) => p.data.name === data.name);
        if (planet) {
          updateInfo({
            name: data.name,
            mesh: planet.mesh,
            data: {
              ...data,
              type: "Sayyora",
              distance: Math.round(data.distance * 5.79)
            }
          });
          focusObject(planet.mesh);
        }
      });

      planetList.appendChild(button);
    });

    // CAMERA FOCUS
    function focusObject(object) {
      const target = object.getWorldPosition(new THREE.Vector3());

      const direction = new THREE.Vector3()
        .subVectors(camera.position, controls.target)
        .normalize();

      const distance = Math.max(12, object.geometry?.parameters?.radius * 5 || 16);

      const destination = target.clone().add(
        direction.multiplyScalar(distance)
      );

      camera.position.copy(destination);
      controls.target.copy(target);
      controls.update();
    }

    document.getElementById("focusBtn").addEventListener("click", () => {
      if (selectedObject && selectedObject.mesh) {
        focusObject(selectedObject.mesh);
      }
    });

    // SEARCH
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    const searchableObjects = [
      ...planets.map((planet) => ({
        name: planet.data.name,
        mesh: planet.mesh,
        data: { ...planet.data, type: "Sayyora" }
      })),
      ...dwarfPlanets.map((planet) => ({
        name: planet.data.name,
        mesh: planet.mesh,
        data: {
          name: planet.data.name,
          type: "Mittisayyora",
          description: "Quyosh atrofida aylanuvchi mitti sayyora.",
          diameter: "Turlicha",
          period: "Turlicha",
          velocity: "Turlicha",
          moons: "Turlicha"
        }
      }))
    ];

    searchInput.addEventListener("input", () => {
      const value = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = "";

      if (!value) return;

      const matches = searchableObjects.filter((object) =>
        object.name.toLowerCase().includes(value)
      );

      matches.forEach((object) => {
        const button = document.createElement("button");
        button.className = "search-result";
        button.textContent = "✦ " + object.name;

        button.addEventListener("click", () => {
          updateInfo(object);
          focusObject(object.mesh);
          searchResults.innerHTML = "";
          searchInput.value = object.name;
        });

        searchResults.appendChild(button);
      });

      if (matches.length === 0) {
        const empty = document.createElement("div");
        empty.className = "search-result";
        empty.textContent = "Hech narsa topilmadi.";
        searchResults.appendChild(empty);
      }
    });

    // PLAY / PAUSE
    let playing = true;
    let simulationSpeed = 1;

    document.getElementById("playBtn").addEventListener("click", (event) => {
      playing = !playing;
      event.currentTarget.textContent = playing ? "Ⅱ To‘xtatish" : "▶ Davom ettirish";
    });

    // SPEED
    const speedRange = document.getElementById("speedRange");

    speedRange.addEventListener("input", () => {
      simulationSpeed = Number(speedRange.value);
      document.getElementById("speedValue").textContent =
        simulationSpeed.toFixed(1) + "x";
    });

    // ORBITS
    let orbitsVisible = true;

    document.getElementById("orbitBtn").addEventListener("click", (event) => {
      orbitsVisible = !orbitsVisible;
      orbitLines.forEach((line) => line.visible = orbitsVisible);
      event.currentTarget.classList.toggle("active", orbitsVisible);
      event.currentTarget.textContent =
        orbitsVisible ? "Orbitalar: ON" : "Orbitalar: OFF";
    });

    // LABELS
    let labelsVisible = true;

    document.getElementById("labelsBtn").addEventListener("click", (event) => {
      labelsVisible = !labelsVisible;
      labels.forEach((label) => label.visible = labelsVisible);
      event.currentTarget.classList.toggle("active", labelsVisible);
      event.currentTarget.textContent =
        labelsVisible ? "Nomlar: ON" : "Nomlar: OFF";
    });

    // CAMERA RESET
    document.getElementById("resetCamera").addEventListener("click", () => {
      camera.position.set(0, 75, 155);
      controls.target.set(0, 0, 0);
      controls.update();
    });

    // ZOOM
    document.getElementById("zoomInBtn").addEventListener("click", () => {
      camera.position.multiplyScalar(0.8);
      controls.update();
    });

    document.getElementById("zoomOutBtn").addEventListener("click", () => {
      camera.position.multiplyScalar(1.2);
      controls.update();
    });

    // CLICK TO SELECT
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    renderer.domElement.addEventListener("click", (event) => {
      const rect = renderer.domElement.getBoundingClientRect();

      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      const objects = [sun, ...planets.map((planet) => planet.mesh), ...dwarfPlanets.map((p) => p.mesh)];
      const hits = raycaster.intersectObjects(objects);

      if (hits.length > 0) {
        const clicked = hits[0].object;

        if (clicked === sun) {
          updateInfo({
            name: "Quyosh",
            mesh: sun,
            data: {
              name: "Quyosh",
              type: "Yulduz",
              description: "Quyosh tizimining markazidagi yulduz. U o‘zidan yorug‘lik va issiqlik tarqatadi.",
              diameter: "1 392 700 km",
              period: "Taxminan 225–250 mln yil (Galaktika atrofida)",
              velocity: "220 km/s (Galaktika atrofida)",
              moons: "8 ta sayyora"
            }
          });
        } else {
          const planet = planets.find((p) => p.mesh === clicked);

          if (planet) {
            updateInfo({
              name: planet.data.name,
              mesh: planet.mesh,
              data: { ...planet.data, type: "Sayyora" }
            });
          } else {
            const dwarf = dwarfPlanets.find((p) => p.mesh === clicked);

            if (dwarf) {
              updateInfo({
                name: dwarf.data.name,
                mesh: dwarf.mesh,
                data: {
                  name: dwarf.data.name,
                  type: "Mittisayyora",
                  description: "Quyosh atrofida aylanuvchi mitti sayyora.",
                  diameter: "Turlicha",
                  period: "Turlicha",
                  velocity: "Turlicha",
                  moons: "Turlicha"
                }
              });
            }
          }
        }
      }
    });

    // FIRST SELECTION
    updateInfo(selectedObject);

    // ANIMATION
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);

      if (playing) {
        sun.rotation.y += delta * 0.12 * simulationSpeed;

        planets.forEach((planet) => {
          planet.angle += planet.data.speed * delta * 10 * simulationSpeed;

          const distance = planet.data.distance;

          planet.mesh.position.x = Math.cos(planet.angle) * distance;
          planet.mesh.position.z = Math.sin(planet.angle) * distance;

          planet.mesh.rotation.y += delta * 0.35 * simulationSpeed;

          planet.label.position.set(
            planet.mesh.position.x,
            planet.data.size + 2.5,
            planet.mesh.position.z
          );

          if (planet.data.name === "Yer" && planet.mesh.userData.moon) {
            planet.mesh.userData.moon.rotation.y += delta * 0.7 * simulationSpeed;
          }
        });

        dwarfPlanets.forEach((planet) => {
          planet.angle += delta * 0.002 * simulationSpeed;

          planet.mesh.position.x =
            Math.cos(planet.angle) * planet.data.distance;

          planet.mesh.position.z =
            Math.sin(planet.angle) * planet.data.distance;

          planet.mesh.rotation.y += delta * 0.1 * simulationSpeed;
        });

        asteroidGroup.rotation.y += delta * 0.018 * simulationSpeed;

        comet.position.set(
          Math.cos(clock.elapsedTime * 0.12) * 115,
          Math.sin(clock.elapsedTime * 0.2) * 12,
          Math.sin(clock.elapsedTime * 0.12) * 115
        );

        comet.rotation.y = clock.elapsedTime * 0.12;
      }

      stars.rotation.y += delta * 0.001;
      controls.update();
      renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE
    window.addEventListener("resize", () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    // LOADING COMPLETE
    loading.classList.add("hidden");

  } catch (error) {
    console.error("COSMOS ERROR:", error);

    loading.innerHTML = `
      <div style="font-size:45px">⚠</div>
      <h2>KOINOTNI YUKLASHDA XATOLIK</h2>
      <p style="max-width:420px;text-align:center;line-height:1.7">
        ${error.message}
      </p>
      <p>Internet aloqasini tekshiring va sahifani qayta yuklang.</p>
    `;
  }
}

startCosmos();