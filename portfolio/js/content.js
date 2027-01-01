/* ------------------------------------------------------------------
   EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.

   Text in [square brackets] is a slot waiting for real words. It shows
   as a shaded prompt on your computer and is left out online.
   Replace the text AND the brackets.
   Pictures: put the file in /images, then write "images/my-photo.jpg".
   ------------------------------------------------------------------ */
window.CONTENT = {
  name: "Siddharth Dave",
  role: "Robotics and mechanical design",
  heroLine: "FIRST Tech Challenge and FIRST Robotics Competition.",

  about: {
    body: [
      "Hey, I'm Siddharth, and I love robotics. I compete in FIRST Tech Challenge and FIRST Robotics Competition, and I like every part of making a robot: designing, building, wiring, coding and driving it.",
      "[How it started: the first thing you remember building, and what you build now.]",
      "I'm captain of Triple Six, FTC 26587. In the DECODE season we won the Reach Award at our qualifier and 3rd place Inspire Award at the UK Championship. Outside competitions, I made JARVIS, an AI agent that manages my day, my calendar and my 3D printers.",
      "I'm studying Computer Science, Design and Technology, Triple Science, Further Maths, Spanish and Religious Education. I hope you enjoy exploring my projects."
    ],
    portrait: "images/siddharth.jpg",   // a tall photo of you, or of you with a robot
    portraitAlt: "Siddharth Dave in safety glasses, kneeling beside the Triple Six robot at a competition",
    /* Title, detail, and where pressing the card goes. */
    cards: [
      ["FTC 26587", "Triple Six, FIRST Tech Challenge. INTO THE DEEP, DECODE and BIOBUZZ seasons. Team captain, builder, coder and driver.", "https://ftcscout.org/teams/26587"],
      ["FTC 39765", "Frontier team, FIRST Tech Challenge. [Your role]", "https://ftcscout.org/teams/39765"],
      ["FRC 11784", "FIRST Robotics Competition. [Your role and seasons]", "https://www.thebluealliance.com/team/11784"],
      ["CAD", "Fusion, Onshape, SolidCraft", "#skills"],
      ["Making", "3D printing, laser cutting, CNC", "#skills"],
      ["Code and electronics", "Android Studio, PCB manufacturing", "#skills"]
    ]
  },

  /* PROJECTS, strongest first.
     model:  "shooter", "turret" or "rings" are built-in 3D illustrations.
     frames: your own robot, turning as people scroll. In CAD, export 12 to 36
             pictures while rotating the model, then list them in order:
             ["images/bot-01.png", "images/bot-02.png", ...]
             Use white lines on black or see-through; they flip to black
             lines by themselves when the page turns white.
     cad:    a real 3D model people can drag round. Claude makes these from CAD.
     year:   the small label above the title. Leave out for just a number.
     caption: a small line under the drawing. Optional.
     awards: short chips under the drawing. Use [] for none.
     events: ["Event", "when", "result"], from ftcscout.org/teams/26587.
     collaborators: ["Name", "https://..."] pairs. With an address, the name is a button. Optional.
     explain: ["Heading", "text"] pairs behind a "Read how it works" button. Optional.
     The five story lines sit behind the "Read the build story" button. */
  projects: [
    {
      title: "Incursion",
      year: "FTC Robot Year 1",
      summary: "",
      model: "",
      frames: [],
      cad: "cad/incursion.bin",
      text: "[Two or three sentences: what it does, how it does it, and the part you are proudest of.]",
      awards: ["Connect Award, South East Qualifier 2025", "Finalist Alliance, South East Qualifier 2025"],
      events: [
        ["South East Qualifier 3, Bromley", "April 2025", "Ranked 8th of 15 teams"],
        ["UK Championship, London", "June 2025", "Ranked 2nd of 32 in its division, won all 5 qualifying matches"]
      ],
      problem: "[What the robot had to do, and what made that hard.]",
      first: "[Your first version.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[How it performed afterwards, with a number.]",
      photo: "", photoAlt: ""
    },
    {
      title: "Sandstorm",
      year: "FTC Robot Year 2",
      summary: "",
      model: "turret",
      frames: [],
      cad: "cad/sandstorm.bin",
      text: "[Two or three sentences: what it does, how it does it, and the part you are proudest of.]",
      awards: ["Inspire Award 3rd place, UK Championship 2026", "Reach Award, East Qualifier 2026", "Finalist Alliance Captain, East Qualifier 2026"],
      events: [
        ["East Qualifier, Comberton", "March 2026", "Ranked 2nd of 15 teams"],
        ["UK Championship, London", "April 2026", "Inspire Award, 3rd place"],
        ["Bucharest Twin Cup, Romania", "July 2026"]
      ],
      problem: "[What the robot had to do, and what made that hard.]",
      first: "[Your first design and the reason you believed it would work.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[How it performed afterwards, with a number.]",
      photo: "", photoAlt: ""
    },
    {
      title: "GENESIS",
      year: "FTC Robot Year 3",
      summary: "",
      model: "shooter",
      frames: [],
      cad: "cad/genesis.bin",
      text: "[Two or three sentences: what it does, how it does it, and the part you are proudest of.]",
      awards: [],
      events: [["Cambridge Qualifier", "March 2027", "Coming up"]],
      collaborators: [["Razvan Capornita", "https://www.linkedin.com/in/razvan-c-97715945a/"]],   // name, then their web address
      problem: "[What the robot had to do, and what made that hard.]",
      first: "[Your first design and the reason you believed it would work.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[How it performed afterwards, with a number.]",
      photo: "", photoAlt: ""
    },
    {
      title: "FRC Swerve",
      year: "FRC 11784",
      summary: "A swerve drive base with a two-stage elevator. Design in progress.",
      model: "",
      frames: [],
      cad: "cad/frc-swerve.bin",
      text: "Each corner has its own swerve module, so the robot can drive in any direction and spin at the same time. The elevator lifts its carriage 24 inches. The frame is 25 inches square, or about 32 inches with bumpers, and the robot stands just under 30 inches tall with the elevator down. The swerve modules are WCP's CAD and the elevator is SWYFT's, cut to fit this frame.",
      awards: [],
      problem: "", first: "", failure: "", change: "", result: "",
      photo: "", photoAlt: ""
    },
    {
      title: "JARVIS",
      summary: "An AI agent I made that manages my day, my calendar and my 3D printers, and creates workflows. [Month and year.]",
      model: "rings",
      frames: [],
      text: "[Two or three sentences: what it does, how it does it, and the part you are proudest of.]",
      awards: [],
      problem: "[What you wanted it to do.]",
      first: "[Your first version.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[What it can do now.]",
      photo: "", photoAlt: ""
    }
  ],

  /* MINI PROJECTS: smaller ones, shown side by side after the main projects.
     They take the same lines as the projects above. Use [] to hide the section. */
  minis: [
    {
      title: "Coaxial swerve",
      summary: "A swerve drive module I designed for FIRST Tech Challenge. [Month and year, and the CAD program.]",
      model: "",
      frames: Array.from({ length: 36 }, (_, i) => `images/swerve/s${String(i).padStart(2, "0")}.webp`),
      cad: "cad/swerve.bin",
      text: "A swerve wheel can drive and steer at the same time, so a robot can move in any direction without turning its body. In this module, the shaft that drives the wheel runs through the middle of the pulley that steers it. That lets both motors stay fixed to the frame while the wheel turns underneath. The whole module measures 150 by 72 mm and is 113 mm tall.",
      awards: [],
      problem: "[Why you wanted a swerve drive, and what made it hard to fit.]",
      first: "[Your first version.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[Has it been built? How fast does it drive and steer?]",
      photo: "", photoAlt: ""
    },
    {
      title: "Drone",
      summary: "Four 2207 motors, a plywood skeleton and armour all the way round. Built to take a hit. Design in progress.",
      model: "",
      frames: [],
      cad: "cad/drone.bin",
      text: "This is a 5-inch quad with a full bumper. The frame is laser-cut birch, the body is 3D printed and the whole thing is held together with 60 steel screws. Smash a part and you cut or print a new one, then go again. It measures 345 by 345 mm, stands 102 mm tall and weighs about 860 g with its battery, estimated from the model.",
      awards: [],
      explain: [
        ["The skeleton", "Four arms of 6 mm birch plywood lock together in the middle, clamped between two plates by twelve steel screws. A plywood keel is glued on edge under every arm. It stiffens the arm and takes the landing. Every arm is its own part, so one bad crash costs one arm, not the whole frame."],
        ["The armour", "A plywood guard runs all the way round, bolted to metal posts at the arm tips. The side bars lap over the front and back bars, and extra strips bring the guard up level with the blades. It is there to hit things before the propellers do. The top and bottom stay open, so hands stay well clear."],
        ["The core", "A 3D printed PETG shell covers the electronics. Above it, a solid printed cradle grips the battery with two straps and bolts straight through to the metal standoffs in the frame. My S logo is set into the front and both sides in birch."],
        ["The power", "Four 2207 motors spin 5-inch, three-blade propellers. A 4-cell, 1500 mAh lithium battery feeds a speed controller at the bottom of the stack, and the flight controller sits right above it. An ExpressLRS receiver takes the orders from the radio. No camera and no extras."],
        ["The control", "The flight controller will be set up in Betaflight to hold the drone level, cap the tilt at 35 degrees and cap motor output at 70%. If the radio signal drops, the motors cut out."],
        ["The build", "Cut the plywood and print the body. Glue the keels, then bolt the arms between the plates. Mount the motors, solder the electronics and hunt for short circuits before any battery goes near it. Prove everything works with the propellers off. Then the shell, the cradle and the guard go on. Propellers last."]
      ],
      problem: "", first: "", failure: "", change: "", result: "",
      photo: "", photoAlt: ""
    },
    {
      title: "Robot arm",
      summary: "Five servos, a geared claw and a camera, on a base that grips the desk. Design in progress.",
      model: "",
      frames: [],
      cad: "cad/robot-arm.bin",
      text: "A desk robot arm designed to pick up 250 g, even with the arm stretched right out. The parts are 3D printed and laser cut, and it stands about 300 mm tall in this pose. The lifting figure is a calculation, not a test, because it isn't built yet.",
      awards: [],
      explain: [
        ["The arm", "The turret turns the whole arm, then the shoulder, elbow and wrist bend it. The shoulder carries the most, so it gets the strongest servo, rated at 35 kg. The turret, elbow and wrist use 20 kg servos. Stretched right out, it reaches 277 mm from the middle of the base."],
        ["The claw", "One small servo opens and closes two geared fingers. The 2:1 gears double its grip, and rubber pads help it hold on."],
        ["The base", "Four suction cups hold it to the desk, and 500 g of steel in the bottom keeps it upright. The plates are 4 mm laser-cut acrylic, and the brackets are 3D printed in PETG."],
        ["The brains", "An ESP32 runs the arm through a servo driver board. I have the control code, and it passes its tests on a simulated servo board. It checks each whole move first, and refuses any that would hit the desk or the arm's own base."],
        ["What's next", "Build it and test one servo at a time. After that comes the code for the camera, so the arm can spot objects by itself."]
      ],
      problem: "", first: "", failure: "", change: "", result: "",
      photo: "", photoAlt: ""
    }
  ],

  /* OPEN SOURCE: type, name, what it is, licence or status, and where pressing
     it goes (a web address, or a project such as "#coaxial-swerve"). */
  open: {
    intro: "I share my code and CAD so other teams can learn from them, use them and make them better.",
    items: [
      ["Code", "Sandstorm code", "Java for our DECODE robot: driver control, autonomous routines, turret and flywheel. Built on the FTC SDK and Pedro Pathing.", "BSD 3-Clause Clear licence", "https://github.com/dave-siddharth/DECODE-V2"],
      ["CAD", "Coaxial swerve module", "The full module: frame, belts, gears and wheel pod. Turn it around in 3D on GitHub, or download it.", "Simplified STL for viewing, 8.7 MB", "https://github.com/siddesignportfolio/portfolio-website/blob/main/portfolio/cad/coaxial-swerve.stl"]
    ]
  },

  /* Photos you scroll through in 3D. Landscape works best. 6 to 12 is good. */
  gallery: [
    { image: "images/decode/turret.jpg", caption: "Sandstorm: turret and shooter" },
    { image: "images/drone/drone-hero.jpg", caption: "Drone: design render" },
    { image: "images/decode/practice-field.jpg", caption: "Sandstorm on the practice field" },
    { image: "images/swerve/swerve-iso.jpg", caption: "Coaxial swerve: driving in blue, steering in red" },
    { image: "images/arm/robot-arm.jpg", caption: "Robot arm: design render" },
    { image: "images/events/decode-european-premier.jpg", caption: "DECODE at the European Premier Event" },
    { image: "images/frc/frc-swerve-front.jpg", caption: "FRC Swerve: design render" },
    { image: "images/events/finalist-alliance.jpg", caption: "Finalist Alliance award, East Qualifier 2026" },
    { image: "images/drone/drone-detail.jpg", caption: "Drone: birch logo and battery cradle" },
    { image: "images/events/bucharest-twin-cup.jpg", caption: "Bucharest Twin Cup 2026, day 1" },
    { image: "images/swerve/swerve-under.jpg", caption: "Coaxial swerve from below" },
    { image: "images/drone/drone-rear.jpg", caption: "Drone from behind" }
  ],

  /* Extra photos in a small grid after the gallery: ["images/a.jpg", ...] */
  moreImages: [],

  /* Type, tool, what you made with it, and optionally where pressing it goes:
     a web address, or a project such as "#genesis". */
  skills: [
    ["Design", "Fusion", "[Something you modelled]"],
    ["Design", "Onshape", "Sandstorm and GENESIS"],
    ["Design", "SolidCraft", "BIOBUZZ robot concepts"],
    ["Code", "Android Studio", "Shooter code for Sandstorm and GENESIS: 4 balls in about 0.2 seconds"],
    ["Electronics", "PCBs", "[A board you made]"],
    ["Making", "3D printing", "Custom parts"],
    ["Making", "Laser cutting", "Panels"],
    ["Making", "CNC", "Panels"]
  ],

  contact: {
    email: "sid.design.portfolio@gmail.com",
    pdf: "",                      // "portfolio.pdf" adds a download button
    links: [                      // ["GitHub", "https://github.com/..."]
      // More than one account: a list of [account, note, address] opens as a menu.
      ["GitHub", [
        ["siddesignportfolio", "Main", "https://github.com/siddesignportfolio"],
        ["dave-siddharth", "Secondary", "https://github.com/dave-siddharth"]
      ]],
      ["LinkedIn", "https://www.linkedin.com/in/siddharth-dave-bb22a1385/"],
      ["Instagram", "https://www.instagram.com/sid_design_portfolio/"]
    ]
  },

  /* Sponsors, with permission: ["Name", "images/logo.png"]. [] hides the row. */
  sponsors: []
};
