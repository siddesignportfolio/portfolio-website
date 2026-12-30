/* ------------------------------------------------------------------
   EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.

   Text in [square brackets] is a slot waiting for real words. It shows
   as a shaded prompt on your computer and is left out online.
   Replace the text AND the brackets.
   Pictures: put the file in /images, then write "images/my-photo.jpg".
   Leave a picture as "" and the site shows an empty frame.
   ------------------------------------------------------------------ */
window.CONTENT = {
  name: "Siddharth Dave",
  role: "Robotics and mechanical design",
  heroLine: "FIRST Tech Challenge and FIRST Robotics Competition.",

  about: {
    lead: "I like every part of making a robot: designing, building, wiring, coding and driving it.",
    body: [
      "[How it started: the first thing you took apart, built or broke, and what it made you want to know.]",
      "[Where you are now: the kind of problem you enjoy most, with one real example.]"
    ],
    portrait: "",
    portraitAlt: "Siddharth Dave",
    facts: [
      ["Studying now", "Computer Science, Design and Technology, Triple Science, Further Maths, Spanish and Religious Education"],
      ["Teams", "FTC 26587, FTC 39765 and FRC 11784"]
    ]
  },

  /* PROJECTS. Three is enough. Put the strongest first.
     drawing: "gripper", "drivebase" or "gears" are built-in EXAMPLE drawings.
     To use your own, set images: { v1: "images/a.png", v2: "images/b.png" }.
     White or light lines on a black or transparent background work best.
     awards: short chips under the title. Use [] for none.
     redNote is the red-pencil note on the drawing. Keep it under six words. */
  projects: [
    {
      title: "BioBuzz robot",
      summary: "A robot built to shoot balls quickly. [Month and year.] [Solo, or your role in the team.]",
      awards: ["[Award, year]", "[Award, year]"],
      drawing: "gripper",
      images: null,
      redNote: "[What failed]",
      problem: "[What needed solving, and for whom? Include the hardest constraint: size, weight, cost or time.]",
      first: "[Your first design and the reason you believed it would work.]",
      failure: "[What went wrong, and how you found out. Give the measurement if you have one.]",
      change: "[What you changed, and the principle behind it.]",
      result: "[How it performed afterwards, with a number. Then one thing you would still improve.]",
      photo: "", photoAlt: "",
      tools: "[Tools you used, such as CAD, printing, code]",
      link: ""
    },
    {
      title: "DECODE robot",
      summary: "A robot built to shoot balls quickly. [Month and year.] [Solo, or your role in the team.]",
      awards: ["[Award, year]", "[Award, year]"],
      drawing: "drivebase",
      images: null,
      redNote: "[What failed]",
      problem: "[What needed solving?]",
      first: "[Your first design, and the assumption behind it.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, and why that fixed the cause and not just the symptom.]",
      result: "[How it performed afterwards, and what you would still improve.]",
      photo: "", photoAlt: "",
      tools: "[Tools you used]",
      link: ""
    },
    {
      title: "JARVIS",
      summary: "[What it is, in one line.] [Month and year.] [Solo, or your role in the team.]",
      awards: ["[Award, year]", "[Award, year]"],
      drawing: "gears",
      images: null,
      redNote: "[What failed]",
      problem: "[What needed solving?]",
      first: "[Your first design, and the calculation or guess behind it.]",
      failure: "[What went wrong, and how you found out.]",
      change: "[What you changed, with the sum that convinced you.]",
      result: "[How it performed afterwards, and what you would still improve.]",
      photo: "", photoAlt: "",
      tools: "[Tools you used]",
      link: ""
    }
  ],

  /* Photos for the scroll-through gallery. Landscape works best. 6 to 12 is good. */
  gallery: [
    { image: "", caption: "[A sketchbook page]" },
    { image: "", caption: "[A build in progress]" },
    { image: "", caption: "[A circuit or wiring photo]" },
    { image: "", caption: "[A part you made]" },
    { image: "", caption: "[A test, or a failure]" },
    { image: "", caption: "[Your team or event]" }
  ],

  /* FIRST teams. Role and seasons first, then what you personally built. */
  teams: [
    ["FIRST Tech Challenge, team 26587", "[Your role, seasons, and the part of the robot you owned]"],
    ["FIRST Tech Challenge, team 39765", "[Your role, seasons, and the part of the robot you owned]"],
    ["FIRST Robotics Competition, team 11784", "[Your role, seasons, and the part of the robot you owned]"]
  ],

  /* Skill, then proof. If there is no proof yet, leave the skill out. */
  skills: [
    ["Fusion, Onshape and SolidCraft", "[One part or robot you modelled]"],
    ["Android Studio", "Shooter code for the BioBuzz and DECODE robots: 4 balls in about 0.2 seconds"],
    ["PCB manufacturing", "[A board you made, and what it does]"],
    ["3D printing", "Custom parts"],
    ["Laser cutting", "Panels"],
    ["CNC machining", "Panels"]
  ],

  /* Competitions, prizes, roles. Newest first. Use [] to hide the list. */
  awards: [
    ["[Season]", "[Award or event, with the team number]", "[Your part in it]"],
    ["[Season]", "[Award or event, with the team number]", "[Your part in it]"],
    ["[Season]", "[Award or event, with the team number]", "[Your part in it]"]
  ],

  /* Books, lectures, papers or videos, and the question each left you with. */
  reading: [
    ["[Book, lecture or paper]", "[The question it left you with]"],
    ["[Book, lecture or paper]", "[An idea you tried out yourself afterwards]"],
    ["[Book, lecture or paper]", "[Something you disagreed with, and why]"]
  ],

  contact: {
    line: "Questions about a project are welcome.",
    email: "[email address]",
    pdf: "",                      // "portfolio.pdf" adds a download link
    links: [                      // ["GitHub", "https://github.com/..."]
      ["[GitHub]", ""],
      ["[LinkedIn]", ""]
    ]
  }
};
