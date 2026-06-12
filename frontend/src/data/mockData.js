export const KPI_STATS = [
    { label: 'Projects Completed', value: 248, suffix: '+', desc: 'Across infrastructure verticals' },
    { label: 'Districts Served', value: 38, suffix: '', desc: 'Pan-Bihar operational reach' },
    { label: 'Government Partnerships', value: 64, suffix: '+', desc: 'Active public-sector engagements' },
    { label: 'Years of Experience', value: 22, suffix: '', desc: 'Continuous execution record' },
    { label: 'Infrastructure Delivered', value: 1840, suffix: ' Cr', desc: 'Total contract value (INR)' },
];

export const SERVICES = [
    {
        id: 'civil',
        title: 'Civil Infrastructure',
        desc: 'Foundation systems, structural concrete works, and large-scale earthworks for public and industrial use.',
        icon: 'Building2',
        capabilities: ['Foundation Engineering', 'RCC Structures', 'Earthworks']
    },
    {
        id: 'roads',
        title: 'Roads & Highways',
        desc: 'NH, SH and rural connectivity corridors — design, build and resurfacing under MoRTH and NHAI specifications.',
        icon: 'Route',
        capabilities: ['Greenfield Highways', 'Bituminous Pavements', 'Rural Roads (PMGSY)']
    },
    {
        id: 'buildings',
        title: 'Government Buildings',
        desc: 'Administrative blocks, judicial complexes, hospitals and schools — built to CPWD and state PWD specifications.',
        icon: 'Landmark',
        capabilities: ['Administrative Blocks', 'Judicial Complexes', 'Public Hospitals']
    },
    {
        id: 'smart-city',
        title: 'Smart City Projects',
        desc: 'Urban mobility, intelligent traffic, command centres and integrated utility corridors for tier-2 and tier-3 cities.',
        icon: 'Network',
        capabilities: ['ICCC Setup', 'Smart Lighting', 'Utility Corridors']
    },
    {
        id: 'industrial',
        title: 'Industrial Construction',
        desc: 'Heavy industrial plants, warehousing parks, cold storage facilities and EPC delivery for manufacturing units.',
        icon: 'Factory',
        capabilities: ['Pre-Engineered Buildings', 'Cold Chain', 'EPC Delivery']
    },
    {
        id: 'water',
        title: 'Water Infrastructure',
        desc: 'Drinking water schemes, sewerage networks, STPs, reservoirs and irrigation channels under Jal Jeevan Mission.',
        icon: 'Droplets',
        capabilities: ['Water Treatment', 'Sewerage Networks', 'Irrigation']
    },
    {
        id: 'public-facilities',
        title: 'Public Facilities',
        desc: 'Bus terminals, sports complexes, market yards and community infrastructure with long-life specifications.',
        icon: 'Users',
        capabilities: ['Transit Hubs', 'Sports Complexes', 'Mandi Yards']
    },
    {
        id: 'pmo',
        title: 'Project Management',
        desc: 'PMC services, third-party inspection, quality audits and supervision consultancy for state and central agencies.',
        icon: 'ClipboardCheck',
        capabilities: ['PMC Services', 'Third-Party QA', 'Independent Engineer']
    },
];

export const FEATURED_PROJECTS = [
    {
        id: 'p1',
        title: 'Patna–Gaya Six-Lane Expressway',
        type: 'Roads & Highways',
        location: 'Bihar',
        year: '2024',
        budget: '₹ 1,240 Cr',
        category: 'roads',
        client: 'Ministry of Road Transport & Highways',
        scope: 'Greenfield 168 km six-lane access-controlled expressway with 14 major bridges.',
        image: 'https://images.unsplash.com/photo-1571363604084-c652ecf0a106?auto=format&fit=crop&w=1400&q=80'
    },
    {
        id: 'p2',
        title: 'District Administrative Complex',
        type: 'Government Buildings',
        location: 'Muzaffarpur',
        year: '2023',
        budget: '₹ 218 Cr',
        category: 'buildings',
        client: 'Government of Bihar — Building Construction Dept.',
        scope: 'Integrated 9-block administrative complex with GRIHA-4 sustainable design.',
        image: 'https://images.pexels.com/photos/34690264/pexels-photo-34690264.jpeg?auto=compress&cs=tinysrgb&w=1400'
    },
    {
        id: 'p3',
        title: 'Kosi River Cable-Stayed Bridge',
        type: 'Bridges & Structures',
        location: 'Supaul',
        year: '2024',
        budget: '₹ 962 Cr',
        category: 'roads',
        client: 'Bihar State Road Development Corporation',
        scope: '2.4 km cable-stayed bridge across Kosi, designed for 100-year flood return.',
        image: 'https://images.unsplash.com/photo-1529926691761-20fb82067c71?auto=format&fit=crop&w=1400&q=80'
    },
    {
        id: 'p4',
        title: 'Bhagalpur Industrial Cluster — Phase II',
        type: 'Industrial Construction',
        location: 'Bhagalpur',
        year: '2023',
        budget: '₹ 540 Cr',
        category: 'industrial',
        client: 'BIADA',
        scope: 'Plug-and-play industrial park with 312 plots, internal roads and utilities.',
        image: 'https://images.pexels.com/photos/5504388/pexels-photo-5504388.jpeg?auto=compress&cs=tinysrgb&w=1400'
    },
    {
        id: 'p5',
        title: 'Eastern Kosi Canal Modernisation',
        type: 'Water Infrastructure',
        location: 'Saharsa–Madhepura',
        year: '2022',
        budget: '₹ 386 Cr',
        category: 'water',
        client: 'Water Resources Department, Govt. of Bihar',
        scope: 'Canal lining, command-area drainage and SCADA-controlled regulation works.',
        image: 'https://images.unsplash.com/photo-1705747894609-6a7d17a8cfb7?auto=format&fit=crop&w=1400&q=80'
    },
    {
        id: 'p6',
        title: 'Patna Smart City — Integrated Command Centre',
        type: 'Smart City',
        location: 'Patna',
        year: '2023',
        budget: '₹ 174 Cr',
        category: 'public',
        client: 'Patna Smart City Ltd.',
        scope: 'Integrated Command & Control Centre with 920+ city surveillance nodes.',
        image: 'https://images.pexels.com/photos/7104647/pexels-photo-7104647.jpeg?auto=compress&cs=tinysrgb&w=1400'
    },
    {
        id: 'p7',
        title: 'Multi-Specialty District Hospital',
        type: 'Public Facilities',
        location: 'Darbhanga',
        year: '2024',
        budget: '₹ 312 Cr',
        category: 'buildings',
        client: 'Bihar Medical Services & Infra. Corp.',
        scope: '500-bed multi-specialty hospital with modular OTs and ICU clusters.',
        image: 'https://images.unsplash.com/photo-1622115469132-124ec9f88fca?auto=format&fit=crop&w=1400&q=80'
    },
    {
        id: 'p8',
        title: 'Rural Water Supply — Champaran',
        type: 'Water Infrastructure',
        location: 'East & West Champaran',
        year: '2022',
        budget: '₹ 268 Cr',
        category: 'water',
        client: 'Public Health Engineering Dept.',
        scope: 'Piped water supply to 184 villages under Jal Jeevan Mission.',
        image: 'https://images.unsplash.com/photo-1529792083865-d23889753466?auto=format&fit=crop&w=1400&q=80'
    },
];

export const PROCESS_STEPS = [
    { id: '01', title: 'Planning', desc: 'Feasibility studies, DPR review, stakeholder mapping and risk assessment grounded in field reconnaissance.' },
    { id: '02', title: 'Engineering', desc: 'Design coordination across structural, MEP, geotechnical and environmental disciplines under a unified BIM workflow.' },
    { id: '03', title: 'Procurement', desc: 'Transparent vendor selection, ISO-compliant material specifications and integrated supply-chain logistics.' },
    { id: '04', title: 'Construction', desc: 'Mobilised execution teams, calibrated equipment fleets and zone-wise resource planning for predictable delivery.' },
    { id: '05', title: 'Quality Assurance', desc: 'NABL-accredited lab testing, third-party audits and digital site logs for full traceability.' },
    { id: '06', title: 'Handover', desc: 'Documented closure, asset transition, O&M handbooks and post-handover support windows.' },
];

export const CERTIFICATIONS = [
    { id: 'iso9001', name: 'ISO 9001:2015', issuer: 'Bureau Veritas', category: 'Quality Management', year: '2024' },
    { id: 'iso14001', name: 'ISO 14001:2015', issuer: 'TÜV SÜD', category: 'Environmental Management', year: '2024' },
    { id: 'iso45001', name: 'ISO 45001:2018', issuer: 'DNV', category: 'Occupational Health & Safety', year: '2023' },
    { id: 'cpwd', name: 'CPWD Class-I', issuer: 'Central Public Works Dept.', category: 'Govt. Empanelment', year: '2023' },
    { id: 'morth', name: 'MoRTH Registered', issuer: 'Ministry of Road Transport', category: 'Highway Contractor', year: '2024' },
    { id: 'griha', name: 'GRIHA Council Member', issuer: 'GRIHA Council', category: 'Sustainable Construction', year: '2022' },
    { id: 'nabl', name: 'NABL Accredited Lab', issuer: 'NABL', category: 'Testing & Calibration', year: '2024' },
    { id: 'msme', name: 'MSME Registered', issuer: 'Ministry of MSME', category: 'Enterprise Registration', year: '2021' },
];

export const TESTIMONIALS = [
    {
        id: 't1',
        quote: 'Their execution discipline on the Kosi bridge — including the off-monsoon foundation works — set a benchmark for state-led infrastructure delivery.',
        name: 'Shri R. K. Mishra',
        role: 'Chief Engineer, Bihar State Road Development Corporation',
    },
    {
        id: 't2',
        quote: 'Documentation, quality dossiers and on-site safety culture were consistently above contract requirements. A genuinely dependable execution partner.',
        name: 'Smt. Anjali Verma',
        role: 'Project Director, Bihar Building Construction Department',
    },
    {
        id: 't3',
        quote: 'Across two consecutive irrigation contracts, they delivered ahead of schedule with zero deviation from the technical specifications. Rare in this sector.',
        name: 'Shri P. K. Singh',
        role: 'Superintending Engineer, Water Resources Dept., Govt. of Bihar',
    },
];

export const BIHAR_DIVISIONS = [
    { name: 'Patna', projects: 42, primary: true, x: 50, y: 55 },
    { name: 'Tirhut (Muzaffarpur)', projects: 31, x: 52, y: 38 },
    { name: 'Saran (Chhapra)', projects: 18, x: 38, y: 45 },
    { name: 'Darbhanga', projects: 24, x: 62, y: 32 },
    { name: 'Kosi (Saharsa)', projects: 22, x: 72, y: 38 },
    { name: 'Purnia', projects: 19, x: 82, y: 28 },
    { name: 'Bhagalpur', projects: 27, x: 78, y: 58 },
    { name: 'Munger', projects: 14, x: 68, y: 60 },
    { name: 'Magadh (Gaya)', projects: 33, x: 46, y: 72 },
    { name: 'Shahabad (Ara)', projects: 18, x: 32, y: 62 },
];

export const NEWS_ITEMS = [
    {
        id: 'n1',
        category: 'Tender Win',
        title: 'Diarch Group secures ₹ 412 Cr contract for Bihar Eastern Corridor Phase-III',
        date: 'March 18, 2025',
        excerpt: 'The Ministry of Road Transport & Highways has awarded the next phase of the Eastern Corridor to Diarch Group following a competitive bidding process.',
        image: 'https://images.unsplash.com/photo-1571363604084-c652ecf0a106?auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 'n2',
        category: 'Project Update',
        title: 'Kosi cable-stayed bridge crosses 78% physical progress',
        date: 'February 24, 2025',
        excerpt: 'Pylon erection complete on both banks; deck launching commenced ahead of monsoon. Project remains four weeks ahead of programme.',
        image: 'https://images.unsplash.com/photo-1529926691761-20fb82067c71?auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 'n3',
        category: 'Recognition',
        title: 'Awarded \'Infrastructure Partner of the Year\' at Bihar Builders Summit 2024',
        date: 'December 12, 2024',
        excerpt: 'Recognition received from the Department of Building Construction for exemplary on-time delivery across three flagship projects.',
        image: 'https://images.pexels.com/photos/34690264/pexels-photo-34690264.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
        id: 'n4',
        category: 'Industry Insight',
        title: 'How tier-2 cities in Bihar are shaping the next decade of public infrastructure',
        date: 'November 02, 2024',
        excerpt: 'A perspective piece on capital expenditure patterns, smart-city programmes and the rising demand for integrated execution partners.',
        image: 'https://images.pexels.com/photos/7104647/pexels-photo-7104647.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
        id: 'n5',
        category: 'Tender Win',
        title: 'Diarch awarded multi-village water supply scheme in Champaran',
        date: 'October 09, 2024',
        excerpt: 'A ₹ 268 Cr Jal Jeevan Mission contract for piped water supply across 184 villages of East and West Champaran.',
        image: 'https://images.unsplash.com/photo-1705747894609-6a7d17a8cfb7?auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 'n6',
        category: 'Project Update',
        title: 'Patna ICCC commissioning timeline confirmed for Q1 2025',
        date: 'September 21, 2024',
        excerpt: 'The Integrated Command & Control Centre will be operational ahead of contractual commissioning, with all 920 surveillance nodes integrated.',
        image: 'https://images.pexels.com/photos/7104647/pexels-photo-7104647.jpeg?auto=compress&cs=tinysrgb&w=1200'
    }
];

export const LEADERSHIP = [
    {
        id: 'l1',
        name: 'Anand Pratap Singh',
        role: 'Chairman & Managing Director',
        bio: 'Three decades in public infrastructure execution. Former advisor to Bihar State Infrastructure Development Authority.',
        initials: 'AP'
    },
    {
        id: 'l2',
        name: 'Vikram Choudhary',
        role: 'Executive Director — Operations',
        bio: 'Led delivery of over 90 highway and bridge projects across Bihar, Jharkhand and Uttar Pradesh.',
        initials: 'VC'
    },
    {
        id: 'l3',
        name: 'Dr. Meera Kashyap',
        role: 'Chief Engineer — Design & Quality',
        bio: 'PhD in Structural Engineering, IIT Roorkee. Specialist in long-span bridges and seismic-zone construction.',
        initials: 'MK'
    },
    {
        id: 'l4',
        name: 'Rohit Anand',
        role: 'Director — Government Partnerships',
        bio: 'Tendering, contract management and public-sector liaison across central ministries and Bihar state departments.',
        initials: 'RA'
    },
];

export const FAQS = [
    {
        q: 'What types of government contracts does Diarch Group execute?',
        a: 'We execute civil and infrastructure contracts under central agencies (MoRTH, NHAI, CPWD) and Bihar state departments — covering highways, government buildings, water infrastructure, industrial parks, smart-city projects and public facilities.'
    },
    {
        q: 'What is your geographic operating footprint?',
        a: 'Our primary execution geography is Bihar, with active projects across 38 districts. We also undertake selective engagements in Jharkhand, Uttar Pradesh and West Bengal where they align with our delivery model.'
    },
    {
        q: 'Are you empanelled with central government agencies?',
        a: 'Yes — we are a Class-I CPWD empanelled contractor, registered with MoRTH for highway works, and a member of the GRIHA Council. Full documentation is available in the Certifications section.'
    },
    {
        q: 'How do public agencies initiate a partnership discussion?',
        a: 'Public agencies can reach out via the Government Partnerships page or contact our dedicated partnerships team. We respond to formal inquiries within two working days.'
    },
    {
        q: 'What standards govern your project execution?',
        a: 'All projects follow ISO 9001:2015 (Quality), ISO 14001:2015 (Environment) and ISO 45001:2018 (Safety). Site quality regimes are aligned to MoRTH, IRC and IS codes as applicable.'
    },
    {
        q: 'Can capability statements be downloaded?',
        a: 'Yes. A complete capability statement, sector-wise project briefs and compliance certificates are downloadable from the Government Partnerships page.'
    },
];

export const CORE_VALUES = [
    { title: 'Integrity', desc: 'Transparent bidding, honest reporting and zero tolerance for compromise on contract obligations.' },
    { title: 'Excellence', desc: 'Engineering rigour, calibrated quality systems and a relentless focus on delivery outcomes.' },
    { title: 'Accountability', desc: 'Every project, every milestone, every line item — traceable, documented and owned.' },
    { title: 'Sustainability', desc: 'GRIHA-aligned construction practices, resource efficiency and lifecycle-aware design.' },
    { title: 'Innovation', desc: 'BIM-led design coordination, digital site logs and pre-engineered methods to compress delivery cycles.' },
];
