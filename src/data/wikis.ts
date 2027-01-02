// Elenco delle wiki del sito. Lo leggono la homepage (src/pages/index.tsx) e il config
// (docusaurus.config.ts): per aggiungere una wiki basta una voce qui, più il file della sidebar
// in sidebars/, la cartella in docs/ e la copertina in static/img/.
// Questo file non importa React né moduli del browser: può essere letto anche dal config Node.

// Gruppi del menu di navigazione, nell'ordine in cui compaiono nella navbar.
export const wikiCategories = ['Applicazioni', 'Servizi', 'Librerie', 'Strumenti'] as const;

export interface WikiDefinition {
  // Menu a tendina della navbar in cui compare la wiki.
  category: (typeof wikiCategories)[number];
  // Identificativo del plugin docs (univoco) e nome della sidebar esportata dal file in sidebars/.
  id: string;
  sidebarId: string;
  sidebarPath: string;
  // Cartella dei Markdown, relativa alla root del progetto.
  folder: string;
  // Prefisso delle route, per esempio 'claude-config' produce /claude-config/...
  routeBasePath: string;
  // Percorso della prima pagina, mostrato dal pulsante "Apri" della homepage.
  startPath: string;
  // Titolo usato in homepage e nella navbar.
  title: string;
  // Testo breve della card in homepage.
  description: string;
  // Immagine di copertina, relativa a static/.
  cover: string;
}

export const wikis: WikiDefinition[] = [
  {
    id: 'claude-config',
    category: 'Strumenti',
    sidebarId: 'claudeConfigSidebar',
    sidebarPath: './sidebars/claude-config.ts',
    folder: 'docs/claude-config',
    routeBasePath: 'claude-config',
    startPath: '/claude-config/intro',
    title: 'Claude Code Kit',
    description: 'Regole, plugin e template per Claude Code.',
    cover: 'img/home-claude-kit.svg',
  },
  {
    id: 'sagreeventi',
    category: 'Applicazioni',
    sidebarId: 'sagreeventiSidebar',
    sidebarPath: './sidebars/sagreeventi.ts',
    folder: 'docs/sagreeventi',
    routeBasePath: 'sagreeventi',
    startPath: '/sagreeventi/intro',
    title: 'Sagre & Eventi',
    description: "API, backend, client e deployment dell'applicazione.",
    cover: 'img/home-sagre.svg',
  },
  {
    id: 'license-management',
    category: 'Servizi',
    sidebarId: 'licenseManagementSidebar',
    sidebarPath: './sidebars/license-management.ts',
    folder: 'docs/license-management',
    routeBasePath: 'license-management',
    startPath: '/license-management/intro',
    title: 'License Manager',
    description: 'API di validazione e gestione delle licenze, sicurezza e configurazione del servizio.',
    cover: 'img/home-license.svg',
  },
  {
    id: 'personal-idp',
    category: 'Servizi',
    sidebarId: 'personalIdpSidebar',
    sidebarPath: './sidebars/personal-idp.ts',
    folder: 'docs/personal-idp',
    routeBasePath: 'personal-idp',
    startPath: '/personal-idp/intro',
    title: 'Identity Provider',
    description: 'Personal Identity provider: login OpenID Connect, MFA, profilo, API admin e configurazione.',
    cover: 'img/home-personalidp.svg',
  },
  {
    id: 'blazor-ui',
    category: 'Librerie',
    sidebarId: 'blazorUiSidebar',
    sidebarPath: './sidebars/blazor-ui.ts',
    folder: 'docs/blazor-ui',
    routeBasePath: 'blazor-ui',
    startPath: '/blazor-ui/intro',
    title: 'Blazor UI',
    description: 'Libreria di componenti Blazor astratti: installazione, componenti, tema, lingue e sviluppo.',
    cover: 'img/home-blazor-ui.svg',
  },
  {
    id: 'angular-ui',
    category: 'Librerie',
    sidebarId: 'angularUiSidebar',
    sidebarPath: './sidebars/angular-ui.ts',
    folder: 'docs/angular-ui',
    routeBasePath: 'angular-ui',
    startPath: '/angular-ui/intro',
    title: 'Angular UI',
    description: 'Libreria di componenti Angular astratti su PrimeNG: installazione, componenti e sviluppo.',
    cover: 'img/home-angular-ui.svg',
  },
  {
    id: 'appengine',
    category: 'Librerie',
    sidebarId: 'appEngineSidebar',
    sidebarPath: './sidebars/appengine.ts',
    folder: 'docs/appengine',
    routeBasePath: 'appengine',
    startPath: '/appengine/intro',
    title: 'AppEngine',
    description: 'Librerie .NET per applicazioni web: estensioni, persistenza, validazione e strumenti per le API.',
    cover: 'img/home-appengine.svg',
  },
  {
    id: 'registro-servizi',
    category: 'Applicazioni',
    sidebarId: 'registroServiziSidebar',
    sidebarPath: './sidebars/registro-servizi.ts',
    folder: 'docs/registro-servizi',
    routeBasePath: 'registro-servizi',
    startPath: '/registro-servizi/intro',
    title: 'Registro Servizi',
    description: 'Applicazione per le associazioni di trasporto sanitario: anagrafiche, listini e configurazione.',
    cover: 'img/home-registro-servizi.svg',
  },
  {
    id: 'personal-dms',
    category: 'Applicazioni',
    sidebarId: 'personalDmsSidebar',
    sidebarPath: './sidebars/personal-dms.ts',
    folder: 'docs/personal-dms',
    routeBasePath: 'personal-dms',
    startPath: '/personal-dms/intro',
    title: 'Personal DMS',
    description: 'Gestione documentale in fase di avvio: stato del progetto, configurazione e sviluppo.',
    cover: 'img/home-personal-dms.svg',
  },
  {
    id: 'efcore-generic-repository',
    category: 'Librerie',
    sidebarId: 'efCoreGenericRepositorySidebar',
    sidebarPath: './sidebars/efcore-generic-repository.ts',
    folder: 'docs/efcore-generic-repository',
    routeBasePath: 'efcore-generic-repository',
    startPath: '/efcore-generic-repository/intro',
    title: 'EFCore Repository',
    description: 'Repository generico e unit of work per Entity Framework Core: lettura, paginazione, audit, soft delete e concorrenza.',
    cover: 'img/home-efcore-generic-repository.svg',
  },
  {
    id: 'minimalapi-template',
    category: 'Strumenti',
    sidebarId: 'minimalApiTemplateSidebar',
    sidebarPath: './sidebars/minimalapi-template.ts',
    folder: 'docs/minimalapi-template',
    routeBasePath: 'minimalapi-template',
    startPath: '/minimalapi-template/intro',
    title: 'MinimalApi Template',
    description: 'Template dotnet new per Minimal API .NET 10: installazione, opzioni e progetto generato.',
    cover: 'img/home-minimalapi-template.svg',
  },
];
