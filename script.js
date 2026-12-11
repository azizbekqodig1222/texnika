/* ==========================================================
   TECH STORE — COMPLETE APPLICATION LOGIC & 64-ITEM CATALOG
   ========================================================== */

// Verified category-matched high-resolution Unsplash imagery
const IMG = {
  iphone1: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
  iphone2: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80",
  samsung1: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
  android1: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
  pixel1: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
  fold1: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80",

  macbook1: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
  macbook2: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80",
  laptopWin1: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
  laptopWin2: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
  gamingLap: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
  ultrabook: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80",

  overEar1: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  overEar2: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
  airpods: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80",
  earbuds: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
  studioHp: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",

  camera1: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
  camera2: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
  camera3: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=800&q=80",
  cameraLens: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=800&q=80",
  actionCam: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",

  watchApple: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
  watchSport: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
  watchRound: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  watchDark: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",

  keyboard: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
  mouse: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
  monitor: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
  speaker: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
  charger: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
  ssd: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
  drone: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=80",
  tablet: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80"
};

// 64 Realistic Flagship Electronics Products priced in UZS
const PRODUCTS = [
  // SMARTPHONES (12)
  { id: 1, name: "iPhone 16 Pro Max 256GB Natural Titanium", brand: "Apple", category: "smartphones", price: 17490000, oldPrice: 18500000, rating: 4.9, badge: "Best Seller", img: IMG.iphone1, specs: { Display: '6.9" LTPO Super Retina XDR 120Hz', Processor: "Apple A18 Pro (3nm)", Camera: "48MP Fusion + 5x Tetraprism", Battery: "4685 mAh • 33h Video" } },
  { id: 2, name: "iPhone 16 Pro 128GB Black Titanium", brand: "Apple", category: "smartphones", price: 14850000, oldPrice: null, rating: 4.9, badge: "New", img: IMG.iphone2, specs: { Display: '6.3" OLED ProMotion 120Hz', Processor: "Apple A18 Pro", Camera: "48MP Pro Camera System", Battery: "3582 mAh • MagSafe" } },
  { id: 3, name: "Samsung Galaxy S24 Ultra 512GB Titanium Gray", brand: "Samsung", category: "smartphones", price: 15600000, oldPrice: 16900000, rating: 4.9, badge: "Hot Deal", img: IMG.samsung1, specs: { Display: '6.8" QHD+ Dynamic AMOLED 2X', Processor: "Snapdragon 8 Gen 3 for Galaxy", Camera: "200MP Quad Telephoto + S-Pen", Battery: "5000 mAh • 45W Fast Charge" } },
  { id: 4, name: "Samsung Galaxy S24+ 256GB Onyx Black", brand: "Samsung", category: "smartphones", price: 11200000, oldPrice: null, rating: 4.7, badge: null, img: IMG.samsung1, specs: { Display: '6.7" QHD+ 120Hz AMOLED', Processor: "Exynos 2400 / 12GB RAM", Camera: "50MP OIS Triple Lens", Battery: "4900 mAh" } },
  { id: 5, name: "Google Pixel 9 Pro XL 256GB Obsidian", brand: "Google", category: "smartphones", price: 13900000, oldPrice: 14700000, rating: 4.8, badge: "AI Flagship", img: IMG.pixel1, specs: { Display: '6.8" Super Actua LTPO OLED', Processor: "Google Tensor G4 + 16GB RAM", Camera: "50MP + 48MP 5x Periscope", Battery: "5060 mAh" } },
  { id: 6, name: "Xiaomi 14 Ultra 512GB Leica Edition", brand: "Xiaomi", category: "smartphones", price: 13450000, oldPrice: 14200000, rating: 4.8, badge: "Leica Optics", img: IMG.android1, specs: { Display: '6.73" WQHD+ 120Hz AMOLED', Processor: "Snapdragon 8 Gen 3", Camera: "1-inch 50MP Leica Summilux", Battery: "5000 mAh • 90W HyperCharge" } },
  { id: 7, name: "OnePlus 12 16GB/512GB Flowy Emerald", brand: "OnePlus", category: "smartphones", price: 10490000, oldPrice: 11300000, rating: 4.8, badge: "Value King", img: IMG.android1, specs: { Display: '6.82" 2K 120Hz ProXDR', Processor: "Snapdragon 8 Gen 3", Camera: "50MP Hasselblad 4th Gen", Battery: "5400 mAh • 100W SUPERVOOC" } },
  { id: 8, name: "Samsung Galaxy Z Fold 6 512GB Silver Shadow", brand: "Samsung", category: "smartphones", price: 21900000, oldPrice: 23500000, rating: 4.8, badge: "Foldable", img: IMG.fold1, specs: { Display: '7.6" Inner Foldable + 6.3" Cover', Processor: "Snapdragon 8 Gen 3", Camera: "50MP OIS + Under-Display Cam", Battery: "4400 mAh Dual Cell" } },
  { id: 9, name: "iPhone 15 128GB Blue", brand: "Apple", category: "smartphones", price: 9850000, oldPrice: 10500000, rating: 4.7, badge: null, img: IMG.iphone2, specs: { Display: '6.1" Super Retina XDR', Processor: "Apple A16 Bionic", Camera: "48MP Main + 2x Telephoto", Battery: "3349 mAh • USB-C" } },
  { id: 10, name: "Nothing Phone (2a) Plus 12GB/256GB Metallic", brand: "Nothing", category: "smartphones", price: 5490000, oldPrice: null, rating: 4.6, badge: "Glyph LED", img: IMG.pixel1, specs: { Display: '6.7" Flexible AMOLED 120Hz', Processor: "Dimensity 7350 Pro 5G", Camera: "Dual 50MP OIS", Battery: "5000 mAh • 50W" } },
  { id: 11, name: "ASUS ROG Phone 8 Pro 16GB/512GB", brand: "ASUS", category: "smartphones", price: 14600000, oldPrice: null, rating: 4.9, badge: "Gaming Pro", img: IMG.android1, specs: { Display: '6.78" 165Hz Samsung E6 AMOLED', Processor: "Snapdragon 8 Gen 3", Camera: "50MP Gimbal Stabilizer", Battery: "5500 mAh • AirTriggers" } },
  { id: 12, name: "Samsung Galaxy A55 5G 8GB/256GB Awesome Navy", brand: "Samsung", category: "smartphones", price: 4790000, oldPrice: 5200000, rating: 4.6, badge: "Popular", img: IMG.samsung1, specs: { Display: '6.6" FHD+ 120Hz Super AMOLED', Processor: "Exynos 1480 (4nm)", Camera: "50MP OIS + 32MP Selfie", Battery: "5000 mAh • IP67" } },

  // LAPTOPS (12)
  { id: 13, name: 'MacBook Pro 16" M3 Max 36GB/1TB Space Black', brand: "Apple", category: "laptops", price: 43900000, oldPrice: 46500000, rating: 5.0, badge: "Flagship", img: IMG.macbook1, specs: { Display: '16.2" Liquid Retina XDR 120Hz', Processor: "Apple M3 Max (14-Core CPU / 30-Core GPU)", Memory: "36GB Unified RAM / 1TB SSD", Battery: "Up to 22 hours" } },
  { id: 14, name: 'MacBook Air 15" M3 16GB/512GB Midnight', brand: "Apple", category: "laptops", price: 19800000, oldPrice: 21000000, rating: 4.9, badge: "Best Seller", img: IMG.macbook2, specs: { Display: '15.3" Liquid Retina 500 nits', Processor: "Apple M3 (8-Core CPU / 10-Core GPU)", Memory: "16GB Unified / 512GB SSD", Battery: "18 hours • Fanless" } },
  { id: 15, name: 'MacBook Air 13" M2 8GB/256GB Starlight', brand: "Apple", category: "laptops", price: 12950000, oldPrice: 13800000, rating: 4.8, badge: null, img: IMG.macbook2, specs: { Display: '13.6" Liquid Retina', Processor: "Apple M2 Chip", Memory: "8GB RAM / 256GB NVMe SSD", Battery: "18 hours • 1.24 kg" } },
  { id: 16, name: "ASUS ROG Zephyrus G16 (2024) RTX 4080 OLED", brand: "ASUS", category: "laptops", price: 32500000, oldPrice: 34900000, rating: 4.9, badge: "Creator & Gaming", img: IMG.gamingLap, specs: { Display: '16" 2.5K 240Hz ROG Nebula OLED', Processor: "Intel Core Ultra 9 185H + RTX 4080", Memory: "32GB LPDDR5X / 1TB PCIe 4.0", Battery: "90Wh • CNC Aluminum" } },
  { id: 17, name: "Lenovo Legion Pro 7i Gen 9 RTX 4090", brand: "Lenovo", category: "laptops", price: 38900000, oldPrice: null, rating: 4.9, badge: "Ultimate Power", img: IMG.gamingLap, specs: { Display: '16" WQXGA 240Hz 500 nits', Processor: "Intel Core i9-14900HX + RTX 4090 16GB", Memory: "32GB DDR5 / 2TB SSD", Battery: "99.9Wh Coldfront Vapor" } },
  { id: 18, name: "Dell XPS 14 (9440) Core Ultra 7 32GB/1TB", brand: "Dell", category: "laptops", price: 24600000, oldPrice: 26200000, rating: 4.7, badge: "Ultrabook", img: IMG.laptopWin1, specs: { Display: '14.5" 3.2K OLED Touch 120Hz', Processor: "Intel Core Ultra 7 155H + RTX 4050", Memory: "32GB LPDDR5X / 1TB SSD", Battery: "69.5Wh • Machined Aluminum" } },
  { id: 19, name: "HP Spectre x360 14 2-in-1 OLED Touch", brand: "HP", category: "laptops", price: 19400000, oldPrice: null, rating: 4.7, badge: "2-in-1", img: IMG.ultrabook, specs: { Display: '14" 2.8K 120Hz OLED Touchscreen', Processor: "Intel Core Ultra 7 155H", Memory: "16GB RAM / 1TB Gen4 SSD", Battery: "Included MPP2.0 Tilt Pen" } },
  { id: 20, name: "Lenovo ThinkPad X1 Carbon Gen 12", brand: "Lenovo", category: "laptops", price: 23800000, oldPrice: 25000000, rating: 4.8, badge: "Business Pro", img: IMG.laptopWin2, specs: { Display: '14" 2.8K OLED Anti-Glare', Processor: "Intel Core Ultra 7 165U vPro", Memory: "32GB LPDDR5X / 1TB SSD", Battery: "1.09 kg Carbon Fiber Chassis" } },
  { id: 21, name: "Razer Blade 14 Ryzen 9 RTX 4070 Mercury", brand: "Razer", category: "laptops", price: 28900000, oldPrice: null, rating: 4.8, badge: null, img: IMG.laptopWin1, specs: { Display: '14" QHD+ 240Hz IPS', Processor: "AMD Ryzen 9 8945HS + RTX 4070", Memory: "32GB DDR5 / 1TB SSD", Battery: "Vapor Chamber Cooling" } },
  { id: 22, name: "ASUS Zenbook 14 OLED UX3405", brand: "ASUS", category: "laptops", price: 12400000, oldPrice: 13300000, rating: 4.7, badge: "Hot Deal", img: IMG.ultrabook, specs: { Display: '14" FHD+ 120Hz Lumina OLED', Processor: "Intel Core Ultra 7 155H", Memory: "16GB LPDDR5X / 1TB SSD", Battery: "75Wh • 1.2 kg" } },
  { id: 23, name: "Acer Predator Helios Neo 16 RTX 4060", brand: "Acer", category: "laptops", price: 16200000, oldPrice: 17500000, rating: 4.6, badge: null, img: IMG.gamingLap, specs: { Display: '16" WQXGA 165Hz G-SYNC', Processor: "Intel Core i7-14700HX + RTX 4060", Memory: "16GB DDR5 / 1TB SSD", Battery: "AeroBlade 3D Fans" } },
  { id: 24, name: "Microsoft Surface Laptop 7 13.8\" Copilot+", brand: "Microsoft", category: "laptops", price: 17900000, oldPrice: null, rating: 4.8, badge: "Copilot+ PC", img: IMG.laptopWin2, specs: { Display: '13.8" PixelSense Flow 120Hz Touch', Processor: "Snapdragon X Elite (12-Core)", Memory: "16GB RAM / 512GB SSD", Battery: "Up to 20 hours" } },

  // HEADPHONES & AUDIO (10)
  { id: 25, name: "Sony WH-1000XM5 Wireless ANC Headphones", brand: "Sony", category: "headphones", price: 4290000, oldPrice: 4750000, rating: 4.9, badge: "Best Seller", img: IMG.overEar1, specs: { Driver: "30mm Precision Carbon Fiber", ANC: "8-Mic Dual Processor V1 + QN1", Codec: "LDAC, AAC, SBC", Battery: "30 hours (3 min = 3 hrs)" } },
  { id: 26, name: "Apple AirPods Max USB-C Midnight", brand: "Apple", category: "headphones", price: 6990000, oldPrice: null, rating: 4.8, badge: "Spatial Audio", img: IMG.overEar2, specs: { Driver: "Apple Custom Dynamic Driver", ANC: "Pro-Level Active Noise Cancellation", Chip: "Dual Apple H1 Chips", Battery: "20 hours + Smart Case" } },
  { id: 27, name: "Apple AirPods Pro (2nd Gen) USB-C MagSafe", brand: "Apple", category: "headphones", price: 2990000, oldPrice: 3250000, rating: 4.9, badge: "Top Pick", img: IMG.airpods, specs: { Chip: "Apple H2 Headphone Chip", ANC: "2x Stronger Noise Cancellation", Protection: "IP54 Dust & Sweat Resistant", Battery: "6h Buds / 30h with Case" } },
  { id: 28, name: "Bose QuietComfort Ultra Headphones", brand: "Bose", category: "headphones", price: 4890000, oldPrice: 5200000, rating: 4.8, badge: "Immersive Audio", img: IMG.overEar2, specs: { Technology: "Bose CustomTune + Immersive Audio", ANC: "World-Class Quiet Mode", Connectivity: "Bluetooth 5.3 + Snapdragon Sound", Battery: "24 hours" } },
  { id: 29, name: "Sennheiser Momentum 4 Wireless Black", brand: "Sennheiser", category: "headphones", price: 4150000, oldPrice: 4600000, rating: 4.8, badge: "60h Battery", img: IMG.overEar1, specs: { Driver: "42mm Audiophile Transducer", Codec: "aptX Adaptive, AAC, SBC", ANC: "Adaptive Hybrid ANC", Battery: "60 hours playback" } },
  { id: 30, name: "Sony WF-1000XM5 True Wireless Earbuds", brand: "Sony", category: "headphones", price: 3190000, oldPrice: 3500000, rating: 4.7, badge: null, img: IMG.earbuds, specs: { Driver: "8.4mm Dynamic Driver X", Codec: "LDAC Hi-Res Wireless", Features: "Bone Conduction AI Call Sensors", Battery: "8h + 16h Case" } },
  { id: 31, name: "Samsung Galaxy Buds3 Pro Silver", brand: "Samsung", category: "headphones", price: 2490000, oldPrice: 2790000, rating: 4.7, badge: "New", img: IMG.earbuds, specs: { Driver: "Planar Tweeter + Dynamic Woofer", Audio: "24-bit / 96kHz Samsung Seamless", Design: "Blade Lights + IP57", Battery: "7h + 23h Case" } },
  { id: 32, name: "Audio-Technica ATH-M50xBT2 Studio Wireless", brand: "Audio-Technica", category: "headphones", price: 2650000, oldPrice: null, rating: 4.8, badge: "Studio Monitor", img: IMG.studioHp, specs: { Driver: "45mm Large-Aperture Rare-Earth", DAC: "AK4331 Dedicated Hi-Fi DAC", Codec: "LDAC & AAC", Battery: "50 hours" } },
  { id: 33, name: "Beats Studio Pro Wireless Matte Black", brand: "Beats", category: "headphones", price: 3690000, oldPrice: 4100000, rating: 4.6, badge: null, img: IMG.overEar2, specs: { Audio: "USB-C Lossless DAC + Spatial Audio", Compatibility: "One-Touch Apple & Android Pair", ANC: "Fully Adaptive ANC", Battery: "40 hours" } },
  { id: 34, name: "Marshall Major V Wireless Brown", brand: "Marshall", category: "headphones", price: 1990000, oldPrice: null, rating: 4.7, badge: "100h Battery", img: IMG.studioHp, specs: { Battery: "100+ Hours Wireless Playtime", Charging: "Wireless Charging + USB-C", Controls: "Customizable M-Button & Brass Knob", Design: "Foldable Rugged Classic" } },

  // CAMERAS & OPTICS (10)
  { id: 35, name: "Sony Alpha a7 IV Full-Frame Mirrorless Body", brand: "Sony", category: "cameras", price: 29800000, oldPrice: 31500000, rating: 4.9, badge: "Hybrid King", img: IMG.camera1, specs: { Sensor: "33MP Full-Frame Exmor R CMOS", Video: "4K 60p 10-bit 4:2:2 S-Cinetone", Autofocus: "759-Point Real-Time Eye AF", Stabilization: "5.5-Stop 5-Axis IBIS" } },
  { id: 36, name: "Canon EOS R6 Mark II Mirrorless Body", brand: "Canon", category: "cameras", price: 28500000, oldPrice: 30200000, rating: 4.9, badge: "40fps Burst", img: IMG.camera2, specs: { Sensor: "24.2MP Full-Frame CMOS", Burst: "Up to 40 fps Electronic Shutter", Video: "6K Oversampled 4K 60p", Stabilization: "Up to 8-Stop Coordinated IS" } },
  { id: 37, name: "Fujifilm X100VI Digital Camera Silver", brand: "Fujifilm", category: "cameras", price: 22900000, oldPrice: null, rating: 5.0, badge: "Cult Classic", img: IMG.camera3, specs: { Sensor: "40.2MP X-Trans CMOS 5 HR", Lens: "23mm f/2.0 II Fixed Prime", Simulations: "20 Film Simulations incl. REALA ACE", Stabilization: "6.0-Stop In-Body IS" } },
  { id: 38, name: "Nikon Z8 Full-Frame Flagship Body", brand: "Nikon", category: "cameras", price: 44500000, oldPrice: 47000000, rating: 4.9, badge: "Pro Cinema", img: IMG.camera1, specs: { Sensor: "45.7MP Stacked Full-Frame CMOS", Video: "Internal 8K 60p N-RAW / ProRes", Burst: "120 fps High-Speed Frame Capture", Build: "Weather-Sealed Magnesium Alloy" } },
  { id: 39, name: "Sony ZV-E10 II Content Creator Kit (16-50mm)", brand: "Sony", category: "cameras", price: 13200000, oldPrice: 14100000, rating: 4.8, badge: "Vlogger Pick", img: IMG.camera2, specs: { Sensor: "26MP APS-C Exmor R", Video: "4K 60p 10-bit 4:2:2", Mic: "Intelligent 3-Capsule Directional Mic", Battery: "High-Capacity NP-FZ100" } },
  { id: 40, name: "Sony FE 24-70mm f/2.8 GM II Lens", brand: "Sony", category: "cameras", price: 26400000, oldPrice: null, rating: 5.0, badge: "G Master", img: IMG.cameraLens, specs: { Aperture: "Constant f/2.8 – f/22", Motors: "4x XD Linear AF Motors", Weight: "695g (Lightest in Class)", Optics: "2 XA + 2 ED Elements" } },
  { id: 41, name: "GoPro HERO13 Black Creator Edition", brand: "GoPro", category: "cameras", price: 6490000, oldPrice: 7100000, rating: 4.7, badge: "Action 5.3K", img: IMG.actionCam, specs: { Video: "5.3K60 / 4K120 HDR Video", Stabilization: "HyperSmooth 6.0 + Horizon Lock", Waterproof: "10m Without Housing", Mount: "Magnetic Latch + Enduro Battery" } },
  { id: 42, name: "DJI Osmo Pocket 3 Creator Combo", brand: "DJI", category: "cameras", price: 8350000, oldPrice: 8900000, rating: 4.9, badge: "Best Seller", img: IMG.actionCam, specs: { Sensor: "1-Inch CMOS Sensor", Gimbal: "3-Axis Mechanical Stabilization", Video: "4K 120fps D-Log M 10-bit", Included: "DJI Mic 2 Transmitter + Battery Handle" } },
  { id: 43, name: "Canon RF 50mm f/1.2L USM Prime Lens", brand: "Canon", category: "cameras", price: 25900000, oldPrice: null, rating: 4.9, badge: "L-Series", img: IMG.cameraLens, specs: { Aperture: "Ultra-Fast f/1.2 10-Blade Bokeh", Focus: "Ring-Type Ultrasonic Motor", Weather: "Dust & Moisture Sealed", Filter: "77mm Thread" } },
  { id: 44, name: "Fujifilm X-T5 Mirrorless Body Black", brand: "Fujifilm", category: "cameras", price: 20500000, oldPrice: 21800000, rating: 4.8, badge: null, img: IMG.camera3, specs: { Sensor: "40.2MP APS-C X-Trans 5", Dials: "Classic Tactile ISO/Shutter/EC Dials", Video: "6.2K 30p 4:2:2 10-bit", Viewfinder: "3.69m-Dot OLED EVF" } },

  // SMARTWATCHES (10)
  { id: 45, name: "Apple Watch Ultra 2 49mm Titanium Alpine Loop", brand: "Apple", category: "smartwatches", price: 9890000, oldPrice: 10600000, rating: 4.9, badge: "Adventure Pro", img: IMG.watchApple, specs: { Case: "49mm Aerospace-Grade Titanium", Brightness: "3000-Nit Always-On Retina", Depth: "100m Water Resistance + EN13319", Battery: "36h Normal / 72h Low Power" } },
  { id: 46, name: "Apple Watch Series 10 46mm Jet Black", brand: "Apple", category: "smartwatches", price: 5490000, oldPrice: 5900000, rating: 4.8, badge: "New", img: IMG.watchApple, specs: { Display: "Wide-Angle OLED (30% Larger Screen)", Sensors: "ECG, Sleep Apnea, Water Temp", Charging: "0–80% in 30 Minutes", Thickness: "9.7mm Ultra-Thin" } },
  { id: 47, name: "Samsung Galaxy Watch Ultra 47mm Titanium Gray", brand: "Samsung", category: "smartwatches", price: 7290000, oldPrice: 7900000, rating: 4.8, badge: "10 ATM", img: IMG.watchRound, specs: { Processor: "Exynos W1000 (3nm Penta-Core)", GPS: "Dual-Frequency L1+L5 GPS", Durability: "MIL-STD-810H + Sapphire Crystal", Battery: "590 mAh (Up to 100h)" } },
  { id: 48, name: "Garmin Fenix 8 AMOLED 47mm Sapphire Titanium", brand: "Garmin", category: "smartwatches", price: 13800000, oldPrice: null, rating: 4.9, badge: "Multi-Sport", img: IMG.watchDark, specs: { Display: '1.4" Crisp AMOLED + Sapphire Lens', Features: "Built-in LED Flashlight + Dive 40m", Maps: "TopoActive Multi-Continent Maps", Battery: "Up to 16 Days" } },
  { id: 49, name: "Garmin Forerunner 965 GPS Running Watch", brand: "Garmin", category: "smartwatches", price: 7650000, oldPrice: 8200000, rating: 4.9, badge: "Runner's Choice", img: IMG.watchSport, specs: { Display: '1.4" AMOLED Touchscreen', Metrics: "Training Readiness & HRV Status", Weight: "53g Lightweight Titanium Bezel", Battery: "Up to 23 Days Smartwatch Mode" } },
  { id: 50, name: "Huawei Watch GT 5 Pro 46mm Titanium", brand: "Huawei", category: "smartwatches", price: 4390000, oldPrice: 4800000, rating: 4.8, badge: "14-Day Battery", img: IMG.watchRound, specs: { Materials: "Aerospace Titanium + Sapphire Glass", Health: "TruSense ECG & Arterial Stiffness", Compatibility: "iOS & Android Compatible", Battery: "Up to 14 Days" } },
  { id: 51, name: "Samsung Galaxy Watch 7 44mm Green", brand: "Samsung", category: "smartwatches", price: 3490000, oldPrice: 3890000, rating: 4.7, badge: null, img: IMG.watchSport, specs: { Processor: "3nm Exynos W1000", Sensor: "Enhanced BioActive Sensor", Storage: "32GB Internal", Battery: "425 mAh Fast Wireless" } },
  { id: 52, name: "Google Pixel Watch 3 45mm Matte Black", brand: "Google", category: "smartwatches", price: 4950000, oldPrice: null, rating: 4.7, badge: "Fitbit Pro", img: IMG.watchDark, specs: { Display: "Actua 2000-Nit Curved Display", Fitness: "Cardio Load & Daily Readiness", Safety: "Loss of Pulse Detection", Battery: "24h Always-On / 36h Saver" } },
  { id: 53, name: "Amazfit T-Rex 3 Rugged Outdoor GPS Watch", brand: "Amazfit", category: "smartwatches", price: 3150000, oldPrice: 3450000, rating: 4.7, badge: "Value Pick", img: IMG.watchDark, specs: { Display: '1.5" 2000-Nit AMOLED', Temp: "-30°C Ultra-Low Temp Operation", Maps: "Free Offline Contour Maps", Battery: "27 Days Typical Use" } },
  { id: 54, name: "Apple Watch SE (2nd Gen) 44mm Starlight", brand: "Apple", category: "smartwatches", price: 3290000, oldPrice: null, rating: 4.7, badge: "Essential", img: IMG.watchApple, specs: { Chip: "Apple S8 SiP Dual-Core", Safety: "Crash Detection & Fall Detection", Water: "50m Swimproof", Battery: "18 Hours" } },

  // ACCESSORIES (10)
  { id: 55, name: "Logitech MX Master 3S Wireless Performance Mouse", brand: "Logitech", category: "accessories", price: 1390000, oldPrice: 1590000, rating: 4.9, badge: "Best Seller", img: IMG.mouse, specs: { Sensor: "8000 DPI Darkfield (Tracks on Glass)", Scroll: "MagSpeed Electromagnetic Wheel", Clicks: "90% Quieter Tactile Switches", Connectivity: "Bluetooth + Logi Bolt (3 Devices)" } },
  { id: 56, name: "Keychron Q1 Pro QMK/VIA Wireless Custom Keyboard", brand: "Keychron", category: "accessories", price: 2490000, oldPrice: 2750000, rating: 4.9, badge: "Custom Mech", img: IMG.keyboard, specs: { Body: "Full CNC 6063 Aluminum Gasket Mount", Switches: "Hot-Swappable Keychron K Pro Red", Keycaps: "Double-Shot PBT OSA Profile", Connectivity: "Bluetooth 5.1 + USB-C Wired" } },
  { id: 57, name: "Apple Studio Display 27\" 5K Retina Standard Glass", brand: "Apple", category: "accessories", price: 21500000, oldPrice: null, rating: 4.8, badge: "5K Studio", img: IMG.monitor, specs: { Resolution: "5120 x 2880 (218 PPI) 600 nits", Camera: "12MP Ultra Wide with Center Stage", Audio: "6-Speaker Spatial Audio System", Ports: "1x Thunderbolt 3 (96W) + 3x USB-C" } },
  { id: 58, name: "Samsung T9 Portable SSD 2TB USB 3.2 Gen 2x2", brand: "Samsung", category: "accessories", price: 2590000, oldPrice: 2950000, rating: 4.9, badge: "2000 MB/s", img: IMG.ssd, specs: { Speed: "Up to 2,000 MB/s Read/Write", Protection: "3-Meter Drop Resistant Rubberized", Compatibility: "PC, Mac, iPhone 15/16 Pro ProRes", Encryption: "AES 256-bit Hardware" } },
  { id: 59, name: "Anker Prime 27,650mAh 250W GaN Power Bank", brand: "Anker", category: "accessories", price: 2290000, oldPrice: 2550000, rating: 4.9, badge: "Airline Safe", img: IMG.charger, specs: { Capacity: "27,650 mAh (99.54Wh)", Output: "250W Max (2x USB-C 140W + 1x USB-A)", Display: "Smart OLED Real-Time Wattage", App: "Bluetooth Find & Charge Control" } },
  { id: 60, name: "JBL Charge 5 Wi-Fi Portable Bluetooth Speaker", brand: "JBL", category: "accessories", price: 2350000, oldPrice: 2650000, rating: 4.8, badge: "IP67 Waterproof", img: IMG.speaker, specs: { Output: "40W RMS Racetrack Woofer + Tweeter", Streaming: "Wi-Fi 6, AirPlay, Chromecast, BT 5.3", Battery: "20 Hours + Built-in Powerbank", Durability: "IP67 Waterproof & Dustproof" } },
  { id: 61, name: "DJI Mini 4 Pro Fly More Combo (RC 2)", brand: "DJI", category: "accessories", price: 13900000, oldPrice: 14900000, rating: 4.9, badge: "Under 249g", img: IMG.drone, specs: { Camera: "4K/60fps HDR True Vertical Shooting", Sensing: "Omnidirectional Obstacle Avoidance", Range: "20km O4 Full-HD Transmission", Flight: "3x Intelligent Flight Batteries (102m)" } },
  { id: 62, name: "Apple iPad Pro 13\" M4 256GB Space Black", brand: "Apple", category: "accessories", price: 16900000, oldPrice: 17900000, rating: 5.0, badge: "Tandem OLED", img: IMG.tablet, specs: { Display: "Ultra Retina XDR Tandem OLED", Chip: "Apple M4 (9-Core CPU / 10-Core GPU)", Thickness: "5.1mm Thinnest Apple Product", Support: "Apple Pencil Pro & Magic Keyboard" } },
  { id: 63, name: "Dell UltraSharp U2723QE 27\" 4K IPS Black Monitor", brand: "Dell", category: "accessories", price: 7490000, oldPrice: 8100000, rating: 4.8, badge: "2000:1 Contrast", img: IMG.monitor, specs: { Panel: '27" 4K UHD IPS Black (98% DCI-P3)', Hub: "90W USB-C Power Delivery + RJ45", Ergonomics: "Height, Tilt, Swivel & Pivot", Ports: "HDMI 2.0, DP 1.4, USB-C" } },
  { id: 64, name: "Belkin BoostCharge Pro 3-in-1 Qi2 15W Stand", brand: "Belkin", category: "accessories", price: 1790000, oldPrice: null, rating: 4.7, badge: "Qi2 Certified", img: IMG.charger, specs: { Charging: "15W Qi2 Fast Magnetic Wireless", Devices: "iPhone + Apple Watch + AirPods", Build: "Weighted Chrome & Soft-Touch Base", Included: "36W USB-C Power Supply" } }
];

// ==========================================================
// STATE MANAGEMENT & LOCALSTORAGE
// ==========================================================
const STORAGE_KEYS = {
  CART: "techstore_uz_cart_v1",
  WISHLIST: "techstore_uz_wishlist_v1",
  COMPARE: "techstore_uz_compare_v1",
  THEME: "techstore_uz_theme_v1"
};

let state = {
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [],
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [],
  compare: JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPARE)) || [1, 3], // Pre-loaded 2 flagships for instant demo
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  category: "all",
  brand: "all",
  sort: "featured",
  search: ""
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(state.compare));
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
}

// Format numbers into clean Uzbek Soum strings (e.g., 17,490,000 UZS)
function formatUZS(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " UZS";
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

// ==========================================================
// THEME INITIALIZATION
// ==========================================================
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  state.theme = theme;
  saveState();
}

// ==========================================================
// FILTERING, SORTING & GRID RENDERING
// ==========================================================
function populateBrands() {
  const brandSelect = document.getElementById("brandFilter");
  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
  brands.forEach(brand => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    brandSelect.appendChild(opt);
  });
}

function getFilteredProducts() {
  return PRODUCTS.filter(p => {
    const matchesCat = state.category === "all" || p.category === state.category;
    const matchesBrand = state.brand === "all" || p.brand === state.brand;
    const q = state.search.trim().toLowerCase();
    const specsString = Object.values(p.specs).join(" ").toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      specsString.includes(q);
    return matchesCat && matchesBrand && matchesSearch;
  }).sort((a, b) => {
    switch (state.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name-asc":
        return a.name.localeCompare(b.name);
      default:
        return a.id - b.id;
    }
  });
}

function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const summary = document.getElementById("resultsSummary");
  const resetBtn = document.getElementById("resetFiltersBtn");

  const filtered = getFilteredProducts();
  summary.innerHTML = `Showing <strong>${filtered.length}</strong> of ${PRODUCTS.length} flagship products`;

  const hasActiveFilter =
    state.category !== "all" || state.brand !== "all" || state.search.trim() !== "";
  resetBtn.classList.toggle("hidden", !hasActiveFilter);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered
    .map((p, idx) => {
      const isWished = state.wishlist.includes(p.id);
      const isCompared = state.compare.includes(p.id);
      const specSummary = Object.values(p.specs).slice(0, 2).join(" • ");

      return `
        <article class="product-card" style="animation-delay: ${Math.min(idx * 25, 350)}ms">
          <div class="card-media" onclick="openProductModal(${p.id})">
            <img src="${p.img}" alt="${p.name}" loading="lazy" />
            <div class="card-badges">
              ${p.badge ? `<span class="pill-tag ${p.badge === "Hot Deal" ? "hot" : ""}">${p.badge}</span>` : ""}
            </div>
            <div class="card-quick-actions" onclick="event.stopPropagation()">
              <button class="quick-icon-btn ${isWished ? "active-wish" : ""}" onclick="toggleWishlist(${p.id})" title="Save to Wishlist" aria-label="Wishlist">
                ♥
              </button>
              <button class="quick-icon-btn ${isCompared ? "active-comp" : ""}" onclick="toggleCompare(${p.id})" title="Compare Specs" aria-label="Compare">
                ⇄
              </button>
            </div>
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="brand-label">${p.brand}</span>
              <span class="rating-label">★ ${p.rating.toFixed(1)}</span>
            </div>
            <h3 class="card-title" onclick="openProductModal(${p.id})">${p.name}</h3>
            <p class="card-specs">${specSummary}</p>
            <div class="card-footer">
              <div class="price-block">
                ${p.oldPrice ? `<span class="old-price">${formatUZS(p.oldPrice)}</span>` : ""}
                <span class="current-price">${formatUZS(p.price)}</span>
              </div>
              <button class="add-cart-btn" onclick="addToCart(${p.id})">+ Add</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==========================================================
// CART OPERATIONS
// ==========================================================
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }

  saveState();
  updateBadges();
  renderCartDrawer();
  showToast(`Added "${product.name}" to cart`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== productId);
  }

  saveState();
  updateBadges();
  renderCartDrawer();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  saveState();
  updateBadges();
  renderCartDrawer();
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  state.cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (product) {
      count += item.qty;
      subtotal += product.price * item.qty;
    }
  });
  const shipping = subtotal === 0 || subtotal >= 2000000 ? 0 : 50000;
  return { count, subtotal, shipping, total: subtotal + shipping };
}

function renderCartDrawer() {
  const container = document.getElementById("cartItemsContainer");
  const footer = document.getElementById("cartFooter");
  const { count, subtotal, shipping, total } = getCartTotals();

  document.getElementById("drawerCartCount").textContent = count;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h4>Your cart is empty</h4>
        <p>Add flagship devices to experience instant UZS checkout.</p>
      </div>
    `;
    footer.classList.add("hidden");
    return;
  }

  footer.classList.remove("hidden");
  container.innerHTML = state.cart
    .map(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return "";
      return `
        <div class="drawer-item">
          <img src="${p.img}" alt="${p.name}" />
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <div class="drawer-item-price">${formatUZS(p.price * item.qty)}</div>
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="qty-controls">
                <button class="qty-btn" onclick="updateCartQty(${p.id}, -1)">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${p.id}, 1)">+</button>
              </div>
              <button class="remove-item-btn" onclick="removeFromCart(${p.id})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("cartSubtotal").textContent = formatUZS(subtotal);
  document.getElementById("cartShipping").textContent =
    shipping === 0 ? "FREE" : formatUZS(shipping);
  document.getElementById("cartTotal").textContent = formatUZS(total);
}

// ==========================================================
// WISHLIST OPERATIONS
// ==========================================================
function toggleWishlist(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter(id => id !== productId);
    showToast(`Removed from wishlist`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved "${product.name}" to wishlist`);
  }

  saveState();
  updateBadges();
  renderCatalog();
  renderWishlistDrawer();
}

function renderWishlistDrawer() {
  const container = document.getElementById("wishlistItemsContainer");
  document.getElementById("drawerWishlistCount").textContent = state.wishlist.length;

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">♥</div>
        <h4>No saved devices yet</h4>
        <p>Click the heart icon on any product card to save it here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map(id => {
      const p = PRODUCTS.find(prod => prod.id === id);
      if (!p) return "";
      return `
        <div class="drawer-item">
          <img src="${p.img}" alt="${p.name}" />
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <div class="drawer-item-price">${formatUZS(p.price)}</div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">Move to Cart</button>
              <button class="btn btn-sm btn-outline" onclick="toggleWishlist(${p.id})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// ==========================================================
// PRODUCT COMPARISON
// ==========================================================
function toggleCompare(productId) {
  if (state.compare.includes(productId)) {
    state.compare = state.compare.filter(id => id !== productId);
    showToast("Removed from comparison");
  } else {
    if (state.compare.length >= 4) {
      showToast("Maximum 4 devices can be compared at once");
      return;
    }
    state.compare.push(productId);
    showToast("Added to comparison list");
  }

  saveState();
  updateBadges();
  renderCatalog();
  renderCompareModal();
}

function renderCompareModal() {
  const wrapper = document.getElementById("compareContent");
  const items = state.compare.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    wrapper.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⇄</div>
        <h4>Comparison tray is empty</h4>
        <p>Click the ⇄ icon on up to 4 products to compare specs side-by-side.</p>
      </div>
    `;
    return;
  }

  const allSpecKeys = [...new Set(items.flatMap(item => Object.keys(item.specs)))];

  wrapper.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Device</th>
          ${items
            .map(
              p => `
            <td class="compare-product-head">
              <img src="${p.img}" alt="${p.name}" />
              <strong>${p.name}</strong>
              <div style="margin-top:8px; display:flex; gap:6px;">
                <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">+ Cart</button>
                <button class="btn btn-sm btn-outline" onclick="toggleCompare(${p.id})">Remove</button>
              </div>
            </td>
          `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>Brand</th>
          ${items.map(p => `<td><strong>${p.brand}</strong></td>`).join("")}
        </tr>
        <tr>
          <th>Price (UZS)</th>
          ${items.map(p => `<td style="color:var(--accent); font-weight:700;">${formatUZS(p.price)}</td>`).join("")}
        </tr>
        <tr>
          <th>Rating</th>
          ${items.map(p => `<td>★ ${p.rating.toFixed(1)} / 5.0</td>`).join("")}
        </tr>
        ${allSpecKeys
          .map(
            key => `
          <tr>
            <th>${key}</th>
            ${items.map(p => `<td>${p.specs[key] || "—"}</td>`).join("")}
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

// ==========================================================
// PRODUCT DETAIL MODAL
// ==========================================================
function openProductModal(productId) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;

  const isWished = state.wishlist.includes(p.id);
  const content = document.getElementById("productModalContent");

  content.innerHTML = `
    <div class="detail-grid">
      <div class="detail-img-box">
        <img src="${p.img}" alt="${p.name}" />
      </div>
      <div>
        <div class="card-meta">
          <span class="brand-label">${p.brand} • ${p.category.toUpperCase()}</span>
          <span class="rating-label">★ ${p.rating.toFixed(1)} Verified Rating</span>
        </div>
        <h2 style="font-size:1.55rem; margin:6px 0 12px;">${p.name}</h2>
        <div style="margin-bottom:14px;">
          ${p.oldPrice ? `<span class="old-price" style="font-size:0.9rem; margin-right:10px;">${formatUZS(p.oldPrice)}</span>` : ""}
          <strong style="font-size:1.5rem; font-family:'Space Grotesk',sans-serif; color:var(--accent);">${formatUZS(p.price)}</strong>
        </div>
        <ul class="spec-list">
          ${Object.entries(p.specs)
            .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
            .join("")}
        </ul>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button class="btn btn-primary" style="flex:1;" onclick="addToCart(${p.id}); closeAllOverlays();">Add to Cart</button>
          <button class="btn btn-glass" onclick="toggleWishlist(${p.id}); openProductModal(${p.id});">
            ${isWished ? "♥ Saved" : "♡ Wishlist"}
          </button>
          <button class="btn btn-glass" onclick="toggleCompare(${p.id})">⇄ Compare</button>
        </div>
      </div>
    </div>
  `;

  openOverlay("productModal");
}

// ==========================================================
// OVERLAYS (DRAWERS & MODALS) & CHECKOUT
// ==========================================================
function openOverlay(id) {
  closeAllOverlays();
  const el = document.getElementById(id);
  const backdrop = document.getElementById("backdrop");
  backdrop.classList.remove("hidden");

  if (el.classList.contains("drawer")) {
    el.classList.add("open");
  } else {
    el.classList.remove("hidden");
  }
}

function closeAllOverlays() {
  document.getElementById("backdrop").classList.add("hidden");
  document.querySelectorAll(".drawer").forEach(d => d.classList.remove("open"));
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
}

function updateBadges() {
  const { count } = getCartTotals();
  document.getElementById("cartCount").textContent = count;
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  document.getElementById("compareCount").textContent = state.compare.length;
}

function openCheckoutModal() {
  const { count, total } = getCartTotals();
  if (count === 0) {
    showToast("Your cart is empty");
    return;
  }

  document.getElementById("checkoutItemCount").textContent = count;
  document.getElementById("checkoutTotalAmount").textContent = formatUZS(total);
  openOverlay("checkoutModal");
}

// ==========================================================
// EVENT LISTENERS & INITIALIZATION
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  populateBrands();
  updateBadges();
  renderCatalog();
  renderCartDrawer();
  renderWishlistDrawer();
  renderCompareModal();

  // Theme Toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Search Input
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", e => {
    state.search = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.search);
    renderCatalog();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    clearSearchBtn.classList.add("hidden");
    renderCatalog();
  });

  // Category Tabs
  document.getElementById("categoryTabs").addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
    renderCatalog();
  });

  // Footer Category Links
  document.querySelectorAll("[data-footer-cat]").forEach(link => {
    link.addEventListener("click", () => {
      const cat = link.dataset.footerCat;
      state.category = cat;
      document.querySelectorAll(".tab-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.category === cat);
      });
      renderCatalog();
    });
  });

  // Brand & Sort Selects
  document.getElementById("brandFilter").addEventListener("change", e => {
    state.brand = e.target.value;
    renderCatalog();
  });

  document.getElementById("sortSelect").addEventListener("change", e => {
    state.sort = e.target.value;
    renderCatalog();
  });

  // Reset Filters
  const resetAllFilters = () => {
    state.category = "all";
    state.brand = "all";
    state.sort = "featured";
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    document.getElementById("brandFilter").value = "all";
    document.getElementById("sortSelect").value = "featured";
    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    renderCatalog();
  };

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);
  document.getElementById("resetLogo").addEventListener("click", resetAllFilters);

  // Drawers & Modals Triggers
  document.getElementById("cartBtn").addEventListener("click", () => {
    renderCartDrawer();
    openOverlay("cartDrawer");
  });

  document.getElementById("wishlistBtn").addEventListener("click", () => {
    renderWishlistDrawer();
    openOverlay("wishlistDrawer");
  });

  document.getElementById("compareBtn").addEventListener("click", () => {
    renderCompareModal();
    openOverlay("compareModal");
  });

  document.getElementById("heroComparePromo").addEventListener("click", () => {
    renderCompareModal();
    openOverlay("compareModal");
  });

  document.getElementById("clearCompareBtn").addEventListener("click", () => {
    state.compare = [];
    saveState();
    updateBadges();
    renderCatalog();
    renderCompareModal();
  });

  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);

  // Close Overlays
  document.getElementById("backdrop").addEventListener("click", closeAllOverlays);
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", closeAllOverlays);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeAllOverlays();
  });

  // Checkout Submission
  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const city = document.getElementById("custCity").value;
    const payment = document.getElementById("paymentMethod").value;
    const { total } = getCartTotals();
    const orderNum = "TS-" + Math.floor(100000 + Math.random() * 900000);

    state.cart = [];
    saveState();
    updateBadges();
    renderCartDrawer();

    document.getElementById("checkoutContent").innerHTML = `
      <div class="order-success-box">
        <div class="success-check">✓</div>
        <h2>Order Confirmed!</h2>
        <p class="muted-text" style="margin:8px 0 18px;">
          Thank you, <strong>${name}</strong>! Your order <strong>#${orderNum}</strong> for <strong>${formatUZS(total)}</strong> via <strong>${payment}</strong> is scheduled for express courier dispatch to <strong>${city}</strong>.
        </p>
        <button class="btn btn-primary" onclick="location.reload()">Continue Shopping</button>
      </div>
    `;
  });
});