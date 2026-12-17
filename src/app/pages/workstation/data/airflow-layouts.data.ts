import {
  AirflowLayout,
  FanSpeedConfig
} from '@models/workstation.models';

/** Chassis airflow layouts and fan speed profiles. */

/**
 * Retrieves the available airflow layout models for interactive comparison.
 *
 * @returns Array of AirflowLayout objects.
 */
export function getAirflowLayouts(): Array<AirflowLayout> {
  return [
    {
      id: 'standard-mesh',
      name: 'DarkFlash Leo Setup (Your Build)',
      subtitle: 'Front Mesh Straight-Through High Airflow',
      caseName: 'DarkFlash Leo ATX Mid-Tower',
      pressureType: 'Positive',
      description:
        'Features 3 front 120mm intake fans pulling fresh air through the hexagonal front mesh, direct front-to-back transfer through the DeepCool AG400 tower cooler, and 1 rear 120mm exhaust fan. Generates strong positive air pressure which actively prevents dust from entering through unfiltered gaps.',
      intakeTotalCfm: 145,
      exhaustTotalCfm: 55,
      fans: [
        {
          id: 'front-fan-1',
          name: 'Front Fan 1 (Top)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1250,
          cfm: 48,
          noiseDb: 22,
          description: 'Feeds fresh ambient air directly into the DeepCool AG400 CPU cooler and RAM modules.'
        },
        {
          id: 'front-fan-2',
          name: 'Front Fan 2 (Middle)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1250,
          cfm: 48,
          noiseDb: 22,
          description: 'Provides direct cool air stream to the RTX 3060 triple fans and motherboard chipset.'
        },
        {
          id: 'front-fan-3',
          name: 'Front Fan 3 (Bottom & PSU)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1250,
          cfm: 48,
          noiseDb: 22,
          description: 'Dual-zone intake: supplies cold air to the lower motherboard/PCIe area and feeds directly into the PSU shroud cutout, cooling the 3.5" HDD cage and 750W PSU intake fan.'
        },
        {
          id: 'cpu-cooler-fan',
          name: 'DeepCool AG400 PWM Fan',
          type: 'intake',
          position: 'cpu',
          sizeMm: 120,
          rpm: 1350,
          cfm: 58,
          noiseDb: 24,
          description: 'Forces high static pressure air directly through the 4-heatpipe matrix fin tower toward the rear.'
        },
        {
          id: 'rear-fan-1',
          name: 'Rear Exhaust Fan',
          type: 'exhaust',
          position: 'rear',
          sizeMm: 120,
          rpm: 1300,
          cfm: 55,
          noiseDb: 23,
          description: 'Evacuates heated air exiting the AG400 tower cooler and upper GPU exhaust plume.'
        },
        {
          id: 'leo-top-fan-1',
          name: 'Top Exhaust Fan 1 (Rear-Top)',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Installed in top slot #1 under the magnetic filter. Directly exhausts hot rising convection air behind the CPU cooler.'
        },
        {
          id: 'leo-top-fan-2',
          name: 'Top Exhaust Fan 2 (Front-Top)',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Installed in top slot #2 under the magnetic filter. Completes the full 6-fan array for accelerated high-load heat evacuation.'
        }
      ],
      advantages: [
        'High positive pressure (+90 CFM margin) keeps dust out through non-filtered case seams',
        'Linear front-to-back laminar flow with zero turbulence or recirculating hot pockets',
        'Front bottom fan actively feeds fresh intake air into the lower PSU shroud and drive bay',
        'Expandable top magnetic mount supports up to 2x 120mm fans for custom thermal tuning',
        'DeepCool AG400 fan perfectly aligned with the rear exhaust fan for immediate heat evacuation'
      ]
    },
    {
      id: 'matrexx-40',
      name: 'DeepCool MATREXX 40 3FS (Your Build)',
      subtitle: 'Micro-ATX Mesh High-Airflow Aerodynamics',
      caseName: 'DeepCool MATREXX 40 3FS Mid-Tower',
      pressureType: 'Positive',
      description:
        'Features 3 pre-installed 120mm Tri-Color LED fans: 2 front intake fans (Front Bottom + Front Middle) pulling fresh cool air through the high-permeability geometric mesh front panel, direct horizontal flow across the Gigabyte B660M DS3H and Intel Core i5-12400, feeding the AMD Radeon R7 360, and 1 rear 120mm exhaust fan. Features 2 optional top 120mm fan positions (Top Rear & Top Front) under a magnetic dust filter.',
      intakeTotalCfm: 104,
      exhaustTotalCfm: 52,
      fans: [
        {
          id: 'matrexx-front-mid',
          name: 'Front Middle Intake Fan (Pre-installed 120mm LED)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1200,
          cfm: 52,
          noiseDb: 22,
          description: 'Upper front intake: channels fresh cool ambient air directly across the Intel Core i5-12400 CPU heatsink, Corsair Vengeance LPX RAM, and Samsung 980 PRO PCIe 4.0 NVMe SSD.'
        },
        {
          id: 'matrexx-front-bot',
          name: 'Front Bottom Intake Fan (Pre-installed 120mm LED)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1200,
          cfm: 52,
          noiseDb: 22,
          description: 'Lower front intake: feeds directly into the AMD Radeon R7 360 2GB graphics card intake fan and supplies airflow toward the lower 2TB HDD drive cage and Corsair CV650 PSU compartment.'
        },
        {
          id: 'cpu-cooler-fan',
          name: 'CPU Cooler Fan (Intel Laminar RM1 / AG400)',
          type: 'intake',
          position: 'cpu',
          sizeMm: 120,
          rpm: 1350,
          cfm: 54,
          noiseDb: 23,
          description: 'Direct cooling for the 65W/117W Intel Core i5-12400 6-Core processor, exhausting heat rearward.'
        },
        {
          id: 'matrexx-rear',
          name: 'Rear Exhaust Fan (Pre-installed 120mm LED)',
          type: 'exhaust',
          position: 'rear',
          sizeMm: 120,
          rpm: 1200,
          cfm: 52,
          noiseDb: 22,
          description: 'Directly evacuates hot air exiting the CPU socket area and upper GPU backplate plume out of the chassis.'
        },
        {
          id: 'leo-top-fan-1',
          name: 'Top Rear Optional Fan (Slot #1, 120mm)',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Top-Rear 120mm optional exhaust mount under the magnetic mesh. Extracts natural convection heat rising off the VRMs and CPU.'
        },
        {
          id: 'leo-top-fan-2',
          name: 'Top Front Optional Fan (Slot #2, 120mm)',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Top-Front 120mm optional mount. Can be configured for auxiliary exhaust or downward intake directly over the Corsair Vengeance LPX memory slots.'
        }
      ],
      advantages: [
        'Pre-installed 3x 120mm Tri-Color LED fans provide immediate out-of-the-box positive pressure (+52 CFM net)',
        'Optimized Micro-ATX chassis volume (400 × 215 × 431 mm) ensures dense, efficient front-to-back laminar air movement',
        'Front middle fan delivers direct uninhibited airflow to the Samsung 980 PRO PCIe 4.0 M.2 SSD and B660M VRMs',
        'Dedicated lower intake path prevents the 100W AMD Radeon R7 360 and 2TB HDD from creating heat recirculations',
        'Top magnetic dust filter supports up to 2x 120mm/140mm fans or 240mm liquid cooling radiator'
      ]
    },
    {
      id: 'maxcool-mc5',
      name: 'Maxcool Inferno MC5 (5-Fan Setup)',
      subtitle: 'Dual Front Intake & Triple Chimney Exhaust',
      caseName: 'Maxcool Inferno MC5 High-Airflow Mid-Tower',
      pressureType: 'Negative',
      description:
        'Equipped with 5x 120mm ARGB fans: 2 front intake fans drawing fresh cool air across the AMD Ryzen 5 5600 and GTX 1650 Super, 1 rear exhaust fan, and 2 top exhaust fans creating accelerated vertical chimney heat extraction. Rapidly evacuates rising thermal plumes from the DeepCool AK400 and GPU.',
      intakeTotalCfm: 104,
      exhaustTotalCfm: 132,
      fans: [
        {
          id: 'mc5-front-top',
          name: 'Front Upper Intake Fan (120mm ARGB)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1200,
          cfm: 52,
          noiseDb: 22,
          description: 'Upper intake fan: channels fresh ambient air directly across the DeepCool AK400 CPU cooler, 16GB DDR4 RAM, and Gigabyte B550M VRMs.'
        },
        {
          id: 'mc5-front-bot',
          name: 'Front Lower Intake Fan (120mm ARGB)',
          type: 'intake',
          position: 'front',
          sizeMm: 120,
          rpm: 1200,
          cfm: 52,
          noiseDb: 22,
          description: 'Lower intake fan: delivers cool airflow to the GTX 1650 Super dual axial intake fans and lower 450W PSU shroud.'
        },
        {
          id: 'cpu-cooler-fan',
          name: 'DeepCool AK400 FDB PWM Fan',
          type: 'intake',
          position: 'cpu',
          sizeMm: 120,
          rpm: 1350,
          cfm: 66,
          noiseDb: 24,
          description: 'Fluid Dynamic Bearing (FDB) 120mm fan driving airflow through the 4-heatpipe matrix fin tower toward the rear exhaust.'
        },
        {
          id: 'mc5-rear',
          name: 'Rear Exhaust Fan (120mm ARGB)',
          type: 'exhaust',
          position: 'rear',
          sizeMm: 120,
          rpm: 1200,
          cfm: 52,
          noiseDb: 22,
          description: 'Rapidly exhausts heated air exiting the DeepCool AK400 tower cooler out the back of the chassis.'
        },
        {
          id: 'leo-top-fan-1',
          name: 'Top Rear Exhaust Fan (Slot #1, 120mm ARGB)',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Primary chimney exhaust: extracts natural convection heat rising directly above the CPU and motherboard VRM.'
        },
        {
          id: 'leo-top-fan-2',
          name: 'Top Front Exhaust Fan (Slot #2, 120mm ARGB)',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Secondary chimney exhaust: pulls rising warm air above the RAM and upper front intake corridor, accelerating total chamber air exchange.'
        }
      ],
      advantages: [
        'Full 5-fan chimney array accelerates continuous air exchange, dropping VRM and GPU hotspot temps by up to 6°C',
        'DeepCool AK400 matrix fin cooler perfectly aligned with the rear exhaust fan for zero thermal turbulence',
        'Dual front 120mm intake fans deliver dedicated laminar streams to CPU and GPU zones',
        'Dual top exhaust fans prevent rising GPU warm air from lingering inside the upper chassis ceiling',
        'Low total system power draw (~200W peak) allows quiet operation at balanced 1,100-1,200 RPM fan speeds'
      ]
    },
    {
      id: 'dual-chamber',
      name: 'Dual-Chamber / Panoramic (Comparison Mode)',
      subtitle: 'Bottom-to-Top Chimney & Side Intake Flow',
      caseName: 'Panoramic Dual-Chamber Chassis',
      pressureType: 'Positive',
      description:
        'Utilizes bottom intake fans to leverage natural thermal convection (hot air rises), paired with side intake fans and top 360mm exhaust radiator. High visual showcase aesthetic with vertical chimney airflow path.',
      intakeTotalCfm: 180,
      exhaustTotalCfm: 130,
      fans: [
        {
          id: 'side-fan-1',
          name: 'Side Fan 1 (Top)',
          type: 'intake',
          position: 'side',
          sizeMm: 120,
          rpm: 1200,
          cfm: 45,
          noiseDb: 21,
          description: 'Draws cool air from the side panel directly across motherboard and RAM.'
        },
        {
          id: 'side-fan-2',
          name: 'Side Fan 2 (Bottom)',
          type: 'intake',
          position: 'side',
          sizeMm: 120,
          rpm: 1200,
          cfm: 45,
          noiseDb: 21,
          description: 'Feeds fresh air toward CPU cooler and upper GPU backplate.'
        },
        {
          id: 'bottom-fan-1',
          name: 'Bottom Fan 1',
          type: 'intake',
          position: 'bottom',
          sizeMm: 120,
          rpm: 1100,
          cfm: 45,
          noiseDb: 20,
          description: 'Forces cool floor-level air straight up into the graphics card fans.'
        },
        {
          id: 'bottom-fan-2',
          name: 'Bottom Fan 2',
          type: 'intake',
          position: 'bottom',
          sizeMm: 120,
          rpm: 1100,
          cfm: 45,
          noiseDb: 20,
          description: 'Feeds vertical chimney airflow assisting natural heat rise.'
        },
        {
          id: 'top-fan-1',
          name: 'Top Exhaust Fan 1',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 45,
          noiseDb: 21,
          description: 'Expels hot rising air through top ventilation grille.'
        },
        {
          id: 'top-fan-2',
          name: 'Top Exhaust Fan 2',
          type: 'exhaust',
          position: 'top',
          sizeMm: 120,
          rpm: 1200,
          cfm: 45,
          noiseDb: 21,
          description: 'Expels thermal exhaust from CPU zone out through the ceiling.'
        },
        {
          id: 'rear-fan-dc',
          name: 'Rear Exhaust Fan',
          type: 'exhaust',
          position: 'rear',
          sizeMm: 120,
          rpm: 1200,
          cfm: 40,
          noiseDb: 21,
          description: 'Assists horizontal air evacuation behind the CPU socket.'
        }
      ],
      advantages: [
        'Vertical chimney effect works naturally with thermal physics',
        'Direct perpendicular airflow into GPU cooling intake',
        'Glass front and side panels offer 180° visual presentation'
      ]
    }
  ];
}

/**
 * Retrieves fan speed presets (silent, balanced, turbo) with simulated acoustic and thermal stats.
 *
 * @returns Array of FanSpeedConfig objects.
 */
export function getSpeedProfiles(): Array<FanSpeedConfig> {
  return [
    {
      profile: 'silent',
      label: 'Silent / Idle',
      icon: 'fa-feather',
      multiplier: 0.65,
      intakeRpm: 800,
      exhaustRpm: 850,
      cpuRpm: 900,
      noiseLevel: '18.4 dB(A) • Whisper Quiet',
      ambientTempC: 25,
      cpuTempC: 38,
      gpuTempC: 41
    },
    {
      profile: 'balanced',
      label: 'Balanced / Workload',
      icon: 'fa-sliders',
      multiplier: 1.0,
      intakeRpm: 1250,
      exhaustRpm: 1300,
      cpuRpm: 1350,
      noiseLevel: '24.2 dB(A) • Gentle Breeze',
      ambientTempC: 25,
      cpuTempC: 56,
      gpuTempC: 62
    },
    {
      profile: 'turbo',
      label: 'Turbo / High Gaming',
      icon: 'fa-bolt-lightning',
      multiplier: 1.45,
      intakeRpm: 1800,
      exhaustRpm: 1850,
      cpuRpm: 1950,
      noiseLevel: '31.5 dB(A) • Maximum Airflow',
      ambientTempC: 25,
      cpuTempC: 66,
      gpuTempC: 69
    }
  ];
}
