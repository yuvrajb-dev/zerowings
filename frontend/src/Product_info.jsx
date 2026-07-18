import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductPage from './components/Product_Page';
import SEO from './components/SEO';



const mockProducts = {
    1: {
        title: "Facade Cleaning Drone",
        subtitle: "High Altitude Building Cleaning System.",
        overviewText: "Autonomous facade cleaning system for high rise buildings using advanced pressure technology and stabilized arms for precise surface cleaning without scaffolding.",
        featuresText: "• Adjustable pressure nozzles\n• Stabilized cleaning arm\n• High altitude capability\n• Real time navigation\n• Safety focused design.",
        specificationsText: "MaxAltitude : 150m\nPressureRange : 100-150bar\nCoveragePM : 100-200 m² per hour240V AC\nPayloadCapacity : 3Kg\n CoverageArea : Up to 15 story buildings",
        performanceText: "Built for urban environments, the Facade Cleaning Drone eliminates the need for dangerous scaffolding operations while delivering consistent, efficient cleaning of building exteriors."
    },
    2: {
        title: "Moving Platform VTOL",
        subtitle: "Autonomous Maritime VTOL System.",
        overviewText: "An indigenous Indian prototype VTOL system engineered for autonomous takeoff and landing on moving ships, enabling persistent maritime surveillance, emergency response, and lightweight cargo delivery in challenging naval environments. Designed for Navy, Coast Guard, Merchant Navy, and Port Authorities. Operating drones from ships introduces unique challenges: deck motion, electromagnetic interference, limited space, and dynamic recovery conditions. The Moving Platform VTOL is purpose built to address these constraints with autonomous ship landing capability, marker based precision landing, and EMI resilient navigation stack suitable for shipborne radar environments.",
        featuresText: "• Autonomous VTOL takeoff & landing on moving ships\n• GPS beacon assisted recovery\n• 4K RGB + Thermal imaging\n• Up to 20 km operational range\n• EMI-resilient navigation stack",
        specificationsText: "MTOW: 12 kg\nEndurance: Up to 2 hours\nPayload: 3 kg\nCruiseSpeed: 17–22 m/s\MaxAltitude: 3000m\nStructure: Carbon Fiber airframe",
        performanceText: "The Moving Platform VTOL delivers reliable maritime aerial operations with autonomous VTOL takeoff and landing on moving ships using marker based precision landing and GPS beacon-assisted recovery. Equipped with 3-axis stabilized gimbal, 4K RGB camera, and 640×512 thermal imaging, it enables persistent surveillance and emergency response with up to 2 hours endurance. The system supports fully autonomous missions including waypoint based surveillance, orbit operations, and moving-ship takeoff/recovery with manual override available during all flight phases. With a 20 km operational range and EMI resilient navigation, it reliably operates in RF dense maritime environments while maintaining encrypted command and video links for secure communications."
    },
    3: {
        title: "Thermal Inspection Drone",
        subtitle: "Autonomous Thermal Inspection Drone",
        overviewText: "An advanced multirotor quadcopter equipped with uncooled thermal imaging sensors for infrastructure inspection, predictive maintenance, and industrial surveillance. Features a foldable carbon fiber airframe with integrated 3 axis gimbal stabilization for precise thermal and RGB imaging. Designed for manual, assisted, and fully autonomous mission planning with hot swappable battery capability for extended operations. The platform delivers accurate temperature mapping and real-time diagnostics across demanding industrial environments and field deployments.",
        featuresText: "• 640×512 thermal resolution with 12µm pixel pitch\n• 4K RGB camera with 6× digital zoom and 3 axis gimbal\n• 60 minutes endurance with thermal payload\n• Hot swappable battery system\n• Autonomous mission planning capability\n• Maximum wind resistance Level 6",
        specificationsText: "Airframe: Quadcopter, Carbon Fiber, Foldable\nDimensions: 650 mm wheelbase\nWeight: 1.5 kg (empty)\nMax Payload: Up to 2 kg\nMax Altitude: 120 m (regulatory)\nThermal Sensor: Uncooled VOx, 640×512, 8-14µm\nThermal Sensitivity: <=50mK (NETD)\nRGB Camera: 4K UHD with 3-axis gimbal\nEndurance: 60 minutes (with thermal payload)",
        performanceText: "Built for continuous industrial inspection operations, the thermal drone delivers precise temperature mapping for predictive maintenance, asset monitoring, and emergency response. The uncooled thermal sensor with 50mK sensitivity enables accurate diagnostics across infrastructure inspections, electrical assessments, and surveillance applications. Engineered for harsh field conditions with Level 6 wind resistance and integrated vibration isolation, it maintains thermal accuracy in demanding environments. The autonomous mission planning capability combined with 60 minute endurance makes it ideal for large scale infrastructure surveys and real time thermal analysis."
    },
    4: {
        title: "Zerowings Dock",
        subtitle: "Autonomous drone operations. Always ready. Built for real missions.",
        overviewText: "Zerowings Dock is an all weather, autonomous Drone in a Box system designed for continuous remote operations. Powered by battery swap automation and a payload ready drone platform, it enables high uptime missions without on site pilots. Designed for industrial and security deployments, it enables scheduled missions, automated battery swaps, and continuous readiness without on site pilots. The system manages the complete mission lifecycle from takeoff to data delivery with enterprise-grade reliability.",
        featuresText: "• 24×7 autonomous readiness\n• Battery Swap. Not Charging.\n• Weather resistant outdoor enclosure\n• Modular payload swapping \n• Remote operations from anywhere\n• Secure encrypted data transmission",
        specificationsText: "SystemType: Autonomous Drone in a Box\nBatterySwap: Automated hot swap mechanism\nPayloadCapacity: Up to 2 kg\nEndurance: 45-60 minutes per battery\Connectivity: Ethernet & cellular backup\Weatherproofing: IP54 rated outdoor enclosure",
        performanceText: "Zerowings Dock enables fully autonomous drone missions with launch, land, battery exchange, data upload, and repeat cycles without human intervention. When a mission is triggered, the system is ready instantly, not waiting to charge. Built for continuous operations in industrial environments, Zerowings Dock ensures uninterrupted aerial monitoring with minimal human intervention. Engineered for harsh, unattended environments with weather-resistant enclosure and integrated safety diagnostics for enterprise grade uptime."
    },
    5: {
        title: "ZW SolarWash",
        subtitle: "Fully Autonomous Solar Panel Cleaning Drone",
        overviewText: "ZW SolarWash is a fully autonomous hexacopter based cleaning drone engineered for utility scale ground mounted solar farms with precision non contact water spray technology. Powered by RTK based centimeter level positioning, it delivers systematic grid based cleaning with terrain following radar maintaining constant panel standoff distance. The system carries a 16-liter onboard tank with high pressure pump capable of covering 200 m² per minute, cleaning approximately 1 acre in 30 minutes in autonomous mode. Equipped with 360° obstacle detection LiDAR and intelligent mission logic, it operates with zero structural damage risk while automatically resuming operations after battery or water refills.",
        featuresText: "• Precision water mist spray system\n• Terrain-following radar for constant standoff\n• 200 m² per minute coverage rate\n• RTK-based centimeter level positioning\n• 360° obstacle detection LiDAR\n• Hot swappable battery and water tank system",
        specificationsText: "WaterUsage: 0.5 L per 100 m²\nCoveragePM: 500 m² per mission\nEndurance: 30 minutes\n PayloadCapacity: 2 kg water tank\nOperatingTemperature: -10°C to 50°C\n SystemType: Autonomous",
        performanceText: "ZW SolarWash delivers unmatched productivity for large scale solar farm maintenance, covering approximately 1 acre every 30 minutes using fully autonomous RTK based operations. The 16 liter onboard tank combined with 250 PSI high pressure spray system removes soiling and dust without structural damage or excessive water consumption. Terrain following radar maintains precise panel standoff distance while 360° obstacle detection ensures safe autonomous operation in complex farm layouts. Intelligent mission logic enables automatic resumption after battery or water refills, minimizing downtime and maximizing cleaning efficiency for utility-scale deployments."
    }
};

const ProductInfo = () => {
    const { id } = useParams();
    const [productData, setProductData] = useState(null);

    useEffect(() => {
        // Select the product data based on the ID, fallback to 1 if not found
        const selectedProduct = mockProducts[id] || mockProducts[1];
        
        // Dynamically assign image folder for products 1-4. Default to product1 otherwise.
        const folderId = [1, 2, 3, 4].includes(Number(id)) ? id : 1;

        setProductData({
            ...selectedProduct,
            desktopVideo: `/Desktop_View_Product/Desktop_Product_${folderId}.mp4`,
            mobileVideo: `/Mobile_Res_Product/Product_Res_${folderId}.mp4`
        });
    }, [id]);

    if (!productData) return <div>Loading...</div>;

    const productSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": productData.title,
        "description": productData.overviewText,
        "brand": {
            "@type": "Brand",
            "name": "Zerowings Aerospace"
        }
    };

    return (
        <>
            <SEO 
                title={productData.title} 
                description={productData.subtitle} 
                url={`/product/${id}`} 
                schema={productSchema}
            />
            <ProductPage
                title={productData.title}
                subtitle={productData.subtitle}
                desktopVideo={productData.desktopVideo}
                mobileVideo={productData.mobileVideo}
                overviewText={productData.overviewText}
                featuresText={productData.featuresText}
                specificationsText={productData.specificationsText}
                performanceText={productData.performanceText}
            />
        </>
    );
};

export default ProductInfo;
