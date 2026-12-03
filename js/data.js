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
                    title: "Cleaning & Signals",
                    desc: "Removes sensor errors and prepares 30 past-only clues",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Station 3",
                    title: "Forecast & Alerts",
                    desc: "14-day ship forecast, 80% expected range, and stress score",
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
                text: "Real live data is never perfect. Before making any forecasts, we checked almost eight years of daily records (2,890 days) and found 9 impossible satellite error days showing between 65 and 126 ships in a single day. Because the Canal's locks can only handle around 43 ships per day, catching and fixing those 9 errors first was necessary to get trustworthy results.",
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
                text: "Exploring eight years of daily traffic showed two clear real-world lessons. First, dry weather takes months to affect the Canal because Gatun Lake holds a large amount of water. In 2023, rainfall dropped about 23% below normal, and months later daily traffic fell over 40%, from around 32 ships per day down to 19 in January 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figure 2: Daily Panama Canal ship crossings (top) compared with 9-month net rainfall over Gatun Lake (bottom). Low rainfall in 2023 led directly to the early 2024 traffic drop.",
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
                text: "To predict the next 14 days, we compared 5 classic forecasting methods, from a simple 7-day average to tree and linear models, using past ship counts, calendar seasons, and months of rain over Gatun Lake. The winner was Ridge Regression, a clean linear model that stays accurate even during sharp drops. Tested on real years from 2022 to 2026, predictions stay within an average margin of about 2.25 ships per day, and real traffic falls inside the predicted low-to-high range almost 8 out of 10 days (79.0%).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 5: A close look at Oct 2023 to Apr 2024 showing how closely Ridge Regression and its 80% range followed real daily crossings during the drought.",
              },
              {
                type: "paragraph",
                text: "Alongside the forecast, an automatic alert monitor checks whether traffic and water reserves look unusual compared to healthy years. Without anyone entering the drought dates manually, it flagged 92% of the 2023 to 2024 crisis as a Bottleneck Alert with zero false red alerts in 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: The automatic Canal Stress Score (0 to 100) from 2019 to 2026, clearly highlighting the 2023 to 2024 drought crisis in red.",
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
                  "Audited 2,890 days of records and cleaned 9 impossible satellite error spikes before modeling.",
                  "Showed how 9-month rainfall drives Canal traffic and how priority slots protected container ships (-11%) while grain and dry bulk fell 72%.",
                  "Compared 5 classic models and picked Ridge Regression for the 14-day forecast (2.25 ships/day average error, 79.0% range hit rate) alongside an automatic stress monitor (92% crisis detection with zero false red alerts in 2025 to 2026).",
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
                text: "Because every Panama Canal crossing depends on fresh water from Gatun Lake, dry seasons directly limit daily ship volume. This project runs an automated Python pipeline that downloads live satellite ship counts and watershed weather, checks data quality, forecasts 14 days ahead with an 80% range, scores Canal stress from 0 to 100, and sends the updated results directly to this web page.",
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
                    desc: "Calendar checks, AIS error filter, and 30 past-only input features",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Stage 3",
                    title: "ML & Stress Score",
                    desc: "5 classic models (Ridge winner), 80% error band, and stress detector",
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
                text: "Both APIs are public REST endpoints that need no API keys. In src/fetch_data.py (available on GitHub), IMF PortWatch limits how many rows return per request, so the script uses pagination in blocks of 2,000 rows until all 2,890 daily records from January 2019 onward are saved. Open-Meteo is queried for Gatun Lake (9.15N, 79.92W) across both the historical archive and the live 14-day weather forecast.",
              },
              {
                type: "table",
                title: "GitHub Repository File Structure (projects/panama-canal-forecaster/)",
                headers: ["File or Folder", "Role in the Pipeline"],
                rows: [
                  ["<code>.github/workflows/update-panama-canal.yml</code>", "GitHub Actions schedule running twice a week (Wed and Sun at 07:00 UTC)."],
                  ["<code>src/fetch_data.py</code>", "Paginated downloads from IMF PortWatch (chokepoint2) and Open-Meteo weather APIs."],
                  ["<code>src/clean_data.py</code>", "Merges dates, verifies ship totals, flags 9 AIS glitches, and computes daily water balance."],
                  ["<code>src/features.py</code>", "Builds 30 time-series and weather features using only past values."],
                  ["<code>src/train_evaluate.py</code>", "Runs walk-forward backtests, 80% uncertainty bands, stress detection, and 14-day forecasts."],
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
                  "AIS satellite error filter: 9 out of 2,890 days (8 days in Jan to Feb 2020 plus July 13, 2026) reported 65 to 126 ships/day, above the Canal's physical lock limit (real max: 43 ships/day). Flagging them and smoothing a clean column reduced daily standard deviation from 5.32 to 4.15 while keeping the raw numbers for auditing.",
                  "Accounting and completeness checks: 0 missing calendar days and 0 mismatches where cargo ships plus tankers equal total ships across all 2,890 rows.",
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
                text: "Aligning cleaned ship counts with daily net water balance (rainfall minus evaporation) shows that long water deficits drive major slowdowns months later. In 2023, total rain fell about 23% below normal, pushing daily traffic from around 32 ships/day down to 19.4 ships/day in January 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figure 2: Cleaned 30-day average ship crossings (top) compared with Gatun Lake's 9-month net water balance (bottom).",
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
                text: "Using Scikit-learn in src/train_evaluate.py (open on GitHub), the pipeline builds 30 past-only signals (recent traffic lags, rolling averages, calendar patterns, and multi-month rainfall) and compares 5 classic models: a 7-day moving average baseline, Decision Tree, Random Forest, Linear Regression, and Ridge Regression. Tested chronologically from 2022 to 2026, Ridge Regression wins with 2.25 ships/day average error (2.2% better than the 7-day average and 7.9% better than Random Forest), while its empirical 80% error band covers 79.0% of real days.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 5: Walk-forward test zoomed into Oct 2023 to Apr 2024, showing actual daily crossings, the Ridge Regression 7-day trend forecast, and the 80% error band.",
              },
              {
                type: "paragraph",
                text: "In parallel, an unsupervised anomaly detector (Isolation Forest plus a traffic Z-score) compares recent ships, cargo tons, dry bulk volume, and 9-month water balance against healthy 2019 to 2022 years to generate a 0 to 100 Stress Score. It automatically flagged 92.0% of the 2023 to 2024 drought crisis while keeping 0 false red alerts across 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: Canal Stress Score timeline (2019 to 2026) highlighting Below Average (45+) and Bottleneck Alert (70+) periods.",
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
                  "Automated data validation (src/clean_data.py) catching 9 AIS sensor spikes and verifying 100% accounting consistency across 2,890 days.",
                  "Turned exploratory patterns (9-month water lag and vessel priority shifts) into clean white-background charts and 30 past-only features.",
                  "Compared 5 classic models and selected Ridge Regression for the 14-day forecast (2.25 MAE, 79.0% real hit rate on the 80% error band) plus a 0 to 100 bottleneck detector.",
                  "Connected GitHub Actions to GitHub Pages and Chart.js for zero-cost automatic updates. Inspect all source scripts in the GitHub repository.",
                ],
              },
            ],
          },
          level3: {
            audience: "Level 3: Data Scientists",
            readTime: "7 min read",
            intro:
              "The same 7-step flow zoomed into the data science decisions: hydrological lag analysis, 30 leakage-free features, 5-fold walk-forward CV across 5 classic models, empirical 80% error bands, and Isolation Forest detection. Full Python scripts are linked on GitHub.",
            blocks: [
              {
                type: "heading",
                text: "1. The Problem and Live Overview",
              },
              {
                type: "paragraph",
                text: "This project frames Panama Canal monitoring as two linked tasks: recursive 14-day daily transit forecasting with empirical 80% prediction intervals, and unsupervised operational stress scoring (0 to 100). The full production workflow runs twice weekly via GitHub Actions and feeds the live Chart.js dashboard at the top of this page.",
              },
              {
                type: "callout",
                title: "Key Modeling Challenge",
                text: "During the 2023 to 2024 El Nino drought, daily transits dropped to 15 to 19 ships/day, well below every value seen in 2019 to 2022 training data. That drop gives a textbook comparison of why linear models handle unseen lows better than tree models.",
              },
              {
                type: "pipelineDiagram",
                title: "End-to-End Modeling & Deployment Pipeline",
                steps: [
                  {
                    station: "Step 1",
                    title: "Ingest",
                    desc: "2,890 PortWatch days + Open-Meteo archive & 14d forecast",
                    tech: "fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Step 2",
                    title: "Clean & Engineer",
                    desc: "Filter 9 AIS artifacts; build 30 strict shift>=1 features",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Step 3",
                    title: "Validate & Score",
                    desc: "5-fold walk-forward CV (5 classic models), Ridge error bands & IsoForest",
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
                  "All modeling, validation, and export scripts can be inspected directly in the GitHub repository via the top button.",
              },
              {
                type: "heading",
                text: "2. Data Collection and Project Structure",
              },
              {
                type: "paragraph",
                text: "We pull 2,890 continuous daily records (January 1, 2019 to present) from the IMF PortWatch ArcGIS FeatureServer (portid='chokepoint2') containing vessel counts and DWT cargo capacity across five ship classes, joined with Open-Meteo daily precipitation, temperature, and FAO reference evapotranspiration (ET0) over Gatun Lake (9.15N, 79.92W). See src/fetch_data.py on GitHub for the exact pagination and alignment logic.",
              },
              {
                type: "heading",
                text: "3. Data Cleaning and Quality Checks",
              },
              {
                type: "paragraph",
                text: "In src/clean_data.py (on GitHub), auditing raw daily counts exposed 9 AIS satellite reprocessing spikes reporting 65 to 126 ships/day (8 consecutive days in Jan to Feb 2020 plus July 13, 2026), far above physical lock limits (real max: 43 ships/day). We flag these rows via is_ais_artifact, linearly interpolate n_total_clean strictly to keep rolling lag features continuous, and exclude all 9 artifact rows from training labels and out-of-sample CV scoring. Accounting identities (n_cargo + n_tanker == n_total) hold with 0 errors across 2,890 rows, and 332 active Ro-Ro days with 0 recorded DWT are documented transparently.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figure 1: Raw PortWatch daily transits showing the 9 flagged AIS artifact spikes (>48 ships/day) excluded from CV scoring.",
              },
              {
                type: "heading",
                text: "4. Key Patterns Found in the Data",
              },
              {
                type: "paragraph",
                text: "Exploratory lag analysis showed why short-term weather fails as a direct predictor: 30-day rainfall has almost zero correlation with 14-day average transits (r = +0.025). Expanding to a 270-day net water balance (precipitation minus ET0) raises correlation more than 12 times to r = +0.307, capturing Gatun Lake's slow multi-month storage effect.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figure 2: Daily cleaned transits (top) vs. 270-day cumulative net water balance (bottom), showing how the 2023 deficit preceded the Jan 2024 trough (19.4 ships/day).",
              },
              {
                type: "paragraph",
                text: "Vessel-mix analysis during Jan to Apr 2024 vs. 2022 also showed strong asymmetry: container ships dropped only 11.0% (7.8 to 6.9/day) due to paid booking slots, whereas dry bulk fell 72.0% (7.3 to 2.0/day) and general cargo fell 54.7%. Because dry bulk contracts first under water limits, 14-day dry bulk volume became a high-signal input for our unsupervised stress detector.",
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
                text: "In src/features.py (available on GitHub), we engineered 30 features with strict temporal safety (every traffic lag and rolling statistic uses shift >= 1 to guarantee zero data leakage):",
              },
              {
                type: "table",
                title: "Engineered Feature Families (src/features.py, 30 Features)",
                headers: ["Feature Group", "Engineered Columns", "Purpose"],
                rows: [
                  [
                    "<strong>1. Calendar & Seasonality (6)</strong>",
                    "<code>dow_sin</code>, <code>dow_cos</code>, <code>doy_sin</code>, <code>doy_cos</code>, <code>is_dry_season</code>, <code>is_tuesday</code>",
                    "Weekly and annual cycles, Panama dry season (Jan to Apr), and the recurring Tuesday dip (~30.3 vs 31.1 ships/day).",
                  ],
                  [
                    "<strong>2. Past Traffic Lags (6)</strong>",
                    "<code>lag_1</code>, <code>lag_2</code>, <code>lag_3</code>, <code>lag_7</code>, <code>lag_14</code>, <code>lag_28</code>",
                    "Short and medium past crossing counts, strictly shifted by at least 1 day.",
                  ],
                  [
                    "<strong>3. Rolling Trends & Momentum (9)</strong>",
                    "<code>roll_mean_7/14/30/60</code>, <code>roll_std_14</code>, <code>ewm_mean_7/21</code>, <code>momentum_7_vs_30</code>, <code>momentum_14_vs_60</code>",
                    "Recent daily operating level, local volatility, and short-vs-medium trend direction.",
                  ],
                  [
                    "<strong>4. Gatun Lake Hydrology (9)</strong>",
                    "<code>rain_30/90/180/270d</code>, <code>water_bal_90/180/270d</code>, <code>temp_mean_30d</code>, <code>dry_days_30d</code>",
                    "Multi-month cumulative rain, net water balance (rain minus ET0), heat pressure, and dry-day streaks.",
                  ],
                ],
              },
              {
                type: "paragraph",
                text: "We compared 5 classic, transparent models using 5-fold expanding-window walk-forward CV from 2022 to 2026 (1,793 out-of-sample days, no random shuffling): a 7-day moving average baseline, Decision Tree, Random Forest, Linear Regression, and Ridge Regression. The results show three clear lessons. First, Random Forest beats a single Decision Tree (2.439 vs. 2.598 MAE) because averaging many trees reduces overfitting. Second, both linear models beat both tree models during the 2024 drought (Ridge 2.312 and Linear 2.328 vs. Random Forest 2.775 and Decision Tree 3.103 in 2024) because trees only predict averages inside the range seen during training and get stuck above historic lows. Third, Ridge Regression beats plain Linear Regression (2.247 vs. 2.277 MAE, and 0.848 vs. 0.942 Weekly MAE) because L2 regularization stabilizes weights across correlated traffic lags and rain totals:",
              },
              {
                type: "table",
                title: "5-Fold Walk-Forward CV Results (2022 to 2026, 1,793 Out-of-Sample Days)",
                headers: ["Model", "Daily MAE", "Daily RMSE", "Daily MAPE", "Weekly Avg MAE", "vs. 7-Day Avg"],
                highlightRows: [4],
                rows: [
                  ["Baseline: 7-Day Moving Avg", "2.298", "2.899", "7.80%", "0.884", "Baseline"],
                  ["Decision Tree", "2.598", "3.278", "9.18%", "1.372", "+13.1%"],
                  ["Random Forest", "2.439", "3.085", "8.59%", "1.206", "+6.1%"],
                  ["Linear Regression", "2.277", "2.878", "7.75%", "0.942", "-0.9%"],
                  ["Ridge Regression (Selected)", "2.247", "2.833", "7.70%", "0.848", "-2.2%"],
                ],
              },
              {
                type: "paragraph",
                text: "To build a clear 80% expected range without black-box complexity, we take the 10th percentile (-3.56 ships/day) and 90th percentile (+3.51 ships/day) of Ridge Regression's past out-of-sample prediction errors on each training fold (implemented in src/train_evaluate.py on GitHub). Across all 1,793 test days from 2022 to 2026, actual daily traffic fell inside this band 79.0% of the time (and 80.8% during the Oct 2023 to Apr 2024 drought window), with an average width of 7.08 ships/day.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 5: Zoomed 7-month walk-forward backtest (Oct 2023 to Apr 2024) showing Ridge Regression and its empirical 80% error band tracking the historic drop.",
              },
              {
                type: "paragraph",
                text: "For bottleneck detection, an unsupervised Isolation Forest trained solely on healthy 2019 to 2022 operations (14d transits, DWT capacity, dry bulk volume, and 270d water balance) is combined with a pre-drought traffic Z-score into a 0 to 100 Canal Stress Score (Normal below 45, Below Average 45 to 69, Bottleneck Alert 70+). With zero manual crisis labels, it flagged 92.0% of days during Nov 2023 to May 2024 as Bottleneck Alert while producing 0 false red alerts across 2025 and 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figure 6: Full-width Isolation Forest + Z-Score Canal Stress Score (2019 to 2026) with Below Average (45) and Bottleneck Alert (70) thresholds.",
              },
              {
                type: "heading",
                text: "6. Automatic Updates on the Web",
              },
              {
                type: "paragraph",
                text: "We automated the full production cycle through src/run_pipeline.py and GitHub Actions (.github/workflows/update-panama-canal.yml on GitHub). Every Wednesday and Sunday, the workflow refits Ridge Regression and recomputes its empirical 10th and 90th percentile error bands on the complete clean history, generates a 14-day recursive forecast using live Open-Meteo weather predictions, and commits the updated JSON and PNG files to GitHub Pages. For a future version, we also identified three clear improvements: adding direct ACP Gatun Lake elevation data (ft PLD), adjusting for PortWatch's weekly Tuesday reporting lag (about 5 to 6 days), and including global container freight indices to capture non-weather shocks like Red Sea diversions.",
              },
              {
                type: "heading",
                text: "7. Summary of the Steps Completed",
              },
              {
                type: "bullets",
                items: [
                  "Ingested and aligned 2,890 daily PortWatch records with Open-Meteo Gatun hydrology, removing 9 AIS glitch spikes from CV scoring.",
                  "Engineered 30 strict shift>=1 features capturing lag structure, Tuesday dips, momentum, and 270-day net water balance (r = +0.307).",
                  "Compared 5 classic models across 5 expanding walk-forward folds (2022 to 2026, 1,793 test days), selecting Ridge Regression (2.247 MAE, -2.2% vs. 7-Day Moving Avg and -7.9% vs. Random Forest) because linear regularization handles drought drops cleanly.",
                  "Built transparent 80% error bands from the 10th and 90th percentiles of Ridge residuals (79.0% real hit rate, 7.08 ships/day width) and detected 92.0% of the 2023 to 2024 crisis via Isolation Forest + Z-Score with 0 false red alerts in 2025 to 2026.",
                  "Automated live 14-day inference and chart exports via GitHub Actions. All implementation scripts are available in the GitHub repository.",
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
                    desc: "Corrige errores satelitales y prepara 30 pistas solo del pasado",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Estación 3",
                    title: "Pronóstico y Alertas",
                    desc: "Pronóstico a 14 días, rango del 80% y puntaje de estrés",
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
                text: "Los datos reales en vivo nunca llegan perfectos. Antes de hacer pronósticos, revisamos casi ocho años de registros diarios (2,890 días) y encontramos 9 días con errores satelitales imposibles que marcaban entre 65 y 126 barcos en un solo día. Como las esclusas del Canal solo pueden atender hasta unos 43 barcos diarios, detectar y limpiar esos 9 fallos primero fue fundamental.",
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
                text: "Al revisar ocho años de historia surgieron dos aprendizajes claros. Primero, la falta de lluvia tarda meses en golpear al Canal porque el Lago Gatún guarda mucha agua. En 2023 llovió cerca de 23% menos de lo normal y meses después el tráfico cayó más de 40%, pasando de unos 32 barcos por día a solo 19 en enero de 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figura 2 (tráfico diario arriba vs. lluvia neta de 9 meses en el Lago Gatún abajo): la línea verde muestra el promedio de barcos por día, la zona rosada señala la sequía 2023 a 2024 y la curva azul inferior muestra cómo la caída de lluvias precedió el mínimo de 19.4 barcos diarios.",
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
                text: "Para estimar los próximos 14 días, comparamos 5 métodos clásicos de pronóstico, desde un promedio simple de 7 días hasta árboles y modelos lineales, usando el ritmo reciente de barcos, la época del año y meses de lluvia en Gatún. El ganador fue Ridge Regression, un modelo lineal limpio que mantiene precisión incluso durante caídas bruscas. Probado en años reales de 2022 a 2026, acierta con un margen promedio de 2.25 barcos al día y su rango probable cubre casi 8 de cada 10 días reales (79.0%).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 5 (zoom al pronóstico de Ridge Regression entre oct 2023 y abr 2024): puntos grises con barcos reales diarios, línea negra con tendencia real de 7 días, línea verde punteada con el pronóstico de Ridge Regression y franja celeste con la banda de error del 80%.",
              },
              {
                type: "paragraph",
                text: "Junto al pronóstico, un monitor automático revisa si el tráfico y el agua se ven inusuales frente a años normales. Sin que nadie marcara las fechas de la sequía, detectó 92% de la crisis de 2023 a 2024 como Alerta de Cuello de Botella y con cero falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (detector automático de estrés del Canal, puntaje de 0 a 100 entre 2019 y 2026): línea punteada naranja indica Bajo el promedio (45), línea roja indica Alerta de Cuello de Botella (70) y el área roja muestra la crisis 2023 a 2024.",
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
                  "Revisamos 2,890 días de datos y limpiamos 9 errores satelitales imposibles antes de entrenar modelos.",
                  "Comprobamos cómo la lluvia de 9 meses mueve el tráfico y cómo los cupos prioritarios protegieron a los contenedores (-11%) mientras los graneleros cayeron 72%.",
                  "Comparamos 5 modelos clásicos y elegimos Ridge Regression para el pronóstico a 14 días (2.25 barcos/día de error promedio y 79.0% de acierto en su banda del 80%) junto con un semáforo de alertas que detectó 92% de la crisis sin falsas alarmas rojas en 2025 y 2026.",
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
                text: "Como cada tránsito del Canal de Panamá depende del agua dulce del Lago Gatún, las sequías prolongadas reducen directamente el volumen diario de barcos. Este proyecto automatiza un pipeline en Python que descarga conteos satelitales y clima, valida la calidad de los datos, pronostica 14 días con banda del 80%, calcula un puntaje de estrés de 0 a 100 y publica los resultados en esta página.",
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
                    desc: "Calendario continuo, filtro AIS y 30 variables solo del pasado",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Etapa 3",
                    title: "ML y Estrés",
                    desc: "5 modelos clásicos (ganador Ridge), banda de error 80% y detector",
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
                text: "Ambas APIs son públicas y no requieren clave. En src/fetch_data.py (disponible en GitHub), IMF PortWatch limita las filas por consulta, así que el script usa paginación en bloques de 2,000 filas hasta descargar los 2,890 días completos desde enero de 2019. Open-Meteo se consulta para el Lago Gatún (9.15N, 79.92W) combinando el archivo histórico y el pronóstico de 14 días.",
              },
              {
                type: "table",
                title: "Estructura de archivos en GitHub (projects/panama-canal-forecaster/)",
                headers: ["Archivo o carpeta", "Función dentro del pipeline"],
                rows: [
                  ["<code>.github/workflows/update-panama-canal.yml</code>", "Flujo de GitHub Actions programado miércoles y domingos a las 07:00 UTC."],
                  ["<code>src/fetch_data.py</code>", "Descarga paginada desde IMF PortWatch (chokepoint2) y clima desde Open-Meteo."],
                  ["<code>src/clean_data.py</code>", "Une fechas, verifica sumas de barcos, marca 9 fallos AIS y calcula balance hídrico diario."],
                  ["<code>src/features.py</code>", "Genera 30 variables de series de tiempo y clima usando solo datos pasados."],
                  ["<code>src/train_evaluate.py</code>", "Ejecuta validación walk-forward, bandas del 80%, detección de estrés y pronóstico de 14 días."],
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
                  "Filtro de fallos satelitales AIS: 9 de 2,890 días (8 días en ene a feb 2020 y el 13 de julio de 2026) marcaron entre 65 y 126 barcos/día, por encima del límite físico del Canal (máximo real: 43 barcos/día). Marcarlos y suavizar una columna limpia redujo la desviación estándar de 5.32 a 4.15 sin perder los datos crudos.",
                  "Sumas y calendario completos: 0 días faltantes y 0 errores donde barcos de carga más tanqueros igualan el total de barcos en las 2,890 filas.",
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
                text: "Al cruzar los tránsitos limpios con el balance hídrico diario (lluvia menos evaporación), se ve que los déficits de varios meses provocan caídas fuertes después. En 2023 la lluvia cayó cerca de 23% bajo lo normal y llevó el tráfico de ~32 barcos diarios a 19.4 en enero de 2024.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figura 2 (promedio móvil de 30 días de barcos arriba vs. lluvia neta de 9 meses en Gatún abajo): muestra el rezago entre la caída de lluvias en 2023 y el mínimo de barcos en enero de 2024.",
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
                text: "Con Scikit-learn en src/train_evaluate.py (disponible en GitHub), el pipeline usa 30 señales del pasado (rezagos de tráfico, promedios móviles, calendario y lluvia multimes) y compara 5 modelos clásicos: promedio móvil de 7 días (base), Decision Tree, Random Forest, Linear Regression y Ridge Regression. Evaluado cronológicamente de 2022 a 2026, Ridge Regression gana con 2.25 barcos/día de error promedio (2.2% mejor que el promedio de 7 días y 7.9% mejor que Random Forest), mientras su banda empírica del 80% cubre 79.0% de los días reales.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 5 (backtest con zoom en oct 2023 a abr 2024): barcos reales diarios (puntos), tendencia real de 7 días (negro), pronóstico de Ridge Regression (verde punteado) y banda empírica de error del 80% (celeste).",
              },
              {
                type: "paragraph",
                text: "En paralelo, un detector no supervisado (Isolation Forest más Z-score de tráfico) compara barcos, toneladas DWT, graneleros y balance hídrico de 9 meses contra los años saludables 2019 a 2022 para producir el Puntaje de Estrés de 0 a 100. Detectó automáticamente el 92.0% de la crisis 2023 a 2024 sin falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (puntaje de estrés 0 a 100 entre 2019 y 2026): umbral de Bajo el promedio en 45 (naranja) y Alerta de Cuello de Botella en 70 (rojo).",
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
                  "Automatizamos la auditoría de datos (src/clean_data.py), detectando 9 fallos AIS y validando 100% de consistencia en 2,890 días.",
                  "Transformamos los hallazgos exploratorios (rezago hídrico de 9 meses y cupos prioritarios) en gráficos limpios y 30 variables sin fuga temporal.",
                  "Comparamos 5 modelos clásicos y elegimos Ridge Regression para el pronóstico a 14 días (2.25 MAE y 79.0% de acierto real en la banda del 80%) junto con un detector de estrés de 0 a 100.",
                  "Conectamos GitHub Actions con GitHub Pages y Chart.js para actualizar el sitio sin servidores pagos. Todos los scripts están en el repositorio de GitHub.",
                ],
              },
            ],
          },
          level3: {
            audience: "Nivel 3: Científicos de datos",
            readTime: "7 min de lectura",
            intro:
              "Los mismos 7 pasos con foco en decisiones de ciencia de datos: correlación hidrológica, 30 variables sin fuga temporal, validación walk-forward en 5 modelos clásicos, bandas empíricas del 80% e Isolation Forest. Todo el código Python está enlazado en GitHub.",
            blocks: [
              {
                type: "heading",
                text: "1. El problema y vista en vivo",
              },
              {
                type: "paragraph",
                text: "Modelamos el monitoreo del Canal de Panamá como dos tareas conectadas: pronóstico recursivo diario a 14 días con bandas empíricas del 80% y puntaje no supervisado de estrés operativo (0 a 100). El flujo corre dos veces por semana en GitHub Actions y alimenta el panel vivo de Chart.js.",
              },
              {
                type: "callout",
                title: "Desafío principal de modelado",
                text: "Durante la sequía de El Niño 2023 a 2024, los tránsitos cayeron a 15 a 19 barcos/día, por debajo de cualquier mínimo visto al entrenar con 2019 a 2022. Esa caída ofrece una comparación clásica y muy clara de por qué los modelos lineales manejan mínimos inéditos mejor que los modelos de árboles.",
              },
              {
                type: "pipelineDiagram",
                title: "Pipeline completo de modelado y despliegue",
                steps: [
                  {
                    station: "Paso 1",
                    title: "Ingesta",
                    desc: "2,890 días PortWatch + archivo y pronóstico 14d Open-Meteo",
                    tech: "fetch_data.py",
                    accent: "teal",
                  },
                  {
                    station: "Paso 2",
                    title: "Limpieza y Features",
                    desc: "Filtra 9 fallos AIS y genera 30 variables con shift>=1",
                    tech: "clean + features.py",
                    accent: "blue",
                  },
                  {
                    station: "Paso 3",
                    title: "Validación y Estrés",
                    desc: "Walk-Forward 5 bloques (5 modelos clásicos), bandas Ridge e IsoForest",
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
                  "Todos los scripts de entrenamiento, validación y exportación están disponibles en el repositorio de GitHub mediante el botón superior.",
              },
              {
                type: "heading",
                text: "2. Recolección de datos y estructura del proyecto",
              },
              {
                type: "paragraph",
                text: "Descargamos 2,890 registros diarios continuos (enero 2019 hasta hoy) desde el ArcGIS FeatureServer de IMF PortWatch (portid='chokepoint2') con conteos y capacidad DWT en cinco clases de barcos, unidos a precipitación diaria, temperatura y evapotranspiración de referencia (ET0) de Open-Meteo sobre el Lago Gatún (9.15N, 79.92W). La lógica exacta de paginación vive en src/fetch_data.py en GitHub.",
              },
              {
                type: "heading",
                text: "3. Limpieza y control de calidad de los datos",
              },
              {
                type: "paragraph",
                text: "En src/clean_data.py (en GitHub), la auditoría detectó 9 picos de reprocesamiento AIS entre 65 y 126 barcos/día (8 días seguidos en ene a feb 2020 y el 13 de julio de 2026), muy por encima del límite físico de las esclusas (máximo real: 43 barcos/día). Se marcan con is_ais_artifact, se interpola n_total_clean solo para mantener continuidad de rezagos y se excluyen los 9 días de las etiquetas de entrenamiento y evaluación CV. Las sumas contables (n_cargo + n_tanker == n_total) cumplen con 0 errores y los 332 días activos de Ro-Ro con 0 DWT quedan documentados.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figura 1 (tránsitos diarios crudos de PortWatch): los 9 puntos rojos señalan los artefactos AIS (>48 barcos/día) excluidos de la evaluación CV.",
              },
              {
                type: "heading",
                text: "4. Patrones clave encontrados en los datos",
              },
              {
                type: "paragraph",
                text: "El análisis de rezagos confirmó la lentitud de respuesta del embalse: la lluvia acumulada de 30 días casi no correlaciona con el promedio de 14 días de barcos (r = +0.025), mientras el balance hídrico neto a 270 días (lluvia menos ET0) sube más de 12 veces hasta r = +0.307.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_water_vs_ships.png",
                caption:
                  "Figura 2 (tránsitos diarios limpios arriba vs. balance hídrico neto de 270 días abajo): el déficit de 2023 precedió directamente el mínimo de 19.4 barcos/día en enero de 2024.",
              },
              {
                type: "paragraph",
                text: "La mezcla por tipo de buque en ene a abr 2024 vs. 2022 mostró fuerte asimetría: contenedores bajaron solo 11.0% (7.8 a 6.9/día) gracias a cupos subastados, mientras graneleros cayeron 72.0% (7.3 a 2.0/día) y carga general 54.7%. Como Dry Bulk se contrae primero ante escasez de agua, su media de 14 días aporta señal clave al detector de estrés.",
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
                text: "En src/features.py (disponible en GitHub) diseñamos 30 variables con causalidad temporal estricta (todos los rezagos y ventanas móviles usan shift >= 1 para garantizar cero fuga de datos):",
              },
              {
                type: "table",
                title: "Familias de variables construidas (src/features.py, 30 variables)",
                headers: ["Grupo de variables", "Columnas exactas", "Señal capturada"],
                rows: [
                  [
                    "<strong>1. Calendario y Estación (6)</strong>",
                    "<code>dow_sin</code>, <code>dow_cos</code>, <code>doy_sin</code>, <code>doy_cos</code>, <code>is_dry_season</code>, <code>is_tuesday</code>",
                    "Ciclos semanales y anuales, estación seca (ene a abr) y caída operativa de los martes (~30.3 vs 31.1 barcos/día).",
                  ],
                  [
                    "<strong>2. Rezagos de tráfico (6)</strong>",
                    "<code>lag_1</code>, <code>lag_2</code>, <code>lag_3</code>, <code>lag_7</code>, <code>lag_14</code>, <code>lag_28</code>",
                    "Conteos pasados de corto y mediano plazo con rezago mínimo de 1 día.",
                  ],
                  [
                    "<strong>3. Tendencia y Momentum (9)</strong>",
                    "<code>roll_mean_7/14/30/60</code>, <code>roll_std_14</code>, <code>ewm_mean_7/21</code>, <code>momentum_7_vs_30</code>, <code>momentum_14_vs_60</code>",
                    "Nivel operativo reciente, volatilidad local y dirección de la tendencia de 1 a 8 semanas.",
                  ],
                  [
                    "<strong>4. Hidrología Gatún (9)</strong>",
                    "<code>rain_30/90/180/270d</code>, <code>water_bal_90/180/270d</code>, <code>temp_mean_30d</code>, <code>dry_days_30d</code>",
                    "Lluvia acumulada, balance hídrico neto (lluvia menos ET0), presión de calor y rachas secas.",
                  ],
                ],
              },
              {
                type: "paragraph",
                text: "Comparamos 5 modelos clásicos y transparentes con validación walk-forward expansiva en 5 bloques anuales de 2022 a 2026 (1,793 días fuera de muestra, sin mezcla aleatoria): promedio móvil de 7 días (base), Decision Tree, Random Forest, Linear Regression y Ridge Regression. Los resultados muestran tres lecciones muy claras. Primero, Random Forest supera a un solo Decision Tree (2.439 vs. 2.598 MAE) porque promediar muchos árboles reduce el sobreajuste. Segundo, los dos modelos lineales superan a ambos modelos de árboles durante la sequía de 2024 (Ridge 2.312 y Linear 2.328 vs. Random Forest 2.775 y Decision Tree 3.103 en 2024) porque los árboles solo predicen promedios dentro del rango visto al entrenar y quedan estancados arriba de los mínimos históricos. Tercero, Ridge Regression supera a Linear Regression simple (2.247 vs. 2.277 MAE, y 0.848 vs. 0.942 en MAE semanal) porque la regularización L2 estabiliza los pesos entre rezagos y lluvias correlacionadas:",
              },
              {
                type: "table",
                title: "Resultados de los 5 modelos clásicos (Walk-Forward CV 2022 a 2026, 1,793 días)",
                headers: ["Modelo", "MAE Diario", "RMSE Diario", "MAPE", "MAE Semanal", "vs. Promedio 7d"],
                highlightRows: [4],
                rows: [
                  ["Baseline: 7-Day Moving Avg", "2.298", "2.899", "7.80%", "0.884", "Base"],
                  ["Decision Tree", "2.598", "3.278", "9.18%", "1.372", "+13.1%"],
                  ["Random Forest", "2.439", "3.085", "8.59%", "1.206", "+6.1%"],
                  ["Linear Regression", "2.277", "2.878", "7.75%", "0.942", "-0.9%"],
                  ["Ridge Regression (Elegido)", "2.247", "2.833", "7.70%", "0.848", "-2.2%"],
                ],
              },
              {
                type: "paragraph",
                text: "Para construir un rango esperado del 80% de forma transparente y sin cajas negras, tomamos el percentil 10 (-3.56 barcos/día) y el percentil 90 (+3.51 barcos/día) de los errores históricos fuera de muestra de Ridge Regression en cada bloque de entrenamiento (en src/train_evaluate.py en GitHub). En los 1,793 días evaluados de 2022 a 2026, el tráfico real cayó dentro de esta banda en el 79.0% de los días (y en el 80.8% durante la ventana de sequía de oct 2023 a abr 2024), con un ancho promedio de 7.08 barcos/día.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 5 (zoom al backtest walk-forward oct 2023 a abr 2024): barcos reales diarios (puntos), tendencia real (negro), pronóstico de Ridge Regression (verde punteado) y banda empírica de error del 80% (celeste).",
              },
              {
                type: "paragraph",
                text: "Para detectar cuellos de botella, un Isolation Forest entrenado solo con operación saludable 2019 a 2022 (tránsitos 14d, DWT, graneleros y balance hídrico 270d) se combina con un Z-score de tráfico en un Puntaje de Estrés de 0 a 100 (Normal menor a 45, Bajo el promedio 45 a 69, Alerta de Cuello de Botella 70+). Sin etiquetas manuales, marcó 92.0% de nov 2023 a may 2024 como Alerta de Cuello de Botella con 0 falsas alertas rojas en 2025 y 2026.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_bottleneck_detector.png",
                caption:
                  "Figura 6 (detector Isolation Forest + Z-Score, 2019 a 2026): umbral de Bajo el promedio en 45 (naranja) y Alerta de Cuello de Botella en 70 (rojo), marcando automáticamente el 92.0% de la crisis 2023 a 2024.",
              },
              {
                type: "heading",
                text: "6. Actualización automática en la web",
              },
              {
                type: "paragraph",
                text: "Automatizamos todo el ciclo de producción con src/run_pipeline.py y GitHub Actions (.github/workflows/update-panama-canal.yml en GitHub). Cada miércoles y domingo el flujo reentrena Ridge Regression y recalcula sus bandas empíricas de percentiles 10 y 90 con todo el historial limpio, genera el pronóstico recursivo a 14 días usando el clima futuro de Open-Meteo y publica el JSON y las gráficas actualizadas en GitHub Pages. Para una segunda versión identificamos tres mejoras concretas: sumar el nivel oficial del Lago Gatún de la ACP (pies PLD), ajustar el rezago semanal de PortWatch (de 5 a 6 días) y añadir índices globales de flete marítimo para choques externos como el Mar Rojo.",
              },
              {
                type: "heading",
                text: "7. Resumen de los pasos efectuados",
              },
              {
                type: "bullets",
                items: [
                  "Integramos 2,890 días de IMF PortWatch con hidrología de Open-Meteo en Gatún, excluyendo 9 picos AIS de la evaluación CV.",
                  "Creamos 30 variables estrictas con shift>=1 capturando rezagos, efecto martes, momentum y balance hídrico de 270 días (r = +0.307).",
                  "Comparamos 5 modelos clásicos en 5 bloques walk-forward (2022 a 2026, 1,793 días), eligiendo Ridge Regression (2.247 MAE, -2.2% frente al promedio de 7 días y -7.9% frente a Random Forest) por su estabilidad durante caídas por sequía.",
                  "Construimos bandas transparentes del 80% con los percentiles 10 y 90 de los errores de Ridge (79.0% de cobertura real, 7.08 barcos/día de ancho) y detectamos 92.0% de la crisis 2023 a 2024 con Isolation Forest + Z-Score sin falsas alertas rojas en 2025 y 2026.",
                  "Automatizamos la inferencia a 14 días y la publicación en GitHub Actions. Todo el código fuente está disponible en el repositorio de GitHub.",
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
