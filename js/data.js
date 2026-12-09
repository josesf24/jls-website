/**
 * Bilingual portfolio data for José Sánchez (English & Spanish).
 * Edit this file to update text, links, skills, experience, education,
 * certifications, and future projects without touching the HTML layout.
 */
window.PORTFOLIO_DATA = {
  en: {
    ui: {
      pageTitle: "José Sánchez | Data Scientist & Data Analyst Portfolio",
      navAbout: "About",
      navSkills: "Skills",
      navProjects: "Projects",
      navExperience: "Experience",
      navEducation: "Education",
      navCertifications: "Certifications",
      navContact: "Contact",
      navMenuTitle: "Navigation",
      heroOpen: "Open to Opportunities",
      heroMode: "Remote",
      heroTagline:
        "Turning raw data into clear insights, machine learning models, and practical solutions for better decisions.",
      heroViewProjects: "View Projects",
      heroDownloadCv: "Download CV",
      snapshotTitle: "Profile Snapshot",
      snapshotActive: "Active 2026",
      snapshotLocationLabel: "Location",
      snapshotLocationValue: "Debrecen, Hungary",
      snapshotWorkLabel: "Work Mode",
      snapshotWorkValue: "Remote",
      snapshotRolesLabel: "Current Roles",
      snapshotRolesValue: "Mercor Intelligence & Trident Trust",
      snapshotEduLabel: "Education",
      snapshotEduValue: "MSc Data Science, University of Debrecen",
      snapshotStackLabel: "Core Stack",
      snapshotStackValue: "Python, SQL, Power BI, SSRS, Models",
      aboutEyebrow: "01 / About",
      aboutTitle: "About Me",
      aboutAside:
        "Data analysis in business paired with data science training at the master's level.",
      skillsEyebrow: "02 / Capabilities",
      skillsTitle: "Technical Skills",
      skillsSubtitle:
        "Tools and methods I use for data analysis, machine learning models, data mining, and visualization.",
      projectsEyebrow: "03 / Portfolio",
      projectsTitle: "Featured Projects",
      projectsIntroHtml:
        'Each project opens in a new tab as a clear article with three reading levels at the top so anyone can follow along. Choose <span class="text-white font-semibold">No Tech Needed</span> if you do not work in technology, <span class="text-white font-semibold">General Tech</span> if you have basic tech knowledge, or <span class="text-white font-semibold">Data Scientists</span> for models, statistics, and code.',
      projectOpenPreview: "Open 3-level layout preview",
      projectPreviewLink: "Preview Structure",
      projectOpenLink: "Open Project",
      projectLevelsBadge: "3 Levels",
      experienceEyebrow: "04 / Career",
      experienceTitle: "Work Experience",
      presentBadge: "Present",
      placeholderBadge: "Placeholder",
      educationEyebrow: "05 / Background",
      educationTitle: "Education",
      certsEyebrow: "06 / Learning",
      certsTitle: "Certifications",
      certsSubtitle:
        "Courses and certificates in data science, data analysis, and cloud tools.",
      certBadgeLabel: "Badge",
      certViewLink: "View Credential",
      contactEyebrow: "06 / Contact",
      contactTitle:
        "Looking for a Data Scientist or Data Analyst? Let's talk.",
      contactSubtitle:
        "Open to remote full-time jobs, contract work, and data projects.",
      contactEmailBtn: "Email me",
      footerRights: "2026 José Sánchez. All Rights Reserved.",
      footerTag: "Data Science & Data Analysis Portfolio",
      projectBackBtn: "All Projects",
      projectReadingLevelLabel: "Choose Your Reading Level",
      level1Num: "Level 1",
      level1Title: "No Tech Needed",
      level1Desc: "For anyone, plain English",
      level2Num: "Level 2",
      level2Title: "General Tech",
      level2Desc: "Basic tech knowledge",
      level3Num: "Level 3",
      level3Title: "Data Scientists",
      level3Desc: "Models, math, and code",
      projectTemplateBadge: "Article Template Preview",
      projectGithubBtn: "View Code on GitHub",
      projectLiveBtn: "Open Live Demo",
      projectMoreEyebrow: "More Projects",
      projectMoreTitle: "Other Project Slots",
      projectContactBtn: "Contact me",
      projectFooterTag: "Project Article View",
    },

    profile: {
      name: "José Sánchez",
      initials: "JS.",
      roleTypingText: "Data Scientist & Data Analyst",
      email: "josesf2400@gmail.com",
      githubUrl: "https://github.com/josesf24",
      linkedinUrl: "https://www.linkedin.com/in/josesf24/",
      cvPath: "",
    },

    aboutParagraphs: [
      "I am originally from Panama and I am currently studying for an MSc in Data Science at the University of Debrecen in Hungary. I combine real experience in data analysis and reporting with strong academic training in data science.",
      "Through my master's studies and work experience, I work with Python, SQL, SSRS, Power BI, Oracle Database, statistics, machine learning models, data mining, and optimization. I enjoy cleaning raw data, finding useful patterns, and turning numbers into clear answers.",
      "I am building a portfolio of practical projects in data science and data analysis. I am open to remote Data Scientist and Data Analyst roles, so feel free to contact me.",
    ],

    skills: [
      {
        category: "Data Analysis & Databases",
        items: [
          "Python",
          "SQL",
          "SQL Server (SSMS)",
          "Oracle Database",
          "Pandas",
          "NumPy",
          "Microsoft Excel",
        ],
      },
      {
        category: "Data Science & Modeling",
        items: [
          "Machine Learning Models",
          "Data Mining",
          "Statistical Data Analysis",
          "Statistics for Data Science",
          "Optimization",
          "Scikit-learn",
        ],
      },
      {
        category: "Reporting & Visualization",
        items: [
          "Power BI",
          "SSRS",
          "Matplotlib",
          "Seaborn",
          "Data Visualization",
          "Dashboards & KPIs",
        ],
      },
      {
        category: "Data Management & Tools",
        items: [
          "Data Cleaning",
          "Data Modeling",
          "Cloud Computing (AWS)",
          "Jupyter Notebook",
          "Git & GitHub",
        ],
      },
    ],

    projectCategories: [
      { id: "all", label: "All" },
      { id: "data-science", label: "Data Science & Models" },
      { id: "analytics", label: "Data Analysis" },
      { id: "bi", label: "Dashboards & BI" },
    ],

    projects: [
      {
        id: "panama-canal-forecaster",
        isPlaceholder: false,
        slotLabel: "Project 01",
        category: "data-science",
        categoryLabel: "Data Science & Models",
        title: "Panama Canal Transit & Bottleneck Forecaster",
        summary:
          "Live automated ML pipeline forecasting 14-day Panama Canal ship traffic and detecting drought-driven bottlenecks using satellite AIS data (IMF PortWatch) and Gatun Lake rainfall (Open-Meteo).",
        image: "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
        liveWidgetId: "panama-canal-live",
        githubUrl:
          "https://github.com/josesf24/jls-website/tree/main/projects/panama-canal-forecaster",
        tags: [
          "Time-Series ML",
          "Live APIs",
          "Anomaly Detection",
          "GitHub Actions",
          "Panama",
        ],
        levels: {
          level1: {
            audience: "Level 1: No Tech Needed",
            readTime: "5 min read",
            intro:
              "Everything you need to understand this project from start to finish in simple, clear English. No technical background is required.",
            blocks: [
              {
                type: "heading",
                text: "1. The Problem and Live Overview",
              },
              {
                type: "paragraph",
                text: "Imagine you want to know how many ships will cross the Panama Canal in the next two weeks, and whether low rainfall is starting to slow down traffic. Instead of studying an old static file, I built an automatic live system that updates itself twice a week and shows the latest outlook right on this page.",
              },
              {
                type: "callout",
                title: "The Panama Canal in One Sentence",
                text: "Unlike the Suez Canal at sea level, the Panama Canal works like a freshwater staircase. Every ship that crosses uses about 200 million liters of fresh water from Gatun Lake to raise and lower the locks. When rainfall stays low for several months, as happened in 2023 and 2024, the lake drops and the Canal must reduce how many ships can cross each day.",
              },
              {
                type: "pipelineDiagram",
                title: "Full Overview: The 5 Stations of Our Automated System",
                steps: [
                  {
                    station: "Station 1",
                    title: "Live Data Feeds",
                    desc: "Satellite ship counts (IMF PortWatch) and Gatun Lake rain (Open-Meteo)",
                    tech: "fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Station 2",
                    title: "Cleaning & Clues",
                    desc: "Removes sensor errors and prepares 7 simple past-only inputs",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Station 3",
                    title: "Forecast & Alerts",
                    desc: "14-day ship forecast, expected range, and 14-day average alert status",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Station 4",
                    title: "GitHub Schedule",
                    desc: "Runs automatically on GitHub every Wed and Sun for $0/month",
                    tech: "GitHub Actions",
                    accent: "amber",
                  },
                  {
                    station: "Station 5",
                    title: "Live Web Chart",
                    desc: "Reads the fresh data file and draws today's chart",
                    tech: "Chart.js + data.js",
                    accent: "teal",
                  },
                ],
                caption:
                  "Each station passes its result to the next one automatically, so the live chart at the top of this page stays fresh with zero manual work.",
              },
              {
                type: "heading",
                text: "2. Data Collection and Sources",
              },
              {
                type: "paragraph",
                text: 'All the numbers in this project come from two free public data sources: satellite ship counts from the International Monetary Fund (<a href="https://portwatch.imf.org/" target="_blank" rel="noopener noreferrer">IMF PortWatch</a>) and daily weather over Gatun Lake (<a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>). Everything is organized cleanly inside one GitHub folder so anyone can follow each step (you can inspect the project file guide in Section 7 below).',
              },
              {
                type: "heading",
                text: "3. Data Cleaning and Quality Checks",
              },
              {
                type: "paragraph",
                text: "Real live data is never perfect. Before making any forecasts, we checked almost eight years of daily records (2,897 days) and found 9 impossible satellite error days showing between 65 and 126 ships in a single day. Because the Canal's locks can only handle around 43 ships per day, catching and fixing those 9 errors first was necessary to get trustworthy results.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figure 1: Raw daily satellite counts compared to the Canal's physical limit. Nine impossible error spikes (red dots) stood out right away and were cleaned before modeling.",
              },
              {
                type: "heading",
                text: "4. Key Patterns Found in the Data",
              },
              {
                type: "paragraph",
                text: "Exploring eight years of daily traffic showed two clear real-world lessons. First, dry weather takes months to affect the Canal because Gatun Lake holds a large amount of water. In 2023, 9-month rainfall dropped well below normal, and months later daily traffic fell over 40%, from around 32 ships per day down to 19 in January 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figure 2: Daily Panama Canal ship crossings (top) compared with 9-month total rainfall over Gatun Lake (bottom). Low rainfall in 2023 led directly to the early 2024 traffic drop.",
              },
              {
                type: "paragraph",
                text: "Second, not every ship type felt the drought in the same way. When crossing slots became limited in early 2024, container ships carrying store products paid extra for priority reservations and barely slowed down (-11.0%). Meanwhile, ships carrying grain, coal, and fertilizer lost 72.0% of their daily crossings and had to take much longer sea routes.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02b_vessel_counts.png",
                caption:
                  "Figure 3: Average daily crossings by ship type before the drought (2022), during the drought peak (Jan to Apr 2024), and during recovery (2025 to 2026).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figure 4: Priority Slot Effect showing the percentage drop for each ship type during Jan to Apr 2024 compared to a normal year (2022).",
              },
              {
                type: "heading",
                text: "5. Forecasting Models and Bottleneck Alerts",
              },
              {
                type: "paragraph",
                text: "To predict the next 14 days, we trained simple forecasting models on 2019 to 2023 data and tested them on unseen 2024 to 2026 years using only 7 clear inputs: recent ship counts, Gatun Lake rain, and the calendar. Plain Linear Regression beat the 7-day average, Decision Tree, and Random Forest, staying within an average error of 2.4 ships per day while its simple expected range caught 82.1% of real days.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 5: Unseen test results from Jan to Aug 2024 showing how closely Linear Regression and its expected range followed both the drought low and the recovery.",
              },
              {
                type: "paragraph",
                text: "Alongside the forecast, a simple alert rule compares the 14-day average of ship crossings (not a single slow day) against healthy pre-drought years (~32.1 ships per day). When the 14-day average drops to 28.1 ships/day or less, the Canal is marked Below Average; when it drops to 25.4 ships/day or less, it triggers a Bottleneck Alert. Without anyone entering drought dates manually, this rule caught 92% of the 2023 to 2024 crisis with zero false red alerts in 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: 14-day average ship crossings from 2019 to 2026 compared against normal traffic (32.1 ships/day). Alerts trigger only on the 14-day average (Below Average <= 28.1 in orange, Bottleneck Alert <= 25.4 in red).",
              },
              {
                type: "heading",
                text: "6. Automatic Updates on the Web",
              },
              {
                type: "paragraph",
                text: "To avoid manual spreadsheet updates, we set up a free cloud schedule in GitHub that runs every Wednesday and Sunday. Each run downloads the newest ship and rain numbers, recalculates the 14-day forecast, and refreshes the live chart at the top of this page automatically.",
              },
              {
                type: "heading",
                text: "7. Project Files on GitHub",
              },
              {
                type: "paragraph",
                text: "If you want to explore how the project is organized behind the scenes, all scripts live inside one folder in the GitHub repository (open it anytime using the GitHub button at the top of this page):",
              },
              {
                type: "table",
                title: "GitHub Repository File Structure (projects/panama-canal-forecaster/)",
                headers: ["File or Folder", "What It Does"],
                rows: [
                  ["<code>.github/workflows/update-panama-canal.yml</code>", "Automatic GitHub Actions schedule that runs the full process every Wednesday and Sunday."],
                  ["<code>src/fetch_data.py</code>", "Downloads live daily ship counts from IMF PortWatch and Gatun Lake rain from Open-Meteo."],
                  ["<code>src/clean_data.py</code>", "Aligns both datasets by date, checks ship totals, and cleans the 9 impossible satellite error days."],
                  ["<code>src/features.py</code>", "Prepares 7 simple past-only inputs (recent ship averages, Gatun Lake rainfall, and calendar)."],
                  ["<code>src/train_evaluate.py</code>", "Trains on 2019 to 2023, tests on 2024 to 2026, calculates 14-day average alerts, and predicts the next 14 days."],
                  ["<code>src/generate_outputs.py</code> &amp; <code>src/run_pipeline.py</code>", "Creates all 6 white-background charts, exports the live JSON file, and runs all steps in one command."],
                ],
              },
              {
                type: "heading",
                text: "8. Summary of the Steps Completed",
              },
              {
                type: "bullets",
                items: [
                  "Connected two free public live feeds (IMF PortWatch satellite ship tracking and Open-Meteo Gatun Lake weather) covering 2019 to 2026.",
                  "Organized the full Python workflow in GitHub and audited 2,897 days of records, cleaning 9 impossible satellite error spikes before modeling.",
                  "Showed how 9-month rainfall drives Canal traffic and how priority slots protected container ships (-11%) while grain and dry bulk fell 72%.",
                  "Trained and tested simple models on unseen 2024 to 2026 data, choosing Linear Regression (2.41 ships/day average error, 82.1% range hit rate) plus a 14-day average alert monitor (92% crisis detection with zero false red alerts in 2025 to 2026).",
                  "Automated the full workflow on GitHub so the live chart updates twice a week at zero hosting cost. All Python scripts are open in the GitHub repository.",
                ],
              },
            ],
          },
        },
      },
      {
        id: "slot-2",
        isPlaceholder: true,
        slotLabel: "Project Slot 02",
        category: "analytics",
        categoryLabel: "Data Analysis",
        title: "Second Project Coming Soon",
        summary:
          "This space is ready for a data analysis project using Python and SQL to clean data, find trends, and answer business questions.",
        tags: ["Data Analysis", "Coming Soon"],
        levels: {
          level1: {
            audience: "Level 1: No Tech Needed",
            readTime: "2 min read",
            intro:
              "Written for anyone with no background in technology. Simple story of the question, the answer, and why it matters.",
            blocks: [
              { type: "heading", text: "Why I worked on this question" },
              {
                type: "paragraph",
                text: "Use this space to introduce the topic in plain words. Explain what people wanted to understand and why looking closely at the numbers helped.",
              },
              {
                type: "figure",
                label: "Figure 01 (Optional)",
                placeholderText:
                  "Place a clean summary chart here that anyone can read in five seconds.",
                caption: "Figure 1: Main result in a simple visual format.",
              },
              { type: "heading", text: "Main conclusions" },
              {
                type: "paragraph",
                text: "Share the top findings and practical recommendations without any technical language.",
              },
            ],
          },
          level2: {
            audience: "Level 2: General Tech",
            readTime: "4 min read",
            intro:
              "Written for readers with general tech knowledge. Explains how SQL and Python were used to clean data and find trends.",
            blocks: [
              { type: "heading", text: "Cleaning and organizing the data" },
              {
                type: "paragraph",
                text: "Describe how you queried tables, combined datasets, and checked totals to make sure the numbers were reliable.",
              },
              {
                type: "figure",
                label: "Figure 01 (Optional)",
                placeholderText: "Add a trend chart or breakdown graphic here.",
                caption:
                  "Figure 1: Key comparisons across time or customer groups.",
              },
              { type: "heading", text: "Key findings from the analysis" },
              {
                type: "bullets",
                items: [
                  "Main trend over time and seasonal changes",
                  "Top segments driving most of the results",
                  "Data-backed suggestions for the team",
                ],
              },
            ],
          },
          level3: {
            audience: "Level 3: Data Scientists",
            readTime: "5 min read",
            intro:
              "Written for data scientists and technical reviewers. Covers SQL logic, statistical checks, and reproducible analysis steps.",
            blocks: [
              { type: "heading", text: "Query design and statistical checks" },
              {
                type: "paragraph",
                text: "Explain how you structured your SQL queries, handled edge cases or outliers, and checked distributions before drawing conclusions.",
              },
              {
                type: "code",
                title: "Example SQL Query",
                language: "SQL",
                code: `WITH monthly_metrics AS (\n  SELECT\n    DATE_TRUNC('month', order_date) AS report_month,\n    region,\n    SUM(revenue) AS total_revenue\n  FROM sales_records\n  GROUP BY 1, 2\n)\nSELECT * FROM monthly_metrics\nORDER BY report_month DESC`,
              },
              {
                type: "paragraph",
                text: "Close with clear notes on data limitations and how the scripts can be reused on fresh data.",
              },
            ],
          },
        },
      },
      {
        id: "slot-3",
        isPlaceholder: true,
        slotLabel: "Project Slot 03",
        category: "bi",
        categoryLabel: "Dashboards & BI",
        title: "Third Project Coming Soon",
        summary:
          "This space is ready for an interactive Power BI dashboard that tracks key metrics and helps teams make clear decisions.",
        tags: ["Power BI", "Dashboards", "Coming Soon"],
        levels: {
          level1: {
            audience: "Level 1: No Tech Needed",
            readTime: "2 min read",
            intro:
              "Written for anyone with no background in technology. Shows how this dashboard saves time and makes daily numbers easy to see.",
            blocks: [
              { type: "heading", text: "Making numbers easy to understand" },
              {
                type: "paragraph",
                text: "Explain what problem existed before the dashboard, such as slow manual spreadsheets, and how one clean screen helps people find answers fast.",
              },
              {
                type: "figure",
                label: "Dashboard Preview (Optional)",
                placeholderText:
                  "Embed your live Power BI dashboard or add a clear screenshot here.",
                caption:
                  "Figure 1: Main dashboard view designed for quick daily check-ins.",
              },
              { type: "heading", text: "How teams use it" },
              {
                type: "paragraph",
                text: "Describe in simple steps how a manager clicks filters to check monthly progress and spot problems early.",
              },
            ],
          },
          level2: {
            audience: "Level 2: General Tech",
            readTime: "4 min read",
            intro:
              "Written for readers with general tech knowledge. Covers KPI choices, dashboard layout, and how data refreshes cleanly.",
            blocks: [
              {
                type: "heading",
                text: "Choosing the right metrics and visuals",
              },
              {
                type: "paragraph",
                text: "Walk through why each chart is on the page, how filters connect across visuals, and how you kept the design clean.",
              },
              {
                type: "figure",
                label: "Figure 01 (Optional)",
                placeholderText:
                  "Add a screenshot showing drill-down pages or filter views.",
                caption:
                  "Figure 1: Detail view built for deeper operational questions.",
              },
              { type: "heading", text: "Data preparation workflow" },
              {
                type: "paragraph",
                text: "Explain how SQL and Power Query prepare the tables before the dashboard updates.",
              },
            ],
          },
          level3: {
            audience: "Level 3: Data Scientists",
            readTime: "5 min read",
            intro:
              "Written for data scientists and BI developers. Covers star schema modeling, DAX measures, SQL views, and performance choices.",
            blocks: [
              { type: "heading", text: "Data model and DAX logic" },
              {
                type: "paragraph",
                text: "Document your fact and dimension tables, date table setup, and why heavy transformations live in SQL views while ratios live in DAX.",
              },
              {
                type: "code",
                title: "Example DAX Measure",
                language: "DAX",
                code: `Revenue Growth % =\nVAR CurrentRev = [Total Revenue]\nVAR PreviousRev =\n    CALCULATE([Total Revenue], DATEADD('Calendar'[Date], -1, MONTH))\nRETURN\n    DIVIDE(CurrentRev - PreviousRev, PreviousRev)`,
              },
              {
                type: "paragraph",
                text: "Add notes on refresh speed, validation against source tables, and possible improvements.",
              },
            ],
          },
        },
      },
    ],

    experience: [
      {
        company: "Mercor Intelligence",
        dates: "Oct 2026 to Present",
        employmentType: "Contract",
        location: "San Francisco, USA (Remote)",
        isCurrent: true,
        isPlaceholder: false,
        roles: [
          {
            title: "Data Scientist Writer",
            description:
              "Working remotely on data science projects and statistical data analysis. Writing clear technical explanations and solving practical data science tasks.",
          },
        ],
      },
      {
        company: "Trident Trust",
        dates: "May 2024 to Present",
        employmentType: "2 yrs 7 mos",
        location: "Hungary & Panama",
        isCurrent: true,
        isPlaceholder: false,
        roles: [
          {
            title: "Data Analyst Consultant",
            dates: "Oct 2025 to Present",
            employmentType: "Contract",
            location: "Hungary (Remote)",
            description:
              "Working remotely as a data analyst consultant to support business reporting, analyze company data, and help teams make clear decisions.",
          },
          {
            title: "Data Analyst Reporting Developer",
            dates: "May 2024 to Oct 2025",
            employmentType: "Full-time",
            location: "Panama City, Panama (On-site)",
            description:
              "Analyzed reports and gathered key data for business teams. Improved the structure and visual clarity of SSRS reports and templates using SQL Server Management Studio (SSMS) to support better decisions.",
          },
        ],
      },
      {
        company: "Tigo Panamá",
        dates: "Sep 2023 to Mar 2024",
        employmentType: "Full-time",
        location: "Panama City, Panama (Hybrid)",
        isCurrent: false,
        isPlaceholder: false,
        roles: [
          {
            title: "Internship in Processes and Data Control",
            description:
              "Focused on financial data management and business process improvement. Built efficient workflows and internal tools using SQL, Oracle Database, JavaScript, and PHP.",
          },
        ],
      },
      {
        company: "CEMCIT-AIP",
        dates: "Dec 2022 to Apr 2023",
        employmentType: "Part-time",
        location: "Panama (Hybrid)",
        isCurrent: false,
        isPlaceholder: false,
        roles: [
          {
            title: "Data and App Developer",
            description:
              "Worked as a programmer and researcher building an app from scratch to improve accessibility for people with visual disabilities. Used MATLAB and signal processing to create practical solutions.",
          },
        ],
      },
    ],

    education: [
      {
        university: "University of Debrecen",
        faculty: "Faculty of Informatics",
        degree: "Master of Data Science",
        dates: "Sep 2025 to Jun 2027",
        isCurrent: true,
        description:
          "Compulsory coursework includes Fundamentals of Machine Learning, Statistics for Data Science, Optimization for Data Science, Data Visualization, Data Modeling, Cloud Computing, Information Security, and Data Ethics. Building practical experience with predictive models, data mining, and statistical data analysis.",
        isPlaceholder: false,
      },
      {
        university: "Universidad Tecnológica de Panamá",
        faculty: "Panama",
        degree: "Bachelor of Engineering (BE), Computer Science",
        dates: "2018 to 2024",
        isCurrent: false,
        description:
          "Completed an engineering degree in Computer Science with a strong base in programming, databases, software development, and problem solving.",
        isPlaceholder: false,
      },
    ],

    certifications: [
      {
        title: "AWS Cloud Practitioner / AWS Academy",
        issuer: "Amazon Web Services",
        badgePath: "",
        credentialUrl: "",
        note: "Update with your exact certificate name, badge image, and link.",
        isPlaceholder: true,
      },
      {
        title: "[Additional Certification (Placeholder)]",
        issuer: "Organization Name",
        badgePath: "",
        credentialUrl: "",
        note: "Add another certificate or remove this card in js/data.js.",
        isPlaceholder: true,
      },
    ],
  },

  es: {
    ui: {
      pageTitle: "José Sánchez | Portafolio de Científico de Datos y Analista de Datos",
      navAbout: "Sobre mí",
      navSkills: "Habilidades",
      navProjects: "Proyectos",
      navExperience: "Experiencia",
      navEducation: "Educación",
      navCertifications: "Certificados",
      navContact: "Contacto",
      navMenuTitle: "Navegación",
      heroOpen: "Abierto a oportunidades",
      heroMode: "Remoto",
      heroTagline:
        "Convierto datos sin procesar en hallazgos claros, modelos de aprendizaje automático y soluciones prácticas para tomar mejores decisiones.",
      heroViewProjects: "Ver proyectos",
      heroDownloadCv: "Descargar CV",
      snapshotTitle: "Resumen del perfil",
      snapshotActive: "Activo 2026",
      snapshotLocationLabel: "Ubicación",
      snapshotLocationValue: "Debrecen, Hungría",
      snapshotWorkLabel: "Modalidad",
      snapshotWorkValue: "Remoto",
      snapshotRolesLabel: "Roles actuales",
      snapshotRolesValue: "Mercor Intelligence y Trident Trust",
      snapshotEduLabel: "Educación",
      snapshotEduValue: "MSc en Ciencia de Datos, University of Debrecen",
      snapshotStackLabel: "Herramientas clave",
      snapshotStackValue: "Python, SQL, Power BI, SSRS, Modelos",
      aboutEyebrow: "01 / Sobre mí",
      aboutTitle: "Sobre mí",
      aboutAside:
        "Análisis de datos aplicado al negocio junto con formación de maestría en ciencia de datos.",
      skillsEyebrow: "02 / Capacidades",
      skillsTitle: "Habilidades técnicas",
      skillsSubtitle:
        "Herramientas y métodos que uso para análisis de datos, modelos de machine learning, minería de datos y visualización.",
      projectsEyebrow: "03 / Portafolio",
      projectsTitle: "Proyectos destacados",
      projectsIntroHtml:
        'Cada proyecto se abre en una pestaña nueva como un artículo claro con tres niveles de lectura arriba para que cualquier persona pueda seguirlo. Elige <span class="text-white font-semibold">Sin nivel técnico</span> si no trabajas en tecnología, <span class="text-white font-semibold">Conocimiento general</span> si tienes bases de tecnología, o <span class="text-white font-semibold">Científicos de datos</span> para ver modelos, estadística y código.',
      projectOpenPreview: "Abrir vista previa de 3 niveles",
      projectPreviewLink: "Ver estructura",
      projectOpenLink: "Abrir proyecto",
      projectLevelsBadge: "3 niveles",
      experienceEyebrow: "04 / Carrera",
      experienceTitle: "Experiencia laboral",
      presentBadge: "Actual",
      placeholderBadge: "Ejemplo",
      educationEyebrow: "05 / Formación",
      educationTitle: "Educación",
      certsEyebrow: "06 / Aprendizaje",
      certsTitle: "Certificaciones",
      certsSubtitle:
        "Cursos y certificaciones en ciencia de datos, análisis de datos y herramientas en la nube.",
      certBadgeLabel: "Insignia",
      certViewLink: "Ver credencial",
      contactEyebrow: "06 / Contacto",
      contactTitle:
        "¿Buscas un Científico de Datos o Analista de Datos? Hablemos.",
      contactSubtitle:
        "Disponible para puestos remotos de tiempo completo, contratos y proyectos de datos.",
      contactEmailBtn: "Enviar correo",
      footerRights: "2026 José Sánchez. Todos los derechos reservados.",
      footerTag: "Portafolio de Ciencia de Datos y Análisis de Datos",
      projectBackBtn: "Todos los proyectos",
      projectReadingLevelLabel: "Elige tu nivel de lectura",
      level1Num: "Nivel 1",
      level1Title: "Sin nivel técnico",
      level1Desc: "Para cualquiera, lenguaje simple",
      level2Num: "Nivel 2",
      level2Title: "Conocimiento general",
      level2Desc: "Bases generales de tecnología",
      level3Num: "Nivel 3",
      level3Title: "Científicos de datos",
      level3Desc: "Modelos, matemática y código",
      projectTemplateBadge: "Vista previa de artículo",
      projectGithubBtn: "Ver código en GitHub",
      projectLiveBtn: "Abrir demo en vivo",
      projectMoreEyebrow: "Más proyectos",
      projectMoreTitle: "Otros espacios de proyecto",
      projectContactBtn: "Contáctame",
      projectFooterTag: "Vista de artículo de proyecto",
    },

    profile: {
      name: "José Sánchez",
      initials: "JS.",
      roleTypingText: "Científico de Datos y Analista de Datos",
      email: "josesf2400@gmail.com",
      githubUrl: "https://github.com/josesf24",
      linkedinUrl: "https://www.linkedin.com/in/josesf24/",
      cvPath: "",
    },

    aboutParagraphs: [
      "Soy originario de Panamá y actualmente estudio una Maestría en Ciencia de Datos en la Universidad de Debrecen en Hungría. Combino experiencia real en análisis de datos y reportes con una sólida formación académica en ciencia de datos.",
      "A través de mi maestría y mi experiencia laboral trabajo con Python, SQL, SSRS, Power BI, Oracle Database, estadística, modelos de machine learning, minería de datos y optimización. Disfruto limpiar datos, encontrar patrones útiles y transformar números en respuestas claras.",
      "Estoy construyendo un portafolio de proyectos prácticos en ciencia de datos y análisis de datos. Estoy abierto a oportunidades remotas como Data Scientist y Data Analyst, así que puedes escribirme cuando gustes.",
    ],

    skills: [
      {
        category: "Análisis de Datos y Bases de Datos",
        items: [
          "Python",
          "SQL",
          "SQL Server (SSMS)",
          "Oracle Database",
          "Pandas",
          "NumPy",
          "Microsoft Excel",
        ],
      },
      {
        category: "Ciencia de Datos y Modelado",
        items: [
          "Modelos de Machine Learning",
          "Minería de Datos",
          "Análisis Estadístico de Datos",
          "Estadística para Ciencia de Datos",
          "Optimización",
          "Scikit-learn",
        ],
      },
      {
        category: "Reportes y Visualización",
        items: [
          "Power BI",
          "SSRS",
          "Matplotlib",
          "Seaborn",
          "Visualización de Datos",
          "Dashboards y KPIs",
        ],
      },
      {
        category: "Gestión de Datos y Herramientas",
        items: [
          "Limpieza de Datos",
          "Modelado de Datos",
          "Computación en la Nube (AWS)",
          "Jupyter Notebook",
          "Git y GitHub",
        ],
      },
    ],

    projectCategories: [
      { id: "all", label: "Todos" },
      { id: "data-science", label: "Ciencia de Datos y Modelos" },
      { id: "analytics", label: "Análisis de Datos" },
      { id: "bi", label: "Dashboards y BI" },
    ],

    projects: [
      {
        id: "panama-canal-forecaster",
        isPlaceholder: false,
        slotLabel: "Proyecto 01",
        category: "data-science",
        categoryLabel: "Ciencia de Datos y Modelos",
        title: "Pronosticador de Tránsitos y Cuellos de Botella del Canal de Panamá",
        summary:
          "Pipeline automatizado de Machine Learning que pronostica el tráfico marítimo del Canal de Panamá a 14 días y detecta cuellos de botella por sequía usando datos satelitales AIS (IMF PortWatch) y lluvias del Lago Gatún (Open-Meteo).",
        image: "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
        liveWidgetId: "panama-canal-live",
        githubUrl:
          "https://github.com/josesf24/jls-website/tree/main/projects/panama-canal-forecaster",
        tags: [
          "Series de Tiempo",
          "APIs en Vivo",
          "Detección de Anomalías",
          "GitHub Actions",
          "Panamá",
        ],
        levels: {
          level1: {
            audience: "Nivel 1: Sin nivel técnico",
            readTime: "5 min de lectura",
            intro:
              "Todo lo que necesitas saber sobre este proyecto de principio a fin, en español claro y sin conocimientos técnicos previos.",
            blocks: [
              {
                type: "heading",
                text: "1. El problema y vista en vivo",
              },
              {
                type: "paragraph",
                text: "Imagina que quieres saber cuántos barcos cruzarán el Canal de Panamá en las próximas dos semanas y si la falta de lluvia está empezando a frenar el tráfico. En lugar de estudiar un archivo viejo que nunca cambia, construí un sistema automático en vivo que se actualiza solo dos veces por semana y muestra el panorama más reciente aquí mismo.",
              },
              {
                type: "callout",
                title: "El Canal de Panamá en una frase",
                text: "A diferencia del Canal de Suez (al nivel del mar), el Canal de Panamá funciona como una escalera de agua dulce. Cada barco que cruza usa unos 200 millones de litros de agua del Lago Gatún para subir y bajar las esclusas. Cuando llueve poco durante varios meses seguidos, como pasó en 2023 y 2024, el lago baja y el Canal tiene que reducir cuántos barcos pasan cada día.",
              },
              {
                type: "pipelineDiagram",
                title: "Panorama completo: las 5 estaciones del sistema automático",
                steps: [
                  {
                    station: "Estación 1",
                    title: "Datos en Vivo",
                    desc: "Conteo de barcos por satélite (IMF PortWatch) y lluvia en Gatún (Open-Meteo)",
                    tech: "fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Estación 2",
                    title: "Limpieza y Pistas",
                    desc: "Corrige errores satelitales y prepara 7 pistas simples del pasado",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Estación 3",
                    title: "Pronóstico y Alertas",
                    desc: "Pronóstico a 14 días, rango esperado y alerta por promedio de 14 días",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Estación 4",
                    title: "GitHub Automático",
                    desc: "Programación automática en GitHub miércoles y domingos ($0/mes)",
                    tech: "GitHub Actions",
                    accent: "amber",
                  },
                  {
                    station: "Estación 5",
                    title: "Gráfico Web en Vivo",
                    desc: "Lee los datos frescos y dibuja el gráfico interactivo de hoy",
                    tech: "Chart.js + data.js",
                    accent: "teal",
                  },
                ],
                caption:
                  "Cada estación pasa su resultado a la siguiente de forma automática, manteniendo actualizado el gráfico en vivo al inicio de esta página sin trabajo manual.",
              },
              {
                type: "heading",
                text: "2. Recolección y fuentes de datos",
              },
              {
                type: "paragraph",
                text: 'Todos los números vienen de dos fuentes públicas y gratuitas: conteo de barcos por satélite del Fondo Monetario Internacional (<a href="https://portwatch.imf.org/" target="_blank" rel="noopener noreferrer">IMF PortWatch</a>) y clima diario sobre el Lago Gatún (<a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>). Todo el proyecto está organizado en una sola carpeta en GitHub para que cualquiera pueda seguir cada paso (puedes revisar la guía de archivos en la sección 7 más abajo).',
              },
              {
                type: "heading",
                text: "3. Limpieza y control de calidad de los datos",
              },
              {
                type: "paragraph",
                text: "Los datos reales en vivo nunca llegan perfectos. Antes de hacer pronósticos, revisamos casi ocho años de registros diarios (2,897 días) y encontramos 9 días con errores satelitales imposibles que marcaban entre 65 y 126 barcos en un solo día. Como las esclusas del Canal solo pueden atender hasta unos 43 barcos diarios, detectar y limpiar esos 9 fallos primero fue fundamental.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figura 1 (gráfico en inglés: barcos reportados por día vs. límite físico del Canal): los puntos verdes muestran días normales (15 a 43 barcos), la línea naranja marca el límite físico y los 9 puntos rojos señalan los errores satelitales imposibles limpiados antes de modelar.",
              },
              {
                type: "heading",
                text: "4. Patrones clave encontrados en los datos",
              },
              {
                type: "paragraph",
                text: "Al revisar ocho años de historia surgieron dos aprendizajes claros. Primero, la falta de lluvia tarda meses en golpear al Canal porque el Lago Gatún guarda mucha agua. En 2023 la lluvia acumulada de 9 meses cayó muy por debajo de lo normal y meses después el tráfico cayó más de 40%, pasando de unos 32 barcos por día a solo 19 en enero de 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figura 2 (tráfico diario arriba vs. lluvia acumulada de 9 meses en el Lago Gatún abajo): la línea verde muestra el promedio de barcos por día, la zona rosada señala la sequía 2023 a 2024 y la curva azul inferior muestra cómo la caída de lluvias precedió el mínimo de 19.4 barcos diarios.",
              },
              {
                type: "paragraph",
                text: "Segundo, no todos los tipos de barcos sintieron la sequía igual. Cuando faltaron cupos a inicios de 2024, los barcos de contenedores (productos comerciales) pagaron cupos prioritarios y casi no bajaron (-11.0%). En cambio, los barcos graneleros de granos, carbón y fertilizantes perdieron 72.0% de sus cruces diarios y tuvieron que tomar rutas mucho más largas.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02b_vessel_counts.png",
                caption:
                  "Figura 3 (promedio diario por tipo de barco): barras grises antes de la sequía (2022), rojas en el pico de sequía (ene a abr 2024) y verdes en la recuperación (2025 a 2026) para tanqueros, contenedores, graneleros (Dry Bulk), carga general y portavehículos.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figura 4 (efecto de cupos prioritarios, cambio porcentual ene a abr 2024 vs. 2022): graneleros (-72.0%) y carga general (-54.7%) sufrieron la mayor caída, mientras los contenedores bajaron solo 11.0%.",
              },
              {
                type: "heading",
                text: "5. Modelos de pronóstico y alertas de cuello de botella",
              },
              {
                type: "paragraph",
                text: "Para estimar los próximos 14 días, entrenamos modelos simples con datos de 2019 a 2023 y los probamos con años nuevos de 2024 a 2026 usando solo 7 datos claros: barcos recientes, lluvia en Gatún y calendario. Linear Regression superó al promedio de 7 días, Decision Tree y Random Forest, con un margen promedio de 2.4 barcos al día y un rango esperado simple que acertó en el 82.1% de los días reales.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 5 (prueba en datos nuevos de ene a ago 2024): puntos grises con barcos reales diarios, línea negra con promedio real de 7 días, línea verde punteada con el pronóstico de Linear Regression y franja celeste con el rango esperado (+/- 3.9 barcos).",
              },
              {
                type: "paragraph",
                text: "Junto al pronóstico, una regla simple compara el promedio de los últimos 14 días (y no un solo día bajo suelto) contra años normales antes de la sequía (~32.1 barcos diarios). Si el promedio de 14 días cae a 28.1 barcos/día o menos, marca Bajo el promedio; si cae a 25.4 barcos/día o menos, enciende la Alerta de Cuello de Botella. Sin marcar fechas a mano, detectó el 92% de la crisis 2023 a 2024 con cero falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (promedio de barcos en 14 días entre 2019 y 2026 frente a un año normal): la línea gris marca el promedio normal (32.1 barcos/día) y las alertas se activan solo sobre el promedio de 14 días (Bajo el promedio <= 28.1 en naranja y Alerta de Cuello de Botella <= 25.4 en rojo).",
              },
              {
                type: "heading",
                text: "6. Actualización automática en la web",
              },
              {
                type: "paragraph",
                text: "Para evitar hojas manuales, configuramos una programación automática gratuita en GitHub que corre todo el sistema cada miércoles y domingo. En cada corrida descarga los nuevos datos de barcos y lluvias, recalcula el pronóstico de 14 días y refresca automáticamente el gráfico interactivo al inicio de esta página.",
              },
              {
                type: "heading",
                text: "7. Estructura de archivos en GitHub",
              },
              {
                type: "paragraph",
                text: "Si quieres revisar cómo está organizado el proyecto por dentro, todos los scripts viven en una sola carpeta del repositorio (puedes abrirlo con el botón de GitHub al inicio de la página):",
              },
              {
                type: "table",
                title: "Estructura de archivos en GitHub (projects/panama-canal-forecaster/)",
                headers: ["Archivo o carpeta", "Qué hace"],
                rows: [
                  ["<code>.github/workflows/update-panama-canal.yml</code>", "Programación automática en GitHub Actions que ejecuta todo el flujo cada miércoles y domingo."],
                  ["<code>src/fetch_data.py</code>", "Descarga en vivo los conteos diarios de barcos desde IMF PortWatch y la lluvia en Gatún desde Open-Meteo."],
                  ["<code>src/clean_data.py</code>", "Une ambas tablas por fecha, verifica sumas y limpia los 9 días con errores satelitales imposibles."],
                  ["<code>src/features.py</code>", "Prepara 7 variables simples usando solo datos pasados (promedios de barcos, lluvia en Gatún y calendario)."],
                  ["<code>src/train_evaluate.py</code>", "Entrena con 2019 a 2023, prueba en 2024 a 2026, calcula las alertas sobre el promedio de 14 días y pronostica los próximos 14 días."],
                  ["<code>src/generate_outputs.py</code> &nbsp;y&nbsp; <code>src/run_pipeline.py</code>", "Genera los 6 gráficos con fondo blanco, exporta el JSON en vivo y corre todo el proceso en un solo comando."],
                ],
              },
              {
                type: "heading",
                text: "8. Resumen de los pasos efectuados",
              },
              {
                type: "bullets",
                items: [
                  "Conectamos dos fuentes públicas gratuitas en vivo (satélites de barcos en IMF PortWatch y clima del Lago Gatún en Open-Meteo) de 2019 a 2026.",
                  "Organizamos todo el flujo en Python en GitHub, revisamos 2,897 días de datos y limpiamos 9 errores satelitales imposibles antes de entrenar modelos.",
                  "Comprobamos cómo la lluvia de 9 meses mueve el tráfico y cómo los cupos prioritarios protegieron a los contenedores (-11%) mientras los graneleros cayeron 72%.",
                  "Entrenamos y probamos modelos simples en datos nuevos de 2024 a 2026, eligiendo Linear Regression (2.41 barcos/día de error promedio y 82.1% de acierto en su rango) junto con alertas sobre el promedio de 14 días (92% de detección de la crisis sin falsas alarmas rojas en 2025 y 2026).",
                  "Automatizamos todo el flujo en GitHub para actualizar la web dos veces por semana a costo cero. Todo el código en Python está abierto en el repositorio de GitHub.",
                ],
              },
            ],
          },
        },
      },
      {
        id: "slot-2",
        isPlaceholder: true,
        slotLabel: "Proyecto 02",
        category: "analytics",
        categoryLabel: "Análisis de Datos",
        title: "Segundo proyecto próximamente",
        summary:
          "Este espacio está listo para un proyecto de análisis de datos usando Python y SQL para limpiar datos, encontrar tendencias y responder preguntas de negocio.",
        tags: ["Análisis de Datos", "Próximamente"],
        levels: {
          level1: {
            audience: "Nivel 1: Sin nivel técnico",
            readTime: "2 min de lectura",
            intro:
              "Escrito para cualquier persona sin experiencia en tecnología. Historia directa de la pregunta, la respuesta y por qué es útil.",
            blocks: [
              { type: "heading", text: "Por qué trabajé en esta pregunta" },
              {
                type: "paragraph",
                text: "Usa este espacio para presentar el tema en palabras simples. Explica qué se quería entender y por qué revisar los números con cuidado ayudó.",
              },
              {
                type: "figure",
                label: "Figura 01 (Opcional)",
                placeholderText:
                  "Coloca aquí un gráfico resumen que cualquiera pueda leer en pocos segundos.",
                caption: "Figura 1: Resultado principal en formato visual simple.",
              },
              { type: "heading", text: "Conclusiones principales" },
              {
                type: "paragraph",
                text: "Comparte los hallazgos más relevantes y recomendaciones prácticas sin lenguaje técnico.",
              },
            ],
          },
          level2: {
            audience: "Nivel 2: Conocimiento general",
            readTime: "4 min de lectura",
            intro:
              "Escrito para lectores con conocimiento general de tecnología. Explica cómo se usaron SQL y Python para limpiar datos y descubrir tendencias.",
            blocks: [
              { type: "heading", text: "Limpieza y organización de datos" },
              {
                type: "paragraph",
                text: "Describe cómo consultaste las tablas, uniste los datos y verificaste totales para asegurar resultados confiables.",
              },
              {
                type: "figure",
                label: "Figura 01 (Opcional)",
                placeholderText:
                  "Agrega aquí un gráfico de tendencias o comparación por segmentos.",
                caption:
                  "Figura 1: Comparaciones clave a lo largo del tiempo o por grupo.",
              },
              { type: "heading", text: "Hallazgos del análisis" },
              {
                type: "bullets",
                items: [
                  "Tendencia principal en el tiempo y cambios por temporada",
                  "Segmentos que explican la mayor parte del resultado",
                  "Sugerencias respaldadas por datos para el equipo",
                ],
              },
            ],
          },
          level3: {
            audience: "Nivel 3: Científicos de datos",
            readTime: "5 min de lectura",
            intro:
              "Escrito para científicos de datos y perfiles técnicos. Cubre la lógica SQL, revisiones estadísticas y pasos reproducibles.",
            blocks: [
              { type: "heading", text: "Diseño de consultas y revisión estadística" },
              {
                type: "paragraph",
                text: "Explica cómo estructuraste tus consultas SQL, cómo trataste valores extremos y cómo revisaste las distribuciones antes de concluir.",
              },
              {
                type: "code",
                title: "Ejemplo de consulta SQL",
                language: "SQL",
                code: `WITH monthly_metrics AS (\n  SELECT\n    DATE_TRUNC('month', order_date) AS report_month,\n    region,\n    SUM(revenue) AS total_revenue\n  FROM sales_records\n  GROUP BY 1, 2\n)\nSELECT * FROM monthly_metrics\nORDER BY report_month DESC`,
              },
              {
                type: "paragraph",
                text: "Cierra con notas claras sobre las limitaciones de los datos y cómo reutilizar los scripts con datos nuevos.",
              },
            ],
          },
        },
      },
      {
        id: "slot-3",
        isPlaceholder: true,
        slotLabel: "Proyecto 03",
        category: "bi",
        categoryLabel: "Dashboards y BI",
        title: "Tercer proyecto próximamente",
        summary:
          "Este espacio está listo para un dashboard interactivo en Power BI que da seguimiento a métricas clave y ayuda a tomar decisiones claras.",
        tags: ["Power BI", "Dashboards", "Próximamente"],
        levels: {
          level1: {
            audience: "Nivel 1: Sin nivel técnico",
            readTime: "2 min de lectura",
            intro:
              "Escrito para cualquier persona sin experiencia en tecnología. Muestra cómo este dashboard ahorra tiempo y facilita ver los números diarios.",
            blocks: [
              { type: "heading", text: "Hacer los números fáciles de entender" },
              {
                type: "paragraph",
                text: "Explica qué problema existía antes del dashboard, como hojas de cálculo manuales lentas, y cómo una pantalla clara ayuda a encontrar respuestas rápido.",
              },
              {
                type: "figure",
                label: "Vista del dashboard (Opcional)",
                placeholderText:
                  "Incrusta aquí tu dashboard de Power BI en vivo o agrega una captura clara.",
                caption:
                  "Figura 1: Vista principal pensada para revisiones rápidas del día a día.",
              },
              { type: "heading", text: "Cómo lo usan los equipos" },
              {
                type: "paragraph",
                text: "Describe en pasos simples cómo un gerente usa filtros para revisar el avance mensual y detectar problemas a tiempo.",
              },
            ],
          },
          level2: {
            audience: "Nivel 2: Conocimiento general",
            readTime: "4 min de lectura",
            intro:
              "Escrito para lectores con conocimiento general de tecnología. Cubre la selección de KPIs, el diseño y la actualización de datos.",
            blocks: [
              { type: "heading", text: "Selección de métricas y visuales" },
              {
                type: "paragraph",
                text: "Explica por qué está cada gráfico en la pantalla, cómo se conectan los filtros entre visuales y cómo mantuviste el diseño limpio.",
              },
              {
                type: "figure",
                label: "Figura 01 (Opcional)",
                placeholderText:
                  "Agrega una captura con vistas de detalle o filtros aplicados.",
                caption:
                  "Figura 1: Vista detallada para preguntas operativas más específicas.",
              },
              { type: "heading", text: "Flujo de preparación de datos" },
              {
                type: "paragraph",
                text: "Explica cómo SQL y Power Query preparan las tablas antes de actualizar el dashboard.",
              },
            ],
          },
          level3: {
            audience: "Nivel 3: Científicos de datos",
            readTime: "5 min de lectura",
            intro:
              "Escrito para científicos de datos y desarrolladores de BI. Cubre el modelo estrella, medidas DAX, vistas SQL y rendimiento.",
            blocks: [
              { type: "heading", text: "Modelo de datos y lógica DAX" },
              {
                type: "paragraph",
                text: "Documenta tus tablas de hechos y dimensiones, la tabla de calendario y por qué las transformaciones pesadas viven en SQL mientras los porcentajes viven en DAX.",
              },
              {
                type: "code",
                title: "Ejemplo de medida DAX",
                language: "DAX",
                code: `Revenue Growth % =\nVAR CurrentRev = [Total Revenue]\nVAR PreviousRev =\n    CALCULATE([Total Revenue], DATEADD('Calendar'[Date], -1, MONTH))\nRETURN\n    DIVIDE(CurrentRev - PreviousRev, PreviousRev)`,
              },
              {
                type: "paragraph",
                text: "Agrega notas sobre velocidad de actualización, validación frente a las tablas fuente y mejoras futuras.",
              },
            ],
          },
        },
      },
    ],

    experience: [
      {
        company: "Mercor Intelligence",
        dates: "Oct 2026 a Presente",
        employmentType: "Contrato",
        location: "San Francisco, EE. UU. (Remoto)",
        isCurrent: true,
        isPlaceholder: false,
        roles: [
          {
            title: "Data Scientist Writer",
            description:
              "Trabajo de forma remota en proyectos de ciencia de datos y análisis estadístico. Redacto explicaciones técnicas claras y resuelvo tareas prácticas de ciencia de datos.",
          },
        ],
      },
      {
        company: "Trident Trust",
        dates: "May 2024 a Presente",
        employmentType: "2 años 7 meses",
        location: "Hungría y Panamá",
        isCurrent: true,
        isPlaceholder: false,
        roles: [
          {
            title: "Data Analyst Consultant",
            dates: "Oct 2025 a Presente",
            employmentType: "Contrato",
            location: "Hungría (Remoto)",
            description:
              "Trabajo remoto como consultor analista de datos apoyando reportes de negocio, analizando datos internos y ayudando a los equipos a tomar decisiones claras.",
          },
          {
            title: "Data Analyst Reporting Developer",
            dates: "May 2024 a Oct 2025",
            employmentType: "Tiempo completo",
            location: "Ciudad de Panamá, Panamá (Presencial)",
            description:
              "Analicé reportes y recopilé información clave para equipos de negocio. Mejoré la estructura y claridad visual de reportes y plantillas en SSRS usando SQL Server Management Studio (SSMS) para apoyar mejores decisiones.",
          },
        ],
      },
      {
        company: "Tigo Panamá",
        dates: "Sep 2023 a Mar 2024",
        employmentType: "Tiempo completo",
        location: "Ciudad de Panamá, Panamá (Híbrido)",
        isCurrent: false,
        isPlaceholder: false,
        roles: [
          {
            title: "Pasantía en Procesos y Control de Datos",
            description:
              "Enfocado en gestión de datos financieros y mejora de procesos de negocio. Construí flujos eficientes y herramientas internas con SQL, Oracle Database, JavaScript y PHP.",
          },
        ],
      },
      {
        company: "CEMCIT-AIP",
        dates: "Dic 2022 a Abr 2023",
        employmentType: "Medio tiempo",
        location: "Panamá (Híbrido)",
        isCurrent: false,
        isPlaceholder: false,
        roles: [
          {
            title: "Desarrollador de Datos y Aplicaciones",
            description:
              "Trabajé como programador e investigador creando desde cero una aplicación para mejorar la accesibilidad de personas con discapacidad visual. Usé MATLAB y procesamiento de señales para crear soluciones prácticas.",
          },
        ],
      },
    ],

    education: [
      {
        university: "University of Debrecen",
        faculty: "Faculty of Informatics",
        degree: "Master of Data Science",
        dates: "Sep 2025 a Jun 2027",
        isCurrent: true,
        description:
          "Las materias obligatorias incluyen Fundamentos de Machine Learning, Estadística para Ciencia de Datos, Optimización para Ciencia de Datos, Visualización de Datos, Modelado de Datos, Computación en la Nube, Seguridad de la Información y Ética de Datos. Desarrollo experiencia práctica en modelos predictivos, minería de datos y análisis estadístico.",
        isPlaceholder: false,
      },
      {
        university: "Universidad Tecnológica de Panamá",
        faculty: "Panamá",
        degree: "Ingeniería en Ciencias de la Computación (BE)",
        dates: "2018 a 2024",
        isCurrent: false,
        description:
          "Completé la carrera de ingeniería en Ciencias de la Computación con una base sólida en programación, bases de datos, desarrollo de software y resolución de problemas.",
        isPlaceholder: false,
      },
    ],

    certifications: [
      {
        title: "AWS Cloud Practitioner / AWS Academy",
        issuer: "Amazon Web Services",
        badgePath: "",
        credentialUrl: "",
        note: "Actualiza con el nombre exacto de tu certificado, imagen y enlace.",
        isPlaceholder: true,
      },
      {
        title: "[Certificación adicional (Ejemplo)]",
        issuer: "Nombre de la organización",
        badgePath: "",
        credentialUrl: "",
        note: "Agrega otro certificado o elimina esta tarjeta en js/data.js.",
        isPlaceholder: true,
      },
    ],
  },
};
