/* =========================================================
   EDIT THIS FILE to change the site's content.
   Everything on the home page and project pages comes from here.
   Images go in /images — replace the placeholder .svg files with
   your own .jpg/.png files and update the paths below.
   ========================================================= */

const SITE = {
  name: "Marzanul Islam",
  title: "Mechanical Engineering Student",
  tagline:
    "Researching tower-crane safety and Martian construction materials at Georgia Tech. I model systems in MATLAB/Simulink, design in SolidWorks, and test the hardware to see if the model holds up.",
  location: "Atlanta, GA",
  email: "marzanulzahidulislam@gmail.com",
  linkedin: "https://www.linkedin.com/in/marzanul-islam/",
  github: "", // optional — leave "" to hide
  resume: "assets/resume.pdf",
  photo: "images/headshot.jpg",
  openTo: "Georgia Tech ME · Graduating May 2027",

  about: [
    "I'm a mechanical engineering student at Georgia Tech, and the part of engineering I find most interesting is the gap between what a model predicts and what a real machine actually does. Most of my work happens in that gap: I build the simulation, then the hardware and experiments that show whether it holds up.",
    "In the Crane Safety Research Center, I model and test how tower cranes behave during off-center lifts, one of the riskiest steps in taking a crane apart. I've also tested Ferrock as a construction material for Martian habitats, and outside the lab I've built competition robots, a foldable solar array and a wind-farm simulator. My rule is simple: if I've learned about it, I try to apply it.",
    "Where I'm headed is safety-critical automation and controls: machines that can detect unsafe loading or motion and help operators prevent accidents before they happen. On the side, I'm developing a startup idea: a tool that tracks machine downtime and maintenance history and flags recurring equipment issues, starting with university clubs and makerspaces.",
    "I've also worked as a grader, TA and tutor for COE and physics courses. Explaining a concept from a new angle is the best test of whether I really understand it.",
    "I'm originally from Bangladesh and grew up in the United Arab Emirates. When I'm not in the lab, I'm usually travelling or watching F1 and soccer (Mercedes and FC Barcelona, always).",
  ],

  stats: [
    { value: "5", label: "Research & industry roles" },
    { value: "7", label: "Engineering projects" },
    { value: "3", label: "Research labs at Georgia Tech" },
  ],

  skills: [
    {
      group: "Programming",
      items: ["Python", "MATLAB / Simulink", "C++ (Arduino)", "JavaScript", "HTML / CSS", "Leaflet.js", "Chart.js", "Git"],
    },
    {
      group: "Engineering Tools",
      items: ["SolidWorks", "Fusion 360", "AutoCAD", "ANSYS Fluent", "Arduino", "Instron testing systems", "Load cells", "IMUs (inertial measurement units)", "Motion capture", "Force plates", "Sensor integration & data acquisition (DAQ)", "Microsoft 365 (Excel, Word, PowerPoint, Outlook)"],
    },
    {
      group: "Fabrication & Testing",
      items: ["3D printing", "Laser cutting", "CNC machining", "Pneumatics & solenoids", "Compression & split-cylinder tensile tests", "Slump testing", "Prototype iteration"],
    },
    {
      group: "Methods & Domains",
      items: [
        "Finite Element Analysis", "Rigid-Body Dynamics", "ODE Solving", "Data-Driven Modeling",
        "Experimental Design & Validation", "Sensor Calibration & Test Instrumentation", "Stress-Strain Analysis", "Thermodynamic & Energy-Balance Modeling",
        "Electrochemistry (SOXE)", "Solar & Wind Energy Modeling", "Design for Manufacturability",
        "House of Quality & Spec Sheets", "FMEA", "Systems Engineering", "Techno-Economic Analysis (LCOE, ROI)",
        "Technical Due Diligence", "Agile / Scrum",
      ],
    },
    {
      group: "Relevant Coursework",
      items: ["Statics", "Dynamics", "Mechanics of Materials", "Material Science", "Thermodynamics", "Fluid Mechanics", "System Dynamics", "Manufacturing Processes", "Deformable Bodies", "Heat Transfer", "Machine Design", "Experimental Methods", "Intro ID"],
    },
  ],

  experience: [
    {
      role: "Research Assistant",
      org: "David Hu Plastics Lab, Georgia Tech",
      dates: "Aug 2026 – Present",
      points: [
        "Researching animal-enrichment systems for zoo applications at the Hu Lab for Biolocomotion.",
        "Developing a 3D-printable primate swing in CAD, iterating structural geometry and attachment features, and fabricating prototypes with a focus on stability, durability, safety, and manufacturability.",
      ],
    },
    {
      role: "Research Assistant",
      org: "Georgia Tech Crane Safety Lab",
      dates: "Dec 2025 – Present",
      project: "crane-safety", // links this block to its project page (optional)
      points: [
        "Helped build a multi-DOF dynamic model of off-center tower crane lift-off in MATLAB/Simulink with rigid-body dynamics, elastic rigging, and nonlinear contact/friction to predict cab tilt, cable slack, and peak hoist forces.",
        "Helped derive and solve coupled force–moment equations of motion with numerical ODE solvers, varying lift offset, rigging length, and hoist force to map failure-critical conditions.",
        "Helped identify where the physical validation apparatus broke the model's assumptions (unintended contact, loose weight plates, base movement), then helped redesign it in SolidWorks and machine and build the new parts.",
        "Instrumented the rig for lift-off trials: integrated a load cell above the rigging, IMUs and motion capture on the cab, and a DAQ to record lift force, cab tilt and rotation, and the insert-to-sleeve gap for comparison with the model.",
        "Presented the redesigned apparatus and validation methodology to faculty, sponsors, and investors at the Crane Safety Research Center's annual meeting.",
      ],
    },
    {
      role: "Research Assistant",
      org: "Georgia Tech Research Institute (GTRI)",
      dates: "Aug 2025 – Present",
      project: "ferrock",
      points: [
        "Fabricated 12+ multi-layer Ferrock composites for Martian habitat construction and ran compressive tests (peak strength 0.87 MPa) to characterize stress–strain behavior.",
        "Designed carbon-fiber reinforcement meshes and controlled binder/regolith mixing ratios (60% by weight), reducing curing irregularities by 30%.",
        "Characterized strength–extrudability tradeoffs between 17.5% and 20% water content for additive manufacturing, writing MATLAB scripts to extract stress-strain curves from Instron data.",
        "Now curing Ferrock in a low-pressure, CO₂-filled chamber that mimics the Martian atmosphere and comparing its compressive and split-cylinder tensile strength against concrete.",
      ],
    },
    {
      role: "Tech Venture Deal Sourcing Intern",
      org: "HP Tech Ventures",
      dates: "May 2025 – Jul 2025",
      points: [
        "Evaluated early-stage startups in CPU and semiconductor cooling, including dielectric refrigerants, vapor chambers, and direct-to-chip liquid cooling.",
        "Conducted technical and market due diligence on product feasibility, IP strength, and leadership teams.",
        "Wrote a full investment memo on Accelsius, analyzing its thermal management technology, market potential, and competitive positioning using AI-driven research and financial modeling.",
        "Recognized as an HP Tech Ventures Top Performer.",
      ],
    },
    {
      role: "Teaching Assistant, Grader & Tutor",
      org: "Georgia Tech",
      dates: "Aug 2025 – Present",
      points: [
        "Teaching Assistant for PHYS 2212 (Intro Physics II).",
        "Grader for COE 2001 (Statics) and COE 3001 (Mechanics of Deformable Bodies).",
        "SHELL tutor for COE 3001, helping students work through problems one-on-one and in groups.",
      ],
    },
    {
      role: "Mechanical Engineering Intern",
      org: "Borouge, Abu Dhabi Polymers Company",
      dates: "May 2025 – Jul 2025",
      points: [
        "Assisted with tensile, thermal, and fatigue testing of polyethylene and polypropylene samples following standard test procedures.",
        "Supported ISO 45001 compliance audits using internal HSEMS checklists.",
        "Reviewed process data and joined quality-control meetings at a large-scale polymer manufacturing facility.",
      ],
    },
  ],

  education: {
    school: "Georgia Institute of Technology",
    degree: "B.S. Mechanical Engineering · Dean's List, all semesters",
    dates: "Expected May 2027",
  },

  /* ---------------------------------------------------------
     PERSONAL PAGE ("Off the Clock" — life.html)
     --------------------------------------------------------- */
  life: {
    pageTitle: "Off the Clock",
    intro: "Engineering is what I do, but it's not all of me. Here's where I come from and what I'm into outside the lab.",

    journey: [
      { place: "Bangladesh", note: "Where my roots are" },
      { place: "United Arab Emirates", note: "Where I grew up" },
      { place: "Atlanta, USA", note: "Studying at Georgia Tech" },
    ],

    travelIntro: "I love travelling. Growing up between cultures made me curious about every place I haven't been yet.",
    trips: [
      // caption = a few words; place = shown with a pin. image: put a photo in /images.
      { caption: "Looking out over the Bosphorus", place: "Istanbul, Turkey", image: "images/travel-istanbul.jpg" },
      { caption: "Wildflowers in the Caucasus mountains", place: "Baku, Azerbaijan", image: "images/travel-baku.jpg" },
      { caption: "Top of Europe!", place: "Jungfrau, Switzerland", image: "images/travel-jungfrau.jpg" },
      { caption: "Catching a Gulf Coast sunset", place: "Florida, USA", image: "images/travel-florida.jpg" },
      { caption: "Blue streets of Chefchaouen", place: "Chefchaouen, Morocco", image: "images/travel-chefchaouen.jpg" },
      { caption: "My favorite city in the world", place: "Venice, Italy", image: "images/travel-venice.jpg" },
    ],

    passions: [
      {
        title: "Watching · Mercedes fan",
        team: "Formula 1",
        text: "Race weekends are sacred. As an engineer, I love F1 for the aerodynamics, strategy and split-second decisions as much as the racing.",
        image: "images/f1.jpg",
        position: "center 30%", // which part of the photo stays in frame
      },
      {
        title: "Playing & watching · FC Barcelona fan",
        team: "Football",
        text: "I enjoy playing football as much as watching it. I've followed Barça for as long as I can remember and never miss a big match.",
        image: "images/football-team.jpg",
      },
    ],
  },
};

/* ---------------------------------------------------------
   PROJECTS
   - id: used in the URL (project.html?id=...) — no spaces
   - featured: true shows it bigger on the home page
   - sections: the case study. Add/remove sections freely.
   --------------------------------------------------------- */
const PROJECTS = [
  {
    id: "crane-safety",
    title: "Tower Crane Lift-Off Test Apparatus",
    summary:
      "Helped redesign and test the physical apparatus used to validate a dynamic model of tower-crane cab lift-off, so experiments reflect real crane behavior rather than quirks of the test rig.",
    cover: "images/crane-rig.jpg",
    year: "Dec 2025 – Present",
    role: "Research Assistant · Crane Safety Research Center (Dr. William Singhose)",
    tags: ["Dynamics", "Research", "Testing", "CAD"],
    tools: ["SolidWorks", "MATLAB / Simulink", "CNC machining", "Load cells", "IMUs", "Motion capture", "DAQ"],
    featured: true,
    specs: [
      { label: "Model", value: "Multi-DOF" },
      { label: "Rig design changes", value: "4" },
    ],
    sections: [
      {
        heading: "Problem",
        text: "Taking a tower crane apart involves off-center lifts that can cause side pull, cab rotation, uneven rigging forces and unintended contact with the structure. Our lab had a dynamic model of crane-cab lift-off and a physical test apparatus to validate it, but the apparatus wasn't behaving the way the model assumed. The hard part was telling real crane behavior apart from motion caused by the test rig itself.",
      },
      {
        heading: "Modeling",
        text: "I worked on a multi-DOF model in MATLAB/Simulink with rigid-body dynamics, elastic rigging and nonlinear contact/friction to predict cab tilt, cable slack and peak hoist forces. Solving the coupled force–moment equations of motion with numerical ODE solvers, and varying lift offset, rigging length and hoist force, showed which conditions are failure-critical. It also told us exactly which assumptions the physical rig had to satisfy.",
      },
      {
        heading: "Finding the mismatches",
        text: "We found three places where the rig broke the model's assumptions. Unintended contact created load paths that wouldn't exist on a real crane. Loose weight plates meant the load wasn't behaving as a rigid body, because the original dowels were too small for the weight-plate holes. And the base was moving, which violated the fixed-support assumption.",
      },
      {
        heading: "Redesign",
        text: "I helped redesign the apparatus in SolidWorks. We enlarged and relocated the insert plates, matched the support dowels to the weight-plate openings, expanded and stabilized the base with steel supports, and increased clearance around moving parts. Building it meant CAD revisions, CNC machining and structural prep.",
        images: [
          { src: "images/crane-cad-assembly.jpg", caption: "SolidWorks model of the redesigned apparatus." },
          { src: "images/crane-cad-base.jpg", caption: "Base detail: weight stacks, steel supports, and dowels sized to the plate openings." },
        ],
      },
      {
        heading: "Testing",
        text: "We tested the rebuilt apparatus with lift-off trials under the lab's overhead crane, rigged with slings to the top frame like a real cab lift. I helped set up the instrumentation: a load cell above the rigging measures lift force, IMUs on the cab track its tilt and rotation, motion capture follows the cab's motion, and sensors at the inserts measure the gap between the cab inserts and the base sleeves, all logged through a data acquisition system. Varying the offset between the lifting point and the cab's centerline, we compare the measured force, tilt and gap against the dynamic model's predictions. I'm still helping run these trials.",
        image: "images/crane-test.jpg",
        caption: "Lift-off trial under the lab's overhead crane.",
      },
      {
        heading: "Presenting & what I learned",
        text: "I presented the redesigned apparatus and validation approach at the Crane Safety Research Center's annual meeting to faculty, sponsors and investors. The biggest lesson: a mechanically sound test rig can still give misleading results if its physical conditions don't match the system being modeled. Modeling and experimenting have to go back and forth.",
        image: "images/crane-presentation.jpg",
        caption: "Presenting the improved weight-plate support at the CSRC annual meeting.",
      },
    ],
    links: [],
  },
  {
    id: "sling-load-sharing",
    title: "Four-Leg Sling Load-Sharing Rig",
    summary:
      "My own research project: a scale crane cab lifted by four adjustable slings, each with an inline load cell, to measure how uneven sling lengths shift the load and tilt the payload during lift-off.",
    cover: "images/sling-render.jpg",
    year: "2026 – Present",
    role: "Independent researcher · Crane Safety Research Center (PURA proposal)",
    tags: ["Research", "Testing", "CAD"],
    tools: ["SolidWorks", "S-type load cells", "Data acquisition", "MATLAB"],
    featured: true,
    specs: [
      { label: "Instrumented sling legs", value: "4" },
      { label: "Sling configurations tested", value: "4" },
      { label: "Planned trials", value: "12+" },
    ],
    sections: [
      {
        heading: "The question",
        text: "When a tower crane is taken apart, the four slings lifting a section are rarely exactly the same length. A small mismatch can overload one leg, tilt the load, or let a sling go slack. I wanted to measure how much that actually matters, and which mismatches are the most dangerous.",
      },
      {
        heading: "The rig",
        text: "I designed a scale cab in SolidWorks, a rigid frame with removable weights, lifted by the lab crane through four adjustable slings that meet at a single master link. Each leg has an inline S-type load cell, so the tension in every sling is recorded throughout the lift.",
        images: [
          { src: "images/sling-cad.jpg", caption: "SolidWorks model of the test cab and four-leg rigging." },
          { src: "images/sling-loadcell.jpg", caption: "Close-up render of an inline S-type load cell in one sling leg." },
        ],
      },
      {
        heading: "Experiments & model",
        text: "The plan compares four set-ups: all slings equal, one shortened, two adjacent shortened, and two diagonally opposite shortened. For each, I'll measure every sling's tension, its share of the load, the payload's tilt, and whether any leg goes slack, then compare the results with a 3D force-equilibrium model in MATLAB.",
      },
      {
        heading: "Status",
        text: "In progress. The project is proposed through Georgia Tech's President's Undergraduate Research Awards (PURA), and I'm finalizing the apparatus, sensors and data acquisition before testing.",
      },
    ],
    links: [],
  },
  {
    id: "collapsible-solar-array",
    title: "Collapsible Solar Array",
    summary:
      "Redesigned the Energy Club's portable 400 W solar demo unit: a wheeled cart that stows upright for transport and folds out into a level, tiltable array that powers real appliances.",
    cover: "images/solar-cad.jpg",
    year: "Fall 2026",
    role: "Structural Lead · Energy Club at Georgia Tech",
    tags: ["Design", "FEA", "Energy"],
    tools: ["SolidWorks", "FEA"],
    featured: false,
    specs: [
      { label: "Array power", value: "400 W" },
      { label: "Tilt range", value: "0–45°" },
      { label: "Frame mass reduction", value: "22%" },
    ],
    sections: [
      {
        heading: "The goal",
        text: "The Energy Club uses a portable solar array to show students, faculty and sponsors how solar power is generated, stored and used. A working prototype already existed. This semester our team redesigned it to be more stable, easier to move and set up, and to stream live performance data.",
        images: [
          { src: "images/solar-prototype-1.jpg", caption: "The original prototype, unfolding." },
          { src: "images/solar-prototype-2.jpg", caption: "The original prototype, fully deployed." },
        ],
      },
      {
        heading: "Mechanical redesign",
        text: "As structural lead, I owned the frame and folding mechanism. The array stows vertically for transport and deploys to a level working position, with locks in both positions, a tool-free 0–45° tilt, and an enclosure that protects the electronics while routing cables safely through every moving joint. We borrowed ideas from everyday products: folding tables, telescoping crutch legs with spring-button locks, and the ratcheting brackets on adjustable lounge chairs.",
        image: "images/solar-brainstorm.jpg",
        caption: "Early concept brainstorming for the new housing and folding mechanism.",
      },
      {
        heading: "CAD & analysis",
        text: "I helped model the design in SolidWorks: four hinged panels on a central column and a wheeled base. I used FEA on the frame to optimize member geometry, cutting its mass by 22% while keeping it strong enough for operational loads.",
        images: [
          { src: "images/solar-cad-panels.jpg", caption: "SolidWorks model: the four panels deployed." },
          { src: "images/solar-cad-hinges.jpg", caption: "Hinge detail where the panels fold together." },
        ],
      },
      {
        heading: "Power & data",
        text: "Four 100 W panels feed a charge controller, a 12 V lithium battery and an inverter that can run everyday devices. The electrical and data teams are adding sensors and an ESP32 so a live dashboard can show power, energy and battery status during demos.",
      },
      {
        heading: "Status",
        text: "Built and tested. The redesigned array has been fabricated, assembled and tested.",
      },
    ],
    links: [],
  },
  {
    id: "me2110-robot",
    title: "ME 2110 Autonomous Robot",
    summary:
      "A fully autonomous robot built to complete five tasks in 40 seconds, within a 12 × 18 × 24 in envelope and a $120 budget.",
    cover: "images/robot-photo.jpg",
    year: "Fall 2025",
    role: "Lead Structural Designer & Programmer",
    tags: ["Robotics", "Design", "Mechatronics"],
    tools: ["SolidWorks", "Arduino / C++", "3D printing", "Laser cutting", "Pneumatics"],
    featured: true,
    specs: [
      { label: "Independent subsystems", value: "5" },
      { label: "Fully autonomous run", value: "40 s" },
      { label: "Parts used vs. $120 limit", value: "$53" },
    ],
    sections: [
      {
        heading: "Overview",
        text: "In ME 2110 (Creative Decisions and Design), every team designs and builds a robot that has to complete a set of scoring tasks completely on its own, with no remote control. Teams then defend their design in front of industry judges. Everyone used the same equipment, so the advantage had to come from smart design.",
      },
      {
        heading: "The challenge",
        text: "The course was a dragon-village arena with five tasks: leave the start zone, put out a fire, feed the dragons, return sheep to their pens, and light a bonfire. The robot had to do it all autonomously in 40 seconds, fit inside 12 × 18 × 24 in, and cost under $120. We turned those rules into measurable engineering targets before designing anything.",
      },
      {
        heading: "Design approach",
        text: "We kept moving parts to a minimum and split the robot into five independent subsystems, so one failure wouldn't stop the others from working. Wherever possible, we let the arena's rotating center platform do the work, which kept several mechanisms passive. I designed, analyzed and built three of the subassemblies in SolidWorks and worked on the Arduino control code.",
      },
      {
        heading: "How it works",
        image: "images/robot-subsystems.jpg",
        caption: "SolidWorks model with the five subsystems labeled.",
        points: [
          { label: "Drivetrain", text: "A single geared DC motor gets the robot to the center of the field quickly, well above the required speed." },
          { label: "Fire extinguisher", text: "Spring-loaded 3D-printed slides, released by a solenoid, shoot up to tip a bucket 42 in off the ground, with no motor needed." },
          { label: "Fish & eel sorter", text: "Passive ramps use the rotating platform to separate fish from eels and drop the fish into the feeding zone." },
          { label: "Sheep delivery", text: "A switch-triggered pneumatic piston fires sheep into each pen from a gravity-fed hopper." },
          { label: "Bonfire", text: "A rack-and-pinion arm under the chassis hooks the torches and pulls them onto the target." },
        ],
      },
      {
        heading: "Iterating through sprints",
        text: "Each test sprint exposed weak points, and we redesigned around them, swapping materials, reshaping parts that jammed, and reinforcing pieces that broke. By the end, every subsystem was integrated and working reliably.",
      },
      {
        heading: "Results & what I learned",
        text: "The final robot brought all five subsystems together, used only $53 of parts against the $120 limit, and was presented in an industry-judged design review. My biggest takeaway: simple, independent mechanisms are easier to test, fix and trust, and steady iteration beats trying to get it perfect the first time.",
      },
    ],
    links: [],
  },
  {
    id: "ferrock",
    title: "Ferrock for Martian Construction",
    summary:
      "Research at the Georgia Tech Research Institute (GTRI) on Ferrock, a carbon-negative material made from Mars-like soil, as a 3D-printable building material for Martian habitats. Now testing how it holds up in a low-pressure, CO₂-rich atmosphere like Mars's, compared with concrete.",
    cover: "images/ferrock-samples.jpg",
    year: "Fall 2025 – Present",
    role: "Research Assistant · Georgia Tech Research Institute (GTRI), MARS VIP In-Situ Resource Utilization team (Dr. John Hankinson, Dr. Matthew Swarts)",
    tags: ["Materials", "Research", "Testing"],
    tools: ["Instron", "MATLAB", "CO₂ curing chamber"],
    featured: false,
    specs: [
      { label: "Stronger at 17.5% water", value: "~23%" },
      { label: "Samples tested (Spring 2026)", value: "16" },
      { label: "Peak compressive strength", value: "0.87 MPa" },
    ],
    sections: [
      {
        heading: "The idea",
        text: "Anything built on Mars has to be made from local materials. Ferrock is mostly Mars-like regolith and absorbs CO₂ as it cures, which makes it a promising building material for a planet with a CO₂ atmosphere. At the Georgia Tech Research Institute (GTRI), our team's goal is to make it strong and reliable enough to build with, ideally by 3D printing.",
      },
      {
        heading: "Fall 2025: carbonated water",
        text: "We tested whether mixing Ferrock with carbonated water would make it stronger. It made it weaker, and digging into why (porosity and curing conditions) showed us which variables really matter.",
      },
      {
        heading: "Spring 2026: making it printable",
        text: "Next we compared two water contents, 17.5% and 20%, to balance strength against how easily the mix flows through a nozzle. We improved our molds and mixing process, then measured flow with slump tests and strength with Instron compression tests. I helped write the MATLAB script that turns the test data into stress-strain curves.",
        images: [
          { src: "images/ferrock-slump.jpg", caption: "Slump test: how far the fresh mix spreads." },
          { src: "images/ferrock-instron.jpg", caption: "Compression testing a cured sample." },
        ],
      },
      {
        heading: "Spring 2026 results",
        text: "Less water made Ferrock about 23% stronger, but too stiff to push through a nozzle, so there's a real tradeoff between strength and printability.",
        images: [
          { src: "images/ferrock-curves-20.jpg", caption: "Stress-strain curves at 20% water." },
          { src: "images/ferrock-curves-175.jpg", caption: "At 17.5% water: higher peak strengths." },
        ],
      },
      {
        heading: "Fall 2026: Mars conditions vs. concrete (in progress)",
        text: "Ferrock is designed to absorb CO₂ as it cures, and it's often said to be about 5× stronger than regular concrete, but our team had never tested either claim. We're comparing three groups: Ferrock cured in a low-pressure, CO₂-filled chamber that mimics Mars's atmosphere, Ferrock cured in normal air, and conventional concrete. Each one goes through compression tests and split-cylinder (Brazilian) tensile tests, where the cylinder is loaded on its side until it splits. Our hypothesis: CO₂ curing boosts Ferrock's compressive strength by at least 50% and makes it at least twice as strong as concrete.",
        images: [
          { src: "images/ferrock-co2-chamber.jpg", caption: "Samples curing in a vacuum chamber: we pump in CO₂ and lower the pressure to mimic Mars's atmosphere." },
          { src: "images/ferrock-split-tensile.jpg", caption: "Split-cylinder tensile test: loaded on its side until it cracks down the middle." },
        ],
      },
    ],
    links: [],
  },
  {
    id: "outwind",
    title: "OutWind: Wind Turbine Power Calculator",
    summary:
      "A web app that estimates what a horizontal- or vertical-axis wind turbine will really produce at a given site, from real hourly wind data through to payback and carbon saved.",
    cover: "images/outwind-home.jpg",
    year: "Personal project",
    role: "Designer & Developer",
    tags: ["Software", "Energy", "Simulation"],
    tools: ["Python", "JavaScript", "Leaflet.js", "Chart.js"],
    featured: false,
    specs: [
      { label: "Hourly wind data per site", value: "5 yrs" },
      { label: "Commercial turbine models", value: "100+" },
      { label: "Wind-farm wake model", value: "Jensen" },
    ],
    sections: [
      {
        heading: "The idea",
        text: "Turbine spec sheets quote a rated power, but what a turbine actually produces depends on the wind at one specific site, hour by hour. I built OutWind so anyone can pick a location and a turbine and get a realistic estimate of energy, cost and carbon impact, rather than a best-case number.",
      },
      {
        heading: "How it works",
        points: [
          { label: "Real wind data", text: "Pick a site on an interactive map, and OutWind pulls five years of hourly ERA5 reanalysis wind data for that location." },
          { label: "Power model", text: "Every hour of wind runs through P = ½ρAv³·Cp, capped at the turbine's rated power, for both horizontal-axis (HAWT) and vertical-axis (VAWT) designs." },
          { label: "Wind farms", text: "For multi-turbine layouts, a Jensen wake model accounts for downstream turbines sitting in the slower air behind upstream ones." },
          { label: "Economics & impact", text: "Country-specific feed-in tariffs and energy rates feed into LCOE, payback and ROI, alongside the CO₂ emissions avoided." },
        ],
      },
      {
        heading: "Built with",
        text: "Python handles the data processing and modeling. The front end is JavaScript, with Leaflet.js for the map and Chart.js for power-output, ROI and turbine-comparison charts across more than 100 commercial turbine models.",
      },
      {
        heading: "What I learned",
        text: "Good energy estimates come from good inputs. Using real hourly data and a physically grounded model, instead of an average wind speed, changes the answer a lot, and it's what makes the payback numbers worth trusting.",
      },
    ],
    links: [{ label: "outwind.xyz", url: "https://outwind.xyz" }],
  },
  {
    id: "formula-electric",
    title: "Desert Foxes Formula Electric Car #007",
    summary:
      "Mechanical specialist and driver for SABIS International School Ruwais' Desert Foxes, racing car #007 at the Global Electric Vehicle Grand Prix. We finished 6th of 45 teams from 15 countries and won three awards.",
    cover: "images/fe-grid.jpg",
    year: "Sep 2023 – May 2024",
    role: "Mechanical Specialist & Driver · Desert Foxes, SABIS International School Ruwais",
    tags: ["Automotive", "Electric Vehicles", "Testing"],
    tools: ["Fusion 360", "Track testing", "Data analysis"],
    featured: false,
    specs: [
      { label: "Overall finish, out of 45 teams", value: "6th" },
      { label: "Competition awards won", value: "3" },
      { label: "Countries represented", value: "15" },
    ],
    sections: [
      {
        heading: "The team",
        text: "The Desert Foxes are SABIS International School Ruwais' electric race car team. We built and raced car #007 at the Global Electric Vehicle Grand Prix (Global EVGP), hosted by Global EEE in Abu Dhabi, against 45 teams from 15 countries.",
        images: [
          { src: "images/fe-team.jpg", caption: "The Desert Foxes with our car at the Global EVGP." },
          { src: "images/fe-build.jpg", caption: "Assembling the chassis, floor and steering in the workshop." },
        ],
      },
      {
        heading: "What I worked on",
        text: "As a mechanical specialist, I worked across the car's structure and running gear, using hands-on disassembly, 3D modeling in Fusion 360 and data-driven tuning to improve performance.",
        points: [
          { label: "Structure", text: "the chassis, body and floor" },
          { label: "Drivetrain", text: "the drivetrain and driveshaft that deliver power from the electric motor to the wheels" },
          { label: "Wheels & tires", text: "the wheel and tire setup" },
          { label: "Electronics integration", text: "packaging and mounting the electrical system into the car" },
        ],
        images: [
          { src: "images/fe-cad.jpg", caption: "Fusion 360 model of the chassis, wheels and battery packaging." },
          { src: "images/fe-chassis.jpg", caption: "The built chassis with the floor, drivetrain and electronics installed." },
          { src: "images/fe-drivetrain.jpg", caption: "Rear hub-motor drivetrain, battery pack and motor controller." },
        ],
      },
      {
        heading: "Behind the wheel",
        text: "I was also one of the team's drivers, running track tests to evaluate handling, speed and battery efficiency, and feeding what I felt on track back into the car's mechanical setup.",
        image: "images/fe-driving.jpg",
        caption: "Driving car #007 at the Global EVGP.",
      },
      {
        heading: "Results",
        text: "We finished 6th overall out of 45 teams worldwide, and the car won three of the competition's awards:",
        points: ["Best Use of 3D Printing", "Best Technical Innovation", "Best Media"],
        image: "images/fe-racing.jpg",
        caption: "Car #007 on track at the Global EVGP.",
      },
    ],
    links: [],
  }
];

/* ---------------------------------------------------------
   IN PROGRESS (Projects page) — text-only cards, no images.
   Add or remove entries freely.
   --------------------------------------------------------- */
const IN_PROGRESS = [
  {
    title: "Solar Power for Making Oxygen on Mars",
    context: "Sole-author research paper · Georgia Tech",
    status: "Being prepared for publication",
    text: "How big a solar array does a crew on Mars need to make its own breathing oxygen? I built a first-order model that links a four-person crew's oxygen demand to the size of a solid-oxide electrolysis (SOXE) plant like NASA's MOXIE, then to its power draw and the solar array and battery needed to run it day and night. The sub-models match MOXIE flight data and a published full-scale design to within 4%. The plant draws about 1.6 kW and needs roughly 86 m² of array and a 30 kWh battery. Dust storms dominate the design: sizing for heavy dust triples the array, and storing an oxygen reserve to ride out a storm needs a far smaller array than one that keeps producing through it.",
    tags: ["Mars ISRU", "Thermodynamics", "Electrochemistry", "Solar power modeling"],
  },
];

