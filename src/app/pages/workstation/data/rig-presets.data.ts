import {
  PcRigProfileConfig
} from '@models/workstation.models';

/** Preset PC rigs selectable in the Workstation lab. */

/**
 * Retrieves all available PC rig preset profiles.
 */
export function getRigPresets(): Array<PcRigProfileConfig> {
  return [
    {
      id: 'darkflash-leo',
      name: 'darkFlash Leo Studio Rig',
      badge: 'ATX Mid-Tower • RTX 3060 12GB • 750W Gold',
      tagline: 'High-Airflow Linear Wind Tunnel Studio Workstation',
      caseName: 'darkFlash Leo (Leo TG) ATX Mid-Tower',
      caseDimensions: '349 x 190 x 430 mm',
      cpuName: 'Intel Core i5-10400F (6C/12T • 4.30 GHz)',
      cpuId: 'i5-10400f',
      gpuName: 'NVIDIA GeForce RTX 3060 12GB (Triple-Fan Edition)',
      gpuId: 'rtx-3060',
      coolerId: 'ag400',
      fanModelId: 'cl6-argb',
      layoutId: 'standard-mesh',
      psuName: '750W 80 PLUS Gold Certified',
      ramName: '32GB Dual-Channel DDR4 3200MHz',
      storagePrimary: '1TB High-Speed NVMe M.2 SSD',
      storageSecondary: '750GB High-Performance SATA SSD',
      motherboard: 'Intel B460 / B560 Chipset Board',
      monitor: 'Gigabyte 25" Full HD 200Hz IPS Gaming Monitor',
      description:
        'Studio development workstation in the darkFlash Leo ATX mid-tower chassis featuring a 6-fan array, DeepCool AG400 220W cooler, and NVIDIA GeForce RTX 3060 with 12GB GDDR6 VRAM for local AI and full-stack compilation.'
    },
    {
      id: 'deepcool-matrexx40',
      name: 'DeepCool MATREXX 40 3FS Dev Station',
      badge: 'Micro-ATX • i5-12400 • R7 360 2GB • Samsung 980 PRO',
      tagline: 'High-Density Micro-ATX Alder Lake High-Airflow Rig',
      caseName: 'DeepCool MATREXX 40 3FS Mid-Tower',
      caseDimensions: '400 x 215 x 431 mm',
      cpuName: 'Intel Core i5-12400 (6 Golden Cove P-Cores / 12T • 4.40 GHz)',
      cpuId: 'i5-12400',
      gpuName: 'AMD Radeon R7 360 2GB GDDR5 (100W 6-Pin PCIe)',
      gpuId: 'r7-360',
      coolerId: 'ag400',
      fanModelId: 'deepcool-3fs',
      layoutId: 'matrexx-40',
      psuName: 'Corsair CV650 (650W 80+ Bronze Certified)',
      ramName: 'Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz CL16',
      storagePrimary: 'Samsung 980 PRO 250GB PCIe 4.0 NVMe M.2 SSD (6,400 MB/s)',
      storageSecondary: '2TB High-Capacity 7200 RPM Hard Drive',
      motherboard: 'Gigabyte B660M DS3H DDR4 (Micro-ATX • 2.5GbE)',
      monitor: 'ASUS VA249HG 23.8" Full HD 120Hz IPS Eye Care',
      keyboard: 'Dareu A87 Alpha Tenkeyless (TKL) Mechanical Keyboard',
      description:
        'Dedicated engineering workstation inside the DeepCool MATREXX 40 3FS high-airflow mesh chassis. Powered by 12th Gen Intel Core i5-12400 on Gigabyte B660M DS3H with Samsung 980 PRO PCIe 4.0 NVMe, Corsair Vengeance LPX RAM, AMD Radeon R7 360 2GB, Corsair CV650 PSU, and 3 pre-installed 120mm Tri-Color LED fans.'
    },
    {
      id: 'maxcool-mc5',
      name: 'Maxcool Inferno MC5 Rig',
      badge: 'Mid-Tower • Ryzen 5 5600 • GTX 1650 Super • 450W Bronze',
      tagline: 'High-Airflow 5-Fan Array & AMD Zen 3 Precision Dev Rig',
      caseName: 'Maxcool Inferno MC5 High-Airflow Chassis',
      caseDimensions: '380 x 200 x 450 mm',
      cpuName: 'AMD Ryzen 5 5600 (6C/12T • 4.40 GHz Max Boost)',
      cpuId: 'r5-5600',
      gpuName: 'NVIDIA GeForce GTX 1650 Super 4GB GDDR6',
      gpuId: 'gtx-1650s',
      coolerId: 'ak400',
      fanModelId: 'maxcool-mc5-fan',
      layoutId: 'maxcool-mc5',
      psuName: '450W 80 PLUS Bronze Certified',
      ramName: '16GB (2x8GB) Dual-Channel DDR4 3200MHz',
      storagePrimary: '512GB PCIe 4.0 NVMe M.2 SSD',
      storageSecondary: '1TB High-Performance SATA SSD',
      motherboard: 'Gigabyte B550M DS3H AC WiFi (Micro-ATX • PCIe 4.0 • Wi-Fi + BT)',
      monitor: 'Gigabyte 25" Full HD 200Hz IPS Gaming Monitor',
      description:
        'Balanced engineering and high-efficiency workstation built inside the Maxcool Inferno MC5 chassis. Equipped with AMD Ryzen 5 5600 on Gigabyte B550M DS3H AC WiFi, cooled by DeepCool AK400, 16GB Dual-Channel DDR4 3200MHz, NVIDIA GeForce GTX 1650 Super 4GB GDDR6, 450W Bronze PSU, and a 5-fan chimney array (2 intake, 3 exhaust).'
    }
  ];
}
