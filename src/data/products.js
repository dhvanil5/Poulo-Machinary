import airJetImg from '../assets/images/airjet_loom.png';
import waterJetImg from '../assets/images/water_jet_loom.png';

export const productsList = [
  {
    id: 1,
    name: 'Poulo AJ-910 Air Jet Loom',
    category: 'air',
    subtitle: 'High-Speed Automated Air Weaving',
    image: airJetImg,
    specsSummary: [
      'Speed: Stable 1000 - 1200 RPM',
      'Reed Width: 190cm - 360cm customizable',
      'Weft Insertion: Multi-nozzle electromagnetic system',
      'Shedding: Crank, Cam, or Electronic Dobby'
    ],
    details: {
      intro: 'The Poulo AJ-910 is our flagship air jet loom, engineered for premium apparel and home textile manufacturing. It features dual-pressure air tank integration and intelligent nozzle controls that reduce compressed air energy consumption by up to 20%.',
      specs: [
        {
          group: 'Reed Space',
          items: {
            'Nominal Reed Width': '190, 210, 230, 250, 280, 340, 360 cm',
            'Useful Reed Width': 'Same as nominal width with maximum reduction of 60 cm (190-250 cm models); up to 80 cm reduction for 280 cm and above'
          }
        },
        {
          group: 'Working Range',
          items: {
            'Weft Selection': 'Short yarn: 100S~5S using yarns from 50D~900D',
            'Color Selection': '2-color mixing; optional 4-color and 6-color configurations'
          }
        },
        {
          group: 'Drive System',
          items: {
            'Start Mode': 'Hyper start motor',
            'Brake System': 'Electromagnetic brake with precise positioning',
            'Control Functions': 'Button controls for stop, inching, forward, and reverse'
          }
        },
        {
          group: 'Weft Insertion',
          items: {
            'Main Nozzle': 'Stretch nozzle system',
            'Sub Nozzles': 'Main and sub-nozzles combined system',
            'Reed Type': 'Profile reed',
            'Auxiliary Nozzle': 'Included'
          }
        },
        {
          group: 'Shedding System',
          items: {
            'Cam Shedding': 'Up to 8 heald frames',
            'Dobby Shedding': 'Up to 16 heald frames',
            'Electronic Jacquard': '1536, 2688, 5120, 6144 hooks'
          }
        },
        {
          group: 'Let-Off System',
          items: {
            'Electronic Let-Off (EL-O)': 'Automatic reversing device',
            'Double Warp Beam': 'Bilateral positive let-off'
          }
        },
        {
          group: 'Take-Up System',
          items: {
            'Warp Beam Flange Diameter': '800 mm',
            'Mechanical Take-Up (MTU)': 'Max cloth roll diameter: 600 mm',
            'Electronic Take-Up (ETU)': 'Optional',
            'Weft Density Range': '8.6~80.5 picks/cm (15~204 picks/inch)',
            'Cloth Length Counter': 'Digital display with preset stop function',
            'Support Device': 'Floor-mounted'
          }
        },
        {
          group: 'Beating Mechanism',
          items: {
            'Type': 'Crank-type beating with multiple sword support',
            '4-Link System': 'For reed space up to 280 cm',
            '6-Link System': 'For wider reed spaces',
            'Support': 'Intermediate rocking supporter'
          }
        },
        {
          group: 'Measuring and Storage',
          items: {
            'Measuring Device': 'Free drum pooling system',
            'Wet Yarn Stand': 'Console-model double tube gauge'
          }
        },
        {
          group: 'Selvedge Device',
          items: {
            'Selvedge Motion': 'Planetary gear motion'
          }
        },
        {
          group: 'Yarn End Treatment',
          items: {
            'Catch Cord Type': 'Standard configuration'
          }
        },
        {
          group: 'Cutter',
          items: {
            'Mechanical Cutter': 'Included'
          }
        },
        {
          group: 'Lubrication System',
          items: {
            'Lubrication': 'Automatic oil-bath lubrication for main transmission components'
          }
        },
        {
          group: 'Auto-Stop Motion',
          items: {
            'Weft Yarn Fault': 'Reflective weft feeler, including weft arrival angle indicator',
            'Warp Yarn Fault': 'Electric dropper system, 6 rows of droppers',
            'Others': 'Stop motion for selvedge and catch cord yarn',
            'Stop Cause Indication': 'Message display and 4-color warning lamp'
          }
        }
      ],
      options: ['High-speed electronic selvage leno device', 'Multi-color weft feeder (2-color / 4-color / 6-color)', 'Tuck-in selvage device', 'Batching motion for large rolls']
    }
  },
  {
    id: 2,
    name: 'Poulo WJ-851 Water Jet Loom',
    category: 'water',
    subtitle: 'High-Efficiency Hydrophobic Synthetic Weaving',
    image: waterJetImg,
    specsSummary: [
      'Speed: Stable 800 - 1000 RPM',
      'Fabric Range: Light to Heavy Synthetics',
      'Water Pump: Rustproof ceramic plungers',
      'Efficiency: Up to 96% operational yield'
    ],
    details: {
      intro: 'The Poulo WJ-851 is custom-engineered for weaving synthetic hydrophobic materials like polyester, nylon, tarpaulins, and tech textiles. Equipped with a reinforced anti-corrosion frame, ceramic pump plungers, and optimized high-precision nozzles.',
      specs: [
        {
          group: 'General Specifications',
          items: {
            'Model Type': 'JX5810 / JX882',
            'Reed Space': '150, 170, 190, 210, 230, 260, 280, 320, 340, 360 cm',
            'Useful Reed Space': 'Maximum reed width = Reed width; Minimum reed width = Reed width - 60 cm',
            'Machine Frame': 'Two side box beams (main transmission uses oil-bath lubrication) with center support structure',
            'Brake System': 'Mechanical, electromagnetic, and clutch-controlled brake',
            'Control System': 'Button controls including stop, inching, forward, reverse, and ready functions',
            'Main Motor': 'Continuous operation motor with super start function',
            'Motor Capacity': '1.5 kW to 7.5 kW',
            'Beating Mechanism': 'Crank rocker mechanism',
            'Let-off System': 'Automatic mechanical or electronic continuous let-off',
            'Warp Beam Diameter': 'Ø800 mm / Ø914 mm / Ø1000 mm',
            'Cooling System': 'Mechanical or electronic continuous cooling',
            'Pick Density': '5-60 picks/cm (special models: 3-96 picks/cm)',
            'Cloth Roll Diameter': 'Standard Ø520 mm; optional up to Ø800 mm',
            'Shedding Type': 'Plain, cam, dobby, and jacquard',
            'Plain Shedding': '2~8 heald frames',
            'Cam Shedding': '2~14 pieces',
            'Dobby Shedding': 'Up to 16 heald frames',
            'Jacquard': '1408, 2688, 5120 hook electronic jacquard'
          }
        },
        {
          group: 'Weft Insertion Specifications',
          items: {
            'Measuring & Storage': 'Mechanical measuring drum (single jet) or electronic weft storage (1-6 jets)',
            'Pump Type': 'MS, MH type; single or double pump structure',
            'Plunger Sizes': 'Ø2.0 to Ø3.9 mm (various options available)',
            'Nozzle Needle Sizes': 'T20/10, T30/10, T45/20, TL50-00, TL65-20, TL75-40, TL90-40',
            'Weft Filling Options': '1, 2, 3, 4, or 6 nozzles',
            'Filling Feeler': 'Photoelectric weft detector (optical fiber type)'
          }
        },
        {
          group: 'Selvedge Device',
          items: {
            'Selvedge Type': 'Planetary gear type edging device'
          }
        },
        {
          group: 'Electrical Components',
          items: {
            'Main Components': 'Main control board, AC contactor, inverter, frequency converter, CNC interface',
            'Protection Systems': 'Warp break detector, weft break detector, automatic stop device',
            'Electronic Meter': 'Automatic cloth length control, total output statistics, shift efficiency monitoring, fault display'
          }
        },
        {
          group: 'Standard Accessories',
          items: {
            'Included Devices': 'One cloth roller, one pick density gear, one waste silk barrel, one complete spray needle and spray body set'
          }
        }
      ],
      options: ['Double pump, 2-nozzle electronic selector', 'Mechanical let-off (MLO) / Mechanical take-up (MTU) economy models', 'Dual fabric feed separator', 'Selvage melting heater cord']
    }
  }
];
