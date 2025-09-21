// Objetos 3D personalizados para tu workspace
class Custom3DObjects {
    constructor(scene) {
        this.scene = scene;
        this.objects = [];
    }

    // Crear monitor con dashboard de Power BI
    createPowerBIMonitor() {
        // Monitor base
        const monitorGeometry = new THREE.BoxGeometry(2, 1.2, 0.1);
        const monitorMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1a1a1a,
            emissive: 0x001122,
            emissiveIntensity: 0.3
        });
        const monitor = new THREE.Mesh(monitorGeometry, monitorMaterial);
        monitor.position.set(0, 0.8, -0.8);
        
        // Pantalla con gráficos
        const screenGeometry = new THREE.PlaneGeometry(1.8, 1);
        const screenMaterial = new THREE.MeshBasicMaterial({ 
            color: 0x000000,
            transparent: true,
            opacity: 0.9
        });
        const screen = new THREE.Mesh(screenGeometry, screenMaterial);
        screen.position.set(0, 0.8, -0.75);
        
        // Gráficos flotantes en la pantalla
        this.createFloatingCharts(screen.position);
        
        this.scene.add(monitor);
        this.scene.add(screen);
        this.objects.push(monitor, screen);
        
        return { monitor, screen };
    }

    // Crear gráficos flotantes para Power BI
    createFloatingCharts(position) {
        const chartTypes = ['bar', 'line', 'pie', 'donut'];
        const colors = [0xf39c12, 0x2ecc71, 0x3498db, 0xe74c3c];
        
        chartTypes.forEach((type, index) => {
            const chartGeometry = new THREE.BoxGeometry(0.3, 0.2, 0.05);
            const chartMaterial = new THREE.MeshPhongMaterial({ 
                color: colors[index],
                emissive: colors[index],
                emissiveIntensity: 0.2
            });
            const chart = new THREE.Mesh(chartGeometry, chartMaterial);
            
            chart.position.set(
                position.x + (Math.random() - 0.5) * 1.5,
                position.y + (Math.random() - 0.5) * 0.8,
                position.z + 0.1
            );
            
            chart.userData = { 
                type: 'chart',
                animationSpeed: 0.01 + Math.random() * 0.02
            };
            
            this.scene.add(chart);
            this.objects.push(chart);
        });
    }

    // Crear laptop con código N8N
    createN8NLaptop() {
        // Laptop base
        const laptopGeometry = new THREE.BoxGeometry(1.5, 0.8, 0.1);
        const laptopMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x2c3e50,
            emissive: 0x001122,
            emissiveIntensity: 0.2
        });
        const laptop = new THREE.Mesh(laptopGeometry, laptopMaterial);
        laptop.position.set(1.5, 0.6, -0.5);
        
        // Pantalla del laptop
        const screenGeometry = new THREE.PlaneGeometry(1.3, 0.7);
        const screenMaterial = new THREE.MeshBasicMaterial({ 
            color: 0x000000,
            transparent: true,
            opacity: 0.9
        });
        const screen = new THREE.Mesh(screenGeometry, screenMaterial);
        screen.position.set(1.5, 0.6, -0.45);
        
        // Nodos de N8N flotando
        this.createN8NNodes(screen.position);
        
        this.scene.add(laptop);
        this.scene.add(screen);
        this.objects.push(laptop, screen);
        
        return { laptop, screen };
    }

    // Crear nodos de N8N
    createN8NNodes(position) {
        const nodeTypes = ['webhook', 'http', 'database', 'email', 'slack'];
        const colors = [0xff6b6b, 0x4ecdc4, 0xf39c12, 0x9b59b6, 0x2ecc71];
        
        nodeTypes.forEach((type, index) => {
            const nodeGeometry = new THREE.BoxGeometry(0.2, 0.2, 0.1);
            const nodeMaterial = new THREE.MeshPhongMaterial({ 
                color: colors[index],
                emissive: colors[index],
                emissiveIntensity: 0.3
            });
            const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
            
            node.position.set(
                position.x + (Math.random() - 0.5) * 1.2,
                position.y + (Math.random() - 0.5) * 0.6,
                position.z + 0.1
            );
            
            node.userData = { 
                type: 'n8n-node',
                nodeType: type,
                animationSpeed: 0.005 + Math.random() * 0.01
            };
            
            this.scene.add(node);
            this.objects.push(node);
        });
    }

    // Crear elementos de SEO
    createSEOElements() {
        const seoElements = [];
        
        // Gráfico de rankings
        const rankingGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8);
        const rankingMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x4ecdc4,
            emissive: 0x4ecdc4,
            emissiveIntensity: 0.2
        });
        
        for (let i = 0; i < 5; i++) {
            const ranking = new THREE.Mesh(rankingGeometry, rankingMaterial);
            ranking.position.set(-1.5 + i * 0.3, 0.2, 1);
            ranking.scale.y = 0.5 + Math.random() * 0.5;
            
            ranking.userData = { 
                type: 'seo-ranking',
                animationSpeed: 0.01
            };
            
            this.scene.add(ranking);
            this.objects.push(ranking);
            seoElements.push(ranking);
        }
        
        return seoElements;
    }

    // Crear elementos de DevOps
    createDevOpsElements() {
        const devopsElements = [];
        
        // Pipeline de CI/CD
        const pipelineGeometry = new THREE.BoxGeometry(0.1, 0.1, 2);
        const pipelineMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x9b59b6,
            emissive: 0x9b59b6,
            emissiveIntensity: 0.2
        });
        
        for (let i = 0; i < 3; i++) {
            const pipeline = new THREE.Mesh(pipelineGeometry, pipelineMaterial);
            pipeline.position.set(0, 0.5 + i * 0.3, 1.5);
            pipeline.rotation.z = Math.PI / 4;
            
            pipeline.userData = { 
                type: 'devops-pipeline',
                stage: i,
                animationSpeed: 0.02
            };
            
            this.scene.add(pipeline);
            this.objects.push(pipeline);
            devopsElements.push(pipeline);
        }
        
        return devopsElements;
    }

    // Crear escritorio personalizado
    createCustomDesk() {
        // Escritorio principal
        const deskGeometry = new THREE.BoxGeometry(4, 0.2, 2);
        const deskMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x2c3e50,
            roughness: 0.8
        });
        const desk = new THREE.Mesh(deskGeometry, deskMaterial);
        desk.position.set(0, -1, 0);
        
        // Elementos del escritorio
        const deskItems = [];
        
        // Mouse
        const mouseGeometry = new THREE.BoxGeometry(0.3, 0.1, 0.2);
        const mouseMaterial = new THREE.MeshPhongMaterial({ color: 0x34495e });
        const mouse = new THREE.Mesh(mouseGeometry, mouseMaterial);
        mouse.position.set(0.5, -0.9, 0.3);
        deskItems.push(mouse);
        
        // Teclado
        const keyboardGeometry = new THREE.BoxGeometry(1, 0.05, 0.4);
        const keyboardMaterial = new THREE.MeshPhongMaterial({ color: 0x1a1a1a });
        const keyboard = new THREE.Mesh(keyboardGeometry, keyboardMaterial);
        keyboard.position.set(0, -0.9, 0.2);
        deskItems.push(keyboard);
        
        // Taza de café
        const coffeeGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.3, 8);
        const coffeeMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
        const coffee = new THREE.Mesh(coffeeGeometry, coffeeMaterial);
        coffee.position.set(-1, -0.7, 0.5);
        deskItems.push(coffee);
        
        // Agregar todos los elementos
        this.scene.add(desk);
        deskItems.forEach(item => {
            this.scene.add(item);
            this.objects.push(item);
        });
        
        return { desk, items: deskItems };
    }

    // Animar todos los objetos
    animate() {
        this.objects.forEach(obj => {
            if (obj.userData.animationSpeed) {
                obj.rotation.x += obj.userData.animationSpeed;
                obj.rotation.y += obj.userData.animationSpeed * 0.5;
            }
            
            // Efectos específicos por tipo
            if (obj.userData.type === 'chart') {
                obj.position.y += Math.sin(Date.now() * 0.001 + obj.position.x) * 0.01;
            }
            
            if (obj.userData.type === 'n8n-node') {
                obj.position.z += Math.sin(Date.now() * 0.002 + obj.position.x) * 0.005;
            }
            
            if (obj.userData.type === 'seo-ranking') {
                obj.scale.y = 0.5 + Math.sin(Date.now() * 0.001 + obj.position.x) * 0.2;
            }
        });
    }

    // Limpiar objetos
    clear() {
        this.objects.forEach(obj => {
            this.scene.remove(obj);
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) obj.material.dispose();
        });
        this.objects = [];
    }
}

// Exportar para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Custom3DObjects;
} else {
    window.Custom3DObjects = Custom3DObjects;
}
