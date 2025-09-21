// Cargar modelos 3D personalizados en Three.js
class CustomModelLoader {
    constructor(scene) {
        this.scene = scene;
        this.loader = new THREE.GLTFLoader();
        this.models = {};
    }
    
    // Cargar un modelo personalizado
    loadModel(name, path, position = [0, 0, 0], scale = [1, 1, 1], rotation = [0, 0, 0]) {
        return new Promise((resolve, reject) => {
            this.loader.load(
                path,
                (gltf) => {
                    const model = gltf.scene;
                    
                    // Aplicar transformaciones
                    model.position.set(...position);
                    model.scale.set(...scale);
                    model.rotation.set(...rotation);
                    
                    // Agregar a la escena
                    this.scene.add(model);
                    this.models[name] = model;
                    
                    console.log(`Modelo ${name} cargado exitosamente`);
                    resolve(model);
                },
                (progress) => {
                    console.log(`Cargando ${name}: ${(progress.loaded / progress.total * 100)}%`);
                },
                (error) => {
                    console.error(`Error cargando ${name}:`, error);
                    reject(error);
                }
            );
        });
    }
    
    // Cargar múltiples modelos
    async loadMultipleModels(modelConfigs) {
        const promises = modelConfigs.map(config => 
            this.loadModel(config.name, config.path, config.position, config.scale, config.rotation)
        );
        
        try {
            await Promise.all(promises);
            console.log('Todos los modelos cargados exitosamente');
        } catch (error) {
            console.error('Error cargando modelos:', error);
        }
    }
    
    // Animar un modelo específico
    animateModel(name, animationType = 'rotate') {
        const model = this.models[name];
        if (!model) return;
        
        switch(animationType) {
            case 'rotate':
                model.rotation.y += 0.01;
                break;
            case 'float':
                model.position.y += Math.sin(Date.now() * 0.001) * 0.01;
                break;
            case 'pulse':
                const scale = 1 + Math.sin(Date.now() * 0.002) * 0.1;
                model.scale.setScalar(scale);
                break;
        }
    }
    
    // Obtener un modelo por nombre
    getModel(name) {
        return this.models[name];
    }
    
    // Remover un modelo
    removeModel(name) {
        const model = this.models[name];
        if (model) {
            this.scene.remove(model);
            delete this.models[name];
        }
    }
    
    // Limpiar todos los modelos
    clearAll() {
        Object.keys(this.models).forEach(name => {
            this.removeModel(name);
        });
    }
}

// Ejemplo de uso en tu proyecto
class PersonalizedWorkspaceWithCustomModels {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.modelLoader = null;
        this.animationId = null;
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.setupModelLoader();
        this.loadCustomModels();
        this.setupAnimation();
    }
    
    setupScene() {
        // Configurar escena Three.js
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        // Configurar iluminación
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
        
        this.camera.position.z = 5;
    }
    
    setupModelLoader() {
        this.modelLoader = new CustomModelLoader(this.scene);
    }
    
    async loadCustomModels() {
        // Configuración de tus modelos personalizados
        const modelConfigs = [
            {
                name: 'powerbi-monitor',
                path: './models/powerbi-monitor.gltf',
                position: [0, 0.8, -0.8],
                scale: [1, 1, 1],
                rotation: [0, 0, 0]
            },
            {
                name: 'n8n-laptop',
                path: './models/n8n-laptop.gltf',
                position: [1.5, 0.6, -0.5],
                scale: [1, 1, 1],
                rotation: [0, 0, 0]
            },
            {
                name: 'devops-server',
                path: './models/devops-server.gltf',
                position: [-1.5, 0, 1],
                scale: [1, 1, 1],
                rotation: [0, 0, 0]
            },
            {
                name: 'seo-charts',
                path: './models/seo-charts.gltf',
                position: [0, 0.5, 1.5],
                scale: [1, 1, 1],
                rotation: [0, 0, 0]
            }
        ];
        
        try {
            await this.modelLoader.loadMultipleModels(modelConfigs);
            console.log('Modelos personalizados cargados');
        } catch (error) {
            console.error('Error cargando modelos personalizados:', error);
            // Fallback a objetos básicos si falla la carga
            this.createFallbackObjects();
        }
    }
    
    createFallbackObjects() {
        // Crear objetos básicos como fallback
        const monitorGeometry = new THREE.BoxGeometry(2, 1.2, 0.1);
        const monitorMaterial = new THREE.MeshPhongMaterial({ color: 0x1a1a1a });
        const monitor = new THREE.Mesh(monitorGeometry, monitorMaterial);
        monitor.position.set(0, 0.8, -0.8);
        this.scene.add(monitor);
        
        const laptopGeometry = new THREE.BoxGeometry(1.5, 0.8, 0.1);
        const laptopMaterial = new THREE.MeshPhongMaterial({ color: 0x2c3e50 });
        const laptop = new THREE.Mesh(laptopGeometry, laptopMaterial);
        laptop.position.set(1.5, 0.6, -0.5);
        this.scene.add(laptop);
    }
    
    setupAnimation() {
        const animate = () => {
            this.animationId = requestAnimationFrame(animate);
            
            // Animar modelos personalizados
            if (this.modelLoader) {
                this.modelLoader.animateModel('powerbi-monitor', 'float');
                this.modelLoader.animateModel('n8n-laptop', 'rotate');
                this.modelLoader.animateModel('devops-server', 'pulse');
                this.modelLoader.animateModel('seo-charts', 'float');
            }
            
            this.renderer.render(this.scene, this.camera);
        };
        
        animate();
    }
}

// Exportar para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CustomModelLoader, PersonalizedWorkspaceWithCustomModels };
} else {
    window.CustomModelLoader = CustomModelLoader;
    window.PersonalizedWorkspaceWithCustomModels = PersonalizedWorkspaceWithCustomModels;
}
