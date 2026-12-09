export const SUPPORTED_LANGUAGES = ["en", "it", "tr"];

export const DEFAULT_LANGUAGE = "en";

export const translations = {
  en: {
    meta: {
      title: "Cihan Ay — Architectural BIM & CAD Support Portfolio",
    },
    nav: {
      collaboration: "Collaboration",
      services: "Services",
      projects: "Projects",
      tools: "Software",
      about: "About",
      contact: "Contact",
      lightMode: "Light mode",
      darkMode: "Dark mode",
      cta: "Discuss a project",
      menu: "Menu",
      closeMenu: "Close",
      languageLabel: "Language selector",
    },
    hero: {
      eyebrow: "BIM · Architecture · Digital Construction",
      headlineLine1: "BIM expertise.",
      headlineLine2: "Clear outcomes.",
      description:
        "Architectural BIM modelling, CAD drafting, technical documentation and digital information workflows. Supporting architecture and engineering studios with reliable, project-based production services.",
      cta: "Explore Projects",
      highlights: [
        "Architectural BIM modelling",
        "CAD drafting & documentation",
        "BIM coordination support",
        "OpenBIM & information workflows",
      ],
    },
    collaboration: {
      eyebrow: "01 / Project-Based Support",
      title: "Available for Project-Based Collaboration",
      description:
        "I collaborate with architecture and engineering studios, providing flexible support in architectural BIM modelling, CAD drafting, technical documentation and digital information workflows.",
      badge: "External Production Support · Remote & Flexible",
      servicesLabel: "Collaboration areas",
      services: [
        "Architectural BIM Modelling",
        "CAD Drafting and Drawing Production",
        "Technical Documentation",
        "BIM Model Development and Coordination Support",
      ],
      cta: "Discuss a Project",
    },
    services: {
      eyebrow: "02 / What I Can Support",
      title: "Services",
      subtitle:
        "Structured, project-based production support tailored to architecture and engineering studio workflows.",
      categories: [
        {
          code: "A",
          number: "01",
          title: "Architectural BIM Modelling",
          tag: "AUTODESK REVIT",
          items: [
            "Revit architectural modelling",
            "Architectural model development",
            "Revit family creation and editing",
            "Model revisions and updates",
          ],
        },
        {
          code: "B",
          number: "02",
          title: "CAD Drafting & Technical Documentation",
          tag: "AUTOCAD · REVIT",
          items: [
            "AutoCAD drafting",
            "Architectural plans, sections and elevations",
            "Drawing sheets and detailing",
            "Technical drawing revisions",
          ],
        },
        {
          code: "C",
          number: "03",
          title: "BIM Coordination Support",
          tag: "NAVISWORKS MANAGE",
          items: [
            "Navisworks model inspection",
            "Federated model review",
            "Clash detection support",
            "Coordination viewpoints and reporting assistance",
          ],
        },
        {
          code: "D",
          number: "04",
          title: "BIM Information Management",
          tag: "OPENBIM · IFC",
          items: [
            "IFC model exchange support",
            "OpenBIM workflows",
            "Model information structuring",
            "Basic model information quality checks",
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: "03 / Portfolio",
      title: "Projects & selected work",
      subtitle:
        "Selected academic and certification projects demonstrating modelling, technical documentation, coordination and openBIM workflows.",
      countLabel: "project groups",
      imageFallback: "Project image to be added",
      close: "Close ×",
      softwareLabel: "Software / tools",
      evidenceLabel: "Key deliverables & evidence",
      blocks: {
        problem: "The challenge",
        contribution: "Scope & contribution",
        workflow: "Workflow & methodology",
        result: "Result & verification",
      },
      filters: {
        all: "All",
        "construction-management": "Construction Management",
        openbim: "OpenBIM",
        "bim-4d": "BIM Modelling & 4D",
        "technical-documentation": "Technical Documentation",
      },
      projects: {
        "integrated-bim-construction-management": {
          title: "Integrated BIM & Construction Project Management",
          category: "Construction Management",
          year: "2026",
          context: "Academic team project | Politecnico di Milano",
          tools: "Revit · Navisworks · Primavera P6 · MS Project · Excel",
          summary:
            "An integrated academic case study connecting multidisciplinary BIM modelling with quantity take-off, clash detection, 4D planning, construction scheduling and cost/performance analysis.",
          problem:
            "The project required building information from multidisciplinary models to be connected with construction planning and project-control activities, rather than treating the 3D model and the construction programme as separate outputs.",
          contribution:
            "Academic team project covering multidisciplinary model federation, Navisworks clash review, model-based quantity take-off, WBS structuring, schedule development and earned-value tracking.",
          workflow:
            "Model preparation and federation in Navisworks; clash testing and issue review; quantity extraction mapped to WBS items; schedule development in Primavera P6; and cost and performance analysis in Excel.",
          result:
            "An integrated academic BIM and construction-management case study combining federated IFC models, clash detection tables, quantity take-off workbooks, WBS/resource matrices and Primavera P6 schedules.",
          status:
            "Academic project — not a record of live construction delivery.",
          evidence: [
            "Multidisciplinary model views",
            "Quantity take-off tables",
            "Clash review evidence",
            "WBS / schedule extracts",
            "4D simulation frames",
            "Cost and performance analysis",
          ],
        },
        "bim-information-openbim": {
          title: "BIM Information Management & OpenBIM Workflow",
          category: "OpenBIM",
          year: "2025",
          context:
            "BIM Information Management Specialist certification project | Individual project | METU",
          tools: "Autodesk Revit · Navisworks · Excel · IFC",
          summary:
            "An individual BIM information-management exercise exploring how parametric model content can be structured, classified, exchanged and checked for asset-information purposes.",
          problem:
            "The task was to organise model information so that geometric model content could support structured asset information and information exchange, rather than relying on geometry alone.",
          contribution:
            "Individual certification project involving parametric BIM content, Uniclass classification, IFC export preparation, model QA/QC review, COBie structure and asset-information organisation.",
          workflow:
            "Object and family preparation in Revit; parameter assignment and Uniclass classification; IFC export and federated inspection; structured information review and asset-information mapping in Excel.",
          result:
            "A structured individual BIM model with organised properties, IFC exchange outputs and review documentation demonstrating openBIM information structuring.",
          status:
            "Certification project — demonstrates completed scope and information-structuring exercises.",
          evidence: [
            "Revit model and family views",
            "Parameter/property screenshots",
            "Uniclass mapping",
            "IFC export and inspection",
            "COBie / asset information table",
            "QA/QC evidence",
          ],
        },
        "multidisciplinary-bim-4d": {
          title: "Multidisciplinary BIM Modelling & 4D Simulation",
          category: "BIM Modelling & 4D",
          year: "2023",
          context:
            "Building Information Modelling Professional Specialist certification project | METU",
          tools: "Autodesk Revit · Autodesk Navisworks",
          summary:
            "A multidisciplinary BIM exercise integrating architectural, structural and building-services models for coordination, quantity take-off and construction-sequence simulation.",
          problem:
            "The exercise focused on bringing discipline-specific models into a coordinated BIM environment and exploring how model information could support coordination and construction sequencing.",
          contribution:
            "Certification project covering Revit modelling, model federation in Navisworks, clash test setup and review, quantity extraction and 4D Timeliner sequencing.",
          workflow:
            "Discipline model preparation in Revit; model federation and alignment in Navisworks; clash detection review; quantity take-off organisation; and selection-set linkage for 4D construction-sequence simulation.",
          result:
            "Coordinated multidisciplinary model views, federated Navisworks review outputs, quantity take-off extracts and 4D simulation frames.",
          status:
            "Certification project — not a claim of construction-site coordination.",
          evidence: [
            "Architectural / structural / MEP model views",
            "Federated Navisworks model",
            "Clash Detective screenshots",
            "Quantity take-off",
            "Timeliner / 4D simulation frames",
          ],
        },
        "architectural-technical-documentation": {
          title: "Architectural Documentation & Technical Drawings",
          category: "Technical Documentation",
          year: "Bachelor studies",
          context: "Academic architectural documentation project",
          tools: "Autodesk Revit",
          summary:
            "An architectural documentation study focused on producing detailed technical drawings in Autodesk Revit. The objective was to translate architectural design information into clear, structured and construction-oriented drawing outputs.",
          problem:
            "The main challenge was to communicate architectural design decisions through accurate technical drawings. The focus was on architectural documentation and the preparation of drawings rather than an integrated multidisciplinary BIM model.",
          contribution:
            "Preparation of architectural technical drawings in Revit, including plans, sections, elevations and construction details. The work focused on dimensions, annotations, graphical representation and documentation quality.",
          workflow:
            "The workflow involved developing architectural views in Revit, preparing plans, sections and elevations, adding dimensions and annotations, detailing building components, and organising drawing sheets for technical presentation.",
          result:
            "A collection of architectural technical drawings exported as PDF documents, demonstrating the use of Revit for architectural documentation and construction-oriented drawing production.",
          status:
            "Academic project — architectural technical documentation. Original Revit project file is currently unavailable; PDF drawing outputs are available.",
          evidence: [
            "Architectural floor plans",
            "Building sections",
            "Exterior elevations",
            "Construction details",
            "Dimensions and annotations",
            "Revit drawing sheets",
            "PDF technical documentation",
          ],
        },
      },
    },
    tools: {
      eyebrow: "04 / Software & Tools",
      title: "Core production toolkit",
      subtitle:
        "Focused software stack for architectural BIM modelling, CAD drafting, coordination review, presentation and data structuring.",
      items: [
        {
          name: "Autodesk Revit",
          role: "Architectural BIM modelling, families & documentation",
        },
        {
          name: "AutoCAD",
          role: "2D CAD drafting, plans, details & drawing revisions",
        },
        {
          name: "Navisworks Manage",
          role: "Federated model review, clash detection & viewpoints",
        },
        {
          name: "Adobe Photoshop",
          role: "Architectural graphics & visual post-production",
        },
        {
          name: "Adobe Illustrator",
          role: "Vector diagrams, drawings & presentation layouts",
        },
        {
          name: "Microsoft Excel",
          role: "Schedules, quantity tables & model data structuring",
        },
      ],
    },
    about: {
      eyebrow: "05 / About Me",
      profileAlt: "Cihan Ay - Architectural and BIM Profile",
      roleTag: "Architecture · BIM · Digital Construction",
      heading: "Bridging architectural design and digital construction.",
      paragraphs: [
        "I hold a Bachelor's degree in Architecture from Middle East Technical University (METU) and am currently pursuing a Master's degree in Management of the Built Environment at Politecnico di Milano.",
        "My practical experience centres on architectural Revit modelling, AutoCAD drafting, model revisions and technical drawing production, complemented by academic and project experience in BIM coordination and openBIM workflows.",
        "Alongside project-based production support for studios, my ongoing academic research explores BIM information management, ontologies, semantic validation and digital construction workflows.",
      ],
      cards: {
        bachelorLabel: "Bachelor's Degree",
        bachelorTitle: "Architecture",
        bachelorPlace: "Middle East Technical University (METU)",
        masterLabel: "Master's Studies",
        masterTitle: "Management of the Built Environment",
        masterPlace: "Politecnico di Milano",
        practiceLabel: "Practical Focus",
        practiceTitle: "BIM Modelling & CAD Documentation",
        practicePlace: "Revit, AutoCAD, Navisworks & openBIM",
        researchLabel: "Ongoing Academic Research",
        researchTitle: "BIM Ontologies & Semantic Validation",
        researchPlace: "Information management & digital construction",
      },
    },
    contact: {
      eyebrow: "06 / Contact",
      headingLine1: "Let’s discuss",
      headingLine2: "your project",
      description:
        "Looking for reliable, project-based support in architectural BIM modelling, CAD drafting or technical documentation? Architecture and engineering studios are welcome to reach out to discuss scope, deliverables and timelines.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn ↗",
      availability:
        "Based in Italy · Available for remote project-based collaboration (EN / IT / TR)",
      copyright: "© 2026 CIHAN AY — ARCHITECTURAL BIM & CAD PORTFOLIO",
    },
    viewers: {
      ifc: {
        eyebrow: "Interactive BIM Model",
        subtitle: "Federated IFC Viewer · Rotate · Zoom · Pan",
        disciplines: "DISCIPLINES",
        visibility: "Model Visibility",
        preparing: "Preparing BIM viewer...",
        initializing: "Initializing 3D BIM viewer...",
        loadingModel: "Loading",
        modelSuffix: "model...",
        completed:
          "BIM model loading completed. Available disciplines are ready to explore.",
        failed: "Model loading failed.",
        loadedCount: "IFC MODELS LOADED",
        pending: "Pending IFC Models",
        disciplineNames: {
          ARCH: "Architecture",
          STR: "Structure",
          HVAC: "Mechanical / HVAC",
          Electrical: "Electrical",
          Plumbing: "Plumbing",
          WallPanel: "Parametric Wall Panel",
        },
      },
      clash: {
        eyebrow: "BIM Coordination / Navisworks Manage",
        title: "Clash Detection & Coordination",
        intro:
          "A structured clash detection process was carried out in Autodesk Navisworks Manage to evaluate geometric consistency between architectural and structural BIM models. Additional MEP interactions were identified and documented for future coordination phases.",
        enlarge: "↗ Enlarge",
        total: "Total",
        clashAnalysis: "Clash Analysis",
        summary: [
          { label: "Total Detected", value: "360", detail: "Hard clashes identified" },
          { label: "Resolved", value: "239", detail: "Architectural & structural" },
          { label: "Approved", value: "121", detail: "MEP issues retained" },
          { label: "Resolution Rate", value: "66.4%", detail: "Of all detected clashes" },
        ],
        methodology: [
          {
            label: "Clash Type",
            title: "Hard Clash",
            detail: "Direct geometric intersections between model elements.",
          },
          {
            label: "Tolerance",
            title: "Zero Tolerance",
            detail: "Any detected geometric overlap was flagged for review.",
          },
          {
            label: "Software",
            title: "Autodesk Navisworks Manage",
            detail: "Federated model review and Clash Detective workflow.",
          },
        ],
        columns: {
          test: "Clash Test",
          detected: "Detected",
          resolved: "Resolved",
          approved: "Approved",
        },
        sections: {
          matrixTitle: "Clash Detection Matrix",
          matrixDesc:
            "The matrix structured the model coordination tests by defining the element groups and discipline relationships to be examined.",
          matrixCaption:
            "Navisworks Clash Detective — test matrix and coordination status overview.",
          archTitle: "Architectural Coordination",
          archDesc:
            "The ARCH Floors–ARCH Walls test identified overlapping floor and wall elements, particularly around the building perimeter, stair cores and internal partition junctions.",
          archCaption:
            "Architectural Floors–Architectural Walls — Navisworks clash results.",
          archResolutionLabel: "Resolution Strategy",
          archResolutionText:
            "Floor boundaries and finish layers were adjusted in Revit while maintaining wall alignment and thickness. The modified model was re-exported and re-tested in Navisworks until the clash set reached Resolved status.",
          strTitle: "Structural–Architectural Coordination",
          strDesc:
            "Three main conflict zones were examined at the interfaces between structural slabs, columns, walls and architectural floor or wall elements.",
          strCaption1:
            "Structural Floors–Architectural Walls — detected hard clashes.",
          strCaption2:
            "Structural Pillars–Architectural Floors — detected hard clashes.",
          strResolutionText:
            "Structural slab boundaries, architectural wall alignment and floor finish elements were coordinated. Openings and adjusted floor boundaries were introduced around vertical structural elements to eliminate geometric overlaps.",
          mepTitle: "MEP Clash Review",
          mepDesc:
            "Mechanical and plumbing interactions were identified and documented. Detailed MEP clash resolution was outside the scope of this project phase.",
          scopeLabel: "Scope Limitation",
          scopeText:
            "The identified MEP clashes were reviewed and marked as Approved for reference in future design phases. They were not treated as resolved clashes.",
          outcomeLabel: "Coordination Outcome",
          outcomeTitle:
            "From geometric conflict detection to coordinated model review.",
          outcomeText:
            "The process addressed architectural and structural geometric conflicts through model adjustments and iterative validation. MEP-related issues were documented separately, providing a transparent basis for subsequent coordination activities.",
        },
      },
      qto: {
        eyebrow: "Project 01 / Quantity Management",
        title: "Quantity Take-Off & Model-Based Quantification",
        methodologyTitle: "Methodology",
        methodologyParagraphs: [
          "Navisworks Manage was used to develop the Item Catalog and extract model-based quantities from the federated BIM model. Custom Item Calculation formulas and Item Map Rules were defined to retrieve geometric properties such as volume, area, length and height directly from Revit elements.",
          "Model elements were organised into selection sets and mapped to the corresponding Work Breakdown Structure (WBS), enabling structured quantity take-off and resource mapping.",
          "The quantification process covered three main structural work categories: reinforcement, concrete pouring and concrete shuttering. Architectural quantities, including wall finishes, insulation, flooring, doors and windows, were also measured using model properties and predefined calculation rules.",
          "The resulting quantities were consolidated into an Excel workbook to support resource planning, cost estimation and construction scheduling.",
        ],
        workflowTitle: "Quantity Calculation Workflow",
        workflowSubtitle:
          "Navisworks Item Catalog, mapping rules and custom calculation settings.",
        reportEyebrow: "Project 01 / Construction Management",
        reportTitle: "Quantity Report",
        reportSubtitle: "Interactive Excel Workbook Viewer",
        badge: "EXCEL DATA",
        loading: "Loading Quantity Report...",
        errorPrefix: "Unable to load Quantity Report:",
        rowsDisplayed: "rows displayed",
        searchPlaceholder: "Search in this sheet...",
        noData: "No data available in this sheet.",
        source: "Source: Quantity Report.xlsx",
        images: [
          {
            title: "Architectural Item Catalog",
            description:
              "Architectural work packages organised within the Navisworks Item Catalog.",
          },
          {
            title: "Structural Item Catalog",
            description:
              "Structural elements classified and mapped to their corresponding work breakdown structure.",
          },
          {
            title: "Reinforcement Calculation",
            description:
              "Custom calculation rules for estimating reinforcement quantities based on model volumes.",
          },
          {
            title: "Concrete Pouring Calculation",
            description:
              "Concrete quantities calculated from model volumes, including a 5% allowance.",
          },
          {
            title: "Concrete Shuttering Calculation",
            description:
              "Formwork quantities derived from the geometric properties of structural elements.",
          },
        ],
      },
      planning: {
        eyebrow: "Project 01 / Construction Management",
        title: "WBS & Resource / Cost Planning",
        intro:
          "Explore the project breakdown, discipline-based resource analyses, indirect-cost planning and earned-value data. Each button below opens its corresponding original Excel worksheet.",
        workflowEyebrow: "Planning workflow",
        workflowTitle: "From model information to project control",
        steps: [
          "BIM Model",
          "Quantity Take-Off",
          "WBS",
          "Resource Analysis",
          "Cost Planning",
          "Project Performance",
        ],
        workbookEyebrow: "Interactive planning workbook",
        workbookSubtitle: "11 worksheets · Select any worksheet to view its data",
        loading: "Loading planning workbook...",
        dataRows: "Data rows",
        columns: "Columns",
        frozenColumns: "Frozen key columns",
        searchPlaceholder: "Search this worksheet...",
        sortHint: "Select a column heading to sort",
        noMatches: "No matching records in this worksheet.",
        showing: "Showing",
        of: "of",
        rows: "rows",
        previous: "Previous",
        next: "Next",
        page: "Page",
        source: "Source: GR4-CM-WBS - FINAL.xlsx · Original worksheet data.",
      },
      schedule: {
        eyebrow: "Project 01 / Project Planning",
        title: "WBS-Based Planning & Project Scheduling",
        intro:
          "Project activities were structured through a Work Breakdown Structure (WBS) and developed into a time-based construction programme using Primavera P6. The schedules illustrate the planned sequencing of structural, architectural and finishing works, providing a framework for project duration and progress monitoring.",
        viewerTitle: "Primavera P6 Schedule Viewer",
        viewerSubtitle: "Interactive PDF document viewer",
        openFullScreen: "Open Full Screen ↗",
        currentlyViewing: "Currently viewing:",
        tabs: {
          base: "Base Schedule",
          ev: "Earned Value Schedule",
          accelerated: "Accelerated Schedule",
        },
      },
      gallery: {
        eyebrow: "Project Documentation / Drawing Archive",
        title: "Technical Drawing Archive",
        intro:
          "Explore the architectural drawings and technical documentation developed throughout the project, from architectural layouts to detailed building assemblies.",
        sheetsLabel: "Drawing Sheets",
        categoriesLabel: "Categories",
        categoryPrefix: "Documentation Category",
        sheetsSuffix: "Sheets",
        drawingPrefix: "Drawing",
        previewButton: "Preview drawing ↗",
        downloadTitle: "Download PDF",
        viewPdf: "View PDF ↗",
        download: "Download ↓",
        modalEyebrow: "Technical Drawing / PDF Preview",
        openNewTab: "Open in new tab ↗",
        close: "Close ×",
        strategyTag: "Design Strategy",
        strategyTitle: "Passive House Design Strategy",
      },
    },
  },

  it: {
    meta: {
      title: "Cihan Ay — Portfolio di Supporto BIM Architettonico e CAD",
    },
    nav: {
      collaboration: "Collaborazione",
      services: "Servizi",
      projects: "Progetti",
      tools: "Software",
      about: "Chi sono",
      contact: "Contatti",
      lightMode: "Modalità chiara",
      darkMode: "Modalità scura",
      cta: "Parliamo di un progetto",
      menu: "Menu",
      closeMenu: "Chiudi",
      languageLabel: "Selettore lingua",
    },
    hero: {
      eyebrow: "BIM · Architettura · Costruzione Digitale",
      headlineLine1: "Competenze BIM.",
      headlineLine2: "Risultati chiari.",
      description:
        "Modellazione BIM architettonica, disegno CAD, documentazione tecnica e flussi informativi digitali. Supporto affidabile su progetto per studi di architettura e ingegneria.",
      cta: "Esplora i progetti",
      highlights: [
        "Modellazione BIM architettonica",
        "Disegno CAD e documentazione",
        "Supporto al coordinamento BIM",
        "Flussi openBIM e informativi",
      ],
    },
    collaboration: {
      eyebrow: "01 / Supporto su Progetto",
      title: "Disponibile per collaborazioni su progetto",
      description:
        "Collaboro con studi di architettura e ingegneria offrendo supporto flessibile nella modellazione BIM architettonica, nel disegno CAD, nella documentazione tecnica e nei flussi informativi digitali.",
      badge: "Supporto Operativo Esterno · Da Remoto e Flessibile",
      servicesLabel: "Ambiti di collaborazione",
      services: [
        "Modellazione BIM Architettonica",
        "Disegno CAD e Produzione di Elaborati Grafici",
        "Documentazione Tecnica",
        "Sviluppo Modelli BIM e Supporto al Coordinamento",
      ],
      cta: "Discuti un progetto",
    },
    services: {
      eyebrow: "02 / Come Posso Supportare lo Studio",
      title: "Servizi",
      subtitle:
        "Supporto operativo su progetto strutturato per integrarsi nei flussi di lavoro di studi di architettura e ingegneria.",
      categories: [
        {
          code: "A",
          number: "01",
          title: "Modellazione BIM Architettonica",
          tag: "AUTODESK REVIT",
          items: [
            "Modellazione architettonica in Revit",
            "Sviluppo di modelli architettonici",
            "Creazione e modifica di famiglie Revit",
            "Revisioni e aggiornamenti di modello",
          ],
        },
        {
          code: "B",
          number: "02",
          title: "Disegno CAD e Documentazione Tecnica",
          tag: "AUTOCAD · REVIT",
          items: [
            "Disegno tecnico in AutoCAD",
            "Piante, sezioni e prospetti architettonici",
            "Impaginazione tavole e dettagli costruttivi",
            "Revisioni di elaborati grafici tecnici",
          ],
        },
        {
          code: "C",
          number: "03",
          title: "Supporto al Coordinamento BIM",
          tag: "NAVISWORKS MANAGE",
          items: [
            "Ispezione modelli in Navisworks",
            "Revisione di modelli federati",
            "Supporto alla rilevazione interferenze (Clash Detection)",
            "Creazione di viewpoints e supporto alla reportistica di coordinamento",
          ],
        },
        {
          code: "D",
          number: "04",
          title: "Gestione Informativa BIM",
          tag: "OPENBIM · IFC",
          items: [
            "Supporto allo scambio di modelli IFC",
            "Flussi di lavoro openBIM",
            "Strutturazione delle informazioni di modello",
            "Verifiche di base sulla qualità informativa del modello",
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: "03 / Portfolio",
      title: "Progetti e lavori selezionati",
      subtitle:
        "Progetti accademici e di certificazione selezionati che illustrano modellazione, documentazione tecnica, coordinamento e flussi openBIM.",
      countLabel: "gruppi di progetto",
      imageFallback: "Immagine del progetto da aggiungere",
      close: "Chiudi ×",
      softwareLabel: "Software e strumenti",
      evidenceLabel: "Elaborati ed evidenze principali",
      blocks: {
        problem: "La sfida",
        contribution: "Ambito e contributo",
        workflow: "Flusso di lavoro e metodologia",
        result: "Risultato e verifica",
      },
      filters: {
        all: "Tutti",
        "construction-management": "Gestione delle Costruzioni",
        openbim: "OpenBIM",
        "bim-4d": "Modellazione BIM e 4D",
        "technical-documentation": "Documentazione Tecnica",
      },
      projects: {
        "integrated-bim-construction-management": {
          title: "BIM Integrato e Gestione del Progetto di Costruzione",
          category: "Gestione delle Costruzioni",
          year: "2026",
          context: "Progetto accademico di gruppo | Politecnico di Milano",
          tools: "Revit · Navisworks · Primavera P6 · MS Project · Excel",
          summary:
            "Caso studio accademico integrato che collega la modellazione BIM multidisciplinare al computo metrico da modello, alla rilevazione delle interferenze, alla pianificazione 4D, alla programmazione lavori e all'analisi di costi e prestazioni.",
          problem:
            "Il progetto richiedeva di collegare le informazioni provenienti da modelli multidisciplinari alle attività di pianificazione e controllo di commessa, evitando di trattare il modello 3D e il cronoprogramma come elaborati separati.",
          contribution:
            "Progetto accademico di gruppo incentrato su federazione dei modelli multidisciplinari, verifica delle interferenze in Navisworks, computo metrico da modello, strutturazione WBS, sviluppo del cronoprogramma e monitoraggio Earned Value.",
          workflow:
            "Preparazione e federazione dei modelli in Navisworks; impostazione e verifica dei test di interferenza; estrazione delle quantità collegate alla WBS; sviluppo del cronoprogramma in Primavera P6; analisi dei costi e delle prestazioni in Excel.",
          result:
            "Un caso studio accademico integrato che riunisce modelli IFC federati, tabelle di clash detection, fogli di computo metrico, matrici WBS/risorse e cronoprogrammi in Primavera P6.",
          status:
            "Progetto accademico — non costituisce documentazione di cantiere reale.",
          evidence: [
            "Viste di modelli multidisciplinari",
            "Tabelle di computo metrico (QTO)",
            "Evidenze di verifica interferenze",
            "Estratti WBS e cronoprogramma",
            "Sequenze di simulazione 4D",
            "Analisi costi e prestazioni",
          ],
        },
        "bim-information-openbim": {
          title: "Gestione Informativa BIM e Flusso OpenBIM",
          category: "OpenBIM",
          year: "2025",
          context:
            "Progetto di certificazione BIM Information Management Specialist | Progetto individuale | METU",
          tools: "Autodesk Revit · Navisworks · Excel · IFC",
          summary:
            "Esercitazione individuale sulla gestione informativa BIM dedicata a come i contenuti parametrici di modello possono essere strutturati, classificati, scambiati e verificati a supporto della gestione informativa dell'asset.",
          problem:
            "L'obiettivo era organizzare le informazioni del modello affinché la geometria potesse supportare dati strutturati dell'asset e processi di scambio informativo, superando un approccio puramente geometrico.",
          contribution:
            "Progetto individuale di certificazione su contenuti BIM parametrici, classificazione Uniclass, preparazione dell'esportazione IFC, verifiche QA/QC di modello, struttura COBie e organizzazione dei dati di asset.",
          workflow:
            "Preparazione di oggetti e famiglie in Revit; assegnazione parametri e classificazione Uniclass; esportazione IFC e ispezione federata; revisione della qualità informativa e mappatura dati in Excel.",
          result:
            "Un modello BIM individuale strutturato con proprietà organizzate, esportazioni IFC e documentazione di controllo a supporto di flussi openBIM.",
          status:
            "Progetto di certificazione — dimostra l'ambito operativo e le verifiche informative effettivamente svolte.",
          evidence: [
            "Viste di modello e famiglie Revit",
            "Schermate di parametri e proprietà",
            "Mappatura Uniclass",
            "Esportazione e ispezione IFC",
            "Tabella COBie / dati asset",
            "Evidenze di controllo QA/QC",
          ],
        },
        "multidisciplinary-bim-4d": {
          title: "Modellazione BIM Multidisciplinare e Simulazione 4D",
          category: "Modellazione BIM e 4D",
          year: "2023",
          context:
            "Progetto di certificazione Building Information Modelling Professional Specialist | METU",
          tools: "Autodesk Revit · Autodesk Navisworks",
          summary:
            "Esercitazione BIM multidisciplinare che integra modelli architettonici, strutturali e impiantistici per il coordinamento, il computo metrico e la simulazione della sequenza costruttiva.",
          problem:
            "L'esercitazione mirava a riunire modelli disciplinari distinti in un ambiente BIM coordinato e a verificare come le informazioni di modello possano supportare coordinamento e pianificazione esecutiva.",
          contribution:
            "Progetto di certificazione comprendente modellazione in Revit, federazione dei modelli in Navisworks, impostazione e revisione dei test di interferenza, estrazione delle quantità e simulazione 4D tramite Timeliner.",
          workflow:
            "Preparazione dei modelli disciplinari in Revit; federazione e allineamento in Navisworks; analisi delle interferenze; organizzazione delle quantità e collegamento dei set di selezione per la simulazione 4D.",
          result:
            "Viste coordinate multidisciplinari, elaborati di revisione in Navisworks, estratti di computo metrico e fotogrammi di simulazione 4D.",
          status:
            "Progetto di certificazione — non rappresenta un incarico di coordinamento in cantiere.",
          evidence: [
            "Viste architettoniche, strutturali e MEP",
            "Modello federato Navisworks",
            "Schermate Clash Detective",
            "Computo metrico da modello",
            "Sequenze Timeliner / simulazione 4D",
          ],
        },
        "architectural-technical-documentation": {
          title: "Documentazione Architettonica e Disegni Tecnici",
          category: "Documentazione Tecnica",
          year: "Laurea triennale",
          context: "Progetto accademico di documentazione architettonica",
          tools: "Autodesk Revit",
          summary:
            "Studio di documentazione architettonica focalizzato sulla produzione di elaborati tecnici dettagliati in Autodesk Revit, traducendo le scelte progettuali in tavole chiare, strutturate e orientate alla costruzione.",
          problem:
            "La sfida principale consisteva nel comunicare le scelte architettoniche mediante disegni tecnici accurati, privilegiando la qualità della documentazione grafica rispetto a un modello multidisciplinare integrato.",
          contribution:
            "Redazione di elaborati tecnici architettonici in Revit comprendenti piante, sezioni, prospetti e dettagli costruttivi, con particolare attenzione a quotature, annotazioni, resa grafica e impaginazione.",
          workflow:
            "Sviluppo delle viste architettoniche in Revit, predisposizione di piante, sezioni e prospetti, inserimento di quote e annotazioni, definizione dei dettagli costruttivi e composizione delle tavole tecniche.",
          result:
            "Una raccolta di tavole tecniche architettoniche esportate in formato PDF che dimostra l'utilizzo di Revit per la documentazione progettuale ed esecutiva.",
          status:
            "Progetto accademico — documentazione tecnica architettonica. Il file Revit originale non è attualmente disponibile; sono consultabili le tavole in PDF.",
          evidence: [
            "Piante architettoniche",
            "Sezioni dell'edificio",
            "Prospetti esterni",
            "Dettagli costruttivi",
            "Quotature e annotazioni",
            "Tavole impaginate in Revit",
            "Documentazione tecnica PDF",
          ],
        },
      },
    },
    tools: {
      eyebrow: "04 / Software e Strumenti",
      title: "Strumenti operativi principali",
      subtitle:
        "Dotazione software mirata a modellazione BIM architettonica, disegno CAD, revisione del coordinamento, comunicazione grafica e strutturazione dati.",
      items: [
        {
          name: "Autodesk Revit",
          role: "Modellazione BIM architettonica, famiglie e tavole tecniche",
        },
        {
          name: "AutoCAD",
          role: "Disegno CAD 2D, piante, dettagli e revisioni grafiche",
        },
        {
          name: "Navisworks Manage",
          role: "Revisione di modelli federati, clash detection e viewpoints",
        },
        {
          name: "Adobe Photoshop",
          role: "Post-produzione grafica e rappresentazione architettonica",
        },
        {
          name: "Adobe Illustrator",
          role: "Diagrammi vettoriali, schemi grafici e impaginazione",
        },
        {
          name: "Microsoft Excel",
          role: "Abachi, computi, elenchi dati e strutturazione informativa",
        },
      ],
    },
    about: {
      eyebrow: "05 / Chi Sono",
      profileAlt: "Cihan Ay - Profilo Architettura e BIM",
      roleTag: "Architettura · BIM · Costruzione Digitale",
      heading: "Unire progettazione architettonica e costruzione digitale.",
      paragraphs: [
        "Laureato in Architettura presso la Middle East Technical University (METU), frequento attualmente il corso di Laurea Magistrale in Management of the Built Environment presso il Politecnico di Milano.",
        "La mia esperienza pratica si concentra sulla modellazione architettonica in Revit, sul disegno CAD in AutoCAD, sulle revisioni di modello e sulla documentazione tecnica, affiancata da esperienze accademiche e progettuali nel coordinamento BIM e nei flussi openBIM.",
        "Parallelamente al supporto operativo su progetto per studi professionali, la mia ricerca accademica in corso approfondisce la gestione informativa BIM, le ontologie, la validazione semantica e i processi di costruzione digitale.",
      ],
      cards: {
        bachelorLabel: "Laurea Triennale",
        bachelorTitle: "Architettura",
        bachelorPlace: "Middle East Technical University (METU)",
        masterLabel: "Laurea Magistrale (in corso)",
        masterTitle: "Management of the Built Environment",
        masterPlace: "Politecnico di Milano",
        practiceLabel: "Ambito Operativo",
        practiceTitle: "Modellazione BIM e Documentazione CAD",
        practicePlace: "Revit, AutoCAD, Navisworks e openBIM",
        researchLabel: "Ricerca Accademica in Corso",
        researchTitle: "Ontologie BIM e Validazione Semantica",
        researchPlace: "Gestione informativa e costruzione digitale",
      },
    },
    contact: {
      eyebrow: "06 / Contatti",
      headingLine1: "Parliamo del",
      headingLine2: "tuo progetto",
      description:
        "Cerchi un supporto affidabile su progetto per modellazione BIM architettonica, disegno CAD o documentazione tecnica? Studi di architettura e ingegneria possono contattarmi per valutare ambito, elaborati e tempistiche.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn ↗",
      availability:
        "Con sede in Italia · Disponibile per collaborazioni su progetto da remoto (EN / IT / TR)",
      copyright: "© 2026 CIHAN AY — PORTFOLIO BIM ARCHITETTONICO E CAD",
    },
    viewers: {
      ifc: {
        eyebrow: "Modello BIM Interattivo",
        subtitle: "Visualizzatore IFC Federato · Ruota · Zoom · Pan",
        disciplines: "DISCIPLINE",
        visibility: "Visibilità Modelli",
        preparing: "Preparazione visualizzatore BIM...",
        initializing: "Inizializzazione visualizzatore BIM 3D...",
        loadingModel: "Caricamento modello",
        modelSuffix: "...",
        completed:
          "Caricamento modelli BIM completato. Le discipline disponibili sono pronte per l'esplorazione.",
        failed: "Caricamento modello non riuscito.",
        loadedCount: "MODELLI IFC CARICATI",
        pending: "Modelli IFC in attesa",
        disciplineNames: {
          ARCH: "Architettura",
          STR: "Strutture",
          HVAC: "Meccanico / HVAC",
          Electrical: "Elettrico",
          Plumbing: "Idrico-Sanitario",
          WallPanel: "Pannello Parete Parametrico",
        },
      },
      clash: {
        eyebrow: "Coordinamento BIM / Navisworks Manage",
        title: "Rilevazione Interferenze e Coordinamento",
        intro:
          "È stato svolto un processo strutturato di clash detection in Autodesk Navisworks Manage per verificare la coerenza geometrica tra i modelli BIM architettonico e strutturale. Ulteriori interazioni impiantistiche MEP sono state individuate e documentate per le fasi successive.",
        enlarge: "↗ Ingrandisci",
        total: "Totale",
        clashAnalysis: "Analisi Interferenze",
        summary: [
          { label: "Totale Rilevate", value: "360", detail: "Interferenze geometriche" },
          { label: "Risolte", value: "239", detail: "Architettonico e strutturale" },
          { label: "Approvate", value: "121", detail: "Interferenze MEP documentate" },
          { label: "Tasso di Risoluzione", value: "66.4%", detail: "Sul totale rilevato" },
        ],
        methodology: [
          {
            label: "Tipo di Interferenza",
            title: "Hard Clash",
            detail: "Intersezioni geometriche dirette tra elementi del modello.",
          },
          {
            label: "Tolleranza",
            title: "Tolleranza Zero",
            detail: "Ogni sovrapposizione geometrica rilevata è stata segnalata.",
          },
          {
            label: "Software",
            title: "Autodesk Navisworks Manage",
            detail: "Revisione di modelli federati e flusso Clash Detective.",
          },
        ],
        columns: {
          test: "Test di Interferenza",
          detected: "Rilevate",
          resolved: "Risolte",
          approved: "Approvate",
        },
        sections: {
          matrixTitle: "Matrice di Clash Detection",
          matrixDesc:
            "La matrice ha strutturato i test di coordinamento definendo i gruppi di elementi e le relazioni interdisciplinari da verificare.",
          matrixCaption:
            "Navisworks Clash Detective — matrice dei test e riepilogo dello stato di coordinamento.",
          archTitle: "Coordinamento Architettonico",
          archDesc:
            "Il test Solai ARCH–Muri ARCH ha evidenziato sovrapposizioni tra solai e pareti, in particolare lungo il perimetro dell'edificio, i vani scala e le partizioni interne.",
          archCaption:
            "Solai Architettonici–Muri Architettonici — risultati clash Navisworks.",
          archResolutionLabel: "Strategia di Risoluzione",
          archResolutionText:
            "I contorni dei solai e gli strati di finitura sono stati adeguati in Revit mantenendo allineamenti e spessori murari. Il modello aggiornato è stato riesportato e verificato in Navisworks fino alla completa risoluzione.",
          strTitle: "Coordinamento Strutturale–Architettonico",
          strDesc:
            "Sono state analizzate tre principali aree di interfaccia tra solette, pilastri e setti strutturali rispetto agli elementi architettonici.",
          strCaption1:
            "Solai Strutturali–Muri Architettonici — interferenze rilevate.",
          strCaption2:
            "Pilastri Strutturali–Solai Architettonici — interferenze rilevate.",
          strResolutionText:
            "Sono stati coordinati i bordi delle solette strutturali, gli allineamenti delle murature e le finiture di pavimento, introducendo forometrie e adattamenti attorno agli elementi verticali.",
          mepTitle: "Revisione Interferenze MEP",
          mepDesc:
            "Le interazioni meccaniche e idrico-sanitarie sono state individuate e documentate. La risoluzione dettagliata degli impianti esulava dall'ambito di questa fase.",
          scopeLabel: "Limite di Ambito",
          scopeText:
            "Le interferenze MEP individuate sono state esaminate e contrassegnate come Approvate a scopo di riferimento per le fasi progettuali successive, non come interferenze risolte.",
          outcomeLabel: "Esito del Coordinamento",
          outcomeTitle:
            "Dalla rilevazione dei conflitti geometrici alla revisione coordinata.",
          outcomeText:
            "Il processo ha risolto i conflitti geometrici architettonici e strutturali tramite aggiornamenti del modello e verifiche iterative, documentando separatamente le interferenze MEP per le fasi successive.",
        },
      },
      qto: {
        eyebrow: "Progetto 01 / Gestione Quantità",
        title: "Computo Metrico da Modello (Quantity Take-Off)",
        methodologyTitle: "Metodologia",
        methodologyParagraphs: [
          "Navisworks Manage è stato impiegato per strutturare l'Item Catalog ed estrarre le quantità direttamente dal modello BIM federato, definendo formule di calcolo e regole di mappatura per ricavare volumi, aree, lunghezze e altezze dagli elementi Revit.",
          "Gli elementi del modello sono stati raggruppati in set di selezione e collegati alla corrispondente Work Breakdown Structure (WBS), consentendo un computo strutturato e l'associazione alle risorse.",
          "La quantificazione ha riguardato tre principali categorie strutturali: armature, getti di calcestruzzo e casserature, oltre alle quantità architettoniche come finiture murarie, isolamenti, pavimentazioni e serramenti.",
          "Le quantità risultanti sono state consolidate in un file Excel a supporto della pianificazione risorse, della stima dei costi e della programmazione lavori.",
        ],
        workflowTitle: "Flusso di Calcolo delle Quantità",
        workflowSubtitle:
          "Item Catalog di Navisworks, regole di mappatura e impostazioni di calcolo.",
        reportEyebrow: "Progetto 01 / Gestione delle Costruzioni",
        reportTitle: "Report Quantità",
        reportSubtitle: "Visualizzatore Interattivo Excel",
        badge: "DATI EXCEL",
        loading: "Caricamento Report Quantità...",
        errorPrefix: "Impossibile caricare il Report Quantità:",
        rowsDisplayed: "righe visualizzate",
        searchPlaceholder: "Cerca in questo foglio...",
        noData: "Nessun dato disponibile in questo foglio.",
        source: "Fonte: Quantity Report.xlsx",
        images: [
          {
            title: "Catalogo Voci Architettoniche",
            description:
              "Pacchetti di lavorazioni architettoniche organizzati nell'Item Catalog di Navisworks.",
          },
          {
            title: "Catalogo Voci Strutturali",
            description:
              "Elementi strutturali classificati e collegati alla corrispondente struttura WBS.",
          },
          {
            title: "Calcolo Armature",
            description:
              "Regole di calcolo personalizzate per stimare le quantità di armatura dai volumi del modello.",
          },
          {
            title: "Calcolo Getti di Calcestruzzo",
            description:
              "Volumi di calcestruzzo ricavati dal modello con maggiorazione del 5%.",
          },
          {
            title: "Calcolo Casserature",
            description:
              "Superfici di casseratura ricavate dalle proprietà geometriche degli elementi strutturali.",
          },
        ],
      },
      planning: {
        eyebrow: "Progetto 01 / Gestione delle Costruzioni",
        title: "WBS e Pianificazione Risorse / Costi",
        intro:
          "Esplora la scomposizione del progetto, le analisi risorse per disciplina, la pianificazione dei costi indiretti e i dati Earned Value. Ogni pulsante apre il foglio Excel originale corrispondente.",
        workflowEyebrow: "Flusso di pianificazione",
        workflowTitle: "Dalle informazioni di modello al controllo di commessa",
        steps: [
          "Modello BIM",
          "Computo Metrico",
          "WBS",
          "Analisi Risorse",
          "Pianificazione Costi",
          "Prestazioni Progetto",
        ],
        workbookEyebrow: "Cartella di pianificazione interattiva",
        workbookSubtitle: "11 fogli di lavoro · Seleziona un foglio per consultare i dati",
        loading: "Caricamento cartella di pianificazione...",
        dataRows: "Righe dati",
        columns: "Colonne",
        frozenColumns: "Colonne chiave bloccate",
        searchPlaceholder: "Cerca in questo foglio...",
        sortHint: "Seleziona l'intestazione di colonna per ordinare",
        noMatches: "Nessun record corrispondente in questo foglio.",
        showing: "Visualizzazione",
        of: "di",
        rows: "righe",
        previous: "Precedente",
        next: "Successiva",
        page: "Pagina",
        source: "Fonte: GR4-CM-WBS - FINAL.xlsx · Dati originali dei fogli di lavoro.",
      },
      schedule: {
        eyebrow: "Progetto 01 / Pianificazione di Progetto",
        title: "Pianificazione WBS e Cronoprogramma",
        intro:
          "Le attività di progetto sono state organizzate tramite una Work Breakdown Structure (WBS) e tradotte in un cronoprogramma lavori con Primavera P6, illustrando la sequenza prevista delle opere strutturali, architettoniche e di finitura.",
        viewerTitle: "Visualizzatore Cronoprogrammi Primavera P6",
        viewerSubtitle: "Visualizzatore PDF interattivo",
        openFullScreen: "Apri a schermo intero ↗",
        currentlyViewing: "In visualizzazione:",
        tabs: {
          base: "Cronoprogramma Base",
          ev: "Cronoprogramma Earned Value",
          accelerated: "Cronoprogramma Accelerato",
        },
      },
      gallery: {
        eyebrow: "Documentazione di Progetto / Archivio Tavole",
        title: "Archivio Elaborati Tecnici",
        intro:
          "Esplora gli elaborati architettonici e la documentazione tecnica sviluppata nel progetto, dalle piante di distribuzione fino ai dettagli costruttivi.",
        sheetsLabel: "Tavole Grafiche",
        categoriesLabel: "Categorie",
        categoryPrefix: "Categoria Documentazione",
        sheetsSuffix: "Tavole",
        drawingPrefix: "Tavola",
        previewButton: "Anteprima tavola ↗",
        downloadTitle: "Scarica PDF",
        viewPdf: "Apri PDF ↗",
        download: "Scarica ↓",
        modalEyebrow: "Disegno Tecnico / Anteprima PDF",
        openNewTab: "Apri in nuova scheda ↗",
        close: "Chiudi ×",
        strategyTag: "Strategia Progettuale",
        strategyTitle: "Strategia Progettuale Passive House",
      },
    },
  },

  tr: {
    meta: {
      title: "Cihan Ay — Mimari BIM ve CAD Destek Portfolyosu",
    },
    nav: {
      collaboration: "İş Birliği",
      services: "Hizmetler",
      projects: "Projeler",
      tools: "Yazılımlar",
      about: "Hakkımda",
      contact: "İletişim",
      lightMode: "Açık tema",
      darkMode: "Koyu tema",
      cta: "Proje görüşelim",
      menu: "Menü",
      closeMenu: "Kapat",
      languageLabel: "Dil seçimi",
    },
    hero: {
      eyebrow: "BIM · Mimarlık · Dijital Yapım",
      headlineLine1: "BIM uzmanlığı.",
      headlineLine2: "Net çıktılar.",
      description:
        "Mimari BIM modelleme, CAD çizim, teknik dokümantasyon ve dijital bilgi iş akışları. Mimarlık ve mühendislik ofislerine güvenilir, proje bazlı üretim desteği.",
      cta: "Projeleri İncele",
      highlights: [
        "Mimari BIM modelleme",
        "CAD çizim ve dokümantasyon",
        "BIM koordinasyon desteği",
        "openBIM ve bilgi iş akışları",
      ],
    },
    collaboration: {
      eyebrow: "01 / Proje Bazlı Destek",
      title: "Proje Bazlı İş Birliğine Açık",
      description:
        "Mimarlık ve mühendislik ofisleriyle çalışarak mimari BIM modelleme, CAD çizim, teknik dokümantasyon ve dijital bilgi iş akışları alanlarında esnek proje bazlı destek sağlıyorum.",
      badge: "Harici Üretim Desteği · Uzaktan ve Esnek",
      servicesLabel: "İş birliği alanları",
      services: [
        "Mimari BIM Modelleme",
        "CAD Çizim ve Pafta Üretimi",
        "Teknik Dokümantasyon",
        "BIM Model Geliştirme ve Koordinasyon Desteği",
      ],
      cta: "Bir Projeyi Görüşelim",
    },
    services: {
      eyebrow: "02 / Destek Alanları",
      title: "Hizmetler",
      subtitle:
        "Mimarlık ve mühendislik ofislerinin proje süreçlerine uyumlu, düzenli ve proje bazlı üretim desteği.",
      categories: [
        {
          code: "A",
          number: "01",
          title: "Mimari BIM Modelleme",
          tag: "AUTODESK REVIT",
          items: [
            "Revit mimari modelleme",
            "Mimari model geliştirme",
            "Revit family oluşturma ve düzenleme",
            "Model revizyonları ve güncellemeleri",
          ],
        },
        {
          code: "B",
          number: "02",
          title: "CAD Çizim ve Teknik Dokümantasyon",
          tag: "AUTOCAD · REVIT",
          items: [
            "AutoCAD teknik çizim",
            "Mimari plan, kesit ve görünüş çizimleri",
            "Pafta düzenleme ve detaylandırma",
            "Teknik çizim revizyonları",
          ],
        },
        {
          code: "C",
          number: "03",
          title: "BIM Koordinasyon Desteği",
          tag: "NAVISWORKS MANAGE",
          items: [
            "Navisworks model incelemesi",
            "Birleştirilmiş (federated) model kontrolü",
            "Çakışma analizi (Clash Detection) desteği",
            "Koordinasyon görünüm noktaları ve raporlama desteği",
          ],
        },
        {
          code: "D",
          number: "04",
          title: "BIM Bilgi Yönetimi",
          tag: "OPENBIM · IFC",
          items: [
            "IFC model alışverişi desteği",
            "openBIM iş akışları",
            "Model bilgi yapılandırması",
            "Temel model bilgi kalitesi kontrolleri",
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: "03 / Portfolyo",
      title: "Projeler ve seçili çalışmalar",
      subtitle:
        "Modelleme, teknik dokümantasyon, koordinasyon ve openBIM iş akışlarını gösteren seçili akademik ve sertifika projeleri.",
      countLabel: "proje grubu",
      imageFallback: "Proje görseli eklenecek",
      close: "Kapat ×",
      softwareLabel: "Yazılım ve araçlar",
      evidenceLabel: "Temel çıktılar ve kanıtlar",
      blocks: {
        problem: "Kapsam ve zorluk",
        contribution: "Katkı ve sorumluluk",
        workflow: "İş akışı ve metodoloji",
        result: "Sonuç ve doğrulama",
      },
      filters: {
        all: "Tümü",
        "construction-management": "Yapım Yönetimi",
        openbim: "OpenBIM",
        "bim-4d": "BIM Modelleme ve 4D",
        "technical-documentation": "Teknik Dokümantasyon",
      },
      projects: {
        "integrated-bim-construction-management": {
          title: "Bütünleşik BIM ve Yapım Proje Yönetimi",
          category: "Yapım Yönetimi",
          year: "2026",
          context: "Akademik ekip projesi | Politecnico di Milano",
          tools: "Revit · Navisworks · Primavera P6 · MS Project · Excel",
          summary:
            "Çok disiplinli BIM modellemeyi model tabanlı metraj, çakışma analizi, 4D planlama, iş programı ve maliyet/performans analizi ile birleştiren bütünleşik akademik vaka çalışması.",
          problem:
            "3B model ile yapım programını ayrı çıktılar olarak ele almak yerine, çok disiplinli modellerden gelen yapı bilgisinin yapım planlama ve proje kontrol süreçlerine doğrudan bağlanması gerekiyordu.",
          contribution:
            "Çok disiplinli model birleştirme, Navisworks çakışma incelemesi, model tabanlı metraj, WBS yapılandırması, iş programı geliştirme ve kazanılmış değer (Earned Value) analizini kapsayan akademik ekip çalışması.",
          workflow:
            "Navisworks ortamında model hazırlığı ve birleştirme; çakışma testleri ve inceleme; WBS kalemlerine bağlı metraj çıkarımı; Primavera P6 iş programı geliştirme; Excel ortamında maliyet ve performans analizi.",
          result:
            "Birleştirilmiş IFC modelleri, çakışma analizi tabloları, metraj çalışma kitapları, WBS/kaynak matrisleri ve Primavera P6 iş programlarını bir araya getiren bütünleşik akademik vaka çalışması.",
          status:
            "Akademik proje — aktif şantiye uygulaması kaydı değildir.",
          evidence: [
            "Çok disiplinli model görünümleri",
            "Model tabanlı metraj tabloları",
            "Çakışma analizi çıktıları",
            "WBS ve iş programı özetleri",
            "4D simülasyon kareleri",
            "Maliyet ve performans analizi",
          ],
        },
        "bim-information-openbim": {
          title: "BIM Bilgi Yönetimi ve OpenBIM İş Akışı",
          category: "OpenBIM",
          year: "2025",
          context:
            "BIM Bilgi Yönetimi Uzmanlığı sertifika projesi | Bireysel proje | ODTÜ",
          tools: "Autodesk Revit · Navisworks · Excel · IFC",
          summary:
            "Parametrik model içeriklerinin varlık bilgisi (asset information) amaçlı nasıl yapılandırılacağını, sınıflandırılacağını, paylaşılacağını ve kontrol edileceğini inceleyen bireysel BIM bilgi yönetimi çalışması.",
          problem:
            "Çalışmanın amacı, yalnızca geometriye dayanmak yerine model bilgisini yapılandırılmış varlık verisi ve bilgi alışverişini destekleyecek biçimde düzenlemekti.",
          contribution:
            "Parametrik BIM içeriği, Uniclass sınıflandırması, IFC dışa aktarım hazırlığı, model QA/QC incelemesi, COBie yapısı ve varlık bilgisi düzenlemesini kapsayan bireysel sertifika projesi.",
          workflow:
            "Revit ortamında nesne ve family hazırlığı; parametre atama ve Uniclass sınıflandırması; IFC aktarımı ve birleştirilmiş model kontrolü; Excel ortamında bilgi kalitesi incelemesi ve veri eşleştirme.",
          result:
            "Düzenli özellik setlerine, IFC alışveriş çıktılarına ve inceleme dokümantasyonuna sahip yapılandırılmış bireysel BIM modeli.",
          status:
            "Sertifika projesi — tamamlanan kapsamı ve bilgi yapılandırma çalışmalarını gösterir.",
          evidence: [
            "Revit model ve family görünümleri",
            "Parametre ve özellik ekran görüntüleri",
            "Uniclass eşleştirmesi",
            "IFC dışa aktarım ve inceleme",
            "COBie / varlık bilgi tablosu",
            "QA/QC kontrol çıktıları",
          ],
        },
        "multidisciplinary-bim-4d": {
          title: "Çok Disiplinli BIM Modelleme ve 4D Simülasyon",
          category: "BIM Modelleme ve 4D",
          year: "2023",
          context:
            "Yapı Bilgi Modellemesi (BIM) Uzmanlığı sertifika projesi | ODTÜ",
          tools: "Autodesk Revit · Autodesk Navisworks",
          summary:
            "Mimari, statik ve mekanik-elektrik modellerini koordinasyon, metraj ve yapım sırası simülasyonu için bir araya getiren çok disiplinli BIM çalışması.",
          problem:
            "Çalışma, farklı disiplinlere ait modelleri koordineli bir BIM ortamında birleştirmeye ve model bilgisinin koordinasyon ile yapım sırasını nasıl destekleyebileceğini incelemeye odaklandı.",
          contribution:
            "Revit modelleme, Navisworks model birleştirme, çakışma testi kurulumu ve incelemesi, metraj çıkarımı ve 4D Timeliner sıralamasını kapsayan sertifika projesi.",
          workflow:
            "Revit ortamında disiplin modellerinin hazırlanması; Navisworks'te birleştirme ve hizalama; çakışma analizi incelemesi; metraj düzenlemesi ve 4D yapım sırası simülasyonu için seçim seti eşleştirmesi.",
          result:
            "Koordineli çok disiplinli model görünümleri, birleştirilmiş Navisworks inceleme çıktıları, metraj özetleri ve 4D simülasyon kareleri.",
          status:
            "Sertifika projesi — şantiye koordinasyonu uygulaması değildir.",
          evidence: [
            "Mimari / statik / MEP model görünümleri",
            "Birleştirilmiş Navisworks modeli",
            "Clash Detective ekran görüntüleri",
            "Model tabanlı metraj",
            "Timeliner / 4D simülasyon kareleri",
          ],
        },
        "architectural-technical-documentation": {
          title: "Mimari Dokümantasyon ve Teknik Çizimler",
          category: "Teknik Dokümantasyon",
          year: "Lisans eğitimi",
          context: "Akademik mimari dokümantasyon projesi",
          tools: "Autodesk Revit",
          summary:
            "Autodesk Revit ile detaylı teknik çizim üretimine odaklanan mimari dokümantasyon çalışması. Amaç, mimari tasarım kararlarını açık, düzenli ve uygulamaya yönelik pafta çıktılarına dönüştürmekti.",
          problem:
            "Temel hedef, bütünleşik çok disiplinli bir BIM modelinden ziyade doğru, okunaklı ve yüksek kaliteli mimari teknik çizimler aracılığıyla tasarım kararlarını aktarmaktı.",
          contribution:
            "Revit üzerinde mimari plan, kesit, görünüş ve yapı detaylarının hazırlanması; ölçülendirme, açıklama yazıları, grafik ifade ve pafta düzeni kalitesine odaklanıldı.",
          workflow:
            "Revit'te mimari görünümlerin oluşturulması, plan, kesit ve görünüşlerin hazırlanması, ölçü ve notların eklenmesi, yapı elemanlarının detaylandırılması ve teknik sunum paftalarının düzenlenmesi.",
          result:
            "Revit'in mimari dokümantasyon ve uygulamaya yönelik teknik çizim üretimindeki kullanımını gösteren PDF formatında teknik çizim arşivi.",
          status:
            "Akademik proje — mimari teknik dokümantasyon. Orijinal Revit proje dosyası şu an mevcut değildir; PDF çizim çıktıları incelenebilir.",
          evidence: [
            "Mimari kat planları",
            "Bina kesitleri",
            "Dış cephe görünüşleri",
            "Yapı detayları",
            "Ölçülendirme ve açıklamalar",
            "Revit çizim paftaları",
            "PDF teknik dokümantasyon",
          ],
        },
      },
    },
    tools: {
      eyebrow: "04 / Yazılım ve Araçlar",
      title: "Temel üretim araçları",
      subtitle:
        "Mimari BIM modelleme, CAD çizim, koordinasyon kontrolü, grafik sunum ve veri düzenleme için odaklı yazılım seti.",
      items: [
        {
          name: "Autodesk Revit",
          role: "Mimari BIM modelleme, family düzenleme ve teknik paftalar",
        },
        {
          name: "AutoCAD",
          role: "2B CAD çizim, planlar, detaylar ve çizim revizyonları",
        },
        {
          name: "Navisworks Manage",
          role: "Birleştirilmiş model kontrolü, çakışma analizi ve görünümler",
        },
        {
          name: "Adobe Photoshop",
          role: "Mimari grafik düzenleme ve görsel son işleme",
        },
        {
          name: "Adobe Illustrator",
          role: "Vektörel diyagramlar, teknik şemalar ve pafta sunumu",
        },
        {
          name: "Microsoft Excel",
          role: "Metraj tabloları, listeler ve model verisi yapılandırma",
        },
      ],
    },
    about: {
      eyebrow: "05 / Hakkımda",
      profileAlt: "Cihan Ay - Mimari ve BIM Profili",
      roleTag: "Mimarlık · BIM · Dijital Yapım",
      heading: "Mimari tasarım ile dijital yapım süreçlerini birleştiriyorum.",
      paragraphs: [
        "Orta Doğu Teknik Üniversitesi (ODTÜ) Mimarlık Bölümü lisans mezunuyum ve hâlen Politecnico di Milano'da Management of the Built Environment (Yapılı Çevre Yönetimi) yüksek lisans eğitimime devam ediyorum.",
        "Pratik deneyimim mimari Revit modelleme, AutoCAD çizim, model revizyonları ve teknik dokümantasyon üretimine odaklanmakta; bunu BIM koordinasyonu ve openBIM iş akışları konusundaki akademik ve proje deneyimlerim tamamlamaktadır.",
        "Mimarlık ve mühendislik ofislerine sunduğum proje bazlı üretim desteğinin yanı sıra, devam eden akademik araştırmalarım BIM bilgi yönetimi, ontolojiler, anlamsal doğrulama (semantic validation) ve dijital yapım süreçleri üzerine yoğunlaşmaktadır.",
      ],
      cards: {
        bachelorLabel: "Lisans Eğitimi",
        bachelorTitle: "Mimarlık",
        bachelorPlace: "Orta Doğu Teknik Üniversitesi (ODTÜ)",
        masterLabel: "Yüksek Lisans (Devam Ediyor)",
        masterTitle: "Management of the Built Environment",
        masterPlace: "Politecnico di Milano",
        practiceLabel: "Pratik Odak",
        practiceTitle: "BIM Modelleme ve CAD Dokümantasyon",
        practicePlace: "Revit, AutoCAD, Navisworks ve openBIM",
        researchLabel: "Devam Eden Akademik Araştırma",
        researchTitle: "BIM Ontolojileri ve Anlamsal Doğrulama",
        researchPlace: "Bilgi yönetimi ve dijital yapım",
      },
    },
    contact: {
      eyebrow: "06 / İletişim",
      headingLine1: "Projenizi",
      headingLine2: "görüşelim",
      description:
        "Mimari BIM modelleme, CAD çizim veya teknik dokümantasyon süreçlerinde güvenilir ve proje bazlı destek mi arıyorsunuz? Kapsam, teslimatlar ve takvim hakkında görüşmek için doğrudan iletişime geçebilirsiniz.",
      emailLabel: "E-posta",
      linkedinLabel: "LinkedIn ↗",
      availability:
        "İtalya merkezli · Uzaktan proje bazlı iş birliğine açık (EN / IT / TR)",
      copyright: "© 2026 CIHAN AY — MİMARİ BIM VE CAD PORTFOLYOSU",
    },
    viewers: {
      ifc: {
        eyebrow: "Etkileşimli BIM Modeli",
        subtitle: "Birleştirilmiş IFC Görüntüleyici · Döndür · Yakınlaştır · Kaydır",
        disciplines: "DİSİPLİN",
        visibility: "Model Görünürlüğü",
        preparing: "BIM görüntüleyici hazırlanıyor...",
        initializing: "3B BIM görüntüleyici başlatılıyor...",
        loadingModel: "Yükleniyor:",
        modelSuffix: "modeli...",
        completed:
          "BIM modeli yüklemesi tamamlandı. Mevcut disiplinler incelenmeye hazır.",
        failed: "Model yüklemesi başarısız oldu.",
        loadedCount: "IFC MODELİ YÜKLENDİ",
        pending: "Bekleyen IFC Modelleri",
        disciplineNames: {
          ARCH: "Mimari",
          STR: "Statik",
          HVAC: "Mekanik / HVAC",
          Electrical: "Elektrik",
          Plumbing: "Sıhhi Tesisat",
          WallPanel: "Parametrik Duvar Paneli",
        },
      },
      clash: {
        eyebrow: "BIM Koordinasyon / Navisworks Manage",
        title: "Çakışma Analizi ve Koordinasyon",
        intro:
          "Mimari ve statik BIM modelleri arasındaki geometrik tutarlılığı değerlendirmek amacıyla Autodesk Navisworks Manage ortamında yapılandırılmış bir çakışma analizi yürütüldü. Ek MEP etkileşimleri ise sonraki koordinasyon aşamaları için belgelendi.",
        enlarge: "↗ Büyüt",
        total: "Toplam",
        clashAnalysis: "Çakışma Analizi",
        summary: [
          { label: "Toplam Tespit", value: "360", detail: "Tespit edilen sert çakışmalar" },
          { label: "Çözümlenen", value: "239", detail: "Mimari ve statik" },
          { label: "Onaylanan", value: "121", detail: "Kayda alınan MEP çakışmaları" },
          { label: "Çözüm Oranı", value: "66.4%", detail: "Tüm tespit edilenler içinde" },
        ],
        methodology: [
          {
            label: "Çakışma Türü",
            title: "Sert Çakışma (Hard Clash)",
            detail: "Model elemanları arasındaki doğrudan geometrik kesişimler.",
          },
          {
            label: "Tolerans",
            title: "Sıfır Tolerans",
            detail: "Tespit edilen her geometrik örtüşme inceleme için işaretlendi.",
          },
          {
            label: "Yazılım",
            title: "Autodesk Navisworks Manage",
            detail: "Birleştirilmiş model incelemesi ve Clash Detective iş akışı.",
          },
        ],
        columns: {
          test: "Çakışma Testi",
          detected: "Tespit",
          resolved: "Çözümlenen",
          approved: "Onaylanan",
        },
        sections: {
          matrixTitle: "Çakışma Analizi Matrisi",
          matrixDesc:
            "Matris, incelenecek eleman gruplarını ve disiplinler arası ilişkileri tanımlayarak koordinasyon testlerini yapılandırdı.",
          matrixCaption:
            "Navisworks Clash Detective — test matrisi ve koordinasyon durumu özeti.",
          archTitle: "Mimari Koordinasyon",
          archDesc:
            "ARCH Döşemeler–ARCH Duvarlar testi özellikle bina çevresi, merdiven çekirdekleri ve iç bölme birleşimlerindeki örtüşmeleri ortaya çıkardı.",
          archCaption:
            "Mimari Döşemeler–Mimari Duvarlar — Navisworks çakışma sonuçları.",
          archResolutionLabel: "Çözüm Stratejisi",
          archResolutionText:
            "Duvar hizası ve kalınlıkları korunarak döşeme sınırları ve kaplama katmanları Revit ortamında düzenlendi. Güncellenen model yeniden dışa aktarılıp Navisworks'te tekrar test edildi.",
          strTitle: "Statik–Mimari Koordinasyon",
          strDesc:
            "Statik döşemeler, kolonlar ve perdeler ile mimari döşeme ve duvar elemanları arasındaki üç ana çakışma bölgesi incelendi.",
          strCaption1:
            "Statik Döşemeler–Mimari Duvarlar — tespit edilen sert çakışmalar.",
          strCaption2:
            "Statik Kolonlar–Mimari Döşemeler — tespit edilen sert çakışmalar.",
          strResolutionText:
            "Statik döşeme sınırları, mimari duvar hizaları ve zemin kaplamaları koordine edildi; düşey taşıyıcı elemanlar çevresinde boşluklar ve sınır düzenlemeleri uygulandı.",
          mepTitle: "MEP Çakışma İncelemesi",
          mepDesc:
            "Mekanik ve sıhhi tesisat etkileşimleri tespit edilerek belgelendi. Detaylı MEP çakışma çözümü bu proje aşamasının kapsamı dışındaydı.",
          scopeLabel: "Kapsam Sınırı",
          scopeText:
            "Tespit edilen MEP çakışmaları incelenerek sonraki tasarım aşamaları için referans olarak Onaylandı şeklinde işaretlendi; çözümlenmiş çakışma olarak değerlendirilmedi.",
          outcomeLabel: "Koordinasyon Sonucu",
          outcomeTitle:
            "Geometrik çakışma tespitinden koordineli model incelemesine.",
          outcomeText:
            "Süreç, model düzenlemeleri ve yinelemeli doğrulama ile mimari ve statik geometrik çakışmaları giderdi; MEP konuları ise sonraki aşamalar için şeffaf biçimde belgelendi.",
        },
      },
      qto: {
        eyebrow: "Proje 01 / Metraj Yönetimi",
        title: "Model Tabanlı Metraj (Quantity Take-Off)",
        methodologyTitle: "Metodoloji",
        methodologyParagraphs: [
          "Birleştirilmiş BIM modelinden metraj çıkarmak ve Item Catalog yapısını oluşturmak için Navisworks Manage kullanıldı. Revit elemanlarından hacim, alan, uzunluk ve yükseklik gibi geometrik özellikleri almak üzere özel hesaplama formülleri ve eşleştirme kuralları tanımlandı.",
          "Model elemanları seçim setleri altında gruplanarak ilgili İş Kırılım Yapısı (WBS) kalemleriyle eşleştirildi; böylece düzenli metraj ve kaynak planlaması sağlandı.",
          "Metraj çalışması donatı, beton dökümü ve kalıp olmak üzere üç temel statik iş kalemini; ayrıca duvar kaplamaları, yalıtım, döşeme, kapı ve pencere gibi mimari kalemleri kapsadı.",
          "Elde edilen miktarlar kaynak planlama, maliyet tahmini ve iş programı hazırlığını desteklemek üzere bir Excel çalışma kitabında toplandı.",
        ],
        workflowTitle: "Metraj Hesaplama İş Akışı",
        workflowSubtitle:
          "Navisworks Item Catalog, eşleştirme kuralları ve özel hesaplama ayarları.",
        reportEyebrow: "Proje 01 / Yapım Yönetimi",
        reportTitle: "Metraj Raporu",
        reportSubtitle: "Etkileşimli Excel Çalışma Kitabı Görüntüleyici",
        badge: "EXCEL VERİSİ",
        loading: "Metraj Raporu yükleniyor...",
        errorPrefix: "Metraj Raporu yüklenemedi:",
        rowsDisplayed: "satır gösteriliyor",
        searchPlaceholder: "Bu sayfada ara...",
        noData: "Bu sayfada veri bulunmuyor.",
        source: "Kaynak: Quantity Report.xlsx",
        images: [
          {
            title: "Mimari Kalem Kataloğu",
            description:
              "Navisworks Item Catalog içinde düzenlenen mimari iş paketleri.",
          },
          {
            title: "Statik Kalem Kataloğu",
            description:
              "İlgili iş kırılım yapısına (WBS) göre sınıflandırılıp eşleştirilen taşıyıcı elemanlar.",
          },
          {
            title: "Donatı Hesabı",
            description:
              "Model hacimlerine dayalı donatı miktarlarını tahmin etmek için özel hesaplama kuralları.",
          },
          {
            title: "Beton Dökümü Hesabı",
            description:
              "%5 pay eklenerek model hacimlerinden hesaplanan beton miktarları.",
          },
          {
            title: "Kalıp Hesabı",
            description:
              "Taşıyıcı elemanların geometrik özelliklerinden türetilen kalıp alanları.",
          },
        ],
      },
      planning: {
        eyebrow: "Proje 01 / Yapım Yönetimi",
        title: "WBS ve Kaynak / Maliyet Planlaması",
        intro:
          "Proje iş kırılımını, disiplin bazlı kaynak analizlerini, dolaylı maliyet planlamasını ve kazanılmış değer verilerini inceleyin. Aşağıdaki her düğme ilgili orijinal Excel sayfasını açar.",
        workflowEyebrow: "Planlama iş akışı",
        workflowTitle: "Model bilgisinden proje kontrolüne",
        steps: [
          "BIM Modeli",
          "Metraj (QTO)",
          "WBS",
          "Kaynak Analizi",
          "Maliyet Planlama",
          "Proje Performansı",
        ],
        workbookEyebrow: "Etkileşimli planlama çalışma kitabı",
        workbookSubtitle: "11 çalışma sayfası · Verileri görmek için bir sayfa seçin",
        loading: "Planlama çalışma kitabı yükleniyor...",
        dataRows: "Veri satırı",
        columns: "Sütun",
        frozenColumns: "Sabit anahtar sütun",
        searchPlaceholder: "Bu çalışma sayfasında ara...",
        sortHint: "Sıralamak için bir sütun başlığı seçin",
        noMatches: "Bu çalışma sayfasında eşleşen kayıt yok.",
        showing: "Gösterilen:",
        of: "/",
        rows: "satır",
        previous: "Önceki",
        next: "Sonraki",
        page: "Sayfa",
        source: "Kaynak: GR4-CM-WBS - FINAL.xlsx · Orijinal çalışma sayfası verileri.",
      },
      schedule: {
        eyebrow: "Proje 01 / Proje Planlama",
        title: "WBS Tabanlı Planlama ve İş Programı",
        intro:
          "Proje aktiviteleri bir İş Kırılım Yapısı (WBS) üzerinden kurgulandı ve Primavera P6 kullanılarak zaman bazlı yapım programına dönüştürüldü. Programlar statik, mimari ve ince işlerin planlanan sırasını gösterir.",
        viewerTitle: "Primavera P6 İş Programı Görüntüleyici",
        viewerSubtitle: "Etkileşimli PDF belge görüntüleyici",
        openFullScreen: "Tam ekran aç ↗",
        currentlyViewing: "Görüntülenen:",
        tabs: {
          base: "Temel İş Programı",
          ev: "Kazanılmış Değer Programı",
          accelerated: "Hızlandırılmış Program",
        },
      },
      gallery: {
        eyebrow: "Proje Dokümantasyonu / Çizim Arşivi",
        title: "Teknik Çizim Arşivi",
        intro:
          "Mimari yerleşim planlarından yapısal detaylara kadar proje boyunca üretilen mimari çizimleri ve teknik dokümantasyonu inceleyin.",
        sheetsLabel: "Çizim Paftası",
        categoriesLabel: "Kategori",
        categoryPrefix: "Dokümantasyon Kategorisi",
        sheetsSuffix: "Pafta",
        drawingPrefix: "Çizim",
        previewButton: "Çizimi önizle ↗",
        downloadTitle: "PDF İndir",
        viewPdf: "PDF Görüntüle ↗",
        download: "İndir ↓",
        modalEyebrow: "Teknik Çizim / PDF Önizleme",
        openNewTab: "Yeni sekmede aç ↗",
        close: "Kapat ×",
        strategyTag: "Tasarım Stratejisi",
        strategyTitle: "Pasif Ev Tasarım Stratejisi",
      },
    },
  },
};
