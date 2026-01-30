export const BRANDS = [
    { id: 1, name: 'iPhone', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { id: 2, name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
    { id: 3, name: 'Xiaomi', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg' },
];

export const MODELS = [
    { id: 1, brandId: 1, name: 'iPhone 13 Pro', thumbnail: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-13-pro-family-select?wid=940&hei=1112&fmt=jpeg&qlt=90&.v=1631305035000' },
    { id: 2, brandId: 1, name: 'iPhone 14', thumbnail: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-14-finish-select-202209-6-1inch-blue?wid=2560&hei=1440&fmt=p-jpg&qlt=80&.v=1661026582322' },
    { id: 3, brandId: 2, name: 'Galaxy S22 Ultra', thumbnail: 'https://images.samsung.com/is/image/samsung/p6pim/in/2202/gallery/in-galaxy-s22-ultra-s908-412948-sm-s908ezkginu-530922615' },
];

export const COMPONENTS = [
    { id: 'U101', name: 'A15 Bionic CPU', type: 'IC', description: 'Application Processor', color: '#ff4444' },
    { id: 'U201', name: 'NAND Flash', type: 'IC', description: 'Storage memory', color: '#44ff44' },
    { id: 'R101', name: 'Terminating Resistor', type: 'Resistor', description: 'Pull-up resistor for I2C', color: '#4444ff' },
    { id: 'C101', name: 'Filtering Capacitor', type: 'Capacitor', description: 'Power rail decoupling', color: '#ffff44' },
];
