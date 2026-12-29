/*
  ALL editable content lives here. Edit, save, refresh. No build step.

  Rules of thumb
  - Leave a field out (or empty) if you don't have it. Empty sections are hidden.
  - Add ?draft to any page URL to see which project fields are still missing.
  - A category filter only appears when at least one project uses it.
*/
window.PORTFOLIO = {
  site: {
    name: "Oratilwe Radikeledi",
    descriptor: "Creative developer · Software engineer in the making",
    focus: "Advanced Diploma in IT completed · awaiting graduation",
    email: "botlhaleradikeledi@gmail.com",
    github: "https://github.com/OratilweBotlhale",
    linkedin: "https://www.linkedin.com/in/oratilwe-botlhale-radikeledi-1a133b292/",
    previous: "https://oratilwebotlhale.github.io/PortfolioSite/",
    resume: "", // e.g. "assets/Oratilwe_CV.pdf" once you add the file
    location: "Johannesburg, South Africa"
  },

  categories: {
    web: "Web development",
    software: "Software engineering",
    ai: "AI & machine learning",
    api: "APIs & backend",
    cloud: "Cloud & infrastructure",
    creative: "Creative experiments"
  },

  /*
    Project fields:
    id, name, category, summary, status, featured, tech[], cover, gallery[{src, alt}],
    live, github, role, problem, approach, implemented[], outcome,
    goals[], decisions[], architecture[] (data-flow steps), challenges[], lessons[],
    testing, model, security, deployment, cost, note
  */
  projects: [
    {
      "id": "grand-prix-store",
      "name": "Grand Prix Store",
      "category": "web",
      "summary": "A full redesign of a South African motorsport merchandise store, with a new F1-inspired look and a better shopping experience.",
      "status": "Live store redesign",
      "featured": true,
      "tech": [
        "WordPress",
        "WooCommerce",
        "PHP",
        "CSS",
        "HTML"
      ],
      "live": "https://grandprixstore.co.za/",
      "cover": "grandprix-1",
      "gallery": [
        {
          "src": "grandprix-1",
          "alt": "Grand Prix Store home page with the headline More Than A Sport and a display of team merchandise"
        },
        {
          "src": "grandprix-2",
          "alt": "Loading screen with Formula 1 style start lights and the words Get Ready To Race"
        },
        {
          "src": "grandprix-3",
          "alt": "Shop All menu grouping apparel, collectibles, accessories and featured links"
        },
        {
          "src": "grandprix-4",
          "alt": "Shop By Team section with cards in each team's colours"
        },
        {
          "src": "grandprix-5",
          "alt": "Driver slider, newsletter sign-up with a race track backdrop, and footer"
        }
      ],
      "role": "Website redesign: visual design and user experience",
      "problem": "The old site was very slow, poorly designed and frustrating to use, and it wasn't selling much.",
      "goals": [
        "Give the store a fresh look that feels like Formula 1",
        "Improve the design and user experience"
      ],
      "approach": "A complete revamp. I changed everything on the site and built the new look around the world its customers follow: motorsport.",
      "decisions": [
        "Use red, black and white with bold italic headings for a racing feel",
        "Turn the loading screen into a race start, with lights and a Get Ready To Race message",
        "Let fans shop by team, with each card in that team's colours",
        "Group the large catalogue into a wide menu: apparel, collectibles, accessories and explore"
      ],
      "implemented": [
        "Redesigned home page and hero",
        "Race-start loading screen",
        "Shop All mega menu",
        "Shop By Team section",
        "Sale and best-seller product sections",
        "Driver slider, newsletter sign-up and footer"
      ],
      "outcome": "The redesigned store is live, with a consistent F1-inspired design from the loading screen to the footer."
    },
    {
      "id": "longship-trading",
      "name": "Longship Trading",
      "category": "web",
      "summary": "A redesign for a specialised logistics company in East Africa, making it clear what they do, how they do it and where they deliver.",
      "status": "Live website redesign",
      "featured": true,
      "tech": [
        "WordPress",
        "Web design"
      ],
      "live": "https://longshiptrading.co.za/",
      "cover": "longship-1",
      "gallery": [
        {
          "src": "longship-1",
          "alt": "Longship Trading home page with the headline Innovative Logistics and Solutions over a harbour photo"
        },
        {
          "src": "longship-2",
          "alt": "Expertise page with numbered cards for cargo booking, import compliance and customs"
        },
        {
          "src": "longship-3",
          "alt": "Projects page introducing work for lodges, hotels and private clients"
        },
        {
          "src": "longship-4",
          "alt": "Grid of lodge and hotel projects labelled by location"
        },
        {
          "src": "longship-5",
          "alt": "Footer with navigation, regions served and contact details"
        }
      ],
      "role": "Website design and development, through Point B Agency",
      "goals": [
        "Make it clear what Longship does",
        "Explain the services and the process",
        "Show where the company delivers",
        "Keep it simple but eye-catching"
      ],
      "approach": "The client shared a concept, websites they liked for inspiration and their own photography. I built the redesign around those, letting their beautiful pictures carry the site, with a simple structure and a calm deep-blue style.",
      "decisions": [
        "List the countries served directly under the hero",
        "Break the expertise into numbered cards so a detailed process is easy to scan",
        "Present projects as a photo grid labelled by location",
        "Keep an Enquire button in the header"
      ],
      "implemented": [
        "Home page",
        "Expertise page",
        "Projects gallery",
        "Navigation, enquiry button and footer"
      ],
      "outcome": "The redesigned website is live, with services, process and regions laid out clearly.",
      "problem": "The old website was confusing. Visitors couldn't work out what the company did, which services it offered, what the process was or where it delivered."
    },
    {
      "id": "buzzcorp",
      "name": "Buzzcorp",
      "category": "web",
      "summary": "A bold, graphic landing page for a creative and marketing company, designed from the energy of its logo.",
      "status": "Live client website",
      "featured": true,
      "tech": [
        "Web design",
        "Development"
      ],
      "live": "https://buzzcorp.co.za/",
      "cover": "buzzcorp-1",
      "gallery": [
        {
          "src": "buzzcorp-1",
          "alt": "Buzzcorp home page with a billboard illustration on a white brick wall and two crossing text banners"
        },
        {
          "src": "buzzcorp-2",
          "alt": "Attention Is Currency section with a collage of a phone, poster and city billboard"
        },
        {
          "src": "buzzcorp-3",
          "alt": "Marketing internship programme section with a torn-paper photo collage"
        },
        {
          "src": "buzzcorp-4",
          "alt": "Lime green contact section with an enquiry form"
        },
        {
          "src": "buzzcorp-5",
          "alt": "Black footer with a lime paint-drip edge, navigation and services"
        }
      ],
      "role": "Design and development, through Point B Agency",
      "problem": "The client didn't yet know what they wanted the website to look like. I had their logo and the freedom to be creative.",
      "goals": [
        "Find a visual direction for the client",
        "Show what the company does and how it works"
      ],
      "approach": "I took my inspiration from the logo and carried its graffiti style through the whole landing page, so the site itself shows the kind of creative work the company offers.",
      "decisions": [
        "Build the palette from the logo: lime green, black and white",
        "Use street-advertising textures: brick walls, a billboard, torn paper and tape",
        "Carry the logo's paint drips into the footer",
        "Use angled, crossing text banners to add energy between sections"
      ],
      "implemented": [
        "Landing page design and build",
        "Billboard hero",
        "Crossing text banners",
        "Collage-style content sections",
        "Internship programme section",
        "Enquiry form section with a human check",
        "Paint-drip footer"
      ],
      "outcome": "The landing page is live and gives the company a distinctive identity online."
    },
    {
      "id": "fit-buddy-ai",
      "name": "Fit-Buddy AI",
      "category": "ai",
      "summary": "A voice-enabled machine-learning project that classifies weight status, including obesity and underweight, and speaks the result back.",
      "status": "Completed student project",
      "featured": true,
      "tech": [
        "Python",
        "Random forest",
        "Decision tree",
        "Voice recognition"
      ],
      "cover": "diagram",
      "diagram": [
        "Kaggle data",
        "Cleaning",
        "Random forest",
        "Result",
        "Spoken reply"
      ],
      "role": "Built in a team of two. I wrote my own version of the model code, and we chose my teammate's simpler version for the final build. I built the front end.",
      "problem": "The brief was to take a dataset, clean it and build an AI model from it.",
      "approach": "We used a Kaggle dataset of people classed as obese, underweight or neither. It needed cleaning before it was usable, after which we trained and compared models.",
      "decisions": [
        "Choose random forest, which gave the best result",
        "Compare against a decision tree, the closest alternative",
        "Prefer the simpler codebase for the final build",
        "Add voice so users can speak to it and hear their result"
      ],
      "architecture": [
        "Kaggle dataset",
        "Data cleaning",
        "Random forest model",
        "Classification",
        "Voice output"
      ],
      "model": "A random forest classifier. A decision tree was the closest competitor. A Python voice tool let users speak to the app; it did not answer open questions.",
      "challenges": [
        "The raw data had missing and null values and inconsistent entries, so it had to be cleaned before training."
      ],
      "outcome": "The model reached 95% accuracy.",
      "lessons": [
        "The simpler solution can be the better one to ship."
      ],
      "note": "An educational project, not a medical or diagnostic tool."
    },
    {
      "id": "titan-consult",
      "name": "Titan Consulting",
      "category": "web",
      "summary": "An elegant website for a London consultancy that advises FCA-regulated financial firms on risk and compliance.",
      "status": "Live client website",
      "featured": true,
      "tech": [
        "Web design",
        "Responsive"
      ],
      "live": "https://titanconsult.co.uk/",
      "cover": "titan-1",
      "gallery": [
        {
          "src": "titan-1",
          "alt": "Titan Consulting home page with a sweeping architectural photograph"
        },
        {
          "src": "titan-2",
          "alt": "Our Difference section and business sector tiles"
        },
        {
          "src": "titan-3",
          "alt": "Advisory services page with expandable service lists"
        },
        {
          "src": "titan-4",
          "alt": "Insights page with a water drop banner and article cards"
        },
        {
          "src": "titan-5",
          "alt": "Contact page with office details and enquiry form"
        },
        {
          "src": "titan-6",
          "alt": "Latest articles, contact call to action and footer"
        }
      ],
      "role": "Website design and development, through Point B Agency",
      "problem": "The client had a very specific vision: a site that felt elegant and wealth-focused, on a level with large consultancies.",
      "goals": [
        "Convey wealth, trust and expertise",
        "Match the elegance of the large firms the client pointed to",
        "Set out a detailed range of regulatory services clearly"
      ],
      "approach": "I built the look around architectural photography, deep navy and plenty of white space, following the client's reference points closely.",
      "decisions": [
        "Use sweeping architecture imagery to signal scale and confidence",
        "Keep to navy and white with restrained type",
        "Put long service lists into expandable panels",
        "Present business sectors as a tiled image grid"
      ],
      "implemented": [
        "Home page",
        "Services pages",
        "Insights article listing",
        "Contact page with enquiry form",
        "Navigation and footer"
      ],
      "outcome": "The website is live."
    },
    {
      "id": "camel-trading",
      "name": "Camel Trading",
      "category": "web",
      "summary": "A redesign that turned an industrial fastener supplier's standard website into a browsable product catalogue.",
      "status": "Live website redesign",
      "featured": true,
      "tech": [
        "WordPress",
        "Web design"
      ],
      "live": "https://camel-trading.co.za/",
      "cover": "camel-1",
      "gallery": [
        {
          "src": "camel-1",
          "alt": "Camel Trading home page with close-up photography of industrial bolts"
        },
        {
          "src": "camel-2",
          "alt": "Product range cards for bolts, nuts and studs"
        },
        {
          "src": "camel-3",
          "alt": "Products page banner with catalogue download and quote buttons"
        },
        {
          "src": "camel-4",
          "alt": "Product cards with specification checklists"
        },
        {
          "src": "camel-5",
          "alt": "Catalogue page with a button for each product family"
        },
        {
          "src": "camel-6",
          "alt": "Catalogue tab showing B7 stud configurations and finishes"
        },
        {
          "src": "camel-7",
          "alt": "About page describing the company history"
        }
      ],
      "role": "Website redesign",
      "problem": "The old site was a standard website, but the company offers a very large range of products.",
      "goals": [
        "Turn the site into a catalogue",
        "Make the look strong but clean",
        "Make it easy to ask for a quote"
      ],
      "approach": "I restructured the site around the product range, grouping it into families that visitors can browse, with dark industrial photography and clean, light product sections.",
      "decisions": [
        "Organise the catalogue into tabs by product family",
        "Show specifications as short checklists",
        "Keep Get a Quote and Download Catalogue in the header",
        "Add a WhatsApp button for quick contact"
      ],
      "implemented": [
        "Home page",
        "About page",
        "Products page",
        "Tabbed product catalogue",
        "Catalogue download and quote actions"
      ],
      "outcome": "The redesigned catalogue website is live."
    },
    {
      "id": "ziltrex",
      "name": "Ziltrex",
      "category": "web",
      "summary": "A dark, industrial website for a conveyor and machine belting supplier.",
      "status": "Live client website",
      "featured": true,
      "tech": [
        "WordPress",
        "Web design"
      ],
      "live": "https://ziltrex.co.za/",
      "cover": "ziltrex-1",
      "gallery": [
        {
          "src": "ziltrex-1",
          "alt": "Ziltrex home page with a conveyor belt photograph and green headline"
        },
        {
          "src": "ziltrex-2",
          "alt": "About section beside a black and white conveyor image"
        },
        {
          "src": "ziltrex-3",
          "alt": "Service cards for supply, installation, splicing, repairs, maintenance and fabrication"
        },
        {
          "src": "ziltrex-4",
          "alt": "Questions list, quote call to action and footer"
        }
      ],
      "role": "Website design and development, through Point B Agency",
      "problem": "The client's starting reference was an AI-generated website concept. I felt the business needed something with a stronger industrial character.",
      "goals": [
        "Feel industrial, dark and clean",
        "Explain the full range of belting services",
        "Lead visitors to request a quote"
      ],
      "approach": "I proposed a more industrial direction, persuaded the client, and developed their original idea much further.",
      "decisions": [
        "Pair black backgrounds with the green from the logo",
        "Use conveyor and workshop photography throughout",
        "Give each service its own image card",
        "Answer common questions in an expandable list"
      ],
      "implemented": [
        "Home page",
        "Service cards",
        "Questions section",
        "Contact page with enquiry form",
        "Quote calls to action and footer"
      ],
      "outcome": "The website is live."
    },
    {
      id: "scholarx",
      name: "ScholarX",
      category: "software",
      summary: "A bursary website prototype for STEM students, with a four-step application flow built in plain JavaScript.",
      status: "Front-end prototype",
      featured: true,
      tech: ["HTML", "CSS", "JavaScript"],
      cover: "scholarx-1",
      gallery: [
        { src: "scholarx-1", alt: "ScholarX landing page on a purple gradient" },
        { src: "scholarx-2", alt: "Bursary application page with a four-step progress indicator" }
      ],
      github: "https://github.com/OratilweBotlhale/ScholarX",
      role: "Front-end design and development",
      problem: "Students need one place to check bursary requirements and apply online. The project is framed around access to STEM funding and youth unemployment in South Africa.",
      approach: "A multi-page static site. The application is split into four short steps (personal, academic, essay, documents) with a visible progress bar.",
      goals: ["Explain the bursary and who it is for", "Make a long application feel manageable", "Work on phones and desktops"],
      decisions: ["Split the application into steps so applicants see a few fields at a time", "Use the browser's built-in required-field and input types (email, phone, date, file)", "Plain HTML, CSS and JavaScript with no framework"],
      implemented: ["Home, About, Apply, FAQ and Contact pages", "Multi-step form with progress indicator", "Responsive navigation menu", "Application countdown and animated counters", "Next and previous controls that show Submit only on the final step", "Document upload fields"],
      architecture: ["Visitor", "Multi-page HTML + CSS", "JavaScript form steps", "Confirmation message (no server yet)"],
      outcome: "Working front-end prototype. Submitting shows a confirmation; applications are not stored or sent.",
      lessons: ["A real version needs a backend, validation, secure document upload and protection of applicants' personal information."],
      note: "The bursary programme and the figures shown inside the prototype are demonstration content."
    },
    {
      id: "securevoter",
      name: "SecureVoter",
      category: "software",
      summary: "An interface prototype for a digital voting system, with registration and candidate screens.",
      status: "Front-end prototype",
      tech: ["HTML", "CSS"],
      cover: "securevoter-2",
      gallery: [
        { src: "securevoter-2", alt: "Voter registration page listing eligibility requirements" }
      ],
      github: "https://github.com/OratilweBotlhale/VotingSystem",
      role: "Front-end design and development",
      problem: "Exploring how voter registration and candidate selection could work online.",
      approach: "Static screens that map the voter's journey before any backend is designed.",
      goals: ["Show the voter journey from landing page to registration", "Set out eligibility rules before asking for details"],
      decisions: ["Break registration into three stages: verify identity, supply an ID copy, confirm and submit", "Check ID number (13 digits) and cellphone (10 digits) formats in the browser", "Offer either a camera photo or a file upload for the ID document"],
      implemented: ["Landing page", "Registration form screens", "Candidate and party page", "Eligibility information", "ID document capture and upload inputs"],
      outcome: "Interface prototype only. Blockchain is a possible later step and is not implemented.",
      lessons: ["Secure voting needs authentication, vote secrecy, auditability and threat modelling that static screens cannot provide."],
      note: "Student prototype. Not affiliated with or endorsed by the IEC."
    }
  ],

  /* level: "used" = used in real or academic work · "learning" = actively learning */
  skills: [
    { title: "Frontend & creative", items: [["HTML", "used"], ["CSS", "used"], ["JavaScript", "used"], ["Responsive design", "used"], ["WordPress", "used"], ["WooCommerce", "used"], ["Elementor", "used"], ["Shopify", "used"], ["UX design", "used"], ["Figma", "used"], ["Canva", "used"]] },
    { title: "Backend & applications", items: [["PHP", "used"], ["Python", "used"], ["Java", "used"], ["C#", "used"], ["PowerShell", "used"]] },
    { title: "Data & integration", items: [["SQL", "used"], ["MySQL", "used"], ["REST APIs", "used"], ["JSON", "used"], ["Advanced databases", "used"]] },
    { title: "AI & machine learning", items: [["Python ML (Fit-Buddy AI)", "used"], ["AI-assisted development", "used"], ["Artificial intelligence (coursework)", "used"]] },
    { title: "Cloud & infrastructure", items: [["Git & GitHub", "used"], ["DNS & deployment", "used"], ["AWS", "learning"], ["Azure", "learning"]] }
  ],

  /* status: "Completed" | "In progress" | "Learning" | "Planned" */
  lab: [
    { title: "First AWS project", type: "AWS lab", status: "Planned", text: "Reserved bench. The write-up will cover the diagram, decisions, security, deployment and cost. Nothing has been deployed yet.", blueprint: true },
    { title: "Cloud fundamentals", type: "Study notes", status: "Learning", text: "Working through AWS and Azure concepts on the way to a cloud architecture path." },
    { title: "Fit-Buddy AI", type: "Python / ML", text: "A random forest model with voice interaction, built in a team of two.", link: "project.html?id=fit-buddy-ai", linkText: "Read the notes" },
    { title: "Form flow study", type: "JavaScript", text: "The step-by-step application logic inside ScholarX.", link: "https://github.com/OratilweBotlhale/ScholarX/blob/main/apply_script.js", linkText: "Read the code" }
  ],

  journey: [
    { when: "May 2026 — now", title: "Junior Web Designer", where: "Point B Agency", text: "Client websites, custom development, testing and creative design." },
    { when: "2026", title: "Advanced Diploma in Information Technology", where: "Vaal University of Technology · completed, awaiting graduation", text: "6 distinctions in 8 modules, including Artificial Intelligence (92%), Emerging Technologies (82%) and User Experience Design (81%)." },
    { when: "2023 — 2025", title: "Diploma in Information Technology", where: "Vaal University of Technology · conferred April 2026", text: "17 modules passed with distinction." },
    { when: "2022", title: "Matriculated", where: "", text: "" },
    { when: "Next", title: "Software engineering → cloud architecture", where: "Direction", text: "Deeper application development first, then AWS projects, towards becoming a Cloud Architect.", future: true }
  ],

  /* Shown under About. From the academic transcript. */
  education: [
    { value: 92, suffix: "%", label: "Artificial Intelligence, Advanced Diploma" },
    { value: 6, suffix: "/8", label: "Advanced Diploma modules with distinction" },
    { value: 17, suffix: "", label: "Diploma modules with distinction" }
  ],

  credentials: ["Cisco CCNAv7", "Cisco IT Essentials", "IBM UX (certified)"]
};
