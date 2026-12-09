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
      projectContactBtn: "Contact José",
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
            readTime: "4 min read",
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
                    desc: "14-day ship forecast, expected range, and traffic alert status",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Station 4",
                    title: "Auto Schedule",
                    desc: "Runs on its own every Wed and Sun for $0/month",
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
                text: "2. Data Collection and Project Structure",
              },
              {
                type: "paragraph",
                text: "All the numbers in this project come from two free public data sources: satellite ship counts from the International Monetary Fund (IMF PortWatch) and daily weather over Gatun Lake (Open-Meteo). Everything is organized in one GitHub folder so anyone can inspect the scripts and repeat the exact same steps. You can explore the full code using the GitHub button at the top of this page.",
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
                text: "Alongside the forecast, a simple alert rule compares the 14-day traffic average against normal healthy years (~32 ships per day). Whenever traffic falls far below normal (under 25.4 ships per day), it triggers a Bottleneck Alert. Without anyone entering drought dates manually, it caught 92% of the 2023 to 2024 crisis with zero false red alerts in 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: The 14-day average ship crossings from 2019 to 2026 compared against normal traffic (~32 ships/day), clearly flagging the 2023 to 2024 drought crisis in red.",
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
                text: "7. Summary of the Steps Completed",
              },
              {
                type: "bullets",
                items: [
                  "Connected two free public live feeds (satellite ship tracking and Gatun Lake weather) covering 2019 to 2026.",
                  "Audited 2,897 days of records and cleaned 9 impossible satellite error spikes before modeling.",
                  "Showed how 9-month rainfall drives Canal traffic and how priority slots protected container ships (-11%) while grain and dry bulk fell 72%.",
                  "Trained and tested simple models on unseen 2024 to 2026 data, choosing Linear Regression (2.41 ships/day average error, 82.1% range hit rate) plus a basic-statistics alert monitor (92% crisis detection with zero false red alerts in 2025 to 2026).",
                  "Automated the full workflow on GitHub so the live chart updates twice a week at zero hosting cost. All Python scripts are open in the GitHub repository.",
                ],
              },
            ],
          },
          level2: {
            audience: "Level 2: General Tech",
            readTime: "6 min read",
            intro:
              "The exact same 7 steps with more technical context on APIs, folder architecture, data cleaning checks, modeling workflow, and GitHub Actions automation. All source code is available on GitHub.",
            blocks: [
              {
                type: "heading",
                text: "1. The Problem and Live Overview",
              },
              {
                type: "paragraph",
                text: "Because every Panama Canal crossing depends on fresh water from Gatun Lake, dry seasons directly limit daily ship volume. This project runs a clean, automated Python pipeline that downloads live satellite ship counts and rainfall, checks data quality, forecasts 14 days ahead with an expected range, checks whether traffic is unusually low, and sends the updated results directly to this web page.",
              },
              {
                type: "callout",
                title: "Why This Architecture Works Well",
                text: "The Python pipeline lives inside the same GitHub Pages repository as this website. That removes paid backend servers and cross-origin errors: GitHub Actions runs Python on a schedule, writes one small JSON file and updated charts into the assets folder, and the browser reads them directly.",
              },
              {
                type: "pipelineDiagram",
                title: "System Architecture: 5 Automated Stages",
                steps: [
                  {
                    station: "Stage 1",
                    title: "REST API Ingestion",
                    desc: "Paginated ArcGIS REST (PortWatch) + Open-Meteo archive and 14d forecast",
                    tech: "src/fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Stage 2",
                    title: "Audit & Features",
                    desc: "Calendar checks, AIS error filter, and 7 simple past-only features",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Stage 3",
                    title: "ML & Alert Check",
                    desc: "Train/Test split, Linear Regression forecast, +/- 1.5 SD band, and Z-score alerts",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Stage 4",
                    title: "Scheduled CI Job",
                    desc: "Runs every Wed & Sun at 07:00 UTC and commits fresh files",
                    tech: "GitHub Actions",
                    accent: "amber",
                  },
                  {
                    station: "Stage 5",
                    title: "Static Frontend",
                    desc: "Chart.js reads panama-canal-forecast.json for live KPIs and plots",
                    tech: "project.js + data.js",
                    accent: "teal",
                  },
                ],
                caption:
                  "Every stage is modular and runs in one command via src/run_pipeline.py, feeding the live chart at the top of this page.",
              },
              {
                type: "heading",
                text: "2. Data Collection and Project Structure",
              },
              {
                type: "paragraph",
                text: "Both APIs are public REST endpoints that need no API keys. In src/fetch_data.py (available on GitHub), IMF PortWatch limits how many rows return per request, so the script uses pagination in blocks of 2,000 rows until all 2,897 daily records from January 2019 onward are saved. Open-Meteo is queried for Gatun Lake (9.15N, 79.92W) across both the historical archive and the live 14-day weather forecast.",
              },
              {
                type: "table",
                title: "GitHub Repository File Structure (projects/panama-canal-forecaster/)",
                headers: ["File or Folder", "Role in the Pipeline"],
                rows: [
                  ["<code>.github/workflows/update-panama-canal.yml</code>", "GitHub Actions schedule running twice a week (Wed and Sun at 07:00 UTC)."],
                  ["<code>src/fetch_data.py</code>", "Paginated downloads from IMF PortWatch (chokepoint2) and Open-Meteo weather APIs."],
                  ["<code>src/clean_data.py</code>", "Merges dates, verifies ship totals, and flags 9 impossible AIS error spikes."],
                  ["<code>src/features.py</code>", "Builds 7 simple past-only inputs (recent ship averages, Gatun rain, and calendar)."],
                  ["<code>src/train_evaluate.py</code>", "Runs chronological Train/Test comparison, +/- 1.5 SD range, Z-score alerts, and 14-day forecasts."],
                  ["<code>src/generate_outputs.py</code> &amp; <code>run_pipeline.py</code>", "Creates all 6 white-background charts and exports assets/data/panama-canal-forecast.json."],
                ],
              },
              {
                type: "heading",
                text: "3. Data Cleaning and Quality Checks",
              },
              {
                type: "paragraph",
                text: "Instead of trusting live API responses blindly, src/clean_data.py runs automated validation rules and writes a JSON quality report on every run:",
              },
              {
                type: "bullets",
                items: [
                  "AIS satellite error filter: 9 out of 2,897 days (8 days in Jan to Feb 2020 plus July 13, 2026) reported 65 to 126 ships/day, above the Canal's physical lock limit (real max: 43 ships/day). Flagging them and smoothing a clean column reduced daily standard deviation from 5.32 to 4.15 while keeping the raw numbers for auditing.",
                  "Accounting and completeness checks: 0 missing calendar days and 0 mismatches where cargo ships plus tankers equal total ships across all 2,897 rows.",
                  "Car carrier (Ro-Ro) capacity note: 332 active days with Ro-Ro ships record 0 cargo tons because car carriers are usually counted by number of vehicles rather than weight.",
                ],
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figure 1: Automated quality check flagging the 9 physically impossible AIS satellite error spikes (over 48 ships/day) before feature creation.",
              },
              {
                type: "heading",
                text: "4. Key Patterns Found in the Data",
              },
              {
                type: "paragraph",
                text: "Aligning cleaned ship counts with Gatun Lake's 9-month cumulative rainfall shows that long dry periods drive major traffic slowdowns months later. In 2023, 9-month rainfall fell well below the normal ~1,898 mm average, pushing daily traffic from around 32 ships/day down to 19.4 ships/day in January 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figure 2: Cleaned 30-day average ship crossings (top) compared with Gatun Lake's 9-month total rainfall in mm (bottom).",
              },
              {
                type: "paragraph",
                text: "Segmenting the data by ship class also shows how auctioned priority slots shaped the crisis: container ships held steady from 7.8 to 6.9 ships/day (-11.0%), while grain and dry bulk ships dropped from 7.3 to 2.0 ships/day (-72.0%) and general cargo fell 54.7%.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02b_vessel_counts.png",
                caption:
                  "Figure 3: Average daily ship counts by vessel class across pre-drought (2022), drought peak (Jan to Apr 2024), and recovery (2025 to 2026).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figure 4: Percentage drop per ship class during the Jan to Apr 2024 drought peak compared to 2022.",
              },
              {
                type: "heading",
                text: "5. Forecasting Models and Bottleneck Alerts",
              },
              {
                type: "paragraph",
                text: "Using Scikit-learn in src/train_evaluate.py (open on GitHub), the pipeline builds 7 clear past-only features and splits the data strictly by date (Train: 2019 to 2023, Test: 2024 to 2026). Comparing 4 classic models (7-day moving average, Decision Tree, Random Forest, and Linear Regression), plain Linear Regression wins with 2.41 ships/day average error (2.6% better than the 7-day average and 3.6% better than Random Forest), while its simple +/- 3.9 ships/day error band covers 82.1% of unseen test days.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 5: Unseen 2024 test window (Jan to Aug 2024) showing actual daily crossings, Linear Regression's 7-day forecast trend, and the +/- 3.9 ships/day expected range.",
              },
              {
                type: "paragraph",
                text: "In parallel, a simple statistical monitor compares the 14-day average of ship crossings against the healthy 2019 to 2022 mean (32.1 ships/day) and standard deviation (2.24 ships/day) using a plain Z-score. Traffic below 28.1 ships/day (-1.8 SD) is marked Below Average, and traffic below 25.4 ships/day (-3.0 SD) triggers a Bottleneck Alert. It caught 92.0% of the 2023 to 2024 drought crisis with 0 false red alerts in 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: 14-day average ship traffic (2019 to 2026) plotted against the Normal average (32.1), Below Average line (28.1), and Bottleneck Alert line (25.4).",
              },
              {
                type: "heading",
                text: "6. Automatic Updates on the Web",
              },
              {
                type: "paragraph",
                text: "We configured a GitHub Actions workflow (.github/workflows/update-panama-canal.yml on GitHub) to run every Wednesday and Sunday at 07:00 UTC, right after PortWatch publishes its Tuesday update. On each run, it installs the Python packages, executes src/run_pipeline.py, and commits the refreshed panama-canal-forecast.json file and charts back to GitHub Pages so js/project.js can render the live Chart.js dashboard at the top of this page.",
              },
              {
                type: "heading",
                text: "7. Summary of the Steps Completed",
              },
              {
                type: "bullets",
                items: [
                  "Built modular Python ingestion (src/fetch_data.py) with API pagination for IMF PortWatch and Open-Meteo.",
                  "Automated data validation (src/clean_data.py) catching 9 AIS sensor spikes and verifying 100% accounting consistency across 2,897 days.",
                  "Turned exploratory patterns (9-month rainfall lag and vessel priority shifts) into clean white-background charts and 7 simple past-only features.",
                  "Compared 4 classic models on a chronological Train/Test split and selected Linear Regression (2.41 MAE, 82.1% range hit rate) alongside a Z-score traffic alert monitor.",
                  "Connected GitHub Actions to GitHub Pages and Chart.js for zero-cost automatic updates. Inspect all source scripts in the GitHub repository.",
                ],
              },
            ],
          },
          level3: {
            audience: "Level 3: Data Scientists",
            readTime: "6 min read",
            intro:
              "The same 7-step flow zoomed into the core Data Science decisions: rainfall lag correlation, 7 leak-free features, chronological Train/Test validation across 4 classic models, standard-deviation error bands, and Z-score anomaly thresholds. Full Python scripts are linked on GitHub.",
            blocks: [
              {
                type: "heading",
                text: "1. The Problem and Live Overview",
              },
              {
                type: "paragraph",
                text: "This project intentionally focuses on clean, explainable fundamentals rather than black-box complexity: recursive 14-day daily transit forecasting with Linear Regression, transparent +/- 1.5 SD prediction bands, and a Z-score bottleneck monitor. The full production pipeline runs twice weekly via GitHub Actions and feeds the live Chart.js dashboard at the top of this page.",
              },
              {
                type: "callout",
                title: "Key Modeling Insight",
                text: "Keeping the feature set compact (7 clear, non-redundant inputs) lets plain Linear Regression outperform tree models on unseen 2024 to 2026 data without needing regularization tricks or black-box ensembles, because linear weights handle the 2024 drought trough and recovery smoothly.",
              },
              {
                type: "pipelineDiagram",
                title: "End-to-End Modeling & Deployment Pipeline",
                steps: [
                  {
                    station: "Step 1",
                    title: "Ingest",
                    desc: "2,897 PortWatch days + Open-Meteo archive & 14d forecast",
                    tech: "fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Step 2",
                    title: "Clean & Engineer",
                    desc: "Filter 9 AIS artifacts; build 7 strict shift>=1 features",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Step 3",
                    title: "Train, Test & Alert",
                    desc: "Chronological split (2019 to 2023 vs. 2024 to 2026), +/- 1.5 SD band & Z-score",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Step 4",
                    title: "Automate",
                    desc: "Wed & Sun GitHub Actions CI run committing artifacts",
                    tech: "update-panama-canal.yml",
                    accent: "amber",
                  },
                  {
                    station: "Step 5",
                    title: "Serve",
                    desc: "Static JSON + Chart.js live visualization on GitHub Pages",
                    tech: "project.js",
                    accent: "teal",
                  },
                ],
                caption:
                  "All modeling, validation, and export scripts are short, readable, and open for inspection in the GitHub repository via the top button.",
              },
              {
                type: "heading",
                text: "2. Data Collection and Project Structure",
              },
              {
                type: "paragraph",
                text: "We pull 2,897 continuous daily records (January 1, 2019 to present) from the IMF PortWatch ArcGIS FeatureServer (portid='chokepoint2') containing vessel counts and DWT cargo capacity across five ship classes, joined with Open-Meteo daily precipitation and temperature over Gatun Lake (9.15N, 79.92W). See src/fetch_data.py on GitHub for the exact pagination and date-alignment logic.",
              },
              {
                type: "heading",
                text: "3. Data Cleaning and Quality Checks",
              },
              {
                type: "paragraph",
                text: "In src/clean_data.py (on GitHub), auditing raw daily counts exposed 9 AIS satellite reprocessing spikes reporting 65 to 126 ships/day (8 consecutive days in Jan to Feb 2020 plus July 13, 2026), far above physical lock limits (real max: 43 ships/day). We flag these rows via is_ais_artifact, linearly interpolate n_total_clean strictly to keep rolling averages continuous, and exclude all 9 artifact rows from training and test scoring. Accounting identities (n_cargo + n_tanker == n_total) hold with 0 errors across 2,897 rows, and 332 active Ro-Ro days with 0 recorded DWT are documented transparently.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figure 1: Raw PortWatch daily transits showing the 9 flagged AIS artifact spikes (>48 ships/day) excluded from training and test scoring.",
              },
              {
                type: "heading",
                text: "4. Key Patterns Found in the Data",
              },
              {
                type: "paragraph",
                text: "Simple correlation checks showed why short-term rain is a weak direct predictor: 30-day Gatun rainfall has almost zero correlation with 14-day average transits (r = +0.025). Expanding the rolling sum to 9 months (270 days) raises correlation more than 8 times to r = +0.21, matching Gatun Lake's slow multi-month storage response.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figure 2: Daily cleaned transits (top) vs. 9-month cumulative Gatun Lake rainfall (bottom), showing how the 2023 deficit preceded the Jan 2024 trough (19.4 ships/day).",
              },
              {
                type: "paragraph",
                text: "Vessel-mix analysis during Jan to Apr 2024 vs. 2022 also showed clear operational priorities: container ships dropped only 11.0% (7.8 to 6.9/day) due to paid booking slots, whereas dry bulk fell 72.0% (7.3 to 2.0/day) and general cargo fell 54.7%.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02b_vessel_counts.png",
                caption:
                  "Figure 3: Mean daily transits per vessel class across pre-drought (2022), drought peak (Jan to Apr 2024), and recovery (2025 to 2026).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figure 4: Relative contraction by vessel class during Jan to Apr 2024 vs. 2022 baseline.",
              },
              {
                type: "heading",
                text: "5. Forecasting Models and Bottleneck Alerts",
              },
              {
                type: "paragraph",
                text: "In src/features.py (available on GitHub), we kept feature engineering minimal and leak-free with 7 intuitive columns (every traffic column is shifted by 1 day so today's target is never leaked):",
              },
              {
                type: "table",
                title: "Simple Leak-Free Features (src/features.py, 7 Inputs)",
                headers: ["Feature Group", "Columns", "Purpose"],
                rows: [
                  [
                    "<strong>1. Past Ship Counts (3)</strong>",
                    "<code>ships_yesterday</code>, <code>avg_ships_7d</code>, <code>avg_ships_30d</code>",
                    "Yesterday's crossings plus 7-day and 30-day rolling averages (shifted by 1 day).",
                  ],
                  [
                    "<strong>2. Gatun Lake Rainfall (2)</strong>",
                    "<code>rain_30d_mm</code>, <code>rain_270d_mm</code>",
                    "Short-term (30-day) and long-term (9-month) cumulative rainfall over Gatun Lake.",
                  ],
                  [
                    "<strong>3. Calendar (2)</strong>",
                    "<code>day_of_week</code>, <code>is_dry_season</code>",
                    "Day of week (0 to 6) and a binary flag for Panama's dry season (January to April).",
                  ],
                ],
              },
              {
                type: "paragraph",
                text: "To avoid time-series leakage, we used a single chronological Train / Test split (never shuffling dates): Train on 2019 to 2023 (1,699 clean days) and Test on unseen 2024 to 2026 data (1,070 days covering the drought low and recovery). We compared 4 classic models. Random Forest improves clearly over a single Decision Tree (2.501 vs. 2.639 MAE) by averaging 100 trees, and plain Linear Regression beats all three alternatives on every metric (2.412 MAE, -2.6% vs. the 7-day average) because linear weights smoothly follow both low-traffic and recovery periods:",
              },
              {
                type: "table",
                title: "Unseen Test Set Results (Train: 2019 to 2023, Test: 2024 to 2026, 1,070 Days)",
                headers: ["Model", "Daily MAE", "Daily RMSE", "Daily MAPE", "Weekly Avg MAE", "vs. 7-Day Avg"],
                highlightRows: [3],
                rows: [
                  ["Baseline: 7-Day Moving Avg", "2.476", "3.119", "8.65%", "0.983", "Baseline"],
                  ["Decision Tree", "2.639", "3.364", "9.49%", "1.395", "+6.6%"],
                  ["Random Forest", "2.501", "3.169", "8.93%", "1.198", "+1.0%"],
                  ["Linear Regression (Selected)", "2.412", "3.028", "8.53%", "0.944", "-2.6%"],
                ],
              },
              {
                type: "paragraph",
                text: "For the expected daily range, we compute the standard deviation of Linear Regression's training errors (2.62 ships/day on 2019 to 2023) and draw a simple +/- 1.5 SD margin (+/- 3.93 ships/day) around each prediction. On the 1,070 unseen test days from 2024 to 2026, real traffic landed inside this simple band 82.1% of the time.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 5: Unseen test window (Jan to Aug 2024) showing Linear Regression and its simple +/- 3.9 ships/day band tracking the drought low and recovery.",
              },
              {
                type: "paragraph",
                text: "For bottleneck monitoring, we replaced black-box anomaly models with basic statistics: using the healthy 2019 to 2022 baseline of 14-day average crossings (mean = 32.1 ships/day, SD = 2.24 ships/day), we compute each day's Z-score (how many standard deviations below normal). Days above 28.1 ships/day (z > -1.8) are Normal, 25.4 to 28.1 ships/day (-3.0 < z <= -1.8) are Below Average, and 25.4 ships/day or lower (z <= -3.0) trigger a Bottleneck Alert. With zero manual crisis labels, this transparent rule flagged 92.0% of Nov 2023 to May 2024 as Bottleneck Alert and produced 0 false red alerts across 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: 14-day average ship crossings (2019 to 2026) with transparent Z-score alert lines at 28.1 (-1.8 SD) and 25.4 (-3.0 SD) ships/day.",
              },
              {
                type: "heading",
                text: "6. Automatic Updates on the Web",
              },
              {
                type: "paragraph",
                text: "We automated the full production cycle through src/run_pipeline.py and GitHub Actions (.github/workflows/update-panama-canal.yml on GitHub). Every Wednesday and Sunday, the workflow refits Linear Regression on the complete clean history, generates a 14-day forecast using live Open-Meteo weather predictions (feeding each predicted day forward as the next day's past traffic), and commits the updated JSON and PNG files to GitHub Pages. For a future version, we also identified three clear improvements: adding official ACP Gatun Lake elevation data (ft PLD), adjusting for PortWatch's weekly Tuesday reporting lag (about 5 to 6 days), and including global freight indices for non-weather shocks like Red Sea diversions.",
              },
              {
                type: "heading",
                text: "7. Summary of the Steps Completed",
              },
              {
                type: "bullets",
                items: [
                  "Ingested and aligned 2,897 daily PortWatch records with Open-Meteo Gatun rainfall, excluding 9 AIS glitch spikes from training and testing.",
                  "Built 7 clear, leak-free features (past ship averages, 30-day and 9-month rain, and calendar signals), confirming 9-month rain correlates over 8x stronger than 30-day rain (r = +0.21 vs. +0.025).",
                  "Compared 4 classic models on a chronological Train/Test split (2019 to 2023 vs. 2024 to 2026, 1,070 test days), selecting Linear Regression (2.412 MAE, -2.6% vs. 7-Day Moving Avg).",
                  "Built a transparent +/- 1.5 SD error band (82.1% unseen hit rate) and a Z-score bottleneck monitor (92.0% crisis detection, 0 false red alerts in 2025 to 2026).",
                  "Automated live 14-day forecasting and chart exports via GitHub Actions. All implementation scripts are short, readable, and available in the GitHub repository.",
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
      projectContactBtn: "Contactar a José",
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
            readTime: "4 min de lectura",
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
                    desc: "Pronóstico a 14 días, rango esperado y estado de alerta del tráfico",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Estación 4",
                    title: "Horario Automático",
                    desc: "Corre solo miércoles y domingos a $0 al mes",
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
                text: "2. Recolección de datos y estructura del proyecto",
              },
              {
                type: "paragraph",
                text: "Todos los números vienen de dos fuentes públicas y gratuitas: conteo de barcos por satélite del Fondo Monetario Internacional (IMF PortWatch) y clima diario sobre el Lago Gatún (Open-Meteo). Todo el trabajo está ordenado en una sola carpeta en GitHub para que cualquiera pueda revisar los archivos. Puedes ver el código completo con el botón de GitHub arriba de esta página.",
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
                text: "Junto al pronóstico, una regla simple compara el promedio de los últimos 14 días contra un año normal (~32 barcos diarios). Cuando el tráfico cae muy por debajo de lo normal (menos de 25.4 barcos al día), enciende la Alerta de Cuello de Botella. Sin marcar fechas a mano, detectó el 92% de la crisis 2023 a 2024 sin falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (promedio de barcos en 14 días entre 2019 y 2026 frente a un año normal): línea gris marca el promedio normal (32.1 barcos/día), línea naranja indica Bajo el promedio (28.1) y línea roja marca Alerta de Cuello de Botella (25.4).",
              },
              {
                type: "heading",
                text: "6. Actualización automática en la web",
              },
              {
                type: "paragraph",
                text: "Para evitar hojas manuales, configuramos un calendario gratuito en GitHub que corre todo el sistema cada miércoles y domingo. En cada corrida descarga los nuevos datos de barcos y lluvias, recalcula el pronóstico de 14 días y refresca automáticamente el gráfico interactivo al inicio de esta página.",
              },
              {
                type: "heading",
                text: "7. Resumen de los pasos efectuados",
              },
              {
                type: "bullets",
                items: [
                  "Conectamos dos fuentes públicas gratuitas en vivo (satélites de barcos y clima del Lago Gatún) de 2019 a 2026.",
                  "Revisamos 2,897 días de datos y limpiamos 9 errores satelitales imposibles antes de entrenar modelos.",
                  "Comprobamos cómo la lluvia de 9 meses mueve el tráfico y cómo los cupos prioritarios protegieron a los contenedores (-11%) mientras los graneleros cayeron 72%.",
                  "Entrenamos y probamos modelos simples en datos nuevos de 2024 a 2026, eligiendo Linear Regression (2.41 barcos/día de error promedio y 82.1% de acierto en su rango) junto con alertas estadísticas claras (92% de detección de la crisis sin falsas alarmas rojas en 2025 y 2026).",
                  "Automatizamos todo el flujo en GitHub para actualizar la web dos veces por semana a costo cero. Todo el código en Python está abierto en el repositorio de GitHub.",
                ],
              },
            ],
          },
          level2: {
            audience: "Nivel 2: Conocimiento general",
            readTime: "6 min de lectura",
            intro:
              "Los mismos 7 pasos con mayor contexto técnico sobre APIs, estructura de carpetas, auditoría de datos, flujo de modelado y automatización con GitHub Actions. Todo el código fuente está disponible en GitHub.",
            blocks: [
              {
                type: "heading",
                text: "1. El problema y vista en vivo",
              },
              {
                type: "paragraph",
                text: "Como cada tránsito del Canal de Panamá depende del agua dulce del Lago Gatún, las sequías prolongadas reducen directamente el volumen diario de barcos. Este proyecto automatiza un pipeline limpio en Python que descarga conteos satelitales y lluvias, valida los datos, pronostica 14 días con un rango esperado, revisa si el tráfico está inusualmente bajo y publica los resultados en esta página.",
              },
              {
                type: "callout",
                title: "Por qué funciona bien esta arquitectura",
                text: "El pipeline en Python vive dentro del mismo repositorio de GitHub Pages del portafolio. Así evitamos servidores pagos y errores de permisos: GitHub Actions corre Python en horario programado, guarda un archivo JSON liviano y las gráficas en assets/, y el navegador los lee directamente.",
              },
              {
                type: "pipelineDiagram",
                title: "Arquitectura del sistema: 5 etapas automatizadas",
                steps: [
                  {
                    station: "Etapa 1",
                    title: "Ingesta API REST",
                    desc: "ArcGIS REST paginado (PortWatch) + archivo y pronóstico Open-Meteo",
                    tech: "src/fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Etapa 2",
                    title: "Auditoría y Variables",
                    desc: "Calendario continuo, filtro AIS y 7 variables simples solo del pasado",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Etapa 3",
                    title: "ML y Alertas",
                    desc: "Corte Train/Test, Linear Regression, banda +/- 1.5 SD y alertas Z-score",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Etapa 4",
                    title: "Robot CI en la Nube",
                    desc: "Corre miércoles y domingos a las 07:00 UTC y guarda cambios",
                    tech: "GitHub Actions",
                    accent: "amber",
                  },
                  {
                    station: "Etapa 5",
                    title: "Web Estática",
                    desc: "Chart.js lee panama-canal-forecast.json y muestra KPIs vivos",
                    tech: "project.js + data.js",
                    accent: "teal",
                  },
                ],
                caption:
                  "Cada etapa es modular y corre con un solo comando mediante src/run_pipeline.py, alimentando el gráfico en vivo al inicio de esta página.",
              },
              {
                type: "heading",
                text: "2. Recolección de datos y estructura del proyecto",
              },
              {
                type: "paragraph",
                text: "Ambas APIs son públicas y no requieren clave. En src/fetch_data.py (disponible en GitHub), IMF PortWatch limita las filas por consulta, así que el script usa paginación en bloques de 2,000 filas hasta descargar los 2,897 días completos desde enero de 2019. Open-Meteo se consulta para el Lago Gatún (9.15N, 79.92W) combinando el archivo histórico y el pronóstico de 14 días.",
              },
              {
                type: "table",
                title: "Estructura de archivos en GitHub (projects/panama-canal-forecaster/)",
                headers: ["Archivo o carpeta", "Función dentro del pipeline"],
                rows: [
                  ["<code>.github/workflows/update-panama-canal.yml</code>", "Flujo de GitHub Actions programado miércoles y domingos a las 07:00 UTC."],
                  ["<code>src/fetch_data.py</code>", "Descarga paginada desde IMF PortWatch (chokepoint2) y clima desde Open-Meteo."],
                  ["<code>src/clean_data.py</code>", "Une fechas, verifica sumas de barcos y marca 9 fallos satelitales imposibles."],
                  ["<code>src/features.py</code>", "Crea 7 variables simples del pasado (promedios de barcos, lluvia en Gatún y calendario)."],
                  ["<code>src/train_evaluate.py</code>", "Ejecuta corte Train/Test cronológico, banda +/- 1.5 SD, alertas Z-score y pronóstico a 14 días."],
                  ["<code>src/generate_outputs.py</code> y <code>run_pipeline.py</code>", "Crea los 6 gráficos con fondo blanco y exporta assets/data/panama-canal-forecast.json."],
                ],
              },
              {
                type: "heading",
                text: "3. Limpieza y control de calidad de los datos",
              },
              {
                type: "paragraph",
                text: "En vez de confiar ciegamente en las APIs, src/clean_data.py ejecuta reglas automáticas de auditoría y guarda un reporte JSON en cada corrida:",
              },
              {
                type: "bullets",
                items: [
                  "Filtro de fallos satelitales AIS: 9 de 2,897 días (8 días en ene a feb 2020 y el 13 de julio de 2026) marcaron entre 65 y 126 barcos/día, por encima del límite físico del Canal (máximo real: 43 barcos/día). Marcarlos y suavizar una columna limpia redujo la desviación estándar de 5.32 a 4.15 sin perder los datos crudos.",
                  "Sumas y calendario completos: 0 días faltantes y 0 errores donde barcos de carga más tanqueros igualan el total de barcos en las 2,897 filas.",
                  "Nota sobre barcos portavehículos (Ro-Ro): 332 días activos con barcos Ro-Ro registran 0 toneladas DWT porque suelen medirse por número de autos y no por peso.",
                ],
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figura 1 (barcos reportados por día vs. límite físico): auditoría automática marcando los 9 picos satelitales imposibles (puntos rojos por encima de 48 barcos/día).",
              },
              {
                type: "heading",
                text: "4. Patrones clave encontrados en los datos",
              },
              {
                type: "paragraph",
                text: "Al cruzar los tránsitos limpios con la lluvia acumulada de 9 meses en el Lago Gatún, se ve que las sequías largas provocan caídas fuertes meses después. En 2023 la lluvia de 9 meses cayó muy por debajo del promedio normal (~1,898 mm) y llevó el tráfico de ~32 barcos diarios a 19.4 en enero de 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figura 2 (promedio móvil de 30 días de barcos arriba vs. lluvia acumulada de 9 meses en Gatún abajo): muestra el rezago entre la caída de lluvias en 2023 y el mínimo de barcos en enero de 2024.",
              },
              {
                type: "paragraph",
                text: "Separando por tipo de barco se observa el impacto de las subastas de cupos prioritarios: los contenedores pasaron de 7.8 a 6.9 barcos/día (-11.0%), mientras los graneleros (Dry Bulk) bajaron de 7.3 a 2.0 barcos/día (-72.0%) y carga general cayó 54.7%.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02b_vessel_counts.png",
                caption:
                  "Figura 3 (promedio diario por clase de buque): comparación entre 2022 (gris), pico de sequía ene a abr 2024 (rojo) y recuperación 2025 a 2026 (verde).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figura 4 (cambio porcentual por clase de buque en ene a abr 2024 vs. 2022): graneleros -72.0%, carga general -54.7%, tanqueros -30.5%, contenedores -11.0% y portavehículos -6.2%.",
              },
              {
                type: "heading",
                text: "5. Modelos de pronóstico y alertas de cuello de botella",
              },
              {
                type: "paragraph",
                text: "Con Scikit-learn en src/train_evaluate.py (disponible en GitHub), el pipeline usa 7 variables simples del pasado y separa los datos por fecha (Entrenamiento: 2019 a 2023, Prueba: 2024 a 2026). Comparando 4 modelos clásicos (promedio móvil de 7 días, Decision Tree, Random Forest y Linear Regression), Linear Regression gana con 2.41 barcos/día de error promedio (2.6% mejor que el promedio de 7 días y 3.6% mejor que Random Forest), mientras su banda simple de +/- 3.9 barcos/día cubre el 82.1% de los días de prueba.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 5 (prueba en datos no vistos de ene a ago 2024): barcos reales diarios (puntos), promedio real de 7 días (negro), pronóstico de Linear Regression (verde punteado) y rango esperado de +/- 3.9 barcos (celeste).",
              },
              {
                type: "paragraph",
                text: "En paralelo, un monitor estadístico simple compara el promedio de 14 días de barcos frente a la media (32.1 barcos/día) y desviación estándar (2.24 barcos/día) de los años saludables 2019 a 2022 usando un Z-score. Debajo de 28.1 barcos/día (-1.8 SD) marca Bajo el promedio y debajo de 25.4 barcos/día (-3.0 SD) activa Alerta de Cuello de Botella. Detectó el 92.0% de la crisis 2023 a 2024 con 0 falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (tráfico promedio de 14 días entre 2019 y 2026): línea normal (32.1), umbral de Bajo el promedio (28.1 en naranja) y Alerta de Cuello de Botella (25.4 en rojo).",
              },
              {
                type: "heading",
                text: "6. Actualización automática en la web",
              },
              {
                type: "paragraph",
                text: "Configuramos el flujo .github/workflows/update-panama-canal.yml en GitHub para ejecutar src/run_pipeline.py cada miércoles y domingo a las 07:00 UTC, justo después de la publicación semanal de PortWatch los martes. En cada corrida sube el nuevo panama-canal-forecast.json junto con las gráficas a GitHub Pages para que js/project.js muestre el panel interactivo de Chart.js al inicio de esta página.",
              },
              {
                type: "heading",
                text: "7. Resumen de los pasos efectuados",
              },
              {
                type: "bullets",
                items: [
                  "Desarrollamos la ingesta modular en Python (src/fetch_data.py) con paginación para IMF PortWatch y Open-Meteo.",
                  "Automatizamos la auditoría de datos (src/clean_data.py), detectando 9 fallos AIS y validando 100% de consistencia en 2,897 días.",
                  "Transformamos los hallazgos exploratorios (rezago de lluvia de 9 meses y cupos prioritarios) en gráficos limpios y 7 variables simples sin fuga temporal.",
                  "Comparamos 4 modelos clásicos en un corte cronológico Train/Test y elegimos Linear Regression (2.41 MAE y 82.1% de acierto en su banda) junto con alertas por Z-score.",
                  "Conectamos GitHub Actions con GitHub Pages y Chart.js para actualizar el sitio sin servidores pagos. Todos los scripts están en el repositorio de GitHub.",
                ],
              },
            ],
          },
          level3: {
            audience: "Nivel 3: Científicos de datos",
            readTime: "6 min de lectura",
            intro:
              "Los mismos 7 pasos con foco en decisiones claras de ciencia de datos: correlación de lluvias, 7 variables sin fuga temporal, corte cronológico Train/Test en 4 modelos clásicos, bandas de desviación estándar y alertas por Z-score. Todo el código Python está enlazado en GitHub.",
            blocks: [
              {
                type: "heading",
                text: "1. El problema y vista en vivo",
              },
              {
                type: "paragraph",
                text: "Este proyecto prioriza fundamentos limpios y explicables en lugar de cajas negras: pronóstico recursivo diario a 14 días con Linear Regression, bandas transparentes de +/- 1.5 desviaciones estándar y monitoreo de cuellos de botella con Z-score. Todo el pipeline corre dos veces por semana en GitHub Actions y alimenta el panel vivo de Chart.js.",
              },
              {
                type: "callout",
                title: "Aprendizaje clave de modelado",
                text: "Mantener un conjunto compacto de solo 7 variables claras y poco redundantes permite que Linear Regression supere a los modelos de árboles en los datos no vistos de 2024 a 2026 sin trucos complejos, siguiendo con suavidad tanto el mínimo de la sequía como la recuperación.",
              },
              {
                type: "pipelineDiagram",
                title: "Pipeline completo de modelado y despliegue",
                steps: [
                  {
                    station: "Paso 1",
                    title: "Ingesta",
                    desc: "2,897 días PortWatch + archivo y pronóstico 14d Open-Meteo",
                    tech: "fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Paso 2",
                    title: "Limpieza y Features",
                    desc: "Filtra 9 fallos AIS y genera 7 variables con shift>=1",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Paso 3",
                    title: "Train, Test y Alertas",
                    desc: "Corte 2019 a 2023 vs. 2024 a 2026, banda +/- 1.5 SD y Z-score",
                    tech: "train_evaluate.py",
                    accent: "teal",
                  },
                  {
                    station: "Paso 4",
                    title: "Automatización",
                    desc: "CI en GitHub Actions miércoles y domingos",
                    tech: "update-panama-canal.yml",
                    accent: "amber",
                  },
                  {
                    station: "Paso 5",
                    title: "Publicación",
                    desc: "JSON estático + visualización Chart.js en GitHub Pages",
                    tech: "project.js",
                    accent: "teal",
                  },
                ],
                caption:
                  "Todos los scripts de entrenamiento, validación y exportación son cortos, legibles y están disponibles en el repositorio de GitHub mediante el botón superior.",
              },
              {
                type: "heading",
                text: "2. Recolección de datos y estructura del proyecto",
              },
              {
                type: "paragraph",
                text: "Descargamos 2,897 registros diarios continuos (enero 2019 hasta hoy) desde el ArcGIS FeatureServer de IMF PortWatch (portid='chokepoint2') con conteos y capacidad DWT en cinco clases de barcos, unidos a precipitación y temperatura diaria de Open-Meteo sobre el Lago Gatún (9.15N, 79.92W). La lógica exacta de paginación vive en src/fetch_data.py en GitHub.",
              },
              {
                type: "heading",
                text: "3. Limpieza y control de calidad de los datos",
              },
              {
                type: "paragraph",
                text: "En src/clean_data.py (en GitHub), la auditoría detectó 9 picos de reprocesamiento AIS entre 65 y 126 barcos/día (8 días seguidos en ene a feb 2020 y el 13 de julio de 2026), muy por encima del límite físico de las esclusas (máximo real: 43 barcos/día). Se marcan con is_ais_artifact, se interpola n_total_clean solo para mantener continuidad de promedios móviles y se excluyen los 9 días del entrenamiento y la evaluación. Las sumas contables (n_cargo + n_tanker == n_total) cumplen con 0 errores y los 332 días activos de Ro-Ro con 0 DWT quedan documentados.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figura 1 (tránsitos diarios crudos de PortWatch): los 9 puntos rojos señalan los artefactos AIS (>48 barcos/día) excluidos del entrenamiento y prueba.",
              },
              {
                type: "heading",
                text: "4. Patrones clave encontrados en los datos",
              },
              {
                type: "paragraph",
                text: "El análisis de correlación confirmó la lentitud de respuesta del lago: la lluvia de 30 días casi no correlaciona con el promedio de 14 días de barcos (r = +0.025), mientras la lluvia acumulada de 9 meses (270 días) sube más de 8 veces hasta r = +0.21.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figura 2 (tránsitos diarios limpios arriba vs. lluvia acumulada de 9 meses abajo): el déficit de 2023 precedió directamente el mínimo de 19.4 barcos/día en enero de 2024.",
              },
              {
                type: "paragraph",
                text: "La mezcla por tipo de buque en ene a abr 2024 vs. 2022 mostró fuerte asimetría: contenedores bajaron solo 11.0% (7.8 a 6.9/día) gracias a cupos subastados, mientras graneleros cayeron 72.0% (7.3 a 2.0/día) y carga general 54.7%.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02b_vessel_counts.png",
                caption:
                  "Figura 3 (promedio diario por clase de buque): 2022 (gris), pico de sequía ene a abr 2024 (rojo) y recuperación 2025 a 2026 (verde).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figura 4 (contracción relativa por clase de buque en ene a abr 2024 frente a 2022).",
              },
              {
                type: "heading",
                text: "5. Modelos de pronóstico y alertas de cuello de botella",
              },
              {
                type: "paragraph",
                text: "En src/features.py (disponible en GitHub) diseñamos solo 7 variables claras y sin fuga temporal (todas las columnas de tráfico están desplazadas 1 día para no filtrar el valor del día actual):",
              },
              {
                type: "table",
                title: "Variables simples sin fuga temporal (src/features.py, 7 variables)",
                headers: ["Grupo de variables", "Columnas", "Propósito"],
                rows: [
                  [
                    "<strong>1. Barcos pasados (3)</strong>",
                    "<code>ships_yesterday</code>, <code>avg_ships_7d</code>, <code>avg_ships_30d</code>",
                    "Tránsitos de ayer y promedios móviles de 7 y 30 días (desplazados 1 día).",
                  ],
                  [
                    "<strong>2. Lluvia en Gatún (2)</strong>",
                    "<code>rain_30d_mm</code>, <code>rain_270d_mm</code>",
                    "Lluvia acumulada de corto plazo (30 días) y largo plazo (9 meses) en el Lago Gatún.",
                  ],
                  [
                    "<strong>3. Calendario (2)</strong>",
                    "<code>day_of_week</code>, <code>is_dry_season</code>",
                    "Día de la semana (0 a 6) e indicador binario de estación seca en Panamá (enero a abril).",
                  ],
                ],
              },
              {
                type: "paragraph",
                text: "Para respetar el orden del tiempo sin fuga de datos, usamos un corte cronológico único Train / Test (sin mezclar fechas): entrenamiento de 2019 a 2023 (1,699 días limpios) y prueba en datos nunca vistos de 2024 a 2026 (1,070 días, incluyendo sequía y recuperación). Random Forest mejora claramente frente a un solo Decision Tree (2.501 vs. 2.639 MAE) al promediar 100 árboles, y Linear Regression gana en todas las métricas (2.412 MAE, -2.6% frente al promedio de 7 días) porque sus pesos lineales siguen con suavidad caídas y recuperaciones:",
              },
              {
                type: "table",
                title: "Resultados en prueba no vista (Train: 2019 a 2023, Test: 2024 a 2026, 1,070 días)",
                headers: ["Modelo", "MAE Diario", "RMSE Diario", "MAPE", "MAE Semanal", "vs. Promedio 7d"],
                highlightRows: [3],
                rows: [
                  ["Baseline: 7-Day Moving Avg", "2.476", "3.119", "8.65%", "0.983", "Base"],
                  ["Decision Tree", "2.639", "3.364", "9.49%", "1.395", "+6.6%"],
                  ["Random Forest", "2.501", "3.169", "8.93%", "1.198", "+1.0%"],
                  ["Linear Regression (Elegido)", "2.412", "3.028", "8.53%", "0.944", "-2.6%"],
                ],
              },
              {
                type: "paragraph",
                text: "Para construir el rango diario esperado, calculamos la desviación estándar de los errores de entrenamiento de Linear Regression (2.62 barcos/día en 2019 a 2023) y aplicamos un margen simple de +/- 1.5 SD (+/- 3.93 barcos/día) alrededor de cada predicción. En los 1,070 días no vistos de 2024 a 2026, el tráfico real cayó dentro de esta banda el 82.1% de las veces.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 5 (ventana de prueba ene a ago 2024): barcos reales diarios (puntos), tendencia real (negro), pronóstico de Linear Regression (verde punteado) y banda simple de +/- 3.9 barcos (celeste).",
              },
              {
                type: "paragraph",
                text: "Para detectar cuellos de botella usamos estadística clásica en lugar de modelos caja negra: tomando la línea base saludable 2019 a 2022 del promedio de 14 días (media = 32.1 barcos/día, DE = 2.24 barcos/día), calculamos el Z-score diario (cuántas desviaciones estándar está debajo de lo normal). Arriba de 28.1 barcos/día (z > -1.8) es Normal, entre 25.4 y 28.1 (-3.0 < z <= -1.8) es Bajo el promedio y 25.4 o menos (z <= -3.0) activa Alerta de Cuello de Botella. Sin etiquetas manuales, esta regla transparente marcó el 92.0% de nov 2023 a may 2024 como Alerta de Cuello de Botella con 0 falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (promedio de 14 días de barcos, 2019 a 2026): línea normal en 32.1, umbral de Bajo el promedio en 28.1 (-1.8 SD) y Alerta de Cuello de Botella en 25.4 (-3.0 SD).",
              },
              {
                type: "heading",
                text: "6. Actualización automática en la web",
              },
              {
                type: "paragraph",
                text: "Automatizamos todo el ciclo de producción con src/run_pipeline.py y GitHub Actions (.github/workflows/update-panama-canal.yml en GitHub). Cada miércoles y domingo el flujo reentrena Linear Regression con todo el historial limpio, genera el pronóstico a 14 días usando el clima futuro de Open-Meteo (pasando cada día predicho como dato pasado para el siguiente) y publica el JSON y las gráficas actualizadas en GitHub Pages. Para una segunda versión identificamos tres mejoras concretas: sumar el nivel oficial del Lago Gatún de la ACP (pies PLD), ajustar el rezago semanal de PortWatch (de 5 a 6 días) y añadir índices globales de flete marítimo para choques externos como el Mar Rojo.",
              },
              {
                type: "heading",
                text: "7. Resumen de los pasos efectuados",
              },
              {
                type: "bullets",
                items: [
                  "Integramos 2,897 días de IMF PortWatch con lluvias de Open-Meteo en Gatún, excluyendo 9 picos AIS del entrenamiento y prueba.",
                  "Creamos 7 variables simples y sin fuga temporal (promedios pasados, lluvia de 30 días y 9 meses y calendario), comprobando que la lluvia de 9 meses correlaciona más de 8 veces más fuerte que la de 30 días (r = +0.21 vs. +0.025).",
                  "Comparamos 4 modelos clásicos en un corte cronológico Train/Test (2019 a 2023 vs. 2024 a 2026, 1,070 días), eligiendo Linear Regression (2.412 MAE, -2.6% frente al promedio de 7 días).",
                  "Construimos una banda transparente de +/- 1.5 SD (82.1% de acierto real en prueba) y un monitor de alertas por Z-score (92.0% de detección de crisis, 0 falsas alertas rojas en 2025 y 2026).",
                  "Automatizamos la inferencia a 14 días y la publicación en GitHub Actions. Todos los scripts son cortos, claros y están disponibles en el repositorio de GitHub.",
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
