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
        id: "slot-1",
        isPlaceholder: true,
        slotLabel: "Project Slot 01",
        category: "data-science",
        categoryLabel: "Data Science & Models",
        title: "First Project Coming Soon",
        summary:
          "This space is ready for a data science project using machine learning models, data mining, and statistics to make useful predictions.",
        tags: ["Data Science", "Models", "Coming Soon"],
        levels: {
          level1: {
            audience: "Level 1: No Tech Needed",
            readTime: "2 min read",
            intro:
              "Written for anyone with no background in technology. Clear everyday language focused on the real problem and what we learned.",
            blocks: [
              { type: "heading", text: "What this project is about" },
              {
                type: "paragraph",
                text: "Here you will write your opening story in simple words. Explain the real-world problem as if you were telling a friend or a manager over coffee, without using technical terms.",
              },
              {
                type: "paragraph",
                text: "Keep paragraphs short and easy to read. Focus on why the problem matters and what question you wanted to answer with data.",
              },
              {
                type: "figure",
                label: "Figure 01 (Optional)",
                placeholderText:
                  "Add a simple final chart or screenshot here to show the main result visually.",
                caption:
                  "Figure 1: Example spot for a clean visual that supports your explanation.",
              },
              { type: "heading", text: "What I found and why it helps" },
              {
                type: "paragraph",
                text: "Summarize the most useful findings in plain English and share what decision a person or company can make thanks to this project.",
              },
              {
                type: "bullets",
                items: [
                  "First clear takeaway anyone can understand",
                  "Second takeaway showing practical value",
                  "Simple recommendation for next steps",
                ],
              },
            ],
          },
          level2: {
            audience: "Level 2: General Tech",
            readTime: "4 min read",
            intro:
              "Written for readers who have general knowledge of technology and data tools. Covers the data source, workflow, tools, and main insights.",
            blocks: [
              { type: "heading", text: "Data source and preparation" },
              {
                type: "paragraph",
                text: "Here you explain where the dataset came from, how big it was, and what steps you took to clean it using tools like Python, SQL, or Excel.",
              },
              {
                type: "bullets",
                items: [
                  "Cleaned missing values and duplicate records",
                  "Organized dates, categories, and key metrics",
                  "Checked data quality before building charts or models",
                ],
              },
              {
                type: "figure",
                label: "Figure 01 (Optional)",
                placeholderText:
                  "Add a chart showing trends, comparisons, or an interactive dashboard view.",
                caption:
                  "Figure 1: Visual breakdown showing how patterns appeared during analysis.",
              },
              { type: "heading", text: "How the solution works" },
              {
                type: "paragraph",
                text: "Walk through your main steps from raw data to final output. Mention which tools did each part of the job and what patterns stood out most.",
              },
            ],
          },
          level3: {
            audience: "Level 3: Data Scientists",
            readTime: "6 min read",
            intro:
              "Written for data scientists and technical reviewers. Covers modeling decisions, data mining methods, validation metrics, limitations, and code.",
            blocks: [
              { type: "heading", text: "Methodology and feature engineering" },
              {
                type: "paragraph",
                text: "Write your full technical reasoning here. Explain how you selected variables, handled class balance or scaling, and why you chose specific models over simpler baselines.",
              },
              {
                type: "figure",
                label: "Figure 01 (Optional)",
                placeholderText:
                  "Add model comparison plots, feature importance, or error analysis figures here.",
                caption:
                  "Figure 1: Model evaluation or feature importance visual.",
              },
              { type: "heading", text: "Validation and code structure" },
              {
                type: "paragraph",
                text: "Document your train and test split, cross-validation setup, main metrics, and honest limitations of the dataset.",
              },
              {
                type: "code",
                title: "Example Python Snippet",
                language: "Python",
                code: `from sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\nX_train, X_test, y_train, y_test = train_test_split(\n    features, target, test_size=0.2, random_state=42\n)\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint(classification_report(y_test, predictions))`,
              },
              { type: "heading", text: "Limitations and future work" },
              {
                type: "bullets",
                items: [
                  "Note any data bias or missing features",
                  "Explain what you would improve with more data or time",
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
        id: "slot-1",
        isPlaceholder: true,
        slotLabel: "Proyecto 01",
        category: "data-science",
        categoryLabel: "Ciencia de Datos y Modelos",
        title: "Primer proyecto próximamente",
        summary:
          "Este espacio está listo para un proyecto de ciencia de datos usando modelos de machine learning, minería de datos y estadística para hacer predicciones útiles.",
        tags: ["Ciencia de Datos", "Modelos", "Próximamente"],
        levels: {
          level1: {
            audience: "Nivel 1: Sin nivel técnico",
            readTime: "2 min de lectura",
            intro:
              "Escrito para cualquier persona sin experiencia en tecnología. Lenguaje sencillo enfocado en el problema real y lo que descubrimos.",
            blocks: [
              { type: "heading", text: "De qué trata este proyecto" },
              {
                type: "paragraph",
                text: "Aquí escribirás la historia inicial con palabras simples. Explica el problema real como si se lo contaras a un amigo o a un gerente, sin términos técnicos.",
              },
              {
                type: "paragraph",
                text: "Usa párrafos cortos y fáciles de leer. Enfócate en por qué importa el problema y qué pregunta querías responder con datos.",
              },
              {
                type: "figure",
                label: "Figura 01 (Opcional)",
                placeholderText:
                  "Agrega aquí un gráfico simple o una captura para mostrar el resultado principal de forma visual.",
                caption:
                  "Figura 1: Espacio de ejemplo para una imagen clara que acompañe tu explicación.",
              },
              { type: "heading", text: "Qué encontré y cómo ayuda" },
              {
                type: "paragraph",
                text: "Resume los hallazgos más útiles en lenguaje cotidiano y explica qué decisión puede tomar una persona o empresa gracias a este análisis.",
              },
              {
                type: "bullets",
                items: [
                  "Primer hallazgo claro que cualquiera puede entender",
                  "Segundo hallazgo que muestra valor práctico",
                  "Recomendación sencilla para los siguientes pasos",
                ],
              },
            ],
          },
          level2: {
            audience: "Nivel 2: Conocimiento general",
            readTime: "4 min de lectura",
            intro:
              "Escrito para lectores con nociones generales de tecnología y herramientas de datos. Cubre la fuente de datos, el flujo de trabajo y los hallazgos principales.",
            blocks: [
              { type: "heading", text: "Origen y preparación de los datos" },
              {
                type: "paragraph",
                text: "Aquí explicas de dónde salió el conjunto de datos, qué tamaño tenía y qué pasos seguiste para limpiarlo con Python, SQL o Excel.",
              },
              {
                type: "bullets",
                items: [
                  "Limpieza de valores vacíos y registros duplicados",
                  "Organización de fechas, categorías y métricas clave",
                  "Validación de calidad antes de crear gráficos o modelos",
                ],
              },
              {
                type: "figure",
                label: "Figura 01 (Opcional)",
                placeholderText:
                  "Agrega aquí un gráfico de tendencias, comparaciones o vista de dashboard.",
                caption:
                  "Figura 1: Vista visual que muestra cómo aparecieron los patrones durante el análisis.",
              },
              { type: "heading", text: "Cómo funciona la solución" },
              {
                type: "paragraph",
                text: "Recorre los pasos principales desde los datos originales hasta el resultado final, explicando qué herramienta usaste en cada etapa.",
              },
            ],
          },
          level3: {
            audience: "Nivel 3: Científicos de datos",
            readTime: "6 min de lectura",
            intro:
              "Escrito para científicos de datos y evaluadores técnicos. Cubre decisiones de modelado, minería de datos, métricas de validación, límites y código.",
            blocks: [
              { type: "heading", text: "Metodología e ingeniería de variables" },
              {
                type: "paragraph",
                text: "Escribe aquí tu razonamiento técnico completo. Explica cómo elegiste variables, cómo manejaste el desbalance o escalado y por qué elegiste ciertos modelos frente a una base simple.",
              },
              {
                type: "figure",
                label: "Figura 01 (Opcional)",
                placeholderText:
                  "Agrega aquí comparaciones de modelos, importancia de variables o análisis de errores.",
                caption:
                  "Figura 1: Gráfico de evaluación del modelo o importancia de variables.",
              },
              { type: "heading", text: "Validación y estructura del código" },
              {
                type: "paragraph",
                text: "Documenta la división de entrenamiento y prueba, validación cruzada, métricas principales y las limitaciones reales del conjunto de datos.",
              },
              {
                type: "code",
                title: "Ejemplo en Python",
                language: "Python",
                code: `from sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\nX_train, X_test, y_train, y_test = train_test_split(\n    features, target, test_size=0.2, random_state=42\n)\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint(classification_report(y_test, predictions))`,
              },
              { type: "heading", text: "Limitaciones y trabajo futuro" },
              {
                type: "bullets",
                items: [
                  "Señala sesgos posibles o variables faltantes",
                  "Explica qué mejorarías con más datos o tiempo",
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
