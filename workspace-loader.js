// Cargador de objetos del workspace personalizado
class WorkspaceLoader {
    constructor(scene) {
        this.scene = scene;
        this.loader = new THREE.GLTFLoader();
        this.models = {};
        this.loadingPromises = [];
    }
    
    // Cargar todos los objetos del workspace
    async loadWorkspace() {
        console.log('Cargando workspace personalizado...');
        
        // Objetos principales del escritorio
        const workspaceObjects = [
            { name: 'desk', path: './models/workspace/desk.glb', position: [0, -1, 0], scale: [1, 1, 1] },
            { name: 'chair', path: './models/workspace/chair.glb', position: [0, -0.5, 1.2], scale: [1, 1, 1] },
            { name: 'monitorMain', path: './models/workspace/monitor-main.glb', position: [0, 0.8, -0.8], scale: [1, 1, 1] },
            { name: 'laptop', path: './models/workspace/laptop.glb', position: [1.5, 0.6, -0.5], scale: [1, 1, 1] },
            { name: 'monitorVertical', path: './models/workspace/monitor-vertical.glb', position: [-1.5, 0.8, -0.8], scale: [1, 1, 1] },
            { name: 'keyboard', path: './models/workspace/keyboard.glb', position: [0, -0.9, 0.2], scale: [1, 1, 1] },
            { name: 'mouse', path: './models/workspace/mouse.glb', position: [0.5, -0.9, 0.3], scale: [1, 1, 1] },
            { name: 'coffeeMug', path: './models/workspace/coffee-mug.glb', position: [-1, -0.7, 0.5], scale: [1, 1, 1] }
        ];
        
        // Elementos flotantes
        const floatingObjects = [
            { name: 'powerbiCharts', path: './models/floating/powerbi-charts.glb', position: [0, 1.5, -0.5], scale: [0.5, 0.5, 0.5] },
            { name: 'n8nNodes', path: './models/floating/n8n-nodes.glb', position: [1.8, 1, -0.3], scale: [0.3, 0.3, 0.3] }
        ];
        
        // Cargar objetos principales
        for (const obj of workspaceObjects) {
            this.loadingPromises.push(this.loadModel(obj.name, obj.path, obj.position, obj.scale));
        }
        
        // Cargar elementos flotantes
        for (const obj of floatingObjects) {
            this.loadingPromises.push(this.loadModel(obj.name, obj.path, obj.position, obj.scale));
        }
        
        try {
            await Promise.all(this.loadingPromises);
            console.log('Workspace cargado exitosamente');
            this.setupAnimations();
        } catch (error) {
            console.error('Error cargando workspace:', error);
            this.createFallbackObjects();
        }
    }
    
    // Cargar un modelo individual
    loadModel(name, path, position = [0, 0, 0], scale = [1, 1, 1]) {
        return new Promise((resolve, reject) => {
            this.loader.load(
                path,
                (gltf) => {
                    const model = gltf.scene;
                    
                    // Aplicar transformaciones
                    model.position.set(...position);
                    model.scale.set(...scale);
                    
                    // Agregar a la escena
                    this.scene.add(model);
                    this.models[name] = model;
                    
                    console.log(`✅ ${name} cargado`);
                    resolve(model);
                },
                (progress) => {
                    console.log(`Cargando ${name}: ${Math.round(progress.loaded / progress.total * 100)}%`);
                },
                (error) => {
                    console.error(`❌ Error cargando ${name}:`, error);
                    reject(error);
                }
            );
        });
    }
    
    // Configurar animaciones
    setupAnimations() {
        // Animaciones para elementos flotantes
        if (this.models.powerbiCharts) {
            this.models.powerbiCharts.userData = { 
                animationType: 'float',
                speed: 0.01,
                originalY: this.models.powerbiCharts.position.y
            };
        }
        
        if (this.models.n8nNodes) {
            this.models.n8nNodes.userData = { 
                animationType: 'rotate',
                speed: 0.02
            };
        }
        
        // Animaciones para monitores (efecto de pantalla)
        if (this.models.monitorMain) {
            this.models.monitorMain.userData = { 
                animationType: 'glow',
                speed: 0.005
            };
        }
        
        if (this.models.laptop) {
            this.models.laptop.userData = { 
                animationType: 'glow',
                speed: 0.008
            };
        }
    }
    
    // Animar todos los objetos
    animate() {
        Object.values(this.models).forEach(model => {
            if (model.userData) {
                const { animationType, speed, originalY } = model.userData;
                
                switch(animationType) {
                    case 'float':
                        model.position.y = originalY + Math.sin(Date.now() * speed) * 0.1;
                        break;
                    case 'rotate':
                        model.rotation.y += speed;
                        break;
                    case 'glow':
                        // Efecto de brillo sutil
                        if (model.material) {
                            model.material.emissiveIntensity = 0.1 + Math.sin(Date.now() * speed) * 0.05;
                        }
                        break;
                }
            }
        });
    }
    
    // Crear objetos de respaldo si falla la carga
    createFallbackObjects() {
        console.log('Creando objetos de respaldo...');
        
        // Escritorio básico
        const deskGeometry = new THREE.BoxGeometry(3, 0.2, 1.5);
        const deskMaterial = new THREE.MeshPhongMaterial({ color: 0x2c3e50 });
        const desk = new THREE.Mesh(deskGeometry, deskMaterial);
        desk.position.set(0, -1, 0);
        this.scene.add(desk);
        this.models.desk = desk;
        
        // Monitor básico
        const monitorGeometry = new THREE.BoxGeometry(1.5, 1, 0.1);
        const monitorMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1a1a1a,
            emissive: 0x001122,
            emissiveIntensity: 0.3
        });
        const monitor = new THREE.Mesh(monitorGeometry, monitorMaterial);
        monitor.position.set(0, 0.8, -0.8);
        this.scene.add(monitor);
        this.models.monitorMain = monitor;
        
        console.log('Objetos de respaldo creados');
    }
    
    // Obtener un modelo por nombre
    getModel(name) {
        return this.models[name];
    }
    
    // Limpiar todos los modelos
    clear() {
        Object.values(this.models).forEach(model => {
            this.scene.remove(model);
            if (model.geometry) model.geometry.dispose();
            if (model.material) model.material.dispose();
        });
        this.models = {};
    }
}

// Exportar para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WorkspaceLoader;
} else {
    window.WorkspaceLoader = WorkspaceLoader;
}
