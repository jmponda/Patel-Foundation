/* ===== Patel Foundation — interactions ===== */

/* ---- Site settings: edit these before going live ---- */
const SITE = {
  email: "impact@patel.it",
};

/* ---- Raspberry Pi programme: target schools and lead (Nov 2026) ---- */
const SCHOOLS = {
  primary: ["Mafidhi", "Redcliff", "Dambudzo", "R J Davies", "Torwood", "Rutendo", "George Hill"],
  secondary: ["Drake", "Batanai", "Rutendo"],
};
const LEAD = {
  name: "Simbarashe Mucharwa", role: "Schools Inspector",
  phone: "077 277 3969", tel: "+263772773969",
  email: "mucharwasimbarashe01@gmail.com",
};

/* ---- Project data (add new stories here) ----
   category: health | education | skills | community
   status:   Completed | Ongoing | Mobilisation
   images:   URLs or local paths like "assets/img/projects/eye1.jpg"
   card:     optional image for the grid card (defaults to images[0])   */
const PROJECTS = [
  {
    title: "Employee & Family Eye Clinic",
    category: "health", status: "Completed",
    date: "2–6 June 2025", place: "Steelmakers Industrial Clinic, Redcliff",
    summary: "A medical camp for staff and their families, with free eye tests and prescription glasses.",
    stats: [["730", "screenings"], ["259", "spectacles prescribed"], ["280", "family members served"], ["60", "referrals"]],
    images: ["https://i.postimg.cc/RZn4jmjN/three1.jpg", "https://i.postimg.cc/XvMXRn2b/seven.jpg", "https://i.postimg.cc/85ZpzGbs/five1.jpg", "https://i.postimg.cc/VN1m9vGd/one.jpg"],
    body: `<p>Leading optometrists from across Zimbabwe joined us for a five-day clinic for employees and their families.</p>
      <ul><li>Visual acuity testing and full eye examinations</li><li>Prescription glasses</li><li>Cataract and diabetic retinopathy screening</li><li>Eye strain and safety goggle education</li><li>Family consultations and child screenings</li></ul>
      <blockquote>"This initiative has helped me, and my children finally get proper glasses. I never thought my employer would take care of my family like this." — Nyasha M., Production Line Employee</blockquote>`
  },
  {
    title: "Dental Camp in Remote Areas",
    category: "health", status: "Completed",
    date: "April 2025", place: "Chivi District Hospital, Masvingo",
    summary: "Free dental care for rural communities, from screening and cleaning to extractions and fillings.",
    stats: [["166", "extractions"], ["17", "fillings"], ["20", "clinical exams"], ["60", "patients referred"]],
    images: ["https://app.smlzim.com/web/image/16699-13d0e7b3/web4.webp"],
    body: `<p>Our dental team brought care to people who seldom have access to a dentist.</p>
      <ul><li>Dental screening and diagnosis of dental disease</li><li>Cleaning and fluoride treatment</li><li>Fillings, decay management and extractions</li><li>Oral hygiene education and home care advice</li></ul>
      <p><b>Referrals for further care:</b> scaling and polishing (28), surgical extraction (12), root canal treatment (7), filling (5), prosthodontics (5), orthodontic treatment (3).</p>`
  },
  {
    title: "Stop the Bleed Program",
    category: "health", status: "Completed",
    date: "April 2025", place: "Masvingo, Zimbabwe",
    summary: "We sponsored a US doctor to work with the Rotary Club to bring life-saving bleeding-control training to Zimbabwe.",
    stats: [],
    images: ["https://app.smlzim.com/web/image/16701-509d055c/web5.webp"],
    body: `<p>Led by instructor Dr Nirav Patel (USA) with the Rotary Club, the programme teaches medical staff and communities how to act fast when someone is badly bleeding.</p>
      <ul><li>Applying direct pressure</li><li>Wound packing</li><li>Using a tourniquet</li><li>Emergency response steps</li><li>Trauma care in rural health facilities</li></ul>
      <p class="note">Learn more at <a href="https://www.stopthebleed.org/" target="_blank" rel="noopener">stopthebleed.org</a>.</p>`
  },
  {
    title: "GZU Medical Students: Hands-on Dental Camp Training",
    category: "health", status: "Completed",
    date: "April 2025", place: "Great Zimbabwe University, Masvingo",
    summary: "Medical students from Great Zimbabwe University gained hands-on experience at our outreach dental camp.",
    stats: [["65", "GZU medical students trained"]],
    images: [U("photo-1694286068431-569c90a6df72","Michael Ali","michaeljfali")],
    body: `<p>Students worked alongside qualified clinicians, learning screening, diagnosis and treatment in a real outreach setting, while helping us reach more patients.</p>`
  },
  {
    title: "GZU Stop the Bleed Training & Equipment Donations",
    category: "health", status: "Completed",
    date: "2025", place: "Great Zimbabwe University",
    summary: "Stop the Bleed training for GZU, and bleeding-control equipment donated so the skills can be taught again and again.",
    stats: [], images: ["assets/img/projects/gzu-campus.jpg"],
    body: `<p>Beyond the training, we donated equipment so the university can keep teaching bleeding control to new groups of students.</p>`
  },
  {
    title: "Nursing School Training & Equipment Donations",
    category: "health", status: "Completed",
    date: "2025", place: "Masvingo",
    summary: "Training and equipment for trainee nurses, strengthening the next generation of frontline health workers.",
    stats: [], images: ["assets/img/projects/nursing-school-training.jpg"], body: `<p>Trainee nurses received Stop the Bleed training, and the school received equipment to support its practical teaching.</p>`
  },
  {
    title: "Masvingo General Hospital Training & Equipment",
    category: "health", status: "Completed",
    date: "April 2025", place: "Masvingo General Hospital",
    summary: "Trauma training for hospital staff, with donated equipment to improve emergency care.",
    stats: [], images: ["assets/img/projects/masvingo-general-hospital.jpg"], body: `<p>Hospital clinicians took part in Stop the Bleed and trauma education, and received equipment to support emergency care in the province.</p>`
  },
  {
    title: "ACS Train-the-Trainer Certification for Masvingo Doctors",
    category: "health", status: "Completed",
    date: "2025", place: "Masvingo",
    summary: "Masvingo doctors earned approved “Train-the-Trainer” certification with the American College of Surgeons (ACS).",
    stats: [], images: ["assets/img/projects/acs-train-the-trainer.jpg"],
    body: `<p>Certified local trainers can now teach bleeding control and trauma techniques themselves, so the skills keep spreading after the visiting team leaves.</p>
      <p>The ACS programme lead has written up the outcomes of the programme in a paper and submitted it for publication.</p>`
  },
  {
    title: "Medical Oxygen During Shortages",
    category: "health", status: "Completed",
    date: "COVID-19 pandemic", place: "Hospitals across Zimbabwe",
    summary: "When hospitals ran short of oxygen, we helped supply medical-grade oxygen to keep patients alive.",
    stats: [], images: ["https://i.postimg.cc/KcnFmM99/oxy.jpg"],
    body: `<p>During the COVID-19 oxygen shortage, oxygen plants ran at full capacity, and medical-grade oxygen was donated to several hospitals.</p>`
  },
  {
    title: "Bursaries for Orphaned & Disadvantaged Children",
    category: "education", status: "Ongoing",
    date: "Since 2016", place: "Zimbabwe",
    summary: "Around 60 bursaries supporting children from primary school all the way to university.",
    stats: [["~60", "bursaries"]], images: ["https://i.postimg.cc/fLkvNFjz/R-12-1.jpg", U("photo-1608485439523-25b28d982428","Joecalih","joecalih")],
    body: `<p>We support children through the whole learning journey: from school enrolment to university and apprenticeships.</p>
      <p>Working with the Cephas Msipa Scholarship Trust, we reach deserving students across the country.</p>`
  },
  {
    title: "Building a School in Chisumbanje, Chiredzi",
    category: "education", status: "Ongoing",
    date: "Ongoing", place: "Chisumbanje, Chiredzi",
    summary: "Classrooms built and furnished in a remote community, with a borehole for clean water and electricity on the way.",
    stats: [],
    images: [
      "assets/img/projects/chisumbanje-opening-banner.jpg",
      "assets/img/projects/chisumbanje-classroom.jpg",
      "assets/img/projects/chisumbanje-pupils.jpg",
      "assets/img/projects/chisumbanje-donated-books.jpg",
      "assets/img/projects/chisumbanje-ribbon-cutting.jpg",
    ],
    card: "assets/img/projects/chisumbanje-pupils.jpg",
    body: `<ul><li>New classrooms built and furnished</li><li>A borehole drilled for clean water</li><li>Electricity under way, using both grid power and solar</li></ul>`
  },
  {
    title: "SkillsMaker: Stop the Bleed Real-World Exposure",
    category: "skills", status: "Completed",
    date: "2025", place: "Masvingo",
    summary: "Students, nurses and medics gained real-world experience through the Stop the Bleed programme.",
    stats: [], images: ["assets/img/projects/stop-the-bleed-training.jpg"], body: `<p>Part of SkillsMaker 2025: taking learners out of the classroom and into real clinical and emergency settings.</p>`
  },
  {
    title: "Internships for Women in ICT",
    category: "skills", status: "Ongoing",
    date: "Annual", place: "Harare Institute of Technology & Redcliff",
    summary: "Yearly work attachments that give young women graduates practical ICT experience.",
    stats: [], images: [U("photo-1655720357872-ce227e4164ba","Iwaria Inc.","iwaria")], body: `<p>Working with Harare Institute of Technology and in Redcliff, we offer yearly attachments so young women graduates can build practical ICT skills and work experience.</p>`
  },
  {
    title: "Code Clubs & Experience AI with the Raspberry Pi Foundation",
    category: "skills", status: "Ongoing",
    date: "From May 2026", place: "Three regions of Zimbabwe",
    summary: "A pilot to set up Code Clubs and teach AI literacy, supported by the Raspberry Pi Foundation.",
    stats: [["3", "regions in the pilot"], ["10", "target schools"], ["7", "primary"], ["3", "secondary"]], images: [U("photo-1541178735493-479c1a27ed24","X","disruptxn")],
    body: `<p>In May 2026, the Raspberry Pi Foundation confirmed its intent to support the Patel Foundation and the Ministry of Energy and Power Development, together with the Ministries of Primary and Secondary Education and ICT, in a pilot programme.</p>
      <ul><li>Training educators to teach <b>Experience AI</b>, lessons on AI literacy developed with Google DeepMind, with certificates on completion</li><li>Training educators to set up and run <b>Code Clubs</b>, designed for teachers with no coding background</li></ul>
      <h4>Target schools</h4>
      <div class="school-cols">
        <div><b>Primary</b><ul>${SCHOOLS.primary.map(s => `<li>${s}</li>`).join("")}</ul></div>
        <div><b>Secondary</b><ul>${SCHOOLS.secondary.map(s => `<li>${s}</li>`).join("")}</ul></div>
      </div>
      <h4>Programme lead</h4>
      <p><b>${LEAD.name}</b>, ${LEAD.role}, leads the group of schools.<br>
        Phone <a href="tel:${LEAD.tel}">${LEAD.phone}</a> · Email <a href="mailto:${LEAD.email}">${LEAD.email}</a></p>
      <p class="note">Teachers at these schools are receiving our <a href="#touchbot">TouchBot robot kit</a> as a training kit.</p>`
  },
  {
    title: "Redcliff ICT Program",
    category: "skills", status: "Mobilisation",
    date: "H2 2026", place: "Redcliff Constituency",
    summary: "Code Clubs and AI training for primary and secondary students and teachers, starting with 20 teachers.",
    stats: [["20", "teachers in train-the-trainer"]], images: [U("photo-1655720348590-c739c860beed","Iwaria Inc.","iwaria")],
    body: `<p>Supported by the Member of Parliament for Redcliff Constituency. The programme starts by training 20 teachers as trainers, then moves on to students.</p><p>Lessons will be both online and in person, held after school hours and during the holidays.</p><p>Ten Redcliff-area schools (seven primary, three secondary) have been selected, led by Schools Inspector Simbarashe Mucharwa. See the Code Clubs &amp; Experience AI project for the full list.</p>`
  },
  {
    title: "TouchBot: Robot-Building Kit for Teachers",
    category: "skills", icon: "robot", status: "Ongoing",
    date: "From November 2026", place: "Raspberry Pi programme schools",
    summary: "Teachers build, wire and drive a remote-controlled robot in one session, then teach learners to do the same.",
    stats: [["10", "schools receiving kits"], ["2", "robot-and-remote pairs per kit"], ["60 min", "first classroom lesson"]],
    images: ["assets/img/projects/touchbot-robot.jpg"],
    body: `<p>TouchBot runs on Bambu Lab's CyberBrick system: plug-together electronics, a free set-up app and 3D-printed parts. No soldering and no prior coding are needed to start.</p>
      <p>We are issuing kits to teachers at the ten target schools of our Raspberry Pi programme as training kits. Each kit has enough parts for two robot-and-remote pairs, so one kit serves two groups of learners.</p>
      <p><a class="btn btn-primary btn-sm" href="#touchbot" onclick="document.getElementById('projectModal').close()">Register to download the teacher guide</a></p>`
  },
  {
    title: "Partnership with Dzikwa Trust",
    category: "community", status: "Mobilisation",
    date: "H2 2026", place: "Norton, Harare",
    summary: "Youth capacity building with Dzikwa Trust, part of our Building Resilient Communities programme.",
    stats: [], images: [U("photo-1617056239820-8ce90ba48193","Abubakar Balogun","abubalo")], body: `<p>Part of the Building Resilient Communities youth capacity building programme.</p>`
  },
  {
    title: "Apply ICT in Marketing",
    category: "skills", theme: "enterprise", status: "Ongoing",
    date: "Q3 2026", place: "Zimbabwe",
    summary: "A practical course where students learn to use digital tools in real marketing projects.",
    stats: [], images: [U("photo-1648301033733-44554c74ec50","Creab ThePolymath","cr_eab")], body: `<p>Students learn digital marketing by applying ICT tools to real-world projects.</p>`
  },
  {
    title: "July Community Challenge",
    category: "skills", status: "Ongoing",
    date: "Programme start July 2026", place: "Zimbabwe",
    summary: "Young people used ICT and AI to take on real problems facing communities in Africa.",
    stats: [], images: [U("photo-1620831468075-db24ca183258","Kojo Kwarteng","cwojo")], body: `<p>A challenge for young innovators to use ICT and AI to design solutions for their communities.</p>`
  },
  {
    title: "Sustainable Energy & Electrical Training",
    category: "skills", theme: "enterprise", status: "Ongoing",
    date: "Q3 2026", place: "Zimbabwe",
    summary: "Practical training in sustainable energy and electrical skills for young people.",
    stats: [], images: [U("photo-1740825961434-e9287638592b","David Geneugelijk","davidgeneugelijk")], body: `<p>Building skills for jobs in energy, from electrical basics to solar and other sustainable energy systems.</p>`
  },
  {
    title: "Armani Children's Home, Kenya",
    category: "community", status: "Ongoing",
    date: "Ongoing", place: "Kenya",
    summary: "Supporting Alfred and his orphanage team with dormitories, clean water, education, food and more.",
    stats: [["11", "areas of support"]], images: [U("photo-1547496613-4e19af6736dc","bennett tobias","bwtobias"), U("photo-1521493959102-bdd6677fdd81","bill wegener","wegenerb")],
    body: `<ul><li>Help with the school's running costs</li><li>Dormitories for boys and girls, with furniture and curtains</li><li>Borehole water installation</li><li>Hot water and showers for teachers</li><li>Education for girls and boys, plus scholarships for higher education</li><li>Growing food for the community</li><li>Food and clothing packages</li><li>An annual Christmas party for the children</li></ul>`
  },
];

/* Stock photo helper (Unsplash, free Unsplash License) */
function U(id, name, user, w = 1200) {
  return { src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`, name, user };
}
const srcOf = im => typeof im === "string" ? im : im.src;

/* ---- Icon set (drawn in the Patel Foundation palette via CSS currentColor) ---- */
const SVG = {
  health: '<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/><path d="M6.5 12h3l1.5-2.5 2 5 1.5-2.5h3"/>',
  education: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.2V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.8"/><path d="M22 9v6"/>',
  skills: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/><path d="M10 8.5 8 10.5l2 2M14 8.5l2 2-2 2"/>',
  community: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15.5 14.3c2.9.2 5.5 2.1 5.5 5.7"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  school: '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/><circle cx="12" cy="11" r="1.5"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>',
  drop: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  shower: '<path d="M5 21V7a3 3 0 0 1 6 0"/><path d="M8 10h7a4 4 0 0 1 4 4"/><path d="M13 17v1M16 17v2M19 17v1"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5v-14M9 7h7"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 3c3.5 4.5 3.5 13.5 0 18M20 3c-3.5 4.5-3.5 13.5 0 18"/>',
  sprout: '<path d="M12 21v-9"/><path d="M12 12C12 8 9 5 4 5c0 4 3 7 8 7z"/><path d="M12 14c0-3 2.5-6 7-6 0 3.5-2.5 6-7 6z"/>',
  basket: '<path d="M3 10h18l-2 10H5z"/><path d="M8 10l3-6M16 10l-3-6M9 14v2M15 14v2"/>',
  shirt: '<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12"/><path d="M12 9S10 4 7.5 5 9 9 12 9zM12 9s2-5 4.5-4S15 9 12 9z"/>',
  factory: '<path d="M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17z"/><path d="M3 21h18M7 17.5h2M12 17.5h2"/><path d="M19.5 4c0-1 .8-1.5 1.5-2"/>',
  university: '<path d="M3 21h18"/><path d="M9 21V8l3-3 3 3v13"/><path d="M8 8h8M11.2 11.5h1.6M11.2 15h1.6"/><path d="M4 21v-6l5-1.5M20 21v-6l-5-1.5"/>',
  hospital: '<rect x="4" y="7" width="16" height="14" rx="1"/><path d="M8 7V4h8v3"/><path d="M12 9.5v5M9.5 12h5"/><path d="M10 21v-3.5h4V21"/>',
  clinic: '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><path d="M12 11.5v5M9.5 14h5"/>',
  certificate: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M7 8h10M7 11h5"/><circle cx="16" cy="14.5" r="2.5"/><path d="M14.6 16.6 14 21l2-1 2 1-.6-4.4"/>',
  handshake: '<path d="M2 12l4-5 4 2 3-2 3 .5L22 12"/><path d="M6 7l-.2 7.5L11 19l1.5-1 1.5 1 3.5-2.5L22 12"/><path d="M10 14.5l2 2M12.5 13l2 2"/>',
  firstaid: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M12 10.5v6M9 13.5h6"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5" rx=".5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/><circle cx="12" cy="12" r="6.5"/>',
  roots: '<circle cx="12" cy="7.5" r="5"/><path d="M12 12.5V17"/><path d="M12 17c-1.5 1.5-3.5 2.5-6 3M12 17c1.5 1.5 3.5 2.5 6 3M12 17v4M12 17.5c-.8 1.4-2 2.6-3.5 3.3M12 17.5c.8 1.4 2 2.6 3.5 3.3"/>',
  scholar: '<path d="M2 8.5l10-5 10 5-10 5z"/><path d="M6 10.5V14c0 1.4 2.7 2.7 6 2.7s6-1.3 6-2.7v-3.5"/><path d="M6 20h12"/><path d="M8 18v4M16 18v4"/>',
  family: '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><circle cx="9.8" cy="13" r="1.6"/><circle cx="14.6" cy="14" r="1.3"/><path d="M7.5 21v-2.5a2.3 2.3 0 0 1 4.6 0V21M12.8 21v-1.8a1.8 1.8 0 0 1 3.6 0V21"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="2.5"/><circle cx="9.5" cy="13" r="1.4"/><circle cx="14.5" cy="13" r="1.4"/><path d="M10 16.5h4M12 8V5M12 5a1.2 1.2 0 1 0 0-.01M3 12v3M21 12v3"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[name] || ""}</svg>`;
const drawIcons = (root = document) => root.querySelectorAll("i[data-icon]:empty").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
const THEME_OF = { health: "t-health", education: "t-education", skills: "t-education", community: "t-community" };
const themeOf = p => p.theme ? "t-" + p.theme : THEME_OF[p.category];
const LABELS = { health: "Health", education: "Education", skills: "Skills & ICT", community: "Community" };

/* ---- Helpers ---- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---- Header / nav ---- */
const header = $(".site-header");
const toTop = $("#toTop");
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 700);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const nav = $("#nav"), toggle = $("#navToggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }));

// highlight current section in nav
const navLinks = $$("#nav a:not(.btn)");
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach(l => { const s = $(l.getAttribute("href")); if (s) secObs.observe(s); });

/* ---- Counters: real numbers are in the HTML; count up only when seen ---- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, prefix = el.dataset.prefix || "";
      const t0 = performance.now(), dur = 1400;
      const tick = t => {
        const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(end * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(tick); else el.textContent = prefix + end.toLocaleString();
      };
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(el => countObs.observe(el));
}

/* ---- Approach roots ---- */
const ROOTS = {
  impact: ["Impact", "Delivering programmes that create measurable and lasting outcomes."],
  partnership: ["Partnership", "Working collaboratively with communities, governments, organisations, and stakeholders."],
  sustainability: ["Sustainability", "Creating initiatives designed to continue generating value for future generations."],
  integrity: ["Integrity", "Operating with transparency, accountability, and responsibility in all our activities."],
};
const panel = $("#rootPanel");
$$(".root").forEach(btn => btn.addEventListener("click", () => {
  $$(".root").forEach(b => { b.classList.toggle("active", b === btn); b.setAttribute("aria-selected", b === btn); });
  const [h, p] = ROOTS[btn.dataset.root];
  panel.innerHTML = `<h3>${h}</h3><p>${p}</p>`;
  panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
}));

/* ---- Projects grid ---- */
const grid = $("#projectGrid"), empty = $("#emptyMsg"), search = $("#projectSearch");
let filter = "all";

function cardHTML(p, i) {
  const first = p.card || p.images[0];
  const img = first ? `<img loading="lazy" src="${srcOf(first).replace("w=1200", "w=700")}" alt="" onerror="this.remove()">` : "";
  return `<article class="card project-card theme-card ${themeOf(p)}" data-i="${i}" role="button" tabindex="0" aria-label="Read more: ${p.title}">
    <div class="card-media">
      <i data-icon="${p.icon || p.category}"></i>${img}
      <span class="tag">${LABELS[p.category]}</span>
      <span class="status ${p.status.toLowerCase()}">${p.status}</span>
    </div>
    <div class="card-body">
      <div class="meta">${p.date} · ${p.place}</div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <span class="more">Read the story →</span>
    </div>
  </article>`;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const list = PROJECTS.map((p, i) => [p, i]).filter(([p]) =>
    (filter === "all" || p.category === filter) &&
    (!q || (p.title + p.summary + p.place + p.body).toLowerCase().includes(q)));
  grid.innerHTML = list.map(([p, i]) => cardHTML(p, i)).join("");
  drawIcons(grid);
  empty.hidden = list.length > 0;
}
$$(".chip").forEach(c => c.addEventListener("click", () => {
  $$(".chip").forEach(x => x.classList.toggle("is-active", x === c));
  filter = c.dataset.filter; render();
}));
search.addEventListener("input", render);
render();

/* ---- Modal ---- */
window.galleryFail = img => {
  const g = img.parentElement; img.remove();
  if (!g.querySelector("img")) { g.innerHTML = `<div class="fallback">${icon(g.dataset.cat)}</div>`; }
};
const modal = $("#projectModal");
function openProject(card) {
  const p = PROJECTS[+card.dataset.i];
  modal.className = "modal theme-card " + themeOf(p);
  $("#modalMeta").textContent = `${LABELS[p.category]} · ${p.date} · ${p.place}`;
  $("#modalTitle").textContent = p.title;
  $("#modalStats").innerHTML = p.stats.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join("");
  $("#modalContent").innerHTML = p.body;
  const g = $("#modalGallery");
  g.className = "modal-gallery"; g.dataset.cat = p.icon || p.category;
  g.innerHTML = p.images.length
    ? p.images.map(im => `<img src="${srcOf(im)}" alt="${p.title}" onerror="galleryFail(this)">`).join("")
    : `<div class="fallback">${icon(p.icon || p.category)}</div>`;
  modal.showModal();
  modal.scrollTop = 0;
}
grid.addEventListener("click", e => { const c = e.target.closest(".project-card"); if (c) openProject(c); });
grid.addEventListener("keydown", e => {
  const c = e.target.closest(".project-card");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(c); }
});
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---- Contact ---- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, note = $("#formNote");
  let ok = true;
  ["name", "email", "message"].forEach(n => {
    const el = f.elements[n], bad = !el.value.trim() || (n === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle("invalid", bad); if (bad) ok = false;
  });
  if (!ok) { note.style.color = "#c0392b"; note.textContent = "Please fill in your name, a valid email and a message."; return; }
  const subject = encodeURIComponent(`${f.topic.value}: ${f.name.value}`);
  const body = encodeURIComponent(`${f.message.value}\n\n— ${f.name.value} (${f.email.value})`);
  window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  note.style.color = ""; note.textContent = "Thank you! Your email app should open with your message ready to send.";
  f.reset();
});

/* ---- TouchBot kit registration ----
   Sends the form to the Google Apps Script set in assets/js/kit-config.js.
   The script stores the registration and emails a private download link.   */
(() => {
  const f = $("#kitForm"); if (!f) return;
  const note = $("#kitFormNote"), sel = f.elements.school, other = $("#bk-other-wrap");
  sel.innerHTML = `<option value="">Select your school…</option>
    <optgroup label="Primary">${SCHOOLS.primary.map(s => `<option>${s} Primary</option>`).join("")}</optgroup>
    <optgroup label="Secondary">${SCHOOLS.secondary.map(s => `<option>${s} Secondary</option>`).join("")}</optgroup>
    <option value="other">Another school</option>`;
  sel.addEventListener("change", () => { other.hidden = sel.value !== "other"; });
  const say = (msg, bad) => { note.style.color = bad ? "#a4321f" : ""; note.textContent = msg; };

  f.addEventListener("submit", async e => {
    e.preventDefault();
    const v = n => f.elements[n].value.trim();
    const checks = {
      name: v("name").length > 1,
      email: /^\S+@\S+\.\S+$/.test(v("email")),
      phone: v("phone").replace(/[^\d]/g, "").length >= 9,
      gender: !!v("gender"),
      school: !!v("school") && (v("school") !== "other" || v("otherSchool").length > 1),
    };
    let ok = true;
    Object.entries(checks).forEach(([n, good]) => {
      const el = n === "school" && v("school") === "other" ? f.elements.otherSchool : f.elements[n];
      el.classList.toggle("invalid", !good); if (!good) ok = false;
    });
    if (!ok) return say("Please complete every field: name, a valid email, phone number, gender and school.", true);

    const api = window.KIT_API;
    if (!api) return say(`Downloads open soon. In the meantime, email ${SITE.email} to request the teacher guide.`, true);

    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true; say("Sending…");
    try {
      const payload = {
        name: v("name"), email: v("email"), phone: v("phone"), gender: v("gender"),
        school: v("school") === "other" ? v("otherSchool") : v("school"),
        website: v("website"), // honeypot: real people leave this empty
      };
      const res = await fetch(api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error || "failed");
      f.reset(); other.hidden = true;
      say(`Thank you. We've sent a confirmation link to ${payload.email}. Open it to download the teacher guide (check your spam folder too).`);
    } catch (err) {
      say(err.message && err.message !== "failed" && !/fetch|json/i.test(err.message)
        ? err.message : `Something went wrong. Please try again, or email ${SITE.email}.`, true);
    } finally { btn.disabled = false; }
  });
})();

/* ---- Medical camp lightbox ---- */
const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let lbIndex = 0;
const galleryItems = () => $$("#gallery-grid .g-item");
function showPhoto(i) {
  const items = galleryItems(); if (!items.length) return;
  lbIndex = (i + items.length) % items.length;
  const it = items[lbIndex], img = it.querySelector("img");
  lbImg.src = img.src; lbImg.alt = img.alt; lbCap.textContent = it.dataset.caption || "";
}
$("#gallery-grid").addEventListener("click", e => {
  const it = e.target.closest(".g-item"); if (!it) return;
  showPhoto(galleryItems().indexOf(it)); lb.showModal();
});
$("#lbPrev").addEventListener("click", () => showPhoto(lbIndex - 1));
$("#lbNext").addEventListener("click", () => showPhoto(lbIndex + 1));
$("#lbClose").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
  if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
});

drawIcons();
$("#year").textContent = new Date().getFullYear();