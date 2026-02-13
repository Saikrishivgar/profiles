
    
    
    // Toggle expand/collapse of the "more skills" panel
    (function() {
      const toggle = document.getElementById('toggle-skills');
      const more = document.getElementById('more-skills');
      const pauseBtn = document.getElementById('pause-marquee');
      const marquee = document.getElementById('marquee');
      const marqueeOverlay = document.getElementById('marquee-overlay');

      let expanded = false;
      let paused = false;

      toggle.addEventListener('click', () => {
        expanded = !expanded;
        more.style.display = expanded ? 'block' : 'none';
        toggle.textContent = expanded ? 'Hide' : 'View All';
        // scroll to reveal on small screens
        if (expanded) more.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });

      // Pause / resume marquee
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        if (paused) {
          marquee.style.animationPlayState = 'paused';
          pauseBtn.textContent = 'Resume';
          pauseBtn.setAttribute('aria-pressed', 'true');
        } else {
          marquee.style.animationPlayState = 'running';
          pauseBtn.textContent = 'Pause';
          pauseBtn.setAttribute('aria-pressed', 'false');
        }
      });

      // Also pause marquee while hovering over the static panel to help reading
      marqueeOverlay.addEventListener('mouseenter', () => {
        marquee.style.animationPlayState = 'paused';
      });
      marqueeOverlay.addEventListener('mouseleave', () => {
        if (!paused) marquee.style.animationPlayState = 'running';
      });

      // ensure marquee duplicates content width if needed (defensive)
      // if the marquee content isn't long enough, duplicate it to ensure continuous scroll
      (function ensureDuplicate() {
        try {
          const el = marquee;
          const childrenWidth = Array.from(el.children).reduce((s, c) => s + c.offsetWidth + parseFloat(getComputedStyle(c).marginRight || 0), 0);
          if (childrenWidth < el.parentElement.offsetWidth * 2) {
            // append a clone of current children once (keeps animation seamless)
            const clone = el.innerHTML;
            el.insertAdjacentHTML('beforeend', clone);
          }
        } catch(e){}
      })();
    })();
    // show hero chat after initial hero animation
window.addEventListener('load', () => {
  // small delay so the hero text pre-anim finishes
  setTimeout(() => {
    const hero = document.getElementById('hero-chat');
    if (hero) hero.classList.add('enter');
  }, 60);
});
 // --- 1. PRELOADER ANIMATION ---
        const tl = gsap.timeline();
        
        tl.to(".loader-progress", {
            width: "100%",
            duration: 0.5,
            ease: "power2.inOut"
        })
        .to(".loader-bar", {
            opacity: 0,
            duration: 0.5
        })
        .to("#preloader", {
            height: "0%",
            duration: 0.5,
            ease: "expo.inOut"
        })
        .from(".reveal-text", {
            y: 50,
            opacity: 0,
            stagger: 0.1,
            duration: 1,
            ease: "power4.out"
        }, "-=0.5");

        // --- 2. CUSTOM CURSOR LOGIC ---
        const cursor = document.getElementById('cursor');
        const hoverTriggers = document.querySelectorAll('.hover-trigger');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        hoverTriggers.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
            });
            link.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
            });
        });

        // --- 3. THREE.JS PARTICLE TUNNEL ---
        const scene = new THREE.Scene();
        // Fog for depth
        scene.fog = new THREE.FogExp2(0x000000, 0.002);
        
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.getElementById('webgl-container').appendChild(renderer.domElement);

// Create Starfield / Tunnel
// Initialize particle geometry and positions safely
const geometry = new THREE.BufferGeometry();
const particlesCount = 3000;
const posArray = new Float32Array(particlesCount * 3);

// Fill positions using index arithmetic (one iteration per particle)
for (let i = 0; i < particlesCount; i++) {
    const stride = i * 3;
    posArray[stride]     = (Math.random() - 0.5) * 50;  // X
    posArray[stride + 1] = (Math.random() - 0.5) * 50;  // Y
    posArray[stride + 2] = -Math.random() * 100;        // Z depth (negatives so particles sit in front)
}

geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
// Material with Cyber colors
        const material = new THREE.PointsMaterial({
            size: 0.1,
            color: 0x00ff9d,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        const particlesMesh = new THREE.Points(geometry, material);
        scene.add(particlesMesh);

        camera.position.z = 5;

        // Interaction Variables
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (event) => {
            mouseX = event.clientX / window.innerWidth - 0.5;
            mouseY = event.clientY / window.innerHeight - 0.5;
        });

        // Animate Loop
        const clock = new THREE.Clock();

        function animate() {
            const elapsedTime = clock.getElapsedTime();

            // Rotate entire tunnel slightly
            particlesMesh.rotation.y = mouseY * 0.5;
            particlesMesh.rotation.x = mouseX * 0.5;

            // Move through the tunnel
            particlesMesh.position.z = (elapsedTime * 2) % 20;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }

        animate();

        // Responsive resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // --- 4. GSAP SCROLL ANIMATIONS ---
        gsap.registerPlugin(ScrollTrigger);

        // Animate Project Cards on Scroll
        gsap.utils.toArray('.project-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom-=100",
                    toggleActions: "play none none reverse"
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1
            });
        });

        // Infinite Marquee Animation
        gsap.to(".animate-marquee", {
            xPercent: -50,
            ease: "none",
            duration: 20,
            repeat: -1
        });
        function copyEmail() {
            const email = "saikrishivgars.aiml2024@citchennai.net";
            navigator.clipboard.writeText(email).then(() => {
                alert("Email copied: " + email);
    });
}
