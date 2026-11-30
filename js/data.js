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
        image: "assets/images/projects/panama-canal/l1_01_drought_story.png",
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
            readTime: "3 min read",
            intro:
              "Plain English, zero jargon. How rainfall over one freshwater lake in Panama affects global shipping — and how this live monitor spots traffic slowdowns early.",
            blocks: [
              {
                type: "heading",
                text: "The problem (in 2 sentences)",
              },
              {
                type: "paragraph",
                text: "Every ship crossing the Panama Canal relies on massive amounts of fresh water from Gatun Lake to raise and lower the locks. When rainfall stays low for several months in a row, the lake drops and the Canal has to restrict daily ship traffic — causing slower deliveries and higher shipping costs worldwide.",
              },
              {
                type: "heading",
                text: "What this project does",
              },
              {
                type: "paragraph",
                text: "It is a live, automated monitor for the Panama Canal that refreshes twice a week on its own and does three simple things:",
              },
              {
                type: "bullets",
                items: [
                  "Tracks live ships and rain: pulls daily ship counts from public satellite data and daily rainfall over Gatun Lake.",
                  "Forecasts the next 14 days: estimates how many ships will cross each day, showing a realistic low-to-high range (for example, 24 to 32 ships/day) instead of guessing one rigid number.",
                  "Turns on a traffic-light alert: classifies the Canal as Normal, Elevated Stress, or Bottleneck Alert whenever crossings drop unusually low.",
                ],
              },
              { type: "liveWidget", widgetId: "panama-canal-live" },
              {
                type: "heading",
                text: "Finding 1: Low rainfall takes months to hit the Canal",
              },
              {
                type: "paragraph",
                text: "One dry week does not disrupt the Canal because Gatun Lake stores water over many months. What hurts is a long stretch of dry weather: in 2023, total rainfall fell roughly 23% below normal, and months later (January 2024) daily traffic dropped from around 32 ships a day down to 19.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_01_drought_story.png",
                caption:
                  "Figure 1: Smooth 30-day average of daily Panama Canal crossings (2019–2026), showing the sharp 2023–2024 drought drop and recovery.",
              },
              {
                type: "heading",
                text: "Finding 2: Not every ship type felt the drought equally",
              },
              {
                type: "paragraph",
                text: "When transit slots became scarce in early 2024, container ships carrying everyday store goods (clothing, electronics, retail products) paid extra for reserved slots and barely slowed down (-11%). Meanwhile, ships carrying grain, coal, and fertilizer took the biggest hit (-72%) and had to reroute on much longer voyages.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_02_ships_hit.png",
                caption:
                  "Figure 2: How much each ship type dropped during the Jan–Apr 2024 drought peak compared to a normal year (2022).",
              },
              {
                type: "heading",
                text: "Finding 3: Real-world satellite data comes messy",
              },
              {
                type: "paragraph",
                text: "Before building any forecast, checking the raw satellite feed revealed 9 impossible glitch days — including one day claiming 126 ships crossed, even though the Canal physically maxes out around 43 ships per day. Catching and cleaning those sensor errors first was essential for reliable predictions.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_03_data_glitches.png",
                caption:
                  "Figure 3: Raw daily satellite counts vs. the Canal's realistic physical limit — 9 extreme glitch spikes stood out immediately during auditing.",
              },
              {
                type: "heading",
                text: "How well does it work?",
              },
              {
                type: "bullets",
                items: [
                  "Tested on real years (2022–2026): predictions stay within an average margin of about ±2 ships per day.",
                  "Honest uncertainty ranges: real daily traffic lands inside the predicted low-to-high range 8 out of 10 times — matching the 80% target.",
                  "Automatic crisis detection: the traffic-light detector flagged 96% of the 2023–2024 drought bottleneck on its own, without anyone marking the drought dates in advance.",
                ],
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/l1_04_forecast_accuracy.png",
                caption:
                  "Figure 4: Real weekly Canal traffic vs. our model's predictions (using only past data) and its 80% expected range through the 2024 drought and recovery.",
              },
            ],
          },
          level2: {
            audience: "Level 2: General Tech",
            readTime: "5 min read",
            intro:
              "Written for readers with general tech and data familiarity. Covers the free live APIs, data cleaning discoveries, 5-step automated architecture, and key analytical findings.",
            blocks: [
              { type: "liveWidget", widgetId: "panama-canal-live" },
              {
                type: "heading",
                text: "Live data sources and automated 5-step architecture",
              },
              {
                type: "paragraph",
                text: "Instead of using a static Kaggle file, this project pulls live data from two free, zero-API-key REST endpoints: IMF PortWatch (satellite AIS ship counts and deadweight cargo capacity for Panama Canal chokepoint2, covering 2,883+ daily records from January 2019 onward) and Open-Meteo (historical daily rainfall, temperature, and evapotranspiration over Gatun Lake at 9.15°N, 79.92°W plus a 14-day live weather forecast).",
              },
              {
                type: "bullets",
                items: [
                  "1. Ingest (Python + requests): Paginated ArcGIS REST queries fetch the full PortWatch history while Open-Meteo supplies aligned historical and 14-day forecast weather.",
                  "2. Clean & Audit (Pandas): Enforces a continuous daily calendar, verifies accounting totals, and removes satellite sensor artifacts.",
                  "3. Forecast & Detect Stress (Scikit-learn): Trains a time-series ensemble for 14-day predictions with 80% uncertainty bands, plus an anomaly detector scoring Canal stress from 0 to 100.",
                  "4. Schedule Automatically (GitHub Actions): A scheduled workflow re-runs the entire pipeline twice weekly (after PortWatch's Tuesday release) and commits a fresh JSON file.",
                  "5. Live Frontend (Chart.js): This portfolio page reads assets/data/panama-canal-forecast.json directly—keeping charts live at $0 hosting cost.",
                ],
              },
              {
                type: "heading",
                text: "Real-world data quality catches during cleaning",
              },
              {
                type: "paragraph",
                text: "Auditing real API data uncovered two classic production issues that would have corrupted a naive model if left unchecked:",
              },
              {
                type: "bullets",
                items: [
                  "AIS satellite spike artifacts: 9 out of 2,883 days (eight consecutive days in Jan–Feb 2020 plus July 13, 2026) reported 65 to 126 ships/day—physically impossible given Canal lock throughput (real maximum: 43 ships/day). Flagging and interpolating these glitches lowered dataset std from 5.32 to 4.15.",
                  "Vessel capacity quirk: All accounting identities passed 100% (n_cargo + n_tanker = n_total on every row), while 332 active Ro-Ro (vehicle carrier) days recorded 0 metric tons of deadweight capacity because car carriers are measured by vehicle units rather than cargo weight.",
                ],
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/01_transits_and_drought.png",
                caption:
                  "Figure 1: Cleaned daily Panama Canal transits aligned with Gatun Lake's 270-day net water balance (precipitation minus evapotranspiration).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/02_vessel_mix_shift.png",
                caption:
                  "Figure 2: Vessel-mix resilience analysis showing how auctioned priority slots protected container traffic (-11.0%) while dry bulk (-72.0%) and general cargo (-54.7%) absorbed the drought restrictions.",
              },
            ],
          },
          level3: {
            audience: "Level 3: Data Scientists",
            readTime: "7 min read",
            intro:
              "Written for data scientists and ML reviewers. Covers hydrological feature engineering, why raw tree models failed under regime shift, residual-anchored modeling, Conformalized Quantile Regression (CQR), and Isolation Forest bottleneck detection.",
            blocks: [
              { type: "liveWidget", widgetId: "panama-canal-live" },
              {
                type: "heading",
                text: "Hydrological & leakage-free feature engineering",
              },
              {
                type: "paragraph",
                text: "Exploratory lag analysis confirmed that short-term rainfall has almost no immediate effect on daily transits (30-day rain correlation r = +0.025), because Gatun Lake integrates water over months. Extending the window to 270-day net water balance (precipitation minus FAO reference evapotranspiration ET0) raised correlation to r = +0.307. All 30 features enforce strict temporal causality (shifts >= 1 day): multi-horizon traffic lags (1, 2, 3, 7, 14, 28), rolling means/volatility (7, 14, 30, 60), exponentially weighted means, momentum spreads (7d vs 30d, 14d vs 60d), cyclical day-of-week/day-of-year encodings, a Tuesday operational dip indicator, and rolling 30–270d watershed balances.",
              },
              {
                type: "heading",
                text: "Walk-forward CV and solving tree extrapolation under drought",
              },
              {
                type: "paragraph",
                text: "Every model was evaluated with 5-fold expanding-window walk-forward CV spanning 2022–2026 (1,778 out-of-sample days, excluding the 9 AIS glitch days). An important diagnostic emerged on the 2023–2024 drought folds: standard tree models (HistGradientBoosting MAE 2.56, Random Forest MAE 2.46) underperformed simple Ridge regression (MAE 2.25) because decision trees cannot extrapolate below historical y_train leaf floors when daily transits collapsed to 15–20 ships/day.",
              },
              {
                type: "paragraph",
                text: "Wrapping tree models in a ResidualAnchorRegressor—predicting the detrended residual (y - roll_mean_14) and adding the anchor back—solved regime-shift extrapolation immediately: HistGradientBoosting MAE dropped from 2.555 to 2.300, Random Forest dropped from 2.464 to 2.269, and the production Ridge + Residual HistGBM ensemble achieved 2.252 daily MAE (2.837 RMSE, 7.71% MAPE, 0.909 weekly-avg MAE)—a 19.8% MAE reduction over the Naive (t-1) baseline (2.809 MAE) while beating both 7-day (2.297) and 30-day (2.344) moving averages.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figure 1: Out-of-sample walk-forward backtest (2023–2026) with calibrated 80% CQR intervals (left) and 5-fold CV MAE benchmark across all baselines and ML models (right).",
              },
              {
                type: "heading",
                text: "Conformalized Quantile Regression (CQR) & Bottleneck Detection",
              },
              {
                type: "paragraph",
                text: "Raw quantile tree models initially under-covered at 64.9% for a nominal 80% band due to distribution shift. Applying split-Conformalized Quantile Regression (calibrating non-conformity scores on the trailing chronological 20% of each training fold) lifted empirical out-of-sample coverage across 2022–2026 to 80.1% with an average interval width of 7.27 ships/day.",
              },
              {
                type: "paragraph",
                text: "For stress monitoring, an unsupervised Isolation Forest fit on healthy 2019–2022 operations (14d transits, DWT capacity, dry-bulk volume, and 270d water balance) is blended with a pre-drought traffic Z-score into a 0–100 Canal Stress Index. Without supervised labels, it flagged 95.8% of days during the Nov 2023 – May 2024 drought crisis as Bottleneck Alert.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_anomalies_and_drivers.png",
                caption:
                  "Figure 2: Canal Stress Index and Bottleneck Alert regimes across 2019–2026 (left) alongside incremental holdout permutation feature importance above the 14-day rolling anchor (right).",
              },
              {
                type: "code",
                title: "Residual-Anchored Forecasting & Split-CQR Calibration (Python)",
                language: "Python",
                code: `class ResidualAnchorRegressor(BaseEstimator, RegressorMixin):
    """Predicts (y - roll_mean_14) so tree models extrapolate cleanly under drought shifts."""
    def __init__(self, base_estimator, anchor_col="roll_mean_14"):
        self.base_estimator = base_estimator
        self.anchor_col = anchor_col

    def fit(self, X, y):
        self.estimator_ = clone(self.base_estimator)
        self.estimator_.fit(X, np.asarray(y, float) - X[self.anchor_col].to_numpy(float))
        return self

    def predict(self, X):
        return X[self.anchor_col].to_numpy(float) + self.estimator_.predict(X)


def calibrate_conformal_margin(y_cal, q_low_cal, q_high_cal, alpha=0.20):
    """Split-conformalized quantile regression margin for exact (1 - alpha) coverage."""
    scores = np.maximum(q_low_cal - y_cal, y_cal - q_high_cal)
    q_level = min(np.ceil((1.0 - alpha) * (len(scores) + 1)) / len(scores), 1.0)
    return float(np.quantile(scores, q_level))`,
              },
              {
                type: "heading",
                text: "Honest limitations and next iterations",
              },
              {
                type: "bullets",
                items: [
                  "Weekly reporting lag: IMF PortWatch refreshes on Tuesdays (~5–6 day lag), so the first days of each 14-day recursive forecast bridge the reporting gap before projecting forward.",
                  "Hydrology proxy vs. direct reservoir level: Gatun precipitation minus ET0 captures watershed inflow well, but integrating official ACP Gatun Lake elevation (ft PLD) and draft restriction advisories would sharpen multi-month drought turning points.",
                  "Demand shocks outside weather: Global maritime trade shifts (such as Red Sea / Suez rerouting or tariff surges) affect vessel arrivals independently of Panamanian rainfall; adding global container freight indices is a natural v2 upgrade.",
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
        image: "assets/images/projects/panama-canal/01_transits_and_drought.png",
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
            readTime: "3 min de lectura",
            intro:
              "Escrito para cualquier persona sin experiencia técnica. Por qué la lluvia sobre un solo lago en Panamá impacta el comercio mundial y cómo los datos satelitales ayudan a anticipar congestiones.",
            blocks: [
              { type: "liveWidget", widgetId: "panama-canal-live" },
              {
                type: "heading",
                text: "Por qué un lago en Panamá importa al mundo entero",
              },
              {
                type: "paragraph",
                text: "A diferencia del Canal de Suez, que está al nivel del mar, el Canal de Panamá funciona como una escalera de agua dulce. Cada barco que cruza necesita alrededor de 200 millones de litros de agua del Lago Gatún para llenar sus esclusas. Cuando llueve menos de lo normal durante varios meses —como ocurrió con la sequía de El Niño en 2023–2024—, el Canal se ve obligado a reducir cuántos barcos pueden pasar cada día.",
              },
              {
                type: "paragraph",
                text: "Construí un sistema en vivo que combina conteos diarios de barcos desde satélites con las lluvias sobre el Lago Gatún. Dos veces por semana se actualiza automáticamente, estima el tráfico de los próximos 14 días y muestra una alerta temprana si el Canal entra en estrés operativo.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/01_transits_and_drought.png",
                caption:
                  "Figura 1: Casi ocho años de tránsitos diarios del Canal de Panamá (arriba) frente al balance hídrico de 9 meses del Lago Gatún (abajo). Tras la sequía de 2023, el tráfico cayó más de 40 % hasta 19.4 barcos/día en enero de 2024.",
              },
              {
                type: "heading",
                text: "El hallazgo clave: no todos los barcos sufrieron igual",
              },
              {
                type: "paragraph",
                text: "Al analizar los cinco tipos de buques comerciales surgió una historia muy clara sobre el comercio global. Cuando los cupos escasearon a inicios de 2024, los portacontenedores que transportan productos de consumo casi no se detuvieron porque las navieras pagaron cupos prioritarios. En cambio, los barcos graneleros (dry bulk), que llevan granos, carbón y fertilizantes, absorbieron casi todo el impacto y tuvieron que desviarse por rutas mucho más largas.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/02_vessel_mix_shift.png",
                caption:
                  "Figura 2: En el pico de sequía (ene–abr 2024 frente a 2022), los buques graneleros cayeron 72.0 % mientras los portacontenedores bajaron solo 11.0 %.",
              },
              {
                type: "heading",
                text: "Cómo ayuda a tomar mejores decisiones",
              },
              {
                type: "bullets",
                items: [
                  "Visibilidad en vivo sin hojas manuales: cualquier persona puede revisar el estado actual del Canal (Normal, Estrés Elevado o Alerta de Cuello de Botella) y la proyección a 14 días en segundos.",
                  "Mejor planificación logística: anticipar caídas de tráfico —y saber qué tipo de carga se ve afectada primero— permite a importadores y navieras ajustar rutas e inventarios con tiempo.",
                  "Rangos realistas en lugar de falsa precisión: el gráfico muestra una banda del 80 % (escenario bajo y alto) para evaluar tanto el valor esperado como el margen de riesgo.",
                ],
              },
            ],
          },
          level2: {
            audience: "Nivel 2: Conocimiento general",
            readTime: "5 min de lectura",
            intro:
              "Escrito para lectores con nociones generales de tecnología y datos. Cubre las APIs gratuitas en vivo, hallazgos de limpieza de datos, la arquitectura automatizada en 5 pasos y los patrones principales.",
            blocks: [
              { type: "liveWidget", widgetId: "panama-canal-live" },
              {
                type: "heading",
                text: "Fuentes de datos en vivo y arquitectura automatizada",
              },
              {
                type: "paragraph",
                text: "En lugar de usar un archivo estático de Kaggle, este proyecto consulta dos APIs REST públicas sin clave: IMF PortWatch (tránsitos diarios y capacidad en toneladas DWT detectados por satélite AIS para el Canal de Panamá, chokepoint2, con más de 2,883 registros desde enero de 2019) y Open-Meteo (lluvia histórica, temperatura y evapotranspiración sobre el Lago Gatún en 9.15°N, 79.92°W más pronóstico a 14 días).",
              },
              {
                type: "bullets",
                items: [
                  "1. Ingesta (Python + requests): Consultas paginadas al servicio ArcGIS REST de PortWatch combinadas con clima histórico y pronosticado de Open-Meteo.",
                  "2. Limpieza y auditoría (Pandas): Garantiza un calendario diario continuo, valida sumas contables y corrige errores de sensores satelitales.",
                  "3. Pronóstico y detección de estrés (Scikit-learn): Entrena un ensamble de series de tiempo a 14 días con bandas del 80 % y un detector de anomalías con índice de estrés de 0 a 100.",
                  "4. Automatización (GitHub Actions): Un flujo programado ejecuta todo el pipeline dos veces por semana y guarda automáticamente el archivo JSON actualizado.",
                  "5. Visualización en vivo (Chart.js): Esta página lee directamente assets/data/panama-canal-forecast.json sin necesidad de servidores pagos.",
                ],
              },
              {
                type: "heading",
                text: "Hallazgos reales de calidad de datos",
              },
              {
                type: "paragraph",
                text: "Auditar datos reales de APIs permitió detectar dos problemas clásicos de producción que habrían distorsionado un modelo ingenuo:",
              },
              {
                type: "bullets",
                items: [
                  "Picos satelitales AIS irreales: 9 de 2,883 días (ocho días seguidos en ene–feb 2020 más el 13 de julio de 2026) reportaron entre 65 y 126 barcos/día, algo físicamente imposible para las esclusas (máximo real: 43 barcos/día). Marcarlos e interpolarlos redujo la desviación estándar de 5.32 a 4.15.",
                  "Particularidad de capacidad Ro-Ro: Todas las sumas contables cuadraron al 100 % (n_cargo + n_tanker = n_total), mientras 332 días con barcos Ro-Ro (transporte de vehículos) registraron 0 toneladas DWT porque su capacidad suele medirse por cantidad de autos y no por peso.",
                ],
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/01_transits_and_drought.png",
                caption:
                  "Figura 1: Tránsitos diarios limpios del Canal de Panamá alineados con el balance hídrico acumulado a 270 días del Lago Gatún (lluvia menos evapotranspiración).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/02_vessel_mix_shift.png",
                caption:
                  "Figura 2: Efecto de los cupos prioritarios por tipo de buque: los portacontenedores resistieron (-11.0 %) mientras graneleros (-72.0 %) y carga general (-54.7 %) absorbieron el recorte.",
              },
            ],
          },
          level3: {
            audience: "Nivel 3: Científicos de datos",
            readTime: "7 min de lectura",
            intro:
              "Escrito para científicos de datos y evaluadores técnicos. Detalla la ingeniería de variables hidrológicas, el problema de extrapolación de árboles en sequía, el modelado residual, Regresión Cuantílica Conformal (CQR) y detección con Isolation Forest.",
            blocks: [
              { type: "liveWidget", widgetId: "panama-canal-live" },
              {
                type: "heading",
                text: "Ingeniería de variables hidrológicas sin fuga temporal",
              },
              {
                type: "paragraph",
                text: "El análisis exploratorio confirmó que la lluvia de corto plazo casi no mueve los tránsitos inmediatos (correlación a 30 días r = +0.025), pues el Lago Gatún acumula agua durante meses. Extender la ventana al balance hídrico neto de 270 días (precipitación menos evapotranspiración de referencia ET0) elevó la correlación a r = +0.307. Las 30 variables respetan causalidad estricta (rezagos >= 1 día): rezagos de tráfico (1, 2, 3, 7, 14, 28), medias/volatilidad móviles, promedios exponenciales (EWM), momentum (7d vs 30d, 14d vs 60d), codificaciones cíclicas de calendario, efecto operativo de martes y balances hídricos de 30 a 270 días.",
              },
              {
                type: "heading",
                text: "Validación Walk-Forward y extrapolación de árboles bajo sequía",
              },
              {
                type: "paragraph",
                text: "Todos los modelos se evaluaron con validación cruzada walk-forward de ventana expansiva en 5 bloques (2022–2026, 1,778 días fuera de muestra, excluyendo los 9 días con artefacto AIS). En los bloques de sequía 2023–2024 apareció un hallazgo metodológico clave: los modelos de árboles estándar (HistGradientBoosting MAE 2.56, Random Forest MAE 2.46) quedaron por detrás de Ridge (MAE 2.25) porque los árboles no pueden extrapolar por debajo de los mínimos históricos de y_train cuando el tráfico cayó a 15–20 barcos/día.",
              },
              {
                type: "paragraph",
                text: "Envolver los árboles en un ResidualAnchorRegressor —prediciendo el residuo sin tendencia (y - roll_mean_14) y sumando el ancla de vuelta— resolvió la extrapolación de inmediato: HistGradientBoosting bajó de 2.555 a 2.300 MAE, Random Forest bajó de 2.464 a 2.269, y el ensamble de producción Ridge + HistGBM Residual logró 2.252 MAE diario (2.837 RMSE, 7.71 % MAPE, 0.909 MAE promedio semanal): una mejora del 19.8 % frente al baseline ingenuo (t-1, MAE 2.809), superando además las medias móviles de 7 días (2.297) y 30 días (2.344).",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/03_model_backtest.png",
                caption:
                  "Figura 1: Backtest walk-forward fuera de muestra (2023–2026) con bandas CQR del 80 % (izquierda) y comparación de MAE diario en 5 bloques frente a todos los baselines (derecha).",
              },
              {
                type: "heading",
                text: "Regresión Cuantílica Conformal (CQR) y Detección de Anomalías",
              },
              {
                type: "paragraph",
                text: "Los cuantiles crudos de árboles inicialmente cubrieron solo 64.9 % en una banda nominal del 80 % debido al cambio de régimen. Aplicar Split-Conformalized Quantile Regression (calibrando puntuaciones de no conformidad sobre el último 20 % cronológico de cada bloque de entrenamiento) elevó la cobertura empírica fuera de muestra a 80.1 % con un ancho promedio de 7.27 barcos/día.",
              },
              {
                type: "paragraph",
                text: "Para monitorear cuellos de botella, un Isolation Forest no supervisado entrenado sobre operación saludable 2019–2022 (tránsitos 14d, capacidad DWT, volumen granelero y balance hídrico 270d) se combina con un Z-score de tráfico en un Índice de Estrés (0–100). Sin etiquetas supervisadas, marcó el 95.8 % de los días de la crisis nov 2023 – may 2024 como Alerta de Cuello de Botella.",
              },
              {
                type: "figure",
                imagePath:
                  "assets/images/projects/panama-canal/04_anomalies_and_drivers.png",
                caption:
                  "Figura 2: Índice de Estrés del Canal y regímenes de alerta 2019–2026 (izquierda) junto con importancia incremental por permutación sobre el ancla móvil de 14 días (derecha).",
              },
              {
                type: "code",
                title: "Modelado Residual y Calibración Conformal CQR (Python)",
                language: "Python",
                code: `class ResidualAnchorRegressor(BaseEstimator, RegressorMixin):
    """Predice (y - roll_mean_14) para que los árboles extrapolen en sequías inéditas."""
    def __init__(self, base_estimator, anchor_col="roll_mean_14"):
        self.base_estimator = base_estimator
        self.anchor_col = anchor_col

    def fit(self, X, y):
        self.estimator_ = clone(self.base_estimator)
        self.estimator_.fit(X, np.asarray(y, float) - X[self.anchor_col].to_numpy(float))
        return self

    def predict(self, X):
        return X[self.anchor_col].to_numpy(float) + self.estimator_.predict(X)


def calibrate_conformal_margin(y_cal, q_low_cal, q_high_cal, alpha=0.20):
    """Margen Split-CQR para garantizar cobertura empírica cercana a (1 - alpha)."""
    scores = np.maximum(q_low_cal - y_cal, y_cal - q_high_cal)
    q_level = min(np.ceil((1.0 - alpha) * (len(scores) + 1)) / len(scores), 1.0)
    return float(np.quantile(scores, q_level))`,
              },
              {
                type: "heading",
                text: "Limitaciones honestas y próximos pasos",
              },
              {
                type: "bullets",
                items: [
                  "Rezago de publicación semanal: IMF PortWatch actualiza los martes (~5–6 días de rezago), por lo que los primeros días del horizonte recursivo cubren esa ventana antes de proyectar hacia adelante.",
                  "Proxy hidrológico vs. nivel oficial del embalse: El balance lluvia menos ET0 captura muy bien la recarga de la cuenca, pero incorporar elevación oficial del Lago Gatún (pies PLD) y avisos de calado de la ACP mejoraría los puntos de giro multimes.",
                  "Choques de demanda global: Factores ajenos al clima (desvíos en el Mar Rojo/Suez o cambios arancelarios) alteran llegadas de barcos; sumar índices globales de flete marítimo sería una mejora natural para una v2.",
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
