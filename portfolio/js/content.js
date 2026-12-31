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
      ["FTC 26587", "Triple Six, FIRST Tech Challenge. DECODE and BIOBUZZ seasons. Team captain, builder, coder and driver.", "https://ftcscout.org/teams/26587"],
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
     caption: the small line under the drawing.
     awards: short chips under the drawing. Use [] for none.
     events: ["Event", "when", "result"], from ftcscout.org/teams/26587.
     The five story lines sit behind the "Read the build story" button. */
  projects: [
    {
      title: "BioBuzz robot",
      summary: "A turret robot for FTC 26587, Triple Six, that handles two sizes of ball. CAD design, December 2026. [Your role in the design.]",
      model: "shooter",
      frames: Array.from({ length: 48 }, (_, i) => `images/biobuzz/e${String(i).padStart(2, "0")}.webp`),
      caption: "Design E, drawn from the CAD model",
      text: "Design E fits in a 15 inch cube, collects balls from the flower, and fires both sizes from one flywheel. The shooter sits on a turret with 298 degrees of travel, so the robot can aim without turning its wheels.",
      awards: [],
      events: [["Cambridge Qualifier", "March 2027", "Coming up"]],
      problem: "BioBuzz uses two balls: pollen at 71 mm and nectar at 91 mm. The robot had to collect and shoot both, hold no more than four, and start inside a 15 inch cube.",
      first: "An earlier design, B2, gave each ball its own turret and flywheel.",
      failure: "Two turrets used all 8 motors and all 8 servos the rules allow, so there was nothing spare for anything else.",
      change: "Design E has one shooter that adjusts. One servo moves the launch rails 22 mm so both balls get the same 6 mm squeeze, and a second servo sets the launch angle between 52 and 68 degrees.",
      result: "It does the job with 6 servos instead of 8. The CAD passes 218 of 219 checks, with 1 warning. The next step is testing range and speed on a real robot.",
      photo: "", photoAlt: ""
    },
    {
      title: "DECODE robot",
      summary: "A robot built to shoot balls quickly, for FTC 26587, Triple Six. 2025 to 2026 season. I was team captain, and I built, coded and drove it.",
      model: "turret",
      frames: [],
      text: "[Two or three sentences: what it does, how it does it, and the part you are proudest of.]",
      awards: ["Inspire Award 3rd place, UK Championship 2026", "Reach Award, East Qualifier 2026", "Finalist Alliance Captain, East Qualifier 2026"],
      events: [
        ["East Qualifier, Comberton", "March 2026", "Ranked 2nd of 15 teams"],
        ["UK Championship, London", "April 2026", "Inspire Award, 3rd place"],
        ["Bucharest Twin Cup, Romania", "July 2026", "Played under team 19280, Phoenix"]
      ],
      problem: "[What the robot had to do, and what made that hard.]",
      first: "[Your first design and the reason you believed it would work.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[How it performed afterwards, with a number.]",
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
    },
    {
      title: "Coaxial swerve",
      summary: "A swerve drive module I designed for FIRST Tech Challenge. [Month and year, and the CAD program.]",
      model: "",
      frames: Array.from({ length: 36 }, (_, i) => `images/swerve/s${String(i).padStart(2, "0")}.webp`),
      caption: "Drawn from the CAD model: driving in blue, steering in red",
      text: "A swerve wheel can drive and steer at the same time, so a robot can move in any direction without turning its body. In this module, the shaft that drives the wheel runs through the middle of the pulley that steers it. That lets both motors stay fixed to the frame while the wheel turns underneath. The whole module measures 150 by 72 mm and is 113 mm tall.",
      awards: [],
      problem: "[Why you wanted a swerve drive, and what made it hard to fit.]",
      first: "[Your first version.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why it worked.]",
      result: "[Has it been built? How fast does it drive and steer?]",
      photo: "", photoAlt: ""
    }
  ],

  /* OPEN SOURCE: type, name, what it is, licence or status, and where pressing
     it goes (a web address, or a project such as "#coaxial-swerve"). */
  open: {
    intro: "I share my code and CAD so other teams can learn from them, use them and make them better.",
    items: [
      ["Code", "DECODE robot code", "Java for the Triple Six robot: driver control, autonomous routines, turret and flywheel. Built on the FTC SDK and Pedro Pathing.", "BSD 3-Clause Clear licence", "https://github.com/dave-siddharth/DECODE-V2"],
      ["CAD", "Coaxial swerve module", "The full module: frame, belts, gears and wheel pod. Turn it around in 3D on GitHub, or download it.", "Simplified STL for viewing, 8.7 MB", "https://github.com/siddesignportfolio/portfolio-website/blob/main/portfolio/cad/coaxial-swerve.stl"]
    ]
  },

  /* Photos you scroll through in 3D. Landscape works best. 6 to 12 is good. */
  gallery: [
    { image: "images/decode/turret.jpg", caption: "The DECODE robot: turret and shooter" },
    { image: "images/biobuzz/biobuzz-E_iso.jpg", caption: "BioBuzz Design E" },
    { image: "images/decode/practice-field.jpg", caption: "The DECODE robot on the practice field" },
    { image: "images/swerve/swerve-iso.jpg", caption: "Coaxial swerve: driving in blue, steering in red" },
    { image: "images/events/decode-european-premier.jpg", caption: "DECODE at the European Premier Event" },
    { image: "images/events/finalist-alliance.jpg", caption: "Finalist Alliance award, East Qualifier 2026" },
    { image: "images/biobuzz/biobuzz-E_head.jpg", caption: "Design E: the turret and flywheel" },
    { image: "images/biobuzz/biobuzz-H_iso_front_left.jpg", caption: "Design H sorts the balls by size" },
    { image: "images/events/bucharest-twin-cup.jpg", caption: "Bucharest Twin Cup 2026, day 1" },
    { image: "images/biobuzz/biobuzz-E_intake.jpg", caption: "Design E: the intake roller" },
    { image: "images/swerve/swerve-under.jpg", caption: "Coaxial swerve from below" },
    { image: "images/biobuzz/biobuzz-G_iso_front_left.jpg", caption: "Design G, only 189 mm tall" },
    { image: "images/biobuzz/biobuzz-E_section.jpg", caption: "Design E, cut in half" },
    { image: "images/biobuzz/biobuzz-H_section_firing_nectar.jpg", caption: "Design H firing a nectar" }
  ],

  /* Extra photos in a small grid after the gallery: ["images/a.jpg", ...] */
  moreImages: [],

  /* Type, tool, what you made with it, and optionally where pressing it goes:
     a web address, or a project such as "#biobuzz-robot". */
  skills: [
    ["Design", "Fusion", "[Something you modelled]"],
    ["Design", "Onshape", "[Something you modelled]"],
    ["Design", "SolidCraft", "The BioBuzz robots for FTC 26587", "#biobuzz-robot"],
    ["Code", "Android Studio", "Shooter code for the BioBuzz and DECODE robots: 4 balls in about 0.2 seconds", "#journey"],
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
