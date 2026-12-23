INSERT INTO archive (project_id, name, title, team_name, members, sponsor, coach, poster_thumb, video, synopsis, keywords, url_slug, inactive, featured, start_date, end_date, creative, outstanding)
VALUES

    ('1_groweasy', 'GrowEasy Analytics Platform for Small Business Growth ', 'GrowEasy Analytics', 'GrowMasters', 'Miku Hatsune, Cloud Strife, Blaze Thunder-Smith, Tifa Lockhart', 'GrowEasy Inc.', 'John Doe', 'dummy/groweasy_thumb.png', '',
    'GrowEasy Analytics is a project aimed at developing an analytics platform for small businesses. The platform will focus on providing a user-friendly dashboard that allows
    businesses to analyze their market expansion strategies effectively. The project will address challenges such as data integration issues and the need for a limited budget and tight timeline.
    The team will work on creating a prototype of the dashboard, which will include features for market analysis and reporting. The platform will also ensure compliance with data privacy regulations
    and will be designed to handle confidential client data. The project will involve collaboration with GrowEasy Inc. to ensure that the final product meets their needs and expectations.',
    'analytics, business, growth, dashboard', 'groweasy-analytics', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-05-31'),
    0,
    0
    ),

    ('2_smartspark', 'SmartSpark AI-Driven Marketing Campaign Tool', 'SmartSpark Marketing', 'SparkGenix', 'Pixel Blaze, Sonic Speed, Luna García-López, Zack Fair', 'SparkVibe Agency', 'John Doe', 'dummy/smartspark_thumb.png', '',
    'SmartSpark Marketing is an AI-driven marketing campaign tool designed to automate targeted ad campaigns for small businesses. The project will focus on developing a platform that utilizes AI
    to analyze social media trends and optimize ad placements. The team will work on training AI models to ensure accurate predictions and effective campaign management. Challenges include resource
    constraints and the need for a robust AI model. The final deliverables will include a campaign tool prototype and a case study demonstrating its effectiveness. The project will also involve
    collaboration with SparkVibe Agency to ensure that the platform meets industry standards and client expectations.',
    'marketing, AI, automation, social media', 'smartspark-marketing', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-05-31'),
    0,
    0
    ),

    ('3_techtitan', 'TechTitan Scalable CRM System for Startups', 'TechTitan Solutions', 'TitanCoders', 'Mario Jumpman, Neon Nguyễn, Solid Snake, Teto Kasane', 'Tech Titan Corp.', 'David Lee', 'dummy/techtitan_thumb.png', '',
    'TechTitan Solutions is focused on creating a scalable CRM system for tech startups. The project aims to develop a customizable platform that can adapt to the needs of small and medium-sized enterprises (SMEs).
    The team will address challenges related to scalability and user adoption, ensuring that the CRM system is cloud-based and easy to use. Key deliverables will include a prototype of the CRM system
    and a user guide to help businesses implement the solution effectively. The project will involve close collaboration with TechTitan Corp. to ensure that the final product aligns with their business goals and
    technical requirements.',
    'CRM, technology, scalability, startups', 'techtitan-solutions', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('4_pulseflow', 'PulseFlow Automated Campaign Analytics', 'PulseFlow Analytics', 'Team 4', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'SparkVibe Agency', 'John Doe', 'dummy/pulseflow_thumb.png', '',
    'PulseFlow Analytics builds an automated reporting dashboard to track multi-channel digital marketing campaigns in real time. The project streamlines KPI aggregation across paid search and display networks, helping marketing managers optimize ad spend without manual spreadsheet work.',
    'marketing, AI, automation, social media', 'pulseflow-analytics', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('5_echocraft', 'EchoCraft AI Copywriting Assistant', 'EchoCraft Studio', 'Team 5', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'SparkVibe Agency', 'John Doe', 'dummy/echocraft_thumb.png', '',
    'EchoCraft Studio is an AI-driven copywriting tool tailored for agency content teams. It generates brand-consistent social posts, email subject lines, and ad variations while learning from historical engagement metrics to improve click-through performance.',
    'marketing, AI, automation, social media', 'echocraft-studio', '', 1,
    DATE(strftime('%Y', DATE('now', '-6 year')) || '-06-01'),
    DATE(strftime('%Y', DATE('now', '-6 year')) || '-12-31'),
    0,
    0
    ),

    ('6_seismowave', 'SeismoWave Marine Tsunami & Buoy Telemetry', 'SeismoWave Ocean', 'Team 6', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Pelagic Dynamics', 'John Doe', 'dummy/seismowave_thumb.png', '',
    'SeismoWave Ocean aggregates deep-ocean pressure sensor data and seismic wave telemetry to issue early coastal tsunami warnings. The platform filters background tidal noise to highlight verified sea-floor displacement events.',
    'oceanography, disaster response, IoT, climate science', 'seismowave-ocean', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('7_solartrack', 'SolarTrack Heliostat Mirror Array Controller', 'SolarTrack Energy', 'Team 7', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'HeliosGrid Renewables', 'John Doe', 'dummy/solartrack_thumb.png', '',
    'SolarTrack Energy dynamically adjusts mirror angles across concentrated solar power fields based on real-time cloud cover and sun elevation. By maximizing thermal receiver focus, the system optimizes megawatt output throughout the day.',
    'renewable energy, cleantech, automation, engineering', 'solartrack-energy', '', 1,
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-12-31'),
    0,
    0
    ),

    ('8_mentormatch', 'MentorMatch STEM Apprenticeship & Lab Portal', 'MentorMatch Edu', 'Team 8', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Northstar Academic Press', 'John Doe', 'dummy/mentormatch_thumb.png', '',
    'MentorMatch Edu pairs high school and undergraduate students with university research labs and engineering mentors based on coursework and technical interests. The platform includes safety onboarding, milestone tracking, and project portfolio summaries.',
    'edtech, STEM education, workforce development, higher education', 'mentormatch-edu', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('9_medicare', 'MediCare Connect Patient Triage Portal', 'MediCare Connect', 'Team 9', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Aegis Health Systems', 'John Doe', 'dummy/medicare_thumb.png', '',
    'MediCare Connect provides a unified telehealth portal for symptom intake, appointment scheduling, and electronic health record syncing. It features automated nurse routing and prioritizes urgent patient consultations based on clinical triage protocols.',
    'healthcare, telehealth, AI, patient care', 'medicare-connect', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('10_finguard', 'FinGuard Real-Time Fraud Detection Engine', 'FinGuard AI', 'Team 10', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Meridian Bancorp', 'John Doe', 'dummy/finguard_thumb.png', '',
    'FinGuard AI monitors high-velocity payment transactions across banking APIs to detect anomalous spending patterns. Flagged transfers trigger instant biometric step-up verification to prevent account takeover.',
    'fintech, cybersecurity, banking, machine learning', 'finguard-ai', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('11_agrosense', 'AgroSense Precision Irrigation & Soil Monitor', 'AgroSense Pro', 'Team 11', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Verdant Valley Growers', 'John Doe', 'dummy/agrosense_thumb.png', '',
    'AgroSense Pro aggregates telemetry from IoT field moisture sensors and hyper-local weather forecasts. Agronomists use its automated valve schedules to reduce water waste and optimize crop yields across large acreage.',
    'agtech, IoT, sustainability, agriculture', 'agrosense-pro', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('12_cargoroute', 'CargoRoute Fleet & Cold-Chain Tracker', 'CargoRoute Logistics', 'Team 12', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Boreal Freight Lines', 'John Doe', 'dummy/cargoroute_thumb.png', '',
    'CargoRoute Logistics monitors refrigerated freight containers in real time to prevent pharmaceutical and perishable spoilage. It optimizes multi-stop delivery routes and alerts dispatchers to temperature excursions.',
    'logistics, supply chain, IoT, fleet management', 'cargoroute-logistics', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('13_skillpath', 'SkillPath Adaptive Coding Curriculum Platform', 'SkillPath Learn', 'Team 13', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Cortex EdTech Labs', 'John Doe', 'dummy/skillpath_thumb.png', '',
    'SkillPath Learn dynamically adjusts software engineering labs and quiz difficulty based on student debugging patterns. Instructors use cohort mastery heatmaps to identify struggling learners early.',
    'edtech, e-learning, AI, developer tools', 'skillpath-learn', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('14_gridvolt', 'GridVolt Smart Microgrid Load Balancer', 'GridVolt Energy', 'Team 14', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Cascade Power & Light', 'John Doe', 'dummy/gridvolt_thumb.png', '',
    'GridVolt Energy balances commercial rooftop solar generation with battery storage and EV charging stations. The platform automatically shifts peak loads to minimize utility demand charges.',
    'cleantech, renewable energy, smart grid, sustainability', 'gridvolt-energy', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('15_lexclause', 'LexClause Automated Contract Review Assistant', 'LexClause Legal', 'Team 15', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Vanguardia Legal Group', 'John Doe', 'dummy/lexclause_thumb.png', '',
    'LexClause Legal scans vendor agreements and NDAs against corporate playbook standards to highlight non-compliant liability clauses. Legal teams receive redline suggestions and risk scores within seconds.',
    'legaltech, compliance, NLP, enterprise software', 'lexclause-legal', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('16_vaultzero', 'VaultZero Cloud Secrets & IAM Auditor', 'VaultZero Security', 'Team 16', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Bastion Cloud Defense', 'John Doe', 'dummy/vaultzero_thumb.png', '',
    'VaultZero Security continuously scans CI/CD repositories and cloud IAM roles for exposed API keys and over-privileged permissions. DevSecOps teams can enforce automated key rotation policies across multi-cloud environments.',
    'cybersecurity, DevSecOps, cloud infrastructure, compliance', 'vaultzero-security', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('17_proptwin', 'PropTwin 3D Commercial Real Estate Planner', 'PropTwin Space', 'Team 17', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Keystone Urban Realty', 'John Doe', 'dummy/proptwin_thumb.png', '',
    'PropTwin Space converts architectural CAD floorplans into interactive 3D walkthroughs with automated workstation capacity modeling, helping commercial brokers close office lease negotiations faster.',
    'proptech, real estate, 3D visualization, architecture', 'proptwin-space', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('18_quakewatch', 'QuakeWatch Structural Health Telemetry System', 'QuakeWatch Alerts', 'Team 18', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Granite Peak Engineering', 'John Doe', 'dummy/quakewatch_thumb.png', '',
    'QuakeWatch Alerts monitors bridge and high-rise accelerometer arrays to detect micro-fractures and abnormal structural resonance, dispatching immediate inspection alerts to civil engineering teams.',
    'civil engineering, IoT, infrastructure, safety', 'quakewatch-alerts', '', 1,
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-12-31'),
    0,
    1
    ),

    ('19_aerosim', 'AeroSim Drone Flight Path & Airspace Planner', 'AeroSim Studio', 'Team 19', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Stratos Autonomous', 'John Doe', 'dummy/aerosim_thumb.png', '',
    'AeroSim Studio simulates autonomous UAV inspection trajectories around wind turbines and power lines. Operators can verify battery endurance, obstacle clearance, and FAA airspace restrictions prior to launch.',
    'aerospace, robotics, drones, simulation', 'aerosim-studio', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('20_signbridge', 'SignBridge Real-Time ASL Gesture Translator', 'SignBridge Access', 'Team 20', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'ClearVoice Inclusion', 'John Doe', 'dummy/signbridge_thumb.png', '',
    'SignBridge Access uses webcam computer vision to translate American Sign Language into live captions and synthesized speech during video conferences, improving workplace accessibility for deaf and hard-of-hearing teams.',
    'accessibility, computer vision, AI, assistive tech', 'signbridge-access', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('21_roboarm', 'RoboArm Predictive Factory Maintenance Hub', 'RoboArm Ops', 'Team 21', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Titan Heavy Automation', 'John Doe', 'dummy/roboarm_thumb.png', '',
    'RoboArm Ops analyzes servo motor vibration and thermal telemetry on automotive assembly lines to predict bearing wear before unscheduled downtime halts production.',
    'manufacturing, Industry 4.0, predictive maintenance, robotics', 'roboarm-ops', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('22_biobank', 'BioBank Cryo-Sample Inventory & Chain Tracker', 'BioBank LIMS', 'Team 22', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'HelixCore Diagnostics', 'John Doe', 'dummy/biobank_thumb.png', '',
    'BioBank LIMS tracks clinical trial tissue samples across ultra-low-temperature freezers with barcode audit trails, consent expiration alerts, and automated regulatory compliance logs.',
    'biotech, healthcare, lab management, compliance', 'biobank-lims', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('23_questforge', 'QuestForge Procedural RPG Dialogue Engine', 'QuestForge Studio', 'Team 23', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Obsidian Pixel Interactive', 'John Doe', 'dummy/questforge_thumb.png', '',
    'QuestForge Studio enables indie game developers to build branching NPC conversations that dynamically adapt to player reputation, inventory state, and world lore constraints.',
    'gaming, game development, AI, interactive narrative', 'questforge-studio', '', 1,
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-12-31'),
    0,
    0
    ),

    ('24_grantpulse', 'GrantPulse Academic Research Funding Matcher', 'GrantPulse Scholars', 'Team 24', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Athenaeum Research Trust', 'John Doe', 'dummy/grantpulse_thumb.png', '',
    'GrantPulse Scholars matches university principal investigators with federal and foundation grant opportunities based on publication abstracts, generating compliance checklists and budget templates.',
    'research, higher education, NLP, funding', 'grantpulse-scholars', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('25_hydroguard', 'HydroGuard Municipal Water Leak Detector', 'HydroGuard Civic', 'Team 25', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Aqueduct Metro Utilities', 'John Doe', 'dummy/hydroguard_thumb.png', '',
    'HydroGuard Civic analyzes acoustic pipeline sensors and smart meter flow differentials to pinpoint underground municipal water main leaks before roadway sinkholes develop.',
    'smart city, civic tech, water conservation, IoT', 'hydroguard-civic', '', 1,
    DATE(strftime('%Y', DATE('now', '-6 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-6 year')) || '-12-31'),
    0,
    0
    ),

    ('26_ecoledger', 'EcoLedger Scope 3 Carbon Footprint Tracker', 'EcoLedger ESG', 'Team 26', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'TerraMetrics Sustainability', 'John Doe', 'dummy/ecoledger_thumb.png', '',
    'EcoLedger ESG automates supplier emissions data collection and calculates auditable Scope 3 carbon accounting reports aligned with international sustainability disclosure frameworks.',
    'sustainability, ESG, climate tech, enterprise reporting', 'ecoledger-esg', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('27_pcbcheck', 'PCBCheck Automated Circuit Board Defect Vision', 'PCBCheck Vision', 'Team 27', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'SiliconForge Foundry', 'John Doe', 'dummy/pcbcheck_thumb.png', '',
    'PCBCheck Vision inspects high-speed surface-mount assembly lines using optical cameras to flag solder bridges, tombstoning, and misaligned micro-components in real time.',
    'hardware, computer vision, electronics, quality assurance', 'pcbcheck-vision', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-05-31'),
    0,
    0
    ),

    ('28_shiftsync', 'ShiftSync Hospital Nurse Roster Optimizer', 'ShiftSync Health', 'Team 28', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'St. Jude Regional Medical', 'John Doe', 'dummy/shiftsync_thumb.png', '',
    'ShiftSync Health generates fatigue-aware clinical shift schedules across hospital wards, balancing nurse-to-patient acuity ratios, specialty certifications, and time-off preferences.',
    'healthcare, workforce management, optimization, scheduling', 'shiftsync-health', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-06-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-08-31'),
    0,
    0
    ),

    ('29_creditflow', 'CreditFlow SME Cash-Flow & Invoice Underwriter', 'CreditFlow Finance', 'Team 29', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Harborstone Capital', 'John Doe', 'dummy/creditflow_thumb.png', '',
    'CreditFlow Finance connects to small business accounting ledgers to forecast 90-day working capital gaps and underwrite instant revolving credit lines without manual paperwork.',
    'fintech, lending, risk modeling, small business', 'creditflow-finance', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('30_radiodispatch', 'RadioDispatch Emergency Call Transcription AI', 'RadioDispatch Gov', 'Team 30', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Sentinel Civic Systems', 'John Doe', 'dummy/radiodispatch_thumb.png', '',
    'RadioDispatch Gov transcribes noisy emergency 911 and first-responder radio channels in real time, automatically extracting street addresses, hazard codes, and unit statuses onto dispatcher maps.',
    'public safety, speech recognition, civic tech, emergency response', 'radiodispatch-gov', '', 1,
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-12-31'),
    0,
    1
    ),

    ('31_trailmate', 'TrailMate Offline Wilderness Topo & SOS App', 'TrailMate Outdoor', 'Team 31', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Timberline Gear Co.', 'John Doe', 'dummy/trailmate_thumb.png', '',
    'TrailMate Outdoor provides vector topographic maps, avalanche slope-angle shading, and satellite beacon check-ins for backcountry hikers operating without cellular coverage.',
    'outdoor recreation, navigation, mobile app, safety', 'trailmate-outdoor', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('32_phishnet', 'PhishNet Employee Security Simulation Trainer', 'PhishNet Defense', 'Team 32', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Ironclad Cyber Group', 'John Doe', 'dummy/phishnet_thumb.png', '',
    'PhishNet Defense runs adaptive social-engineering drills across corporate email and chat tools, delivering bite-sized interactive remediation modules whenever employees click simulated lures.',
    'cybersecurity, security awareness, enterprise training, SaaS', 'phishnet-defense', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('33_pantrychef', 'PantryChef Smart Fridge Expiration & Recipe App', 'PantryChef Home', 'Team 33', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Hearthstone Appliances', 'John Doe', 'dummy/pantrychef_thumb.png', '',
    'PantryChef Home scans grocery receipts to track household ingredient freshness and suggests step-by-step weeknight recipes that use up perishable items before they spoil.',
    'consumer app, food waste, sustainability, smart kitchen', 'pantrychef-home', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-06-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-08-31'),
    0,
    0
    ),

    ('34_actuaryiq', 'ActuaryIQ Climate Risk Property Underwriter', 'ActuaryIQ InsurTech', 'Team 34', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Northwind Mutual Insurance', 'John Doe', 'dummy/actuaryiq_thumb.png', '',
    'ActuaryIQ InsurTech combines parcel-level flood, wildfire, and hail models with roof imagery to price residential property insurance policies and recommend mitigation discounts.',
    'insurtech, climate risk, geospatial, financial modeling', 'actuaryiq-insurtech', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('35_tenantease', 'TenantEase Smart Building Maintenance Portal', 'TenantEase PropTech', 'Team 35', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Crestview Residential', 'John Doe', 'dummy/tenantease_thumb.png', '',
    'TenantEase PropTech centralizes residential apartment repair requests, using photo diagnostics to classify plumbing or HVAC issues and dispatch the right contractor with parts pre-ordered.',
    'proptech, property management, automation, smart building', 'tenantease-proptech', '', 1,
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-12-31'),
    0,
    0
    ),
    ('36_gaitlab', 'GaitLab Physical Therapy Motion Tracker', 'GaitLab Rehab', 'Team 36', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'KineticCare Orthopedics', 'John Doe', 'dummy/gaitlab_thumb.png', '',
    'GaitLab Rehab uses smartphone pose estimation to measure joint range of motion during at-home physical therapy exercises, alerting clinicians when patients compensate with improper form.',
    'healthtech, physical therapy, computer vision, rehabilitation', 'gaitlab-rehab', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('37_docketbrief', 'DocketBrief Court Hearing Transcript Summarizer', 'DocketBrief Legal', 'Team 37', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Sterling & Vance LLP', 'John Doe', 'dummy/docketbrief_thumb.png', '',
    'DocketBrief Legal indexes multi-hour deposition recordings and court transcripts, linking key witness contradictions directly to exhibit citations for litigation teams.',
    'legaltech, transcription, litigation, NLP', 'docketbrief-legal', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('38_shelfsense', 'ShelfSense Retail Store Planogram & Stock AI', 'ShelfSense Retail', 'Team 38', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'MarketSquare Grocers', 'John Doe', 'dummy/shelfsense_thumb.png', '',
    'ShelfSense Retail analyzes aisle camera feeds in supermarkets to detect out-of-stock gaps and misplaced price tags, sending instant restock tasks to store associates.',
    'retail tech, computer vision, inventory management, operations', 'shelfsense-retail', '', 1,
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-12-31'),
    1,
    0
    ),

    ('39_reefscan', 'ReefScan Marine Biodiversity Computer Vision', 'ReefScan Ocean', 'Team 39', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'BlueCurrent Conservation', 'John Doe', 'dummy/reefscan_thumb.png', '',
    'ReefScan Ocean processes underwater ROV video transects to classify coral bleaching stages and count indicator fish species for marine conservation researchers.',
    'conservation, marine biology, computer vision, climate science', 'reefscan-ocean', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('40_freightbid', 'FreightBid Spot-Market Trucking Rate Predictor', 'FreightBid Logistics', 'Team 40', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Overland Transcontinental', 'John Doe', 'dummy/freightbid_thumb.png', '',
    'FreightBid Logistics forecasts regional dry-van and flatbed spot rates using seasonal produce volumes, diesel indices, and lane capacity data to guide supply chain contract tenders.',
    'logistics, supply chain, forecasting, freight', 'freightbid-logistics', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('41_docuspec', 'DocuSpec API Changelog & SDK Generator', 'DocuSpec DevTools', 'Team 41', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'CloudStack Software', 'John Doe', 'dummy/docuspec_thumb.png', '',
    'DocuSpec DevTools parses OpenAPI specifications on every pull request to generate interactive migration guides, breaking-change alerts, and typed client SDK snippets.',
    'developer tools, API documentation, automation, SaaS', 'docuspec-devtools', '', 1,
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-12-31'),
    0,
    0
    ),

    ('42_transitpulse', 'TransitPulse Municipal Bus Route Optimizer', 'TransitPulse Mobility', 'Team 42', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'MetroLink Transit Authority', 'John Doe', 'dummy/transitpulse_thumb.png', '',
    'TransitPulse Mobility models commuter origin-destination demand from anonymized farecard taps to recommend dynamic bus headways and underserved micro-transit zones.',
    'urban mobility, civic tech, public transit, data analytics', 'transitpulse-mobility', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('43_batteryguard', 'BatteryGuard EV Fleet Cell Degradation Monitor', 'BatteryGuard Mobility', 'Team 43', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'VoltDrive Commercial', 'John Doe', 'dummy/batteryguard_thumb.png', '',
    'BatteryGuard Mobility tracks charge-cycle depth and pack thermal gradients across commercial electric delivery vans, recommending optimal fast-charging limits to extend battery lifespan.',
    'electric vehicles, fleet management, clean energy, telemetry', 'batteryguard-mobility', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    1,
    1
    ),

    ('44_medsupply', 'MedSupply Cold-Chain Vaccine Distribution Hub', 'MedSupply Global', 'Team 44', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Apex Biologics Logistics', 'John Doe', 'dummy/medsupply_thumb.png', '',
    'MedSupply Global coordinates last-mile biologic and vaccine shipments to rural clinics, verifying customs clearance, dry-ice replenishment, and cold-box chain-of-custody logs.',
    'healthcare, supply chain, global health, logistics', 'medsupply-global', '', 1,
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-12-31'),
    0,
    0
    ),

    ('45_lecturesync', 'LectureSync Live Classroom Comprehension Tool', 'LectureSync Edu', 'Team 45', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Bellwether University', 'John Doe', 'dummy/lecturesync_thumb.png', '',
    'LectureSync Edu lets university students anonymously flag confusing lecture slides in real time and submit muddy-point questions, helping professors pause and clarify complex concepts.',
    'edtech, higher education, classroom engagement, SaaS', 'lecturesync-edu', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    1,
    0
    ),

    ('46_blueprintbim', 'BlueprintBIM Construction Clash Detector', 'BlueprintBIM Build', 'Team 46', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Ironwood Builders', 'John Doe', 'dummy/blueprintbim_thumb.png', '',
    'BlueprintBIM Build overlays structural, electrical, and HVAC 3D building models to automatically flag ductwork collisions before costly on-site construction rework occurs.',
    'construction tech, BIM, architecture, 3D modeling', 'blueprintbim-build', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-06-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-08-31'),
    0,
    0
    ),

    ('47_trialmatch', 'TrialMatch Oncology Clinical Study Finder', 'TrialMatch Health', 'Team 47', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Novus Oncology Institute', 'John Doe', 'dummy/trialmatch_thumb.png', '',
    'TrialMatch Health parses anonymized patient biomarker profiles and pathology notes to match eligible oncology patients with nearby Phase II and Phase III clinical trials.',
    'healthtech, clinical trials, oncology, NLP', 'trialmatch-health', '', 1,
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-3 year')) || '-12-31'),
    1,
    1
    ),

    ('48_incidentops', 'IncidentOps Cloud Outage Runbook Coordinator', 'IncidentOps SRE', 'Team 48', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'StrataScale Cloud', 'John Doe', 'dummy/incidentops_thumb.png', '',
    'IncidentOps SRE automates war-room Slack channels, service dependency lookups, and status-page updates during production outages, compiling blameless post-mortem timelines automatically.',
    'DevOps, site reliability, incident management, cloud', 'incidentops-sre', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    1,
    0
    ),

    ('49_patentscout', 'PatentScout Prior-Art & IP Landscape Analyzer', 'PatentScout IP', 'Team 49', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Beacon Innovation Partners', 'John Doe', 'dummy/patentscout_thumb.png', '',
    'PatentScout IP searches global patent filings and academic preprints using semantic similarity to help R&D engineers assess freedom-to-operate before filing new utility patents.',
    'intellectual property, R&D, legaltech, semantic search', 'patentscout-ip', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('50_netshield', 'NetShield DDoS & Botnet Traffic Mitigator', 'NetShield Edge', 'Team 50', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'AetherNet Telecom', 'John Doe', 'dummy/netshield_thumb.png', '',
    'NetShield Edge inspects layer-7 HTTP request fingerprints at the network edge to block credential-stuffing bots and volumetric DDoS bursts without adding latency for legitimate users.',
    'cybersecurity, network security, cloud edge, infrastructure', 'netshield-edge', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('51_boardpulse', 'BoardPulse SaaS Metrics & Runway Dashboard', 'BoardPulse Finance', 'Team 51', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Redwood Ventures', 'John Doe', 'dummy/boardpulse_thumb.png', '',
    'BoardPulse Finance consolidates subscription billing, payroll, and cloud spend into automated monthly investor updates tracking net dollar retention, burn multiple, and cash runway.',
    'fintech, SaaS metrics, financial planning, analytics', 'boardpulse-finance', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('52_openlicense', 'OpenLicense Software Dependency Compliance Bot', 'OpenLicense Audit', 'Team 52', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'CodeCraft Governance', 'John Doe', 'dummy/openlicense_thumb.png', '',
    'OpenLicense Audit scans container images and package lockfiles to generate Software Bills of Materials (SBOMs) and flag restrictive copyleft dependencies prior to commercial release.',
    'developer tools, open source, compliance, security', 'openlicense-audit', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    0
    ),

    ('53_gridalert', 'GridAlert Wildfire Smoke & Air Quality Notifier', 'GridAlert Enviro', 'Team 53', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Sierra Air District', 'John Doe', 'dummy/gridalert_thumb.png', '',
    'GridAlert Enviro fuses satellite aerosol optical depth data with neighborhood particulate sensors to send hyper-local SMS air-quality warnings to schools and asthma patients.',
    'climate tech, public health, environmental monitoring, IoT', 'gridalert-enviro', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('54_medscript', 'MedScript Clinical Note & ICD-10 Coding Linter', 'MedScript Health', 'Team 54', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Mercy Care Network', 'John Doe', 'dummy/medscript_thumb.png', '',
    'MedScript Health reviews physician discharge summaries to flag missing clinical specificity and suggest accurate ICD-10 diagnostic codes, reducing insurance claim denials.',
    'healthtech, medical coding, healthcare operations, NLP', 'medscript-health', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('55_thermoscan', 'ThermoScan Roof Insulation & Heat-Loss Mapper', 'ThermoScan Energy', 'Team 55', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'GreenHaven Home Energy', 'John Doe', 'dummy/thermoscan_thumb.png', '',
    'ThermoScan Energy processes aerial infrared imagery to identify residential thermal bridging and HVAC duct leaks, generating prioritized home weatherization rebate estimates.',
    'cleantech, energy efficiency, computer vision, proptech', 'thermoscan-energy', '', 1,
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-06-01'),
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-08-31'),
    0,
    0
    ),

    ('56_royaltysplit', 'RoyaltySplit Music Collaborator Payout Ledger', 'RoyaltySplit Audio', 'Team 56', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Soundstage Records', 'John Doe', 'dummy/royaltysplit_thumb.png', '',
    'RoyaltySplit Audio automates mechanical and streaming royalty splits among songwriters, producers, and session musicians, distributing transparent monthly statements and direct payouts.',
    'music tech, fintech, creator economy, payments', 'royaltysplit-audio', '', 1,
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-4 year')) || '-12-31'),
    0,
    1
    ),

    ('57_memodeck', 'MemoDeck Spaced-Repetition Medical Flashcards', 'MemoDeck Study', 'Team 57', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Caduceus Learning', 'John Doe', 'dummy/memodeck_thumb.png', '',
    'MemoDeck Study schedules clinical pharmacology and anatomy review cards using cognitive forgetting curves, helping medical students retain high-yield board exam concepts.',
    'edtech, medical education, spaced repetition, mobile app', 'memodeck-study', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    1,
    0
    ),

    ('58_vettriage', 'VetTriage Pet Symptom & Tele-Vet Intake Bot', 'VetTriage Care', 'Team 58', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Companion Animal Clinics', 'John Doe', 'dummy/vettriage_thumb.png', '',
    'VetTriage Care guides pet owners through interactive symptom questionnaires and toxin exposure checks, booking same-day video consultations or routing critical cases to emergency animal hospitals.',
    'pet tech, veterinary, telehealth, automation', 'vettriage-care', '', 1,
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-08-01'),
    DATE(strftime('%Y', DATE('now', '-1 year')) || '-12-31'),
    0,
    1
    ),

    ('59_supplygraph', 'SupplyGraph Multi-Tier Vendor Risk Mapper', 'SupplyGraph Ops', 'Team 59', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Pacifica Global Sourcing', 'John Doe', 'dummy/supplygraph_thumb.png', '',
    'SupplyGraph Ops maps tier-2 and tier-3 raw material dependencies across electronics manufacturers to alert procurement teams when port congestion or geopolitical disruptions threaten component supply.',
    'supply chain, risk management, manufacturing, analytics', 'supplygraph-ops', '', 1,
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-2 year')) || '-12-31'),
    0,
    0
    ),

    ('60_threatbrief', 'ThreatBrief Daily Zero-Day Vulnerability Digest', 'ThreatBrief Sec', 'Team 60', 'Pixel Blaze, Sonic Speed, Luna Sparkle, Zack Fair', 'Vigilance Security Labs', 'John Doe', 'dummy/threatbrief_thumb.png', '',
    'ThreatBrief Sec delivers a morning security briefing summarizing newly disclosed CVEs, active ransomware exploits, and prioritized patch advisories matched to an organization''s tech stack.',
    'cybersecurity, threat intelligence, vulnerability management, DevSecOps', 'threatbrief-sec', '', 1,
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-01-01'),
    DATE(strftime('%Y', DATE('now', '-5 year')) || '-12-31'),
    1,
    1
    )
;

UPDATE archive
SET end_date = COALESCE(
    (SELECT sg.end_date
     FROM projects p JOIN semester_group sg ON sg.semester_id = p.semester
     WHERE p.project_id = archive.project_id AND sg.end_date >= archive.start_date),
    DATE(start_date, 'start of year', '+11 months', '+14 days')
)
WHERE NULLIF(TRIM(end_date), '') IS NULL
  AND date(start_date) IS NOT NULL;
