/* DI Engineering Hub: all reference data. Dimensions in mm unless stated.
   Edit values here; app.js reads everything from DATA. */
const DATA = {

  /* ---------- 1. MACHINING ---------- */

  // [name, type, major Ø, pitch, tapping drill]
  threads: [
    ['M2 x 0.4', 'coarse', 2, 0.4, 1.6],
    ['M2.5 x 0.45', 'coarse', 2.5, 0.45, 2.05],
    ['M3 x 0.5', 'coarse', 3, 0.5, 2.5],
    ['M3.5 x 0.6', 'coarse', 3.5, 0.6, 2.9],
    ['M4 x 0.7', 'coarse', 4, 0.7, 3.3],
    ['M5 x 0.8', 'coarse', 5, 0.8, 4.2],
    ['M6 x 1.0', 'coarse', 6, 1, 5],
    ['M7 x 1.0', 'coarse', 7, 1, 6],
    ['M8 x 1.25', 'coarse', 8, 1.25, 6.8],
    ['M10 x 1.5', 'coarse', 10, 1.5, 8.5],
    ['M12 x 1.75', 'coarse', 12, 1.75, 10.2],
    ['M14 x 2.0', 'coarse', 14, 2, 12],
    ['M16 x 2.0', 'coarse', 16, 2, 14],
    ['M18 x 2.5', 'coarse', 18, 2.5, 15.5],
    ['M20 x 2.5', 'coarse', 20, 2.5, 17.5],
    ['M22 x 2.5', 'coarse', 22, 2.5, 19.5],
    ['M24 x 3.0', 'coarse', 24, 3, 21],

    ['M2 x 0.25', 'fine', 2, 0.25, 1.75],
    ['M2.5 x 0.35', 'fine', 2.5, 0.35, 2.15],
    ['M3 x 0.35', 'fine', 3, 0.35, 2.65],
    ['M4 x 0.5', 'fine', 4, 0.5, 3.5],
    ['M5 x 0.5', 'fine', 5, 0.5, 4.5],
    ['M6 x 0.75', 'fine', 6, 0.75, 5.25],
    ['M8 x 0.75', 'fine', 8, 0.75, 7.25],
    ['M8 x 1.0', 'fine', 8, 1, 7],
    ['M10 x 1.0', 'fine', 10, 1, 9],
    ['M10 x 1.25', 'fine', 10, 1.25, 8.8],
    ['M12 x 1.0', 'fine', 12, 1, 11],
    ['M12 x 1.25', 'fine', 12, 1.25, 10.8],
    ['M12 x 1.5', 'fine', 12, 1.5, 10.5],
    ['M14 x 1.5', 'fine', 14, 1.5, 12.5],
    ['M16 x 1.0', 'fine', 16, 1, 15],
    ['M16 x 1.5', 'fine', 16, 1.5, 14.5],
    ['M18 x 1.5', 'fine', 18, 1.5, 16.5],
    ['M20 x 1.0', 'fine', 20, 1, 19],
    ['M20 x 1.5', 'fine', 20, 1.5, 18.5],
    ['M22 x 1.5', 'fine', 22, 1.5, 20.5],
    ['M24 x 1.5', 'fine', 24, 1.5, 22.5],
    ['M24 x 2.0', 'fine', 24, 2, 22],

    ['G 1/16 BSP (28 TPI)', 'bsp', 7.723, 0.907, 6.8],
    ['G 1/8 BSP (28 TPI)', 'bsp', 9.728, 0.907, 8.8],
    ['G 1/4 BSP (19 TPI)', 'bsp', 13.157, 1.337, 11.8],
    ['G 3/8 BSP (19 TPI)', 'bsp', 16.662, 1.337, 15.25],
    ['G 1/2 BSP (14 TPI)', 'bsp', 20.955, 1.814, 19],
    ['G 5/8 BSP (14 TPI)', 'bsp', 22.911, 1.814, 21],
    ['G 3/4 BSP (14 TPI)', 'bsp', 26.441, 1.814, 24.5],
    ['G 1 BSP (11 TPI)', 'bsp', 33.249, 2.309, 30.75],
    ['G 1-1/4 BSP (11 TPI)', 'bsp', 41.91, 2.309, 39.5],
    ['G 1-1/2 BSP (11 TPI)', 'bsp', 47.803, 2.309, 45.25],
    ['G 2 BSP (11 TPI)', 'bsp', 59.614, 2.309, 57]
  ],

  // Clearance holes keyed by major Ø: [close, medium, free].
  // Metric to ISO 273. BSP has no equivalent standard: practical workshop sizes.
  clearance: {
    2: [2.2, 2.4, 2.6], 2.5: [2.7, 2.9, 3.1], 3: [3.2, 3.4, 3.6], 3.5: [3.7, 3.9, 4.2],
    4: [4.3, 4.5, 4.8], 5: [5.3, 5.5, 5.8], 6: [6.4, 6.6, 7], 7: [7.4, 7.6, 8],
    8: [8.4, 9, 10], 10: [10.5, 11, 12], 12: [13, 13.5, 14.5], 14: [15, 15.5, 16.5],
    16: [17, 17.5, 18.5], 18: [19, 20, 21], 20: [21, 22, 24], 22: [23, 24, 26], 24: [25, 26, 28],
    7.723: [8, 8.2, 8.5], 9.728: [10, 10.2, 10.5], 13.157: [13.5, 13.7, 14],
    16.662: [17, 17.2, 17.5], 20.955: [21.2, 21.5, 22], 22.911: [23.2, 23.5, 24],
    26.441: [26.8, 27, 27.5], 33.249: [33.6, 34, 34.5], 41.91: [42.3, 42.5, 43],
    47.803: [48.2, 48.5, 49], 59.614: [60, 60.5, 61]
  },

  // [size, head Ø, head height, hex key, recess Ø, recess depth, clearance hole]
  // * = size outside the standard; check the supplier's drawing.
  heads: {
    cap: {
      label: 'DIN 912 socket cap', recess: 'Counterbore',
      note: 'Counterbore depth sits the head just below flush. Add washer thickness if one is fitted.',
      rows: [
        ['M2', 3.8, 2, 1.5, 4.4, 2.3, 2.4], ['M2.5', 4.5, 2.5, 2, 5.5, 2.9, 2.9],
        ['M3', 5.5, 3, 2.5, 6.5, 3.4, 3.4], ['M4', 7, 4, 3, 8, 4.4, 4.5],
        ['M5', 8.5, 5, 4, 10, 5.4, 5.5], ['M6', 10, 6, 5, 11, 6.4, 6.6],
        ['M8', 13, 8, 6, 15, 8.6, 9], ['M10', 16, 10, 8, 18, 10.6, 11],
        ['M12', 18, 12, 10, 20, 12.6, 13.5], ['M14', 21, 14, 12, 24, 14.6, 15.5],
        ['M16', 24, 16, 14, 26, 16.6, 17.5], ['M18', 27, 18, 14, 30, 18.6, 20],
        ['M20', 30, 20, 17, 33, 20.6, 22]
      ]
    },
    csk: {
      label: 'ISO 10642 countersunk', recess: 'Countersink',
      note: '90° countersink. Head Ø is the theoretical sharp-corner maximum; real heads measure smaller. Countersink depth is taken from the surface down to where the cone meets the clearance hole.',
      rows: [
        ['M2*', 4, 1.2, 1.3, 4.3, 0.95, 2.4], ['M2.5*', 5, 1.5, 1.5, 5.3, 1.2, 2.9],
        ['M3', 6.72, 1.86, 2, 7, 1.8, 3.4], ['M4', 8.96, 2.48, 2.5, 9.2, 2.35, 4.5],
        ['M5', 11.2, 3.1, 3, 11.5, 3, 5.5], ['M6', 13.44, 3.72, 4, 13.7, 3.55, 6.6],
        ['M8', 17.92, 4.96, 5, 18.3, 4.65, 9], ['M10', 22.4, 6.2, 6, 22.8, 5.9, 11],
        ['M12', 26.88, 7.44, 8, 27.3, 6.9, 13.5], ['M14', 30.8, 8.4, 10, 31.2, 7.85, 15.5],
        ['M16', 33.6, 8.8, 10, 34, 8.25, 17.5], ['M20', 40.32, 10.16, 12, 41, 9.5, 22]
      ]
    },
    button: {
      label: 'ISO 7380 button head', recess: 'Counterbore',
      note: 'Usually left proud. Counterbore sizes apply only when the head must sit below the surface.',
      rows: [
        ['M2*', 3.5, 1.3, 1.3, 4.4, 1.6, 2.4], ['M2.5*', 4.7, 1.5, 1.5, 5.5, 1.8, 2.9],
        ['M3', 5.7, 1.65, 2, 6.5, 2, 3.4], ['M4', 7.6, 2.2, 2.5, 8.5, 2.6, 4.5],
        ['M5', 9.5, 2.75, 3, 10.5, 3.2, 5.5], ['M6', 10.5, 3.3, 4, 11.5, 3.7, 6.6],
        ['M8', 14, 4.4, 5, 15, 4.9, 9], ['M10', 17.5, 5.5, 6, 19, 6, 11],
        ['M12', 21, 6.6, 8, 23, 7.2, 13.5], ['M16', 28, 8.8, 10, 30, 9.4, 17.5],
        ['M20*', 35, 11, 12, 37, 11.6, 22]
      ]
    }
  },

  // vc in m/min. turn = [rough, finish] mm/rev. drill, mill = feed as a fraction of tool Ø.
  cutting: {
    mild: {
      name: 'Mild Steel', turn: [0.25, 0.1], drill: 0.02, mill: 0.005,
      hss: { turn: 30, mill: 25, drill: 25 }, carbide: { turn: 180, mill: 150, drill: 80 },
      note: 'Use soluble oil. If carbide leaves a torn finish, increase the speed.'
    },
    ss316: {
      name: '316 Stainless', turn: [0.2, 0.1], drill: 0.012, mill: 0.004,
      hss: { turn: 18, mill: 15, drill: 12 }, carbide: { turn: 120, mill: 90, drill: 50 },
      note: 'Work-hardens. Keep the feed on, never let the tool rub, and flood with coolant.'
    },
    al6082: {
      name: '6082 Aluminium', turn: [0.25, 0.08], drill: 0.025, mill: 0.008,
      hss: { turn: 100, mill: 90, drill: 70 }, carbide: { turn: 400, mill: 300, drill: 150 },
      note: 'Use sharp, polished tools. Clear chips often and use paraffin or coolant to stop built-up edge.'
    },
    cz121: {
      name: 'CZ121 Brass', turn: [0.2, 0.08], drill: 0.025, mill: 0.007,
      hss: { turn: 80, mill: 70, drill: 60 }, carbide: { turn: 250, mill: 200, drill: 120 },
      note: 'Cut dry with zero rake. Stone a small flat on drill lips to stop them grabbing.'
    }
  },

  // ISO 286. Columns follow `bands` (upper limit of nominal Ø). Deviations in µm.
  iso: {
    bands: [3, 6, 10, 18, 30, 50, 65, 80, 100, 120],
    it: {
      6: [6, 8, 9, 11, 13, 16, 19, 19, 22, 22],
      7: [10, 12, 15, 18, 21, 25, 30, 30, 35, 35],
      8: [14, 18, 22, 27, 33, 39, 46, 46, 54, 54],
      9: [25, 30, 36, 43, 52, 62, 74, 74, 87, 87]
    },
    upper: { // shaft upper deviation (es)
      d: [-20, -30, -40, -50, -65, -80, -100, -100, -120, -120],
      e: [-14, -20, -25, -32, -40, -50, -60, -60, -72, -72],
      f: [-6, -10, -13, -16, -20, -25, -30, -30, -36, -36],
      g: [-2, -4, -5, -6, -7, -9, -10, -10, -12, -12],
      h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    lower: { // shaft lower deviation (ei)
      k: [0, 1, 1, 1, 2, 2, 2, 2, 3, 3],
      m: [2, 4, 6, 7, 8, 9, 11, 11, 13, 13],
      n: [4, 8, 10, 12, 15, 17, 20, 20, 23, 23],
      p: [6, 12, 15, 18, 22, 26, 32, 32, 37, 37],
      s: [14, 19, 23, 28, 35, 43, 53, 59, 71, 79]
    },
    // [hole IT grade, shaft letter, shaft IT grade, use]
    fits: [
      [9, 'd', 9, 'Loose running: large temperature changes, dirty conditions'],
      [8, 'e', 8, 'Easy running: well-lubricated bearings, long shafts'],
      [8, 'f', 7, 'Normal running: plain bearings, gearbox shafts'],
      [7, 'g', 6, 'Sliding: spigots, precision slides, location with free movement'],
      [7, 'h', 6, 'Locational clearance: hand assembly, slides when oiled'],
      [7, 'k', 6, 'Transition: accurate location, light mallet. Gears, pulleys, couplings'],
      [7, 'm', 6, 'Tight transition: dowels, keyed hubs'],
      [7, 'n', 6, 'Tight transition: press assembly, occasional dismantling'],
      [7, 'p', 6, 'Light press: bushes and bearings in housings'],
      [7, 's', 6, 'Heavy press or shrink fit: permanent assembly, collars']
    ]
  },

  /* ---------- 2. CAD & SOLVERS ---------- */

  kFactors: [
    ['Mild Steel', 0.44, 'Minimum inside radius is about 1 x thickness.'],
    ['304 Stainless', 0.45, 'Allow for 2 to 3° of springback. Minimum inside radius is about 1 x thickness.'],
    ['6082 Aluminium', 0.43, 'The T6 temper cracks on tight bends. Use at least 3 x thickness, or bend in T4 or annealed.']
  ],

  // [name, category, SVG path on 24x24, meaning, inspection]
  gdt: [
    ['Straightness', 'Form', 'M3 12H21', 'A line on the surface, or an axis, must not bow beyond the tolerance.', 'Dial indicator run along the line on a surface plate, or a straight edge and feelers.'],
    ['Flatness', 'Form', 'M7 7H22L17 17H2Z', 'The whole surface must lie between two parallel planes. No datum needed.', 'Level the part on jacks on a surface plate and sweep with a dial indicator, or CMM plane scan.'],
    ['Circularity', 'Form', 'M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12', 'Each cross-section must be round on its own.', 'Roundness tester or CMM. A V-block and dial indicator gives a quick check but can miss lobing.'],
    ['Cylindricity', 'Form', 'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12.2 1.7L3.2 17.3M20.8 6.7L11.8 22.3', 'Roundness, straightness and taper of the full cylinder, all controlled together.', 'CMM or roundness tester with several sections along the length.'],
    ['Profile of a Line', 'Profile', 'M3 17A9 9 0 0 1 21 17', 'Each 2D slice must follow the true shape within the band.', 'Optical comparator or profile gauge, or CMM line scan.'],
    ['Profile of a Surface', 'Profile', 'M3 17A9 9 0 0 1 21 17Z', 'The whole 3D surface must follow the CAD shape within the band.', 'CMM surface scan compared against the CAD model.'],
    ['Angularity', 'Orientation', 'M21 19H3L19 6', 'A surface or axis must sit at the exact angle to a datum, within a flat band.', 'Set on a sine bar and slip gauges on a surface plate, then sweep with a dial indicator.'],
    ['Perpendicularity', 'Orientation', 'M12 4V19M3 19H21', 'A surface or axis must be 90° to the datum.', 'Clamp the datum to an angle plate on a surface plate and sweep with a dial indicator, or CMM.'],
    ['Parallelism', 'Orientation', 'M5 20L12 4M12 20L19 4', 'A surface or axis must stay the same distance from the datum.', 'Sit the datum on a surface plate and sweep the top with a dial indicator.'],
    ['Position', 'Location', 'M18 12A6 6 0 1 1 6 12A6 6 0 1 1 18 12M12 2V22M2 12H22', 'A hole or feature centre must fall inside a zone around its true position.', 'CMM, or a functional pin gauge when MMC is specified.'],
    ['Concentricity', 'Location', 'M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12', 'The centre of one diameter must line up with the datum axis.', 'CMM. Often replaced by runout or position, and withdrawn from ASME Y14.5-2018.'],
    ['Symmetry', 'Location', 'M7 6H17M3 12H21M7 18H17', 'A feature must be centred evenly about the datum plane.', 'CMM, or a dial indicator from each side on a surface plate. Withdrawn from ASME Y14.5-2018.'],
    ['Circular Runout', 'Runout', 'M5 19L18 6M10 6H18V14', 'Wobble at any single section when the part turns on its datum axis.', 'Turn between centres or in V-blocks and read a fixed dial indicator at each section.'],
    ['Total Runout', 'Runout', 'M4 18L11 7M7 8L11 7L12 11M12 18L19 7M15 8L19 7L20 11M4 18H12', 'Wobble over the full length as the part turns on its datum axis.', 'Turn between centres while traversing the dial indicator along the whole surface.']
  ],

  /* ---------- 3. MATERIALS & 3D PRINTING ---------- */

  materialFields: [
    ['tensile', 'Tensile (MPa)'], ['yield', 'Yield (MPa)'], ['density', 'Density (g/cm³)'],
    ['machinability', 'Machinability'], ['hdt', 'Heat deflection (°C)'], ['nozzle', 'Nozzle (°C)'],
    ['bed', 'Bed (°C)'], ['enclosure', 'Enclosure'], ['uses', 'Uses']
  ],

  // Typical values. HDT at 0.45 MPa.
  materials: [
    { name: 'EN1A Mild Steel', type: 'metal', tensile: '360-570', yield: '215-420', density: '7.85', machinability: 'Excellent', uses: 'Turned parts, bushes, studs. Free-cutting, but not suited to welding.' },
    { name: 'S275 Mild Steel', type: 'metal', tensile: '410-560', yield: '275', density: '7.85', machinability: 'Good', uses: 'Fabrications, frames, brackets, plate. Welds easily.' },
    { name: 'EN24 (T condition)', type: 'metal', tensile: '850-1000', yield: '650-680', density: '7.84', machinability: 'Fair', uses: 'Shafts, gears, high-strength bolts, tooling. Can be hardened further.' },
    { name: '304 Stainless', type: 'metal', tensile: '500-700', yield: '190-230', density: '7.93', machinability: 'Poor, work-hardens', uses: 'Food equipment, enclosures, general corrosion resistance.' },
    { name: '316 Stainless', type: 'metal', tensile: '500-700', yield: '200-240', density: '8.00', machinability: 'Poor, work-hardens', uses: 'Marine, chemical and medical parts. Resists chlorides better than 304.' },
    { name: '6082-T6 Aluminium', type: 'metal', tensile: '290-340', yield: '250-310', density: '2.70', machinability: 'Very good', uses: 'Structural parts, machined housings, fixtures. Anodises well.' },
    { name: 'CZ121 Brass', type: 'metal', tensile: '360-500', yield: '160-350', density: '8.47', machinability: 'Excellent, the benchmark', uses: 'Fittings, valves, bushes, decorative turned parts.' },
    { name: 'PLA Basic', type: 'filament', tensile: '35', density: '1.24', hdt: '57', nozzle: '190-230', bed: '35-45', enclosure: 'No, keep the door open', uses: 'Prototypes, jigs, display parts. Softens in a hot car.' },
    { name: 'PETG HF', type: 'filament', tensile: '34', density: '1.28', hdt: '69', nozzle: '230-260', bed: '65-75', enclosure: 'No', uses: 'Brackets, guards, workshop fittings. Tough and prints fast.' },
    { name: 'ABS', type: 'filament', tensile: '33', density: '1.05', hdt: '87', nozzle: '240-270', bed: '80-100', enclosure: 'Yes, and ventilate', uses: 'Enclosures, warm environments, parts to be vapour-smoothed.' },
    { name: 'ASA', type: 'filament', tensile: '37', density: '1.05', hdt: '100', nozzle: '240-270', bed: '80-100', enclosure: 'Yes, and ventilate', uses: 'Outdoor and automotive parts. UV-stable.' },
    { name: 'PAHT-CF', type: 'filament', tensile: '92', density: '1.06', hdt: '194', nozzle: '260-290', bed: '80-100', enclosure: 'Yes', uses: 'Stiff structural parts and tooling. Dry before use and fit a hardened nozzle.' },
    { name: 'TPU 95A', type: 'filament', tensile: '27', density: '1.22', nozzle: '220-240', bed: '30-45', enclosure: 'No', uses: 'Gaskets, bumpers, feet, flexible couplings. Dry it first. Not AMS compatible.' }
  ],

  // [thread, insert OD, length, CAD hole Ø, min hole depth, min wall]
  inserts: [
    ['M2', 3.6, 4, 3.2, 5, 1.5], ['M2.5', 4.6, 5.7, 4, 6.7, 1.6], ['M3', 4.6, 5.7, 4, 6.7, 1.6],
    ['M4', 6.3, 8.1, 5.6, 9.1, 2.1], ['M5', 7.1, 9.5, 6.4, 10.5, 2.6],
    ['M6', 8.7, 12.7, 8, 13.7, 3.3], ['M8', 10.1, 12.7, 9.7, 13.7, 4.5]
  ],

  // [pin Ø, CAD hole press fit, CAD hole slip fit, min engagement]
  dowels: [
    [2, 2.1, 2.25, 4], [2.5, 2.6, 2.75, 5], [3, 3.1, 3.25, 6], [4, 4.1, 4.25, 8],
    [5, 5.1, 5.25, 10], [6, 6.1, 6.3, 12], [8, 8.1, 8.3, 16]
  ],

  /* ---------- 4. FASTENERS ---------- */

  // [size, nominal Ø, coarse-thread stress area mm²]
  bolts: [
    ['M4', 4, 8.78], ['M5', 5, 14.2], ['M6', 6, 20.1], ['M8', 8, 36.6], ['M10', 10, 58],
    ['M12', 12, 84.3], ['M14', 14, 115], ['M16', 16, 157], ['M18', 18, 192],
    ['M20', 20, 245], ['M22', 22, 303], ['M24', 24, 353]
  ],

  // MPa. proof = proof stress (0.2% yield for stainless). big = values above M16.
  grades: {
    '8.8': { proof: 580, tensile: 800, big: { proof: 600, tensile: 830 } },
    '10.9': { proof: 830, tensile: 1040 },
    '12.9': { proof: 970, tensile: 1220 },
    'A2-70': { proof: 450, tensile: 700, stainless: true },
    'A4-80': { proof: 600, tensile: 800, stainless: true }
  },

  // [a unit, b unit, b per a, title]
  converters: [
    ['Nm', 'ft-lb', 0.7375621493, 'Torque'],
    ['bar', 'PSI', 14.503773773, 'Pressure'],
    ['mm', 'inch', 1 / 25.4, 'Length']
  ],

  /* ---------- 5. PROJECTS ---------- */

  statuses: ['Planned', 'In progress', 'On hold', 'Complete'],

  // Shown on first run only; after that the browser's saved copy is used.
  seedProjects: [
    { name: 'HNC Unit Progress', status: 'In progress', items: [
      { text: 'Engineering Design', done: true }, { text: 'Engineering Maths', done: true },
      { text: 'Engineering Science', done: false }, { text: 'Managing a Professional Engineering Project', done: false }
    ] },
    { name: 'Dawson Industries Prototype', status: 'Planned', items: [
      { text: 'Write the design brief', done: true }, { text: 'CAD model', done: false },
      { text: 'Print a fit-check part', done: false }, { text: 'Machine the first-off', done: false },
      { text: 'Inspect and revise', done: false }
    ] },
    { name: 'Workshop Setup', status: 'In progress', items: [
      { text: 'Level the lathe', done: true }, { text: 'Organise tooling and inserts', done: false },
      { text: 'Fit task lighting', done: false }, { text: 'Calibrate the 3D printer', done: false }
    ] }
  ]
};
