/* ═══════════════════════════════════════════════════════════════════════════
   AHMAD ABU ABED — PORTFOLIO CONTENT
   This is the one file to edit when you update the website.

   • Text: change anything between the quotes '…'. Keep the commas.
   • Images: put the file in assets/images/projects/<project-id>/ and write its
     path in `src`. Captions and scales are optional.
   • New project: copy one { … } block in PROJECTS, give it a new `id`, then copy
     projects/_template.html to projects/<id>.html (see README.md).
   • Order: projects appear on the home page in the order they are listed here.
   • Empty value '' = hidden on the site.
   ═══════════════════════════════════════════════════════════════════════════ */

window.PORTFOLIO = {

  site: {
    name: 'Ahmad Abu Abed',
    role: 'Architectural Engineer',
    tagline: 'University of Jordan graduate',
    statement: 'Conceptual design, parametric modelling and architectural visualization, toward spaces that are both functional and expressive.',
    // Final address — set after the GitHub username is confirmed (also update sitemap.xml and robots.txt)
    url: '',
    email: 'Ahmadbnabed@gmail.com',
    phone: '+972 50 397 7741',
    showPhone: true,            // ⚠ awaiting your approval for public display
    location: '',               // e.g. 'Amman, Jordan' — not yet confirmed
    contactNote: 'Available for opportunities in architecture and design offices.',
    links: [
      // LinkedIn is named in the portfolio but the profile address is not yet confirmed:
      // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/…' }
    ],
    cvPdf:  'assets/documents/Ahmad_Abu_Abed_CV.pdf',
    cvDocx: 'assets/documents/Ahmad_Abu_Abed_CV.docx'
  },

  about: {
    portrait: { src: 'assets/images/profile/ahmad-abu-abed-portrait.jpg', alt: 'Portrait of Ahmad Abu Abed' },
    bio: [
      'I am an architect and architectural engineering graduate of the University of Jordan. My work moves between conceptual design, parametric modelling and architectural visualization, with one aim: spaces that are both functional and expressive.',
      'I approach every project through creativity, clear communication and a collaborative mindset. My graduation project, Landscape of Passage, developed jointly with Sarry Dwairy, proposes a new border crossing at the historic Damia Bridge in the Jordan Valley.'
    ],
    interests: ['Architectural visualization', 'Conceptual design', 'Parametric modelling'],
    education: [
      { years: '2021–2026', title: 'Bachelor of Architectural Engineering', place: 'University of Jordan, Amman' },
      { years: '2025–2026', title: 'Graduation project: Landscape of Passage', place: 'Damia Border Crossing · supervisor Dr. Jawdat Al-Goussous · with Sarry Dwairy' }
    ],
    experience: [
      // Not yet confirmed — add your offices, roles and dates here, e.g.
      // { years: '2024–2025', title: 'Architectural Intern, [Office]', place: '[City] · [responsibilities]' }
    ],
    software: ['Autodesk Revit', 'Autodesk 3ds Max', 'AutoCAD', 'Autodesk Forma', 'V-Ray', 'Enscape', 'Lumion', 'Adobe Photoshop', 'Adobe Illustrator', 'Microsoft Office'],
    languages: [
      { name: 'Arabic',  level: 'Native' },
      { name: 'English', level: 'Upper intermediate' },
      { name: 'Hebrew',  level: 'Intermediate' }
    ]
  },

  cv: {
    profile: 'Architect and architectural engineering graduate of the University of Jordan, working across conceptual design, parametric modelling and architectural visualization. I aim to create spaces that are both functional and expressive, and bring creativity, clear communication and a collaborative mindset to every team.',
    graduation: {
      years: '2025–2026',
      title: 'Landscape of Passage',
      subtitle: 'Damia Border Crossing, Jordan Valley · with Sarry Dwairy',
      supervisor: 'Supervisor: Dr. Jawdat Al-Goussous',
      bullets: [
        'A new border crossing at the historic Damia Bridge, rooted in the Jordan Valley landscape.',
        'One legible crossing spine for arrival, processing, waiting and release; volumes graded from public to restricted.',
        'Climate-responsive design: shaded overhangs on branching columns under a dome roofscape echoing the valley’s mountains.',
        'Research in site selection, climate and topography, and precedents (Sarpi Border Checkpoint, Feynan Ecolodge).'
      ]
    }
  },

  /* ═══ PROJECTS ═══════════════════════════════════════════════════════════
     Block types for `sections[].blocks`:
       image  · grid · stack · split · stats · steps · process · flow · quote
       list   · table · compare
     Every image: { src, alt, caption, scale, credit }  (only src is required)
     ═══════════════════════════════════════════════════════════════════════ */
  projects: [

  /* ── 01 · GRADUATION PROJECT ─────────────────────────────────────────── */
  {
    id: 'damia-border-crossing',
    featured: true,
    title: 'Damia Border Crossing',
    alias: 'Landscape of Passage',
    subtitle: 'A modern, climate-responsive border terminal rooted in the Jordan Valley.',
    category: 'Graduation project',
    type: 'Border crossing terminal',
    location: 'Damia (Adam) Bridge, Jordan Valley',
    year: '2025–2026',
    cover: { src: 'assets/images/projects/damia-border-crossing/aerial-terminal.jpg', alt: 'Aerial view of the Damia Border Crossing terminal with its dome roofscape against the Jordan Valley mountains' },
    hero:  { src: 'assets/images/projects/damia-border-crossing/aerial-terminal.jpg', alt: 'Aerial view of the terminal: shaded processing volumes under an organic dome roofscape, framed by palms and the valley mountains' },
    facts: [
      ['Type',       'Border crossing terminal'],
      ['Location',   'Damia (Adam) Bridge, Jordan Valley'],
      ['Year',       '2025–2026'],
      ['Context',    'Graduation project, University of Jordan'],
      ['Supervisor', 'Dr. Jawdat Al-Goussous'],
      ['Team',       'Ahmad Abu Abed, Sarry Dwairy'],
      ['Programme',  'Arrival and departure halls, passport control, customs and baggage inspection, bus and truck inspection, staff and security offices']
    ],
    credit: {
      text: 'A collaborative graduation project, developed jointly by Ahmad Abu Abed and Sarry Dwairy.',
      link: { label: 'Also presented by Sarry Dwairy', url: 'https://ssssarry.github.io/#/work/landscape-of-passage' }
    },
    summary: [
      'Conceived as a climate-responsive gateway in the Jordan Valley, the project organises the crossing along a single spine defined by the surrounding topography. A linear axis structures arrival, processing, waiting and release into a legible and dignified sequence.',
      'Separate volumes establish a clear hierarchy between public, semi-controlled, controlled and restricted zones. Shaded overhangs and an organic roofscape, echoing the profile of the valley’s mountains, unify them into one building.',
      'Project aim: to transform the border crossing into an efficient architectural gateway through clear circulation, climate-responsive design and functional zoning, in harmony with the Jordan Valley landscape.'
    ],
    sections: [
      {
        id: 'context',
        label: 'Site & context',
        heading: 'Site paradox and opportunity',
        text: 'The research compares possible sites along the Jordan–Palestine boundary and makes the case for the historic Damia Bridge: a link between Amman, Salt, Jericho and Nablus, closed since the late 1990s, with room for separated flows and staged control.',
        blocks: [
          { type: 'list', cols: 2, items: [
            { title: 'The problem', text: 'Existing border crossings suffer from spatial friction, harsh climatic exposure and disorienting layouts, turning transit into a confusing and high-stress process.' },
            { title: 'The insight', text: 'The valley floor, flanked by mountain ridges, offers a natural orienting axis. By embedding a linear, climate-responsive spine into the terrain, the border becomes an intuitive, ordered threshold rather than a spatial bottleneck.' }
          ] },
          { type: 'stats', note: 'Figures from the thesis research.', items: [
            { value: '1',      label: 'operational passenger crossing for more than five million Palestinians' },
            { value: '7,000',  label: 'travellers try to cross each day; about 4,500 are allowed through' },
            { value: '6–12 h', label: 'average journey from Ramallah to Amman, most of it spent queuing' },
            { value: '−357 m', label: 'site elevation, on the valley floor beside the Damia Bridge' }
          ] },
          { type: 'image', plate: true, blend: false, img: { src: 'assets/images/projects/damia-border-crossing/site-location.jpg', alt: 'Annotated site map showing the Jordan River border, the Damia Bridge and the project plot', caption: 'Site location: the Jordan River as natural border, the historic Damia Bridge and the project plot' } },
          { type: 'grid', cols: 3, plate: true, blend: false, ratio: '3 / 2', items: [
            { src: 'assets/images/projects/damia-border-crossing/regional-context.jpg', alt: 'Regional map of the Jordan Valley crossings', caption: 'Regional context: Damia and King Hussein bridges' },
            { src: 'assets/images/projects/damia-border-crossing/site-boundary.jpg',    alt: 'Aerial photograph with the site boundary', caption: 'Site boundary' },
            { src: 'assets/images/projects/damia-border-crossing/land-use.jpg',         alt: 'Land use map', caption: 'Land use and built area' },
            { src: 'assets/images/projects/damia-border-crossing/topography.jpg',       alt: 'Topography and contour map', caption: 'Topography and contours' },
            { src: 'assets/images/projects/damia-border-crossing/access-hierarchy.jpg', alt: 'Access and street hierarchy map', caption: 'Access and street hierarchy' },
            { src: 'assets/images/projects/damia-border-crossing/sun-path.jpg',         alt: 'Sun path diagram over the site', caption: 'Sun path and exposure' }
          ] },
          { type: 'steps', heading: 'From crisis to connection', items: [
            { title: 'Current border crisis',       text: 'The King Hussein Bridge is overloaded, causing long queues and undignified travel conditions.' },
            { title: 'Regional mobility imbalance', text: 'A single active crossing concentrates pressure and fragments movement across the region.' },
            { title: 'Untapped potential of Damia', text: 'A historic crossing between Amman, Salt, Jericho and Nablus, inactive since the late 1990s.' },
            { title: 'Project intent',              text: 'Reactivate Damia as a humane, efficient and culturally grounded crossing.' },
            { title: 'Architectural strategy',      text: 'Organise flows, humanise waiting and coordinate border operations.' },
            { title: 'Regional impact',             text: 'Balanced mobility, less pressure on existing crossings and stronger exchange.' }
          ] }
        ]
      },
      {
        id: 'precedents',
        label: 'Precedents',
        heading: 'Two case studies',
        text: 'Two precedents frame the design: one for the typology of the border crossing, one for building in extreme desert heat. Precedent photographs are third-party images, shown for academic analysis.',
        blocks: [
          { type: 'split', side: 'left',
            img: { src: 'assets/images/projects/damia-border-crossing/precedent-sarpi-03.webp', alt: 'Sarpi Border Checkpoint at night, a sculptural white tower above a linear base', caption: 'Sarpi Border Checkpoint', credit: 'Precedent · third-party image' },
            kicker: 'Case study 1',
            heading: 'Sarpi Border Checkpoint',
            facts: [
              ['Location', 'Sarpi Village, Black Sea coast · Georgia–Turkey border'],
              ['Completed', '2013'],
              ['Type', 'Border crossing facility (customs + immigration)'],
              ['Components', 'Linear ground bar + vertical tower structure']
            ],
            text: [
              'Chosen because it closely matches the typology of the graduation project: a crossing between two regions that integrates security functions with public and touristic spaces, with a clear programmatic and circulation strategy that is well documented.',
              'A horizontal ground bar contains all border operations (immigration, customs, passenger processing and vehicular circulation), while a vertical tower acts as landmark and observation point, holding staff rooms, a conference room, a cafeteria and viewing terraces. Space moves in a clear hierarchy from public to controlled to administrative to open terraces.'
            ] },
          { type: 'grid', cols: 2, ratio: '4 / 3', items: [
            { src: 'assets/images/projects/damia-border-crossing/precedent-sarpi-01.webp', alt: 'Sarpi Border Checkpoint tower seen from the pebble beach', caption: 'The tower above the coast', credit: 'Precedent · third-party image' },
            { src: 'assets/images/projects/damia-border-crossing/precedent-sarpi-02.webp', alt: 'Aerial view of the Sarpi checkpoint on the Black Sea coast', caption: 'The checkpoint on the coastline', credit: 'Precedent · third-party image' }
          ] },
          { type: 'split', side: 'right', plate: true,
            img: { src: 'assets/images/projects/damia-border-crossing/precedent-sarpi-zoning.jpg', alt: 'Ground and upper floor plans of Sarpi with numbered zoning overlays', caption: 'Zoning analysis: ground floor and upper floor', scale: '1:1000' },
            heading: 'Zoning analysis',
            items: [
              { title: 'Ground floor', text: '1 · Vehicular movement: car lanes, bus lanes, pedestrian path. 2 · Primary inspection: control booths, shaded areas for initial checks. 3 · Main building: ground bar for passenger processing; vertical tower for staff and public spaces.' },
              { title: 'Upper floor',  text: '1 · Staff, administration and control: staff rooms, administrative offices, control room. 2 · Public zone: cafeteria with sea views and an open viewing terrace.' }
            ] },
          { type: 'split', side: 'left',
            img: { src: 'assets/images/projects/damia-border-crossing/precedent-feynan-01.webp', alt: 'Feynan Ecolodge, an earth-coloured building against desert mountains', caption: 'Feynan Ecolodge, Wadi Feynan', credit: 'Precedent · third-party image' },
            kicker: 'Case study 2',
            heading: 'Feynan Ecolodge',
            facts: [
              ['Location', 'Wadi Feynan, western edge of the Dana Biosphere Reserve'],
              ['Completed', '2005'],
              ['Area', 'approx. 2,065 m²'],
              ['Architect', 'Ammar Khammash'],
              ['Users', 'Tourists, visitors, environmental researchers']
            ],
            text: [
              'One of the most successful applications of passive desert architecture in Jordan, directly relevant to the hot, dry climate of the Jordan Valley. Its use of local stone, mud and straw is a model for low-energy, thermally efficient construction.',
              'Natural ventilation, deep shading, thermal mass and courtyard cooling all apply to a border facility, and the lodge orchestrates movement, light and shade to create comfort in extreme conditions.'
            ] },
          { type: 'grid', cols: 3, ratio: '3 / 2', items: [
            { src: 'assets/images/projects/damia-border-crossing/precedent-feynan-02.webp', alt: 'The lodge in the wide desert valley', caption: 'A compact mass blending with the landscape', credit: 'Precedent · third-party image' },
            { src: 'assets/images/projects/damia-border-crossing/precedent-feynan-03.webp', alt: 'Terraces and shaded openings of the lodge', caption: 'Thick walls, deep shade, small openings', credit: 'Precedent · third-party image' },
            { src: 'assets/images/projects/damia-border-crossing/precedent-feynan-04.webp', alt: 'Earthen façade with slit openings below a rock face', caption: 'Built “from the land”, not “on the land”', credit: 'Precedent · third-party image' }
          ] },
          { type: 'list', cols: 3, heading: 'Lessons from Feynan', items: [
            { title: 'A climate-resistant structure', text: 'Against extreme heat, strong solar radiation, dust and hot winds, the building creates a shaded, cool microclimate inside.' },
            { title: 'From the land', text: 'Earthy colours matching the surrounding rocks; fabrics, straw, soil and local stone; a compact mass where nothing feels imported.' },
            { title: 'Desert architecture, reinterpreted', text: 'Shaded corridors, interior courtyards, low domes, thick wall masses, deep shade and light entering through small slits.' }
          ] },
          { type: 'table', heading: 'Construction materials and techniques', caption: 'Materials table: how each lesson is applied in the border crossing',
            columns: ['Material', 'Use in the border crossing', 'Sustainability benefit', 'Climate / thermal role'],
            rows: [
              ['Local sandstone / limestone', 'Façades, structural walls, sun-breakers', 'Local, low-maintenance, natural', 'High thermal mass: absorbs heat and cools slowly'],
              ['Local blockwork', 'Internal walls, inspection rooms, corridors', 'Cheap, local, easy to build', 'Stores coolness and insulates heat'],
              ['Earthen plaster', 'Interior finishes, corridors, waiting areas', 'Natural, breathable, low-energy', 'Maintains comfortable humidity and reduces heat gain'],
              ['Ferro-cement domes', 'Roof canopies, inspection zones, outdoor shading', 'Lightweight, low material use', 'Allows hot air to rise and escape'],
              ['Straw insulation layer', 'Roof insulation, shaded roof systems', 'Natural, high insulation performance', 'Prevents roof overheating'],
              ['Stone sun-breakers', 'South and west façades', 'Block direct solar radiation', 'Provide 60–70% shading'],
              ['Compacted earth', 'Outdoor flooring, landscape areas', 'Natural, durable, low processing', 'Moderates ground temperature'],
              ['Local wood', 'Doors, seating, light shading', 'Renewable and low-impact', 'Adds warmth and a softer human scale'],
              ['Canvas shade fabric', 'Pedestrian paths, waiting zones', 'Lightweight, breathable', 'Shades without blocking airflow'],
              ['Native desert plants', 'Courtyards, outdoor waiting zones', 'Low water demand', 'Evaporative cooling and microclimate'],
              ['Light roof structures', 'Vehicle lanes, bus inspection areas', 'Low material use, wide spans', 'Provide shade and reduce heat load'],
              ['Ventilation slots', 'Corridors, inspection halls', 'Passive cooling, no energy', 'Expel hot air and improve airflow']
            ] }
        ]
      },
      {
        id: 'concept',
        label: 'Concept',
        heading: 'One legible spine',
        text: 'The strategy joins environmental responsiveness with a clear functional order. A central axis organises arrival, security processing, waiting and exit into a direct, intuitive path; opposing flows run on separate spines.',
        blocks: [
          { type: 'list', cols: 3, items: [
            { title: 'Linear spatial spine', text: 'A central axis organises arrival, security processing, waiting and exit into a direct, intuitive path that removes passenger confusion.' },
            { title: 'Volumetric hierarchy', text: 'Separate masses group the programme into public, semi-controlled and restricted zones, for operational efficiency and security control.' },
            { title: 'Integrated shading and roofscape', text: 'Organic domes and extended cantilevered overhangs connect the fragmented volumes, giving continuous shade and thermal protection in the valley climate.' }
          ] },
          { type: 'grid', cols: 4, plate: true, ratio: '3 / 2', items: [
            { src: 'assets/images/projects/damia-border-crossing/massing-01-linear.jpg',     alt: 'Axonometric: two linear masses', caption: 'Linear mass: establishing the main axis' },
            { src: 'assets/images/projects/damia-border-crossing/massing-02-fragmented.jpg', alt: 'Axonometric: the mass split into volumes', caption: 'Fragmented volumes: splitting the mass' },
            { src: 'assets/images/projects/damia-border-crossing/massing-03-height.jpg',     alt: 'Axonometric: volumes of different heights', caption: 'Height hierarchy: creating spatial variation' },
            { src: 'assets/images/projects/damia-border-crossing/massing-04-domes.jpg',      alt: 'Axonometric: dome roofscape over the volumes', caption: 'Topographic domes: echoing the mountain range' }
          ] },
          { type: 'flow', heading: 'The crossing sequence', rows: [
            { label: 'Westbound · Jordan → Palestine', steps: ['Arrival', 'Security screening', 'Passport control', 'Luggage inspection', 'Release'] },
            { label: 'Eastbound · Palestine → Jordan', steps: ['Arrival', 'Security screening', 'Passport control', 'Luggage inspection', 'Release'] }
          ] },
          { type: 'split', side: 'left', plate: true,
            img: { src: 'assets/images/projects/damia-border-crossing/program-axonometric.jpg', alt: 'Colour-coded programme axonometric of the terminal', caption: 'Programme axonometric' },
            legend: [
              { color: '#ac6e57', label: 'Arrival hall' },
              { color: '#faf2e7', label: 'Security and processing area' },
              { color: '#f1d9c1', label: 'Departure hall' },
              { color: '#e9cb8f', label: 'Administrative offices' },
              { color: '#f1c085', label: 'Vertical circulation' },
              { color: '#d1b19c', label: 'Horizontal circulation' }
            ],
            heading: 'A boundary that no longer divides',
            text: [
              'The Damia Border Crossing reimagines the condition of arrival in the Jordan Valley. By replacing confusion with clarity, it turns a high-stress transit process into a humane, legible sequence defined by light, shade and landscape.',
              'Two mirrored processing masses flank a central operations building, so a traveller from either side meets the same clear order of spaces.'
            ] },
          { type: 'quote', text: 'A boundary that no longer divides. A threshold designed to welcome.' }
        ]
      },
      {
        id: 'drawings',
        label: 'Drawings',
        heading: 'Plans, sections and elevations',
        text: 'Pedestrians and vehicles separate on arrival; cars are checked in inspection lanes around the building and kept out of the passenger halls. All passenger processing sits on the ground floor, while the central building rises for security rooms, offices and staff facilities with its own circulation.',
        blocks: [
          { type: 'image', plate: true, img: { src: 'assets/images/projects/damia-border-crossing/site-plan.jpg', alt: 'Site plan of the terminal between the river corridor and the road', caption: 'Site plan', scale: '1:500' } },
          { type: 'grid', cols: 2, plate: true, ratio: '4 / 3', items: [
            { src: 'assets/images/projects/damia-border-crossing/ground-floor-plan.jpg', alt: 'Ground floor plan with section lines A and B', caption: 'Ground floor plan', scale: '1:400' },
            { src: 'assets/images/projects/damia-border-crossing/first-floor-plan.jpg',  alt: 'First floor plan of the central building', caption: 'First floor plan',  scale: '1:400' }
          ] },
          { type: 'image', plate: true, size: 'medium', img: { src: 'assets/images/projects/damia-border-crossing/processing-hall-plan.jpg', alt: 'Enlarged plan of the security and processing hall', caption: 'Security and processing hall', scale: '1:100' } },
          { type: 'stack', items: [
            { src: 'assets/images/projects/damia-border-crossing/section-aa.jpg',      alt: 'Section A–A through the terminal', caption: 'Section A–A', scale: '1:200' },
            { src: 'assets/images/projects/damia-border-crossing/section-bb.jpg',      alt: 'Section B–B through the central building', caption: 'Section B–B', scale: '1:200' },
            { src: 'assets/images/projects/damia-border-crossing/elevation-north.jpg', alt: 'North elevation', caption: 'North elevation', scale: '1:200' },
            { src: 'assets/images/projects/damia-border-crossing/elevation-east.jpg',  alt: 'East elevation', caption: 'East elevation', scale: '1:200' }
          ] },
          { type: 'split', side: 'right', plate: true,
            imgs: [
              { src: 'assets/images/projects/damia-border-crossing/wall-section-column.jpg', alt: 'Wall section through a branching column and the roof', caption: 'Wall section: column and roof' },
              { src: 'assets/images/projects/damia-border-crossing/wall-section-facade.jpg', alt: 'Wall section through the façade screen', caption: 'Wall section: façade and screen' }
            ],
            heading: 'Structure and shade',
            text: 'Branching, tree-like columns carry the deep shaded overhangs and the gentle curve of the domes; a vertical screen shades the glazed façade from the low valley sun.' }
        ]
      },
      {
        id: 'spaces',
        label: 'Visualization',
        heading: 'Arrival, shade and waiting',
        blocks: [
          { type: 'image', size: 'full', img: { src: 'assets/images/projects/damia-border-crossing/hero-panorama.jpg', alt: 'Panoramic elevation of the terminal against the mountains of the Jordan Valley', caption: 'The terminal against the mountains of the Jordan Valley' } },
          { type: 'grid', cols: 2, ratio: '3 / 2', items: [
            { src: 'assets/images/projects/damia-border-crossing/aerial-arrival-plaza.webp', alt: 'Aerial view of the arrival plaza, palms and parking in front of the terminal', caption: 'Arrival plaza from above' },
            { src: 'assets/images/projects/damia-border-crossing/ext-bus-dropoff.jpg',       alt: 'Bus drop-off in front of the terminal', caption: 'Bus drop-off' }
          ] },
          { type: 'split', side: 'left',
            img: { src: 'assets/images/projects/damia-border-crossing/ext-canopy-walkway.jpg', alt: 'Covered walkway under branching columns along the glazed façade', caption: 'The shaded canopy walk' },
            heading: 'A climate of shade',
            text: 'Tree-like columns carry the canopy, local stone lines the walls, and gardens and covered walks give travellers relief from the valley heat while they move or wait.' },
          { type: 'grid', cols: 3, ratio: '4 / 3', items: [
            { src: 'assets/images/projects/damia-border-crossing/ext-arrival.jpg',       alt: 'Arrival forecourt with palms and the glazed hall behind', caption: 'Arrival forecourt' },
            { src: 'assets/images/projects/damia-border-crossing/ext-garden-canopy.jpg', alt: 'Garden seating under a lattice canopy', caption: 'Garden under the lattice canopy' },
            { src: 'assets/images/projects/damia-border-crossing/ext-garden-walk.jpg',   alt: 'Garden walk along a stone wall', caption: 'Garden walk' }
          ] },
          { type: 'grid', cols: 2, ratio: '4 / 3', items: [
            { src: 'assets/images/projects/damia-border-crossing/int-arrival-hall.jpg',   alt: 'Arrival hall with branching columns and travellers', caption: 'Arrival hall' },
            { src: 'assets/images/projects/damia-border-crossing/int-processing.jpg',     alt: 'Security and processing hall with queue barriers', caption: 'Security and processing' },
            { src: 'assets/images/projects/damia-border-crossing/int-waiting-hall.jpg',   alt: 'Waiting hall with seating and plants', caption: 'Waiting hall' },
            { src: 'assets/images/projects/damia-border-crossing/int-glazed-passage.jpg', alt: 'Glazed passage between gardens', caption: 'Glazed passage' }
          ] }
        ]
      },
      {
        id: 'boards',
        label: 'Boards',
        heading: 'The graduation boards',
        text: 'Both 1500 × 2300 mm boards as exhibited: research (Phase I) and final design (Phase II). Open them to read at full size.',
        blocks: [
          { type: 'grid', cols: 2, plate: true, blend: false, items: [
            { src: 'assets/images/projects/damia-border-crossing/board-phase-1-research.jpg', alt: 'Phase I research board', caption: 'Phase I: Restoring Regional Mobility' },
            { src: 'assets/images/projects/damia-border-crossing/board-phase-2-design.jpg',   alt: 'Phase II design board', caption: 'Phase II: Landscape of Passage' }
          ] }
        ]
      }
    ]
  },

  /* ── 02 · JU EXCELLENCE CENTER ────────────────────────────────────────── */
  {
    id: 'ju-excellence-center',
    title: 'JU Excellence Center',
    subtitle: 'A centre that redefines the educational environment as a holistic experience, academically, socially and emotionally, and bridges community and academia.',
    category: 'Academic and community centre',
    type: 'Academic and community centre',
    location: 'University of Jordan, Amman',
    year: '2024–2025',
    cover: { src: 'assets/images/projects/ju-excellence-center/hero-aerial.jpg', alt: 'Aerial view of the JU Excellence Center: a circular ribbed core among stepped green-roofed volumes' },
    hero:  { src: 'assets/images/projects/ju-excellence-center/hero-aerial.jpg', alt: 'Aerial view of the JU Excellence Center at sunset among the campus pines' },
    facts: [
      ['Type',     'Academic and community centre'],
      ['Location', 'University of Jordan, Amman'],
      ['Year',     '2024–2025']
    ],
    summary: [
      'Bridging community and academia, the centre is organised around a circular central core, where movement flows through a continuous ramp system. Greenery along the ramps supports focus, tranquillity and environmental quality.',
      'Four stepped volumes with green roofs surround the core: a campus landmark that connects learning, community and movement.'
    ],
    tags: ['Unity', 'Circulation', 'Social interaction', 'Biophilia', 'Well-being', 'Sustainability'],
    sections: [
      {
        id: 'concept',
        label: 'The idea',
        heading: 'From primitive blocks to a continuous ramp',
        blocks: [
          { type: 'process', items: [
            { src: 'assets/images/projects/ju-excellence-center/massing-01.jpg', alt: 'Massing step 1', title: 'Initial volumes', text: 'Simple primitive blocks arranged according to the real layout.' },
            { src: 'assets/images/projects/ju-excellence-center/massing-02.jpg', alt: 'Massing step 2', title: 'Base and public platform', text: 'A ground-level platform anchors the initial volumes.' },
            { src: 'assets/images/projects/ju-excellence-center/massing-03.jpg', alt: 'Massing step 3', title: 'Volume division and functional hierarchy', text: 'Volumes divide into stacked functional layers (tower) and terraces (lower forms).' },
            { src: 'assets/images/projects/ju-excellence-center/massing-04.jpg', alt: 'Massing step 4', title: 'Connectivity and relationships', text: 'Ramps and bridges are inserted and structural relationships defined.' },
            { src: 'assets/images/projects/ju-excellence-center/massing-05.jpg', alt: 'Massing step 5', title: 'Ramps and circulation', text: 'Continuous ramps create a seamless flow between levels and functions.' },
            { src: 'assets/images/projects/ju-excellence-center/massing-06.jpg', alt: 'Massing step 6', title: 'Final architectural form', text: 'Full volumetric articulation, terraced green roofs and the tower geometry.' }
          ] }
        ]
      },
      {
        id: 'site',
        label: 'Site plan',
        heading: 'A landmark in the campus woods',
        blocks: [
          { type: 'split', side: 'left', plate: true,
            img: { src: 'assets/images/projects/ju-excellence-center/site-plan.jpg', alt: 'Site plan: four green-roofed volumes around a circular core, among trees', caption: 'Site plan' },
            heading: 'Four volumes around a core',
            text: 'A campus landmark that connects learning, community and movement. Four stepped volumes with green roofs surround the circular central core.' }
        ]
      },
      {
        id: 'drawings',
        label: 'Drawings',
        heading: 'Plans, sections and elevations',
        blocks: [
          { type: 'grid', cols: 2, plate: true, items: [
            { src: 'assets/images/projects/ju-excellence-center/ground-floor-plan.jpg', alt: 'Ground floor plan', caption: 'Ground floor plan' },
            { src: 'assets/images/projects/ju-excellence-center/first-floor-plan.jpg',  alt: 'First floor plan', caption: 'First floor plan' }
          ] },
          { type: 'grid', cols: 2, plate: true, items: [
            { src: 'assets/images/projects/ju-excellence-center/section-aa.png', alt: 'Section A–A', caption: 'Section A–A' },
            { src: 'assets/images/projects/ju-excellence-center/section-bb.png', alt: 'Section B–B', caption: 'Section B–B' },
            { src: 'assets/images/projects/ju-excellence-center/elevation-front.png', alt: 'Front elevation', caption: 'Front elevation' },
            { src: 'assets/images/projects/ju-excellence-center/elevation-right.png', alt: 'Right elevation', caption: 'Right elevation' }
          ] }
        ]
      },
      {
        id: 'facade',
        label: 'Façade analysis',
        heading: 'A layered envelope',
        blocks: [
          { type: 'split', side: 'left',
            img: { src: 'assets/images/projects/ju-excellence-center/facade-analysis.webp', alt: 'Render of the façade with numbered markers', caption: 'Façade analysis' },
            numbered: true,
            items: [
              { title: 'Ribbed envelope', text: 'Horizontal fins wrap each tier, casting fine shadow lines and unifying the stepped volumes.' },
              { title: 'Glazing bands', text: 'Recessed dark bands separate the tiers and bring daylight toward the central core.' },
              { title: 'Green terraces', text: 'Planted roofs at each step add insulation and biodiversity and soften the silhouette.' },
              { title: 'Solar panels', text: 'Photovoltaic panels on the upper roofs help offset the building’s energy demand.' },
              { title: 'Landscaped base', text: 'Planted edges and a curved drive ease the transition from road to building.' }
            ] }
        ]
      },
      {
        id: 'visualization',
        label: 'Visualization',
        heading: 'Exterior and interior',
        blocks: [
          { type: 'grid', cols: 2, items: [
            { src: 'assets/images/projects/ju-excellence-center/ext-aerial-context.webp', alt: 'Aerial context view over the campus woods toward the city', caption: 'Aerial context view' },
            { src: 'assets/images/projects/ju-excellence-center/ext-front-view.webp',     alt: 'Front view of the ribbed core and green-roofed volumes', caption: 'Front view' }
          ] },
          { type: 'image', size: 'wide', img: { src: 'assets/images/projects/ju-excellence-center/int-cafe-terrace.webp', alt: 'Café terrace on the circular ramp with sunset views over the city', caption: 'Central café terrace view' } },
          { type: 'grid', cols: 2, items: [
            { src: 'assets/images/projects/ju-excellence-center/int-workspace.webp', alt: 'Workspace interior with desks and soft lighting', caption: 'Workspace interior view' },
            { src: 'assets/images/projects/ju-excellence-center/int-atrium.webp',    alt: 'Atrium overview with stacked ramps and greenery', caption: 'Atrium overview' }
          ] },
          { type: 'image', size: 'wide', img: { src: 'assets/images/projects/ju-excellence-center/int-information-desk.webp', alt: 'Information desk at the foot of the spiralling ramp', caption: 'Information desk and ramp' } }
        ]
      }
    ]
  },

  /* ── 03 · TERRA VITAE ─────────────────────────────────────────────────── */
  {
    id: 'terra-vitae',
    title: 'Terra Vitae',
    subtitle: 'An agricultural research center whose form is generated by circulation.',
    category: 'Agricultural research center',
    type: 'Agricultural research center',
    location: 'University of Jordan, Amman',
    year: '2024',
    cover: { src: 'assets/images/projects/terra-vitae/hero-exterior.jpg', alt: 'White volumes of Terra Vitae above an elevated deck in a planted landscape' },
    hero:  { src: 'assets/images/projects/terra-vitae/hero-exterior.jpg', alt: 'Exterior view of Terra Vitae: white cubic volumes and an elevated walkway over the landscape' },
    facts: [
      ['Type',     'Agricultural research center'],
      ['Location', 'University of Jordan, Amman'],
      ['Year',     '2024']
    ],
    summary: [
      'The form is generated through the study of circulation as the primary organising element. Spaces were first divided along movement paths, with each function expressed as an independent mass shaped by its spatial needs.',
      'Analysing circulation established the relationships between these masses, allowing them to connect, shift and interact. The final form emerges from this process: circulation is not only a connector but the driver of spatial organisation and cohesion.'
    ],
    sections: [
      {
        id: 'drawings',
        label: 'Drawings',
        heading: 'Plan, elevation and section',
        blocks: [
          { type: 'split', side: 'left', plate: true, wide: true,
            img: { src: 'assets/images/projects/terra-vitae/ground-floor-site-plan.jpg', alt: 'Rendered ground floor plan with planted courts', caption: 'Ground floor plan' },
            heading: 'Masses along movement',
            text: 'Each function sits in its own mass; the circulation between them becomes the connective tissue of the plan, opening onto planted courts.' },
          { type: 'stack', items: [
            { src: 'assets/images/projects/terra-vitae/elevation.png', alt: 'Elevation drawing with trees', caption: 'Elevation' },
            { src: 'assets/images/projects/terra-vitae/section.png',   alt: 'Section drawing', caption: 'Section' }
          ] },
          { type: 'grid', cols: 1, items: [
            { src: 'assets/images/projects/terra-vitae/elevation-rendered-01.webp', alt: 'Rendered elevation of the white volumes and glazed base', caption: 'Rendered elevation' },
            { src: 'assets/images/projects/terra-vitae/elevation-rendered-02.webp', alt: 'Rendered elevation of the stepped volumes', caption: 'Rendered elevation' }
          ] }
        ]
      },
      {
        id: 'visualization',
        label: 'Visualization',
        heading: 'Interiors open to the landscape',
        blocks: [
          { type: 'image', size: 'wide', img: { src: 'assets/images/projects/terra-vitae/int-glazed-hall.webp', alt: 'Dim interior hall with full-height glazing onto planted courts', caption: 'Glazed hall opening onto the planted court' } },
          { type: 'image', size: 'wide', img: { src: 'assets/images/projects/terra-vitae/int-meeting-room.webp', alt: 'Meeting room with a long table facing a glazed wall and trees', caption: 'Meeting room facing the landscape' } }
        ]
      }
    ]
  },

  /* ── 04 · KAYAN BOUTIQUE HOTEL ────────────────────────────────────────── */
  {
    id: 'kayan-boutique-hotel',
    title: 'Kayan Boutique Hotel',
    subtitle: 'A boutique hotel whose form is developed from the plan of Qasr al-Abd.',
    category: 'Boutique hotel',
    type: 'Boutique hotel',
    location: '',     // ⚠ to confirm (the portfolio repeats Terra Vitae’s details here)
    year: '',         // ⚠ to confirm
    cover: { src: 'assets/images/projects/kayan-boutique-hotel/hero-exterior.jpg', alt: 'Kayan Boutique Hotel: a stone building with a pitched central roof among trees and birds' },
    hero:  { src: 'assets/images/projects/kayan-boutique-hotel/hero-exterior.jpg', alt: 'Exterior collage of the Kayan Boutique Hotel with greenery and birds' },
    facts: [
      ['Type', 'Boutique hotel']
    ],
    summary: [
      'The hotel’s form starts from the floor plan of Qasr al-Abd. Guest rooms are first read as separate cubic units along a central corridor, then joined by an entrance mass and a service mass, and gathered around a raised, planted courtyard.',
      'Patterns and openings in the upper part of the courtyard, and the grand entrance, take their cue from Qasr al-Abd.'
    ],
    sections: [
      {
        id: 'massing',
        label: 'Massing development',
        heading: 'Ten steps from Qasr al-Abd',
        blocks: [
          { type: 'split', side: 'left', plate: true,
            img: { src: 'assets/images/projects/kayan-boutique-hotel/massing-development.jpg', alt: 'Ten-step massing development diagram', caption: 'Massing development' },
            numbered: true, compact: true,
            items: [
              { text: 'The floor plan of Qasr al-Abd as a starting point for exploring the hotel’s form.' },
              { text: 'Cube forms arranged as separate private guest units, divided by a central corridor.' },
              { text: 'Two masses added: one for the entrance, the other for hotel services.' },
              { text: 'Entrance volume enlarged for monumentality, with a central mass added to represent the courtyard.' },
              { text: 'Room sizes adjusted to spatial needs and the courtyard height increased.' },
              { text: 'Entrance height increased proportionally; spacing between units reduced, with a planted void for greenery.' },
              { text: 'Entrance heights varied for monumentality and a classical feel; a pitched roof over the courtyard; guest units extended to the second floor.' },
              { text: 'Courtyard height increased, inspired by the grand entrance of Qasr al-Abd; greenery in front of the guest units.' },
              { text: 'Second-floor corridors added to improve access while keeping the upper rooms private.' },
              { text: 'A second-floor terrace with thin, ventilated paving slabs featuring openings.' }
            ] },
          { type: 'image', plate: true, size: 'small', img: { src: 'assets/images/projects/kayan-boutique-hotel/site-plan.jpg', alt: 'Site plan of the hotel and its grounds', caption: 'Site plan' } }
        ]
      },
      {
        id: 'drawings',
        label: 'Drawings',
        heading: 'Plans, elevations and sections',
        blocks: [
          { type: 'grid', cols: 2, plate: true, items: [
            { src: 'assets/images/projects/kayan-boutique-hotel/ground-floor-plan.jpg', alt: 'Ground floor plan with numbered rooms', caption: 'Ground floor plan' },
            { src: 'assets/images/projects/kayan-boutique-hotel/first-floor-plan.jpg',  alt: 'First floor plan with numbered rooms', caption: 'First floor plan' }
          ] },
          { type: 'key', heading: 'Room key', items: ['Entrance', 'Waiting area', 'Meeting room', 'Double room', 'Restaurant', 'Office', 'Balcony', 'Kitchen', 'Storage', 'Kitchen', 'WC', 'Staff area', 'Laundry', 'Linen room', 'Medical room', 'Storage', 'Suite room', 'Corridor', 'Terrace', 'Double volume'] },
          { type: 'stack', items: [
            { src: 'assets/images/projects/kayan-boutique-hotel/elevation-01.png', alt: 'Front elevation with pediment', caption: 'Elevation' },
            { src: 'assets/images/projects/kayan-boutique-hotel/elevation-02.png', alt: 'Long elevation', caption: 'Elevation' },
            { src: 'assets/images/projects/kayan-boutique-hotel/section-01.png',   alt: 'Long section through the guest rooms', caption: 'Section' },
            { src: 'assets/images/projects/kayan-boutique-hotel/section-02.png',   alt: 'Section through the courtyard with pitched roof', caption: 'Section' }
          ] },
          { type: 'image', size: 'medium', img: { src: 'assets/images/projects/kayan-boutique-hotel/ext-screen-passage.jpg', alt: 'Narrow stone passage beside a perforated brick screen', caption: 'Passage along the perforated screen' } }
        ]
      }
    ]
  },

  /* ── 05 · FROM CARS TO CLARITY ────────────────────────────────────────── */
  {
    id: 'from-cars-to-clarity',
    title: 'From Cars to Clarity',
    subtitle: 'Reclaiming an inter-faculty parking lot for campus life.',
    category: 'Urban design',
    type: 'Urban design',
    location: 'University of Jordan, Amman',
    year: '2025',
    cover: { src: 'assets/images/projects/from-cars-to-clarity/aerial-plaza.webp', alt: 'Planted campus plaza with timber shading and winding paths' },
    hero:  { src: 'assets/images/projects/from-cars-to-clarity/hero-street-view.webp', alt: 'Street view of the new campus landscape between faculty buildings' },
    facts: [
      ['Type',     'Urban design'],
      ['Location', 'University of Jordan, Amman'],
      ['Year',     '2025']
    ],
    summary: [
      'A parking lot between faculties is reclaimed for campus life. Car-dominated, unclear movement gives way to pedestrian paths, active social and study nodes, edges defined by landscape and seating, and shaded elements that act as landmarks.',
      'The result is a recognisable, student-focused place, designed around water, shade and a layered green system.'
    ],
    sections: [
      {
        id: 'analysis',
        label: 'Analysis',
        heading: 'Reading the place',
        blocks: [
          { type: 'compare', items: [
            { heading: 'Proposed design', img: { src: 'assets/images/projects/from-cars-to-clarity/proposed-design.jpg', alt: 'Proposed design plan with pedestrian paths', caption: 'Proposed design' },
              rows: [['Paths', 'Clear, pedestrian-oriented circulation'], ['Nodes', 'Activated social and study nodes'], ['Edges', 'Defined by landscape and seating'], ['Landmarks', 'Shaded elements as visual anchors'], ['Districts', 'Recognisable student-focused zone']] },
            { heading: 'Existing condition', img: { src: 'assets/images/projects/from-cars-to-clarity/existing-condition.jpg', alt: 'Analysis of the existing parking lot', caption: 'Existing condition' },
              rows: [['Paths', 'Unclear, car-dominated movement'], ['Nodes', 'No active gathering points'], ['Edges', 'Weak and undefined'], ['Landmarks', 'Absent visual identity'], ['Districts', 'Not perceived as a place']] }
          ] },
          { type: 'grid', cols: 2, plate: true, items: [
            { src: 'assets/images/projects/from-cars-to-clarity/plan-render.webp', alt: 'Rendered plan of the new landscape', caption: 'Rendered plan' },
            { src: 'assets/images/projects/from-cars-to-clarity/urban-analysis.jpg', alt: 'Urban analysis board: paths, edges, nodes and landmarks', caption: 'Urban analysis: morphology, paths, edges, nodes and landmarks' }
          ] }
        ]
      },
      {
        id: 'sections',
        label: 'Sections',
        heading: 'Sections',
        blocks: [
          { type: 'stack', items: [
            { src: 'assets/images/projects/from-cars-to-clarity/section-aa.png', alt: 'Section A–A', caption: 'Section A–A', scale: '1:150' },
            { src: 'assets/images/projects/from-cars-to-clarity/section-bb.png', alt: 'Section B–B', caption: 'Section B–B', scale: '1:150' }
          ] }
        ]
      },
      {
        id: 'sustainability',
        label: 'Sustainability',
        heading: 'Water, shade and a layered green system',
        blocks: [
          { type: 'image', plate: true, img: { src: 'assets/images/projects/from-cars-to-clarity/sustainability-strategies.png', alt: 'Sustainability diagrams: rainwater canopies, bioswale section, shading, materials', caption: 'Sustainability strategies' } },
          { type: 'list', cols: 3, numbered: true, items: [
            { title: 'Water efficiency', text: 'A rainwater harvesting system with a bioswale and infiltration trench.' },
            { title: 'Sustainable sites', text: 'Shaded outdoor seating encourages outdoor use instead of air-conditioned indoor areas, reducing energy demand.' },
            { title: 'Landscape and ecology', text: 'A layered green system; native and adaptive species minimise irrigation and maintenance.' },
            { title: 'Energy and thermal comfort', text: 'Less dependency on mechanically conditioned indoor spaces, through climate-responsive design.' },
            { title: 'Materials and resources', text: 'Locally sourced materials for shading and seating; light, permeable paving reduces heat absorption and lets water percolate.' },
            { title: 'Social sustainability', text: 'A healthy, comfortable and inclusive outdoor learning and social environment that strengthens campus life.' }
          ] }
        ]
      },
      {
        id: 'visualization',
        label: 'Visualization',
        heading: 'A campus landscape',
        blocks: [
          { type: 'grid', cols: 2, items: [
            { src: 'assets/images/projects/from-cars-to-clarity/aerial-plaza.webp',       alt: 'Aerial view of the plaza with timber canopies', caption: 'The plaza from above' },
            { src: 'assets/images/projects/from-cars-to-clarity/shot-tree-court.webp',    alt: 'Circular tree court with benches', caption: 'Tree court' }
          ] },
          { type: 'image', size: 'medium', img: { src: 'assets/images/projects/from-cars-to-clarity/shot-stepped-plaza.webp', alt: 'Steps rising to a shaded timber canopy', caption: 'Stepped plaza and timber canopy' } }
        ]
      }
    ]
  },

  /* ── 06 · CRYSTAL GRID GARAGE ─────────────────────────────────────────── */
  {
    id: 'crystal-grid-garage',
    title: 'Crystal Grid Garage',
    subtitle: 'A transparent enclosure of illuminated glass modules.',
    category: 'Conceptual project',
    type: 'Garage',
    location: '',
    year: '2025',
    cover: { src: 'assets/images/projects/crystal-grid-garage/hero-wireframe.webp', alt: 'Wireframe view of a car inside a cubic grid enclosure' },
    hero:  { src: 'assets/images/projects/crystal-grid-garage/render-rear-view.webp', alt: 'A car inside a luminous modular glass grid, viewed from behind' },
    facts: [
      ['Type',    'Garage'],
      ['Context', 'Conceptual project'],
      ['Year',    '2025']
    ],
    summary: [
      'Crystal Grid Garage is a transparent architectural enclosure in which repeated illuminated glass modules create a continuous reflective environment. It turns the garage from a functional parking space into a spatial experience of clarity, light and visual depth.',
      'The project explores transparency and perception through a modular glass grid. Soft frame lighting around each unit makes the space visually dynamic and heightens the presence of the vehicle at the centre of a luminous shell.'
    ],
    sections: [
      {
        id: 'visualization',
        label: 'Visualization',
        heading: 'Light, grid and reflection',
        blocks: [
          { type: 'grid', cols: 2, items: [
            { src: 'assets/images/projects/crystal-grid-garage/hero-wireframe.webp',     alt: 'Wireframe view of the grid enclosure', caption: 'Wireframe study' },
            { src: 'assets/images/projects/crystal-grid-garage/render-perspective.webp', alt: 'Perspective inside the glass grid', caption: 'Perspective' }
          ] },
          { type: 'image', size: 'wide', img: { src: 'assets/images/projects/crystal-grid-garage/render-grid-view.webp', alt: 'Elevated view of the reflective grid and floor pattern', caption: 'The modular grid' } }
        ]
      }
    ]
  }

  ]
};
