// Integración de Three.js en el hero de Arkon Digital
class Hero3D {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.mesh = null;
        this.animationId = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetX = 0;
        this.targetY = 0;
        
        this.init();
    }
    
    init() {
        // Verificar si Three.js está disponible
        if (typeof THREE === 'undefined') {
            console.log('Three.js no está cargado. Cargando...');
            this.loadThreeJS();
            return;
        }
        
        this.setupScene();
        this.createObject();
        this.setupLighting();
        this.setupAnimation();
        this.setupInteractions();
    }
    
    loadThreeJS() {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        script.onload = () => {
            console.log('Three.js cargado correctamente');
            this.init();
        };
        document.head.appendChild(script);
    }
    
    setupScene() {
        const container = document.getElementById('hero-3d');
        if (!container) return;
        
        // Configurar escena
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ 
            alpha: true, 
            antialias: true 
        });
        
        // Configurar renderer
        this.renderer.setSize(container.offsetWidth, container.offsetHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setClearColor(0x000000, 0);
        
        // Limpiar contenido anterior y agregar canvas
        container.innerHTML = '';
        container.appendChild(this.renderer.domElement);
        
        // Posicionar cámara
        this.camera.position.z = 3;
    }
    
    createObject() {
        // Opción 1: Esfera con material iridiscente
        const geometry = new THREE.SphereGeometry(1, 64, 64);
        
        // Crear material personalizado
        const material = new THREE.MeshPhongMaterial({
            color: 0x4ecdc4,
            shininess: 100,
            transparent: true,
            opacity: 0.8,
            emissive: 0x001122,
            emissiveIntensity: 0.2
        });
        
        this.mesh = new THREE.Mesh(geometry, material);
        this.scene.add(this.mesh);
        
        // Opción 2: Cubo con textura (descomenta para usar)
        /*
        const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        const cubeMaterial = new THREE.MeshPhongMaterial({
            color: 0xff6b6b,
            transparent: true,
            opacity: 0.7
        });
        this.mesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
        this.scene.add(this.mesh);
        */
        
        // Opción 3: Toro (descomenta para usar)
        /*
        const torusGeometry = new THREE.TorusGeometry(1, 0.3, 16, 100);
        const torusMaterial = new THREE.MeshPhongMaterial({
            color: 0x96ceb4,
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });
        this.mesh = new THREE.Mesh(torusGeometry, torusMaterial);
        this.scene.add(this.mesh);
        */
    }
    
    setupLighting() {
        // Luz ambiental
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Luz direccional principal
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
        
        // Luz puntual para efectos
        const pointLight = new THREE.PointLight(0x4ecdc4, 0.5, 10);
        pointLight.position.set(-3, 3, 3);
        this.scene.add(pointLight);
    }
    
    setupAnimation() {
        const animate = () => {
            this.animationId = requestAnimationFrame(animate);
            
            if (this.mesh) {
                // Rotación automática
                this.mesh.rotation.x += 0.005;
                this.mesh.rotation.y += 0.01;
                
                // Efecto de parallax con mouse
                this.targetX += (this.mouseX - this.targetX) * 0.1;
                this.targetY += (this.mouseY - this.targetY) * 0.1;
                
                this.mesh.position.x = this.targetX * 0.5;
                this.mesh.position.y = this.targetY * 0.5;
                
                // Efecto de pulso
                const time = Date.now() * 0.001;
                this.mesh.scale.setScalar(1 + Math.sin(time) * 0.05);
            }
            
            this.renderer.render(this.scene, this.camera);
        };
        
        animate();
    }
    
    setupInteractions() {
        // Interacción con mouse
        document.addEventListener('mousemove', (event) => {
            this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = (event.clientY / window.innerHeight) * 2 - 1;
        });
        
        // Interacción con scroll (opcional)
        window.addEventListener('scroll', () => {
            if (this.mesh) {
                const scrollY = window.scrollY;
                this.mesh.rotation.y = scrollY * 0.01;
            }
        });
        
        // Resize handler
        window.addEventListener('resize', () => {
            const container = document.getElementById('hero-3d');
            if (container && this.camera && this.renderer) {
                const width = container.offsetWidth;
                const height = container.offsetHeight;
                
                this.camera.aspect = width / height;
                this.camera.updateProjectionMatrix();
                this.renderer.setSize(width, height);
            }
        });
    }
    
    // Método para cambiar el objeto 3D
    changeObject(type) {
        if (!this.mesh) return;
        
        this.scene.remove(this.mesh);
        
        let geometry, material;
        
        switch(type) {
            case 'sphere':
                geometry = new THREE.SphereGeometry(1, 64, 64);
                material = new THREE.MeshPhongMaterial({
                    color: 0x4ecdc4,
                    shininess: 100,
                    transparent: true,
                    opacity: 0.8
                });
                break;
                
            case 'cube':
                geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
                material = new THREE.MeshPhongMaterial({
                    color: 0xff6b6b,
                    transparent: true,
                    opacity: 0.7
                });
                break;
                
            case 'torus':
                geometry = new THREE.TorusGeometry(1, 0.3, 16, 100);
                material = new THREE.MeshPhongMaterial({
                    color: 0x96ceb4,
                    wireframe: true,
                    transparent: true,
                    opacity: 0.6
                });
                break;
        }
        
        this.mesh = new THREE.Mesh(geometry, material);
        this.scene.add(this.mesh);
    }
    
    // Limpiar recursos
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Solo inicializar si Three.js está disponible
    if (typeof THREE !== 'undefined') {
        window.hero3D = new Hero3D();
    } else {
        // Cargar Three.js y luego inicializar
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        script.onload = () => {
            window.hero3D = new Hero3D();
        };
        document.head.appendChild(script);
    }
});

// Exportar para uso global
window.Hero3D = Hero3D;
