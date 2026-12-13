/**
 * Data des villes pour les pages locales SEO
 * /marquage-au-sol-{slug}/
 *
 * Source : INSEE + Google Maps. Les coordonnées sont en WGS84.
 * distanceFromTassin = km à vol d'oiseau depuis Tassin-la-Demi-Lune (siège).
 */

export interface CityReference {
  client: string
  caseStudySlug?: string
}

export interface City {
  slug: string
  name: string
  fullName: string
  postalCode: string
  department: { code: string; name: string }
  region: string
  isArrondissement?: boolean
  isRhoneAlpes?: boolean
  distanceFromTassin: number
  coords: { lat: number; lng: number }
  population?: number
  description: string
  emblematic?: string
  // Spécificités locales du tissu parking (climat, saisonnalité, secteurs dominants).
  // Affiché en bloc « Spécificités locales » sur la page ville si présent.
  localContext?: string
  // Modalités concrètes d'intervention depuis Tassin pour cette commune
  // (autoroute empruntée, temps de trajet, plage horaire, regroupement de chantiers).
  // Affiché en bloc « Notre intervention à X » sur la page ville si présent.
  interventionLogistics?: string
  // Types de clients réellement pertinents pour la zone (3-5 items).
  // Permet de remplacer la liste générique de services par des cibles concrètes.
  targetClients?: string[]
  // 2 ou 3 questions/réponses spécifiques à la ville (climat, saisonnalité, accès).
  // Affichées dans une FAQ locale dédiée, à la fin de la page.
  localFAQ?: { question: string; answer: string }[]
  references?: CityReference[]
  // Meta description propre à la commune (120-158 caractères), sinon gabarit générique.
  metaDescription?: string
  nearbyCities: string[]
}

const RAA = 'Auvergne-Rhône-Alpes'

export const CITIES: City[] = [
  // ─── Arrondissements de Lyon ──────────────────────────────────────────────
  {
    slug: 'lyon-1',
    name: 'Lyon 1er',
    fullName: 'Lyon 1er arrondissement (69001)',
    postalCode: '69001',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 5,
    coords: { lat: 45.7700, lng: 4.8336 },
    population: 30000,
    description: "Cœur historique de Lyon entre les pentes de la Croix-Rousse et la presqu'île. Parkings de centre-ville à forte rotation, contraintes d'accessibilité ERP renforcées.",
    emblematic: 'Pentes de la Croix-Rousse, Hôtel de Ville, Opéra',
    nearbyCities: ['lyon-2', 'lyon-4', 'lyon-6', 'caluire-et-cuire'],
  },
  {
    slug: 'lyon-2',
    name: 'Lyon 2e',
    fullName: 'Lyon 2e arrondissement (69002)',
    postalCode: '69002',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 5,
    coords: { lat: 45.7470, lng: 4.8290 },
    population: 31000,
    description: "Presqu'île commerçante (Bellecour, Confluence) avec parkings de boutiques de luxe et grandes enseignes. Marquages soignés et renouvellement fréquent.",
    emblematic: 'Bellecour, Confluence, Place des Jacobins',
    nearbyCities: ['lyon-1', 'lyon-7', 'lyon-9', 'sainte-foy-les-lyon'],
  },
  {
    slug: 'lyon-3',
    name: 'Lyon 3e',
    fullName: 'Lyon 3e arrondissement (69003)',
    postalCode: '69003',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 7,
    coords: { lat: 45.7510, lng: 4.8527 },
    population: 102000,
    description: "Quartier d'affaires de la Part-Dieu, plus grand bassin tertiaire de Lyon. Parkings d'immeubles de bureaux et de copropriétés à forte densité.",
    emblematic: 'Part-Dieu, Préfecture, Halles Paul Bocuse',
    nearbyCities: ['lyon-6', 'lyon-7', 'lyon-8', 'villeurbanne'],
  },
  {
    slug: 'lyon-4',
    name: 'Lyon 4e',
    fullName: 'Lyon 4e arrondissement (69004)',
    postalCode: '69004',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 6,
    coords: { lat: 45.7796, lng: 4.8273 },
    population: 36000,
    description: "Quartier résidentiel de la Croix-Rousse, parkings de copropriétés anciennes nécessitant des mises en conformité PMR fréquentes.",
    emblematic: 'Plateau de la Croix-Rousse, Boulevard de la Croix-Rousse',
    nearbyCities: ['lyon-1', 'lyon-9', 'caluire-et-cuire'],
  },
  {
    slug: 'lyon-5',
    name: 'Lyon 5e',
    fullName: 'Lyon 5e arrondissement (69005)',
    postalCode: '69005',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 4,
    coords: { lat: 45.7596, lng: 4.8094 },
    population: 47000,
    description: "Vieux Lyon classé UNESCO et collines de Fourvière. Voiries pavées et parkings touristiques avec règles de marquage spécifiques.",
    emblematic: 'Vieux Lyon, Basilique de Fourvière, Saint-Just',
    nearbyCities: ['lyon-2', 'lyon-9', 'tassin-la-demi-lune', 'sainte-foy-les-lyon'],
  },
  {
    slug: 'lyon-6',
    name: 'Lyon 6e',
    fullName: 'Lyon 6e arrondissement (69006)',
    postalCode: '69006',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 7,
    coords: { lat: 45.7728, lng: 4.8451 },
    population: 51000,
    description: "Brotteaux, Tête d'Or, Foch. Quartier résidentiel haut de gamme avec immeubles bourgeois et parkings de copropriétés à fort cachet.",
    emblematic: 'Parc de la Tête d\'Or, Brotteaux, Avenue Foch',
    nearbyCities: ['lyon-1', 'lyon-3', 'villeurbanne', 'caluire-et-cuire'],
  },
  {
    slug: 'lyon-7',
    name: 'Lyon 7e',
    fullName: 'Lyon 7e arrondissement (69007)',
    postalCode: '69007',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 7,
    coords: { lat: 45.7335, lng: 4.8421 },
    population: 84000,
    description: "Guillotière, Jean Macé, Gerland. Mix résidentiel/universitaire avec une forte demande de marquage parking pour copropriétés et bureaux.",
    emblematic: 'Guillotière, Jean Macé, Stade de Gerland',
    nearbyCities: ['lyon-2', 'lyon-3', 'lyon-8', 'pierre-benite'],
  },
  {
    slug: 'lyon-8',
    name: 'Lyon 8e',
    fullName: 'Lyon 8e arrondissement (69008)',
    postalCode: '69008',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 9,
    coords: { lat: 45.7374, lng: 4.8696 },
    population: 86000,
    description: "Monplaisir, Bachut. Quartier résidentiel et commerçant, nombreuses copropriétés des années 1960-1980 nécessitant des reprises de marquage.",
    emblematic: 'Place du Bachut, Monplaisir, Hôpitaux Lyon Sud',
    nearbyCities: ['lyon-3', 'lyon-7', 'venissieux', 'bron'],
  },
  {
    slug: 'lyon-9',
    name: 'Lyon 9e',
    fullName: 'Lyon 9e arrondissement (69009)',
    postalCode: '69009',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    isArrondissement: true,
    distanceFromTassin: 5,
    coords: { lat: 45.7806, lng: 4.8011 },
    population: 51000,
    description: "Vaise, La Duchère. Anciens secteurs industriels reconvertis en bureaux et logements, nombreux parkings d'entreprise.",
    emblematic: 'Vaise, La Duchère, Industrie',
    nearbyCities: ['lyon-4', 'lyon-5', 'tassin-la-demi-lune', 'ecully'],
  },

  // ─── Métropole de Lyon ────────────────────────────────────────────────────
  {
    slug: 'tassin-la-demi-lune',
    name: 'Tassin-la-Demi-Lune',
    fullName: 'Tassin-la-Demi-Lune (69160)',
    postalCode: '69160',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 0,
    coords: { lat: 45.7640, lng: 4.7710 },
    population: 23000,
    description: "Notre commune historique. Siège social de Renov Route depuis 2016. Intervention immédiate, sans frais de déplacement.",
    emblematic: 'Le Méridien, La Demi-Lune, Le Centre',
    nearbyCities: ['lyon-5', 'lyon-9', 'ecully', 'sainte-foy-les-lyon', 'francheville'],
  },
  {
    slug: 'villeurbanne',
    name: 'Villeurbanne',
    fullName: 'Villeurbanne (69100)',
    postalCode: '69100',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 10,
    coords: { lat: 45.7720, lng: 4.8902 },
    population: 154000,
    description: "Plus grande commune de la métropole après Lyon. Forte concentration de copropriétés, université Lyon 1 et zones d'activités tertiaires.",
    emblematic: 'Gratte-Ciel, INSA, La Doua',
    localContext: "Villeurbanne mêle des résidences en copropriété, souvent avec parking souterrain ou cour partagée, un centre dense autour des Gratte-Ciel et le campus de La Doua (université Lyon 1, INSA). Sur ces sites, la place manque : un marquage lisible évite le stationnement anarchique, protège les cheminements piétons et maintient l'accès aux places PMR. En sous-sol, l'humidité du support et la ventilation orientent le choix du produit.",
    interventionLogistics: "Villeurbanne se trouve à une dizaine de kilomètres de notre siège de Tassin-la-Demi-Lune, de l'autre côté de Lyon. Nous planifions les chantiers hors des heures de pointe et découpons le parking par zones lorsqu'il doit rester en service. En copropriété, l'information des résidents et la libération des places sont organisées avec le syndic avant l'intervention.",
    targetClients: [
      'Copropriétés et syndics villeurbannais',
      'Commerces et ERP du centre et des Gratte-Ciel',
      'Établissements et résidences autour du campus de La Doua',
      "Entreprises et bureaux des zones d'activités",
    ],
    localFAQ: [
      {
        question: 'Peut-on retracer un parking de copropriété à Villeurbanne sans le fermer ?',
        answer: "Oui, dans la plupart des cas. Le parking est traité par zones : seules les places en cours de marquage sont libérées, puis rendues après séchage. Le découpage et le calendrier sont fixés avec le syndic afin que les résidents soient prévenus avant le chantier.",
      },
      {
        question: 'Quelles précautions pour un parking souterrain à Villeurbanne ?',
        answer: "Nous contrôlons d'abord l'humidité du support, l'état du béton et la ventilation. Ces trois points déterminent la préparation et le produit à utiliser. Un sous-sol humide ou mal ventilé ne se traite pas comme un parking extérieur, d'où une visite avant le devis.",
      },
    ],
    nearbyCities: ['lyon-3', 'lyon-6', 'vaulx-en-velin', 'caluire-et-cuire'],
  },
  {
    slug: 'venissieux',
    name: 'Vénissieux',
    fullName: 'Vénissieux (69200)',
    postalCode: '69200',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 13,
    coords: { lat: 45.6970, lng: 4.8854 },
    population: 65000,
    description: "Pôle commercial du sud-est lyonnais. Présence de grandes surfaces (Lidl notamment) et de zones logistiques avec des besoins de marquage industriel récurrents.",
    emblematic: 'Centre commercial Carrefour, Vénissy, Parilly',
    references: [{ client: 'Lidl Vénissieux', caseStudySlug: 'lidl-venissieux-anti-stationnement' }],
    metaDescription: 'Marquage au sol à Vénissieux (69200) : parkings de grandes surfaces, zones logistiques, PMR. Chantier réalisé : Lidl Vénissieux. Devis gratuit en 48h.',
    nearbyCities: ['lyon-7', 'lyon-8', 'saint-priest', 'mions', 'corbas'],
  },
  {
    slug: 'vaulx-en-velin',
    name: 'Vaulx-en-Velin',
    fullName: 'Vaulx-en-Velin (69120)',
    postalCode: '69120',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 13,
    coords: { lat: 45.7779, lng: 4.9189 },
    population: 53000,
    description: "Commune en plein renouvellement urbain, nombreuses copropriétés HLM et nouveaux programmes de logements avec parkings sous-terrains.",
    emblematic: 'Mas du Taureau, La Soie, Carré de Soie',
    nearbyCities: ['villeurbanne', 'decines-charpieu', 'rillieux-la-pape'],
  },
  {
    slug: 'bron',
    name: 'Bron',
    fullName: 'Bron (69500)',
    postalCode: '69500',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 11,
    coords: { lat: 45.7383, lng: 4.9111 },
    population: 41000,
    description: "Hôpital Pierre Wertheimer, université, aéroport d'affaires. Forte demande pour la signalisation horizontale tertiaire et les voies hospitalières.",
    emblematic: 'Aéroport Lyon-Bron, Hôpital Wertheimer, Université Lyon 2',
    nearbyCities: ['lyon-3', 'lyon-8', 'chassieu', 'decines-charpieu'],
  },
  {
    slug: 'caluire-et-cuire',
    name: 'Caluire-et-Cuire',
    fullName: 'Caluire-et-Cuire (69300)',
    postalCode: '69300',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 8,
    coords: { lat: 45.7944, lng: 4.8511 },
    population: 43000,
    description: "Plateau résidentiel au nord de Lyon. Belles copropriétés des années 1970-1990 avec parkings souterrains à entretenir et mettre aux normes PMR.",
    emblematic: 'Saint-Clair, Cuire, Le Plateau',
    nearbyCities: ['lyon-1', 'lyon-4', 'lyon-9', 'rillieux-la-pape', 'villeurbanne'],
  },
  {
    slug: 'saint-priest',
    name: 'Saint-Priest',
    fullName: 'Saint-Priest (69800)',
    postalCode: '69800',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 16,
    coords: { lat: 45.6967, lng: 4.9444 },
    population: 47000,
    description: "Grande zone industrielle et tertiaire au sud-est de Lyon. Marquage d'entrepôts logistiques, allées de circulation poids lourds et plateformes Lidl/Carrefour.",
    emblematic: 'Parc technologique, Mi-Plaine, Centre commercial',
    nearbyCities: ['venissieux', 'mions', 'chassieu', 'corbas'],
  },
  {
    slug: 'decines-charpieu',
    name: 'Décines-Charpieu',
    fullName: 'Décines-Charpieu (69150)',
    postalCode: '69150',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 15,
    coords: { lat: 45.7700, lng: 4.9606 },
    population: 28000,
    description: "OL Vallée et Groupama Stadium. Forte demande pour les parkings événementiels (60 000+ places) et les zones d'activités voisines.",
    emblematic: 'Groupama Stadium, OL Vallée, Carré de Soie',
    nearbyCities: ['vaulx-en-velin', 'meyzieu', 'bron', 'chassieu'],
  },
  {
    slug: 'meyzieu',
    name: 'Meyzieu',
    fullName: 'Meyzieu (69330)',
    postalCode: '69330',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 18,
    coords: { lat: 45.7700, lng: 5.0008 },
    population: 35000,
    description: "Zone industrielle en bordure du Grand Large. Nombreux entrepôts logistiques et centres commerciaux nécessitant un marquage industriel régulier.",
    emblematic: 'Le Grand Large, Zone industrielle',
    nearbyCities: ['decines-charpieu', 'vaulx-en-velin'],
  },
  {
    slug: 'oullins',
    name: 'Oullins',
    fullName: 'Oullins (69600)',
    postalCode: '69600',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 7,
    coords: { lat: 45.7144, lng: 4.8044 },
    population: 27000,
    description: "Commune urbaine au sud de Lyon, terminus du métro B. Reconversion d'anciennes friches industrielles avec nouveaux parkings résidentiels.",
    emblematic: 'Centre Pierre Mendès France, La Saulaie',
    nearbyCities: ['pierre-benite', 'sainte-foy-les-lyon', 'saint-genis-laval'],
  },
  {
    slug: 'givors',
    name: 'Givors',
    fullName: 'Givors (69700)',
    postalCode: '69700',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 25,
    coords: { lat: 45.5897, lng: 4.7706 },
    population: 20000,
    description: "Ville industrielle à la confluence du Rhône et du Gier. Centres commerciaux de périphérie et zones logistiques actives.",
    emblematic: 'Les Étoiles, Centre commercial 2 Vallées',
    nearbyCities: ['pierre-benite', 'vienne'],
  },
  {
    slug: 'pierre-benite',
    name: 'Pierre-Bénite',
    fullName: 'Pierre-Bénite (69310)',
    postalCode: '69310',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 6,
    coords: { lat: 45.7050, lng: 4.8275 },
    population: 11000,
    description: "Pôle industriel chimique au sud immédiat de Lyon. Marquage industriel, zones ATEX et signalétique de sécurité.",
    emblematic: 'Vallée de la chimie, A7',
    nearbyCities: ['oullins', 'lyon-7', 'saint-genis-laval'],
  },
  {
    slug: 'sainte-foy-les-lyon',
    name: 'Sainte-Foy-lès-Lyon',
    fullName: 'Sainte-Foy-lès-Lyon (69110)',
    postalCode: '69110',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 3,
    coords: { lat: 45.7367, lng: 4.7969 },
    population: 22000,
    description: "Commune résidentielle haut de gamme à l'ouest immédiat de Lyon. Copropriétés soignées avec demandes de retraçage de qualité.",
    emblematic: 'Bourg, Plan du Loup, Châtelain',
    nearbyCities: ['tassin-la-demi-lune', 'lyon-2', 'lyon-5', 'francheville'],
  },
  {
    slug: 'ecully',
    name: 'Écully',
    fullName: 'Écully (69130)',
    postalCode: '69130',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 4,
    coords: { lat: 45.7747, lng: 4.7733 },
    population: 19000,
    description: "Grandes écoles (EM Lyon, Centrale) et sièges sociaux. Marquage de parkings universitaires et tertiaires de prestige.",
    emblematic: 'EM Lyon, École Centrale, Pôle universitaire',
    references: [
      { client: 'EM Lyon Business School (parking Saint-Louis)', caseStudySlug: 'em-lyon-parking-saint-louis' },
      { client: 'EM Lyon Business School (bornes anti-stationnement)', caseStudySlug: 'em-lyon-bornes-anti-stationnement' },
    ],
    nearbyCities: ['tassin-la-demi-lune', 'lyon-9', 'champagne-au-mont-d-or', 'dardilly'],
  },
  {
    slug: 'rillieux-la-pape',
    name: 'Rillieux-la-Pape',
    fullName: 'Rillieux-la-Pape (69140)',
    postalCode: '69140',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 12,
    coords: { lat: 45.8181, lng: 4.8983 },
    population: 31000,
    description: "Plateau au nord-est de Lyon. Copropriétés HLM en rénovation et zones d'activités le long de la D483.",
    emblematic: 'Ville Nouvelle, Crépieux, Vancia',
    nearbyCities: ['caluire-et-cuire', 'sathonay-camp', 'vaulx-en-velin'],
  },
  {
    slug: 'mions',
    name: 'Mions',
    fullName: 'Mions (69780)',
    postalCode: '69780',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 16,
    coords: { lat: 45.6650, lng: 4.9536 },
    population: 14000,
    description: "Commune périphérique en pleine extension, nouveaux lotissements et zones d'activités à l'est de Saint-Priest.",
    emblematic: 'Centre-bourg, Zone d\'activités',
    nearbyCities: ['saint-priest', 'venissieux', 'corbas'],
  },
  {
    slug: 'saint-genis-laval',
    name: 'Saint-Genis-Laval',
    fullName: 'Saint-Genis-Laval (69230)',
    postalCode: '69230',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 8,
    coords: { lat: 45.6939, lng: 4.7919 },
    population: 21000,
    description: "Commune résidentielle au sud-ouest. Hôpital Lyon Sud et copropriétés pavillonnaires avec parkings privatifs.",
    emblematic: 'Hôpital Lyon Sud, Bourg',
    nearbyCities: ['oullins', 'pierre-benite', 'francheville'],
  },
  {
    slug: 'francheville',
    name: 'Francheville',
    fullName: 'Francheville (69340)',
    postalCode: '69340',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 4,
    coords: { lat: 45.7339, lng: 4.7647 },
    population: 14000,
    description: "Commune résidentielle voisine de Tassin. Belles copropriétés et zones pavillonnaires.",
    emblematic: 'Bel Air, Le Bourg, Chater',
    nearbyCities: ['tassin-la-demi-lune', 'sainte-foy-les-lyon', 'craponne'],
  },
  {
    slug: 'chassieu',
    name: 'Chassieu',
    fullName: 'Chassieu (69680)',
    postalCode: '69680',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 15,
    coords: { lat: 45.7464, lng: 4.9758 },
    population: 11000,
    description: "Eurexpo et zones logistiques. Marquage de grandes plateformes événementielles et de parcs d'activités.",
    emblematic: 'Eurexpo, Parc d\'activités',
    nearbyCities: ['decines-charpieu', 'bron', 'saint-priest'],
  },
  {
    slug: 'corbas',
    name: 'Corbas',
    fullName: 'Corbas (69960)',
    postalCode: '69960',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 14,
    coords: { lat: 45.6700, lng: 4.9069 },
    population: 12000,
    description: "Zone industrielle au sud-est, plateformes logistiques et entrepôts à fort trafic poids lourds.",
    emblematic: 'Zone industrielle, ZAC Le Bois',
    nearbyCities: ['venissieux', 'mions', 'saint-priest'],
  },
  {
    slug: 'craponne',
    name: 'Craponne',
    fullName: 'Craponne (69290)',
    postalCode: '69290',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 4,
    coords: { lat: 45.7464, lng: 4.7211 },
    population: 11000,
    description: "Commune résidentielle aux portes de Lyon. Lotissements et petites copropriétés.",
    emblematic: 'Centre-bourg, La Mairie',
    nearbyCities: ['tassin-la-demi-lune', 'francheville', 'dardilly'],
  },
  {
    slug: 'dardilly',
    name: 'Dardilly',
    fullName: 'Dardilly (69570)',
    postalCode: '69570',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 5,
    coords: { lat: 45.8050, lng: 4.7547 },
    population: 9000,
    description: "Pôle tertiaire majeur au nord-ouest (Crédit Agricole, Le Conté). Sièges sociaux et parkings d'entreprise haut de gamme.",
    emblematic: 'Le Conté, La Bâtie',
    nearbyCities: ['ecully', 'champagne-au-mont-d-or'],
  },
  {
    slug: 'champagne-au-mont-d-or',
    name: "Champagne-au-Mont-d'Or",
    fullName: "Champagne-au-Mont-d'Or (69410)",
    postalCode: '69410',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 6,
    coords: { lat: 45.7972, lng: 4.7669 },
    population: 5500,
    description: "Petite commune résidentielle aux Monts d'Or. Lotissements pavillonnaires et copropriétés discrètes.",
    emblematic: 'Centre-bourg, Église',
    nearbyCities: ['ecully', 'dardilly'],
  },
  {
    slug: 'sathonay-camp',
    name: 'Sathonay-Camp',
    fullName: 'Sathonay-Camp (69580)',
    postalCode: '69580',
    department: { code: '69', name: 'Rhône' },
    region: RAA,
    distanceFromTassin: 11,
    coords: { lat: 45.8169, lng: 4.8753 },
    population: 5500,
    description: "Ancien site militaire reconverti en quartier résidentiel. Nouveaux parkings de copropriétés à tracer dès la livraison.",
    emblematic: 'Castellane, Ancien camp militaire',
    nearbyCities: ['rillieux-la-pape', 'caluire-et-cuire'],
  },

  // ─── Hors métropole — Auvergne-Rhône-Alpes ────────────────────────────────
  {
    slug: 'saint-etienne',
    name: 'Saint-Étienne',
    fullName: 'Saint-Étienne (42000)',
    postalCode: '42000',
    department: { code: '42', name: 'Loire' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 60,
    coords: { lat: 45.4397, lng: 4.3872 },
    population: 173000,
    description: "Capitale du design, deuxième ville d'Auvergne-Rhône-Alpes. Forte demande pour le marquage de centres commerciaux et de copropriétés du centre-ville.",
    emblematic: 'Place Jean Jaurès, Cité du Design, Geoffroy-Guichard',
    localContext: "Saint-Étienne combine un centre-ville en mutation (quartier Châteaucreux, Plaine Achille) et de grandes zones commerciales périphériques (Steel à Andrézieux, Centre Deux). Les parkings du stade Geoffroy-Guichard supportent des pics de charge très élevés les soirs de match, ce qui accélère l'usure du marquage.",
    interventionLogistics: "Trajet depuis Tassin par A47, environ 50 à 60 minutes en heures creuses. Nos équipes interviennent en demi-journée sur les chantiers ciblés (retraçage de places, réparation localisée) et sur la journée complète pour les centres commerciaux. Nous regroupons plusieurs chantiers stéphanois sur une même tournée pour optimiser le coût de déplacement.",
    targetClients: [
      'Centres commerciaux périphériques (Steel, Centre Deux)',
      'Copropriétés du centre-ville et de Saint-Priest-en-Jarez',
      'ERP du quartier Châteaucreux',
      'Concessions automobiles et zones industrielles',
    ],
    localFAQ: [
      {
        question: 'Intervenez-vous le soir ou la nuit pour les centres commerciaux stéphanois ?',
        answer: "Oui. Pour les parkings de centres commerciaux et les ERP qui ne peuvent pas fermer, nous planifions les chantiers la nuit ou tôt le matin. La peinture NF EN 1436 sèche en 1 à 3 heures, ce qui permet de retracer un parking entre la fermeture et la réouverture le lendemain.",
      },
      {
        question: 'Quel délai pour intervenir à Saint-Étienne depuis Lyon ?',
        answer: "Pour la visite sur site et le devis, comptez 3 à 5 jours ouvrés. Pour le chantier, le délai standard est de 2 à 3 semaines après validation, hors période de gel (novembre à février selon météo). En urgence sécurité, nous pouvons intervenir sous 48h.",
      },
    ],
    references: [{ client: 'Richardson Saint-Étienne', caseStudySlug: 'richardson-saint-etienne-passage' }],
    nearbyCities: ['roanne'],
  },
  {
    slug: 'vienne',
    name: 'Vienne',
    fullName: 'Vienne (38200)',
    postalCode: '38200',
    department: { code: '38', name: 'Isère' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 35,
    coords: { lat: 45.5256, lng: 4.8742 },
    population: 30000,
    description: "Ville romaine au sud de Lyon. Centre-ville historique et zones commerciales en périphérie, nombreux parkings à fort trafic.",
    emblematic: 'Théâtre antique, Temple d\'Auguste',
    localContext: "Vienne mélange un centre patrimonial très contraint (zones piétonnes, parkings sous-terrains classés) et de grandes zones commerciales le long de la N7 et de l'A7 (Estressin, ZA de l'Isle). Le festival Jazz à Vienne crée chaque été un pic de fréquentation qui justifie des retraçages préventifs en mai-juin.",
    interventionLogistics: "Trajet depuis Tassin par A7, 30 à 40 minutes. Notre proximité permet l'intervention à la journée sans frais d'hébergement et une visite de devis sous 48 à 72h sur demande. Nous intervenons régulièrement sur le bassin viennois en complément des chantiers lyonnais.",
    targetClients: [
      'Hypermarchés et zones commerciales sud (Estressin, ZA de l\'Isle)',
      'Parkings du centre patrimonial et zones piétonnes',
      'Copropriétés et résidences de coteau',
      'Hôtels et restaurants liés au tourisme antique',
    ],
    localFAQ: [
      {
        question: 'Adaptez-vous le planning au festival Jazz à Vienne ?',
        answer: "Oui. Les chantiers de retraçage des parkings desservant le théâtre antique et l'hypercentre sont à programmer entre mars et mai, avant la montée en fréquentation. Pour les zones commerciales périphériques, l'intervention reste possible toute l'année.",
      },
      {
        question: 'Le coût d\'intervention est-il majoré pour Vienne ?',
        answer: "Non. À 35 km de Tassin, Vienne est sur notre périmètre standard d'intervention. Les devis appliquent les mêmes tarifs au m² que sur l'agglomération lyonnaise, sans frais de déplacement additionnels pour les chantiers de plus de 200 m².",
      },
    ],
    references: [{ client: 'Lidl Vienne', caseStudySlug: 'lidl-vienne-logos-xxl' }],
    nearbyCities: ['givors', 'bourgoin-jallieu'],
  },
  {
    slug: 'bourgoin-jallieu',
    name: 'Bourgoin-Jallieu',
    fullName: 'Bourgoin-Jallieu (38300)',
    postalCode: '38300',
    department: { code: '38', name: 'Isère' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 50,
    coords: { lat: 45.5856, lng: 5.2747 },
    population: 28000,
    description: "Pôle économique du nord-Isère, axe Lyon-Grenoble. Zones d'activités dynamiques, hyper marchés et plateformes logistiques.",
    emblematic: 'Centre-ville, Médipôle, ZAC Grenette',
    localContext: "Le bassin de Bourgoin-Jallieu est dominé par la logistique (plateformes le long de l'A43) et les ZA commerciales (ZAC de la Maladière, Saint-Bonnet, La Grive). Le Médipôle et les cliniques du secteur imposent une signalétique parking ERP rigoureuse, avec circulation ambulance et accès PMR aux normes.",
    interventionLogistics: "Trajet depuis Tassin par A43, environ 45 à 55 minutes. Nous intervenons en demi-journée pour les chantiers ciblés et planifions souvent les passages sur Bourgoin-Jallieu en complément de chantiers à Vienne ou Grenoble pour optimiser les déplacements.",
    targetClients: [
      'Plateformes logistiques et entrepôts le long de l\'A43',
      'Cliniques, Médipôle et ERP de santé',
      'Centres commerciaux et hypermarchés',
      'Copropriétés et résidences récentes du nord-Isère',
    ],
    localFAQ: [
      {
        question: 'Réalisez-vous le marquage de quais logistiques à Bourgoin-Jallieu ?',
        answer: "Oui. Pour les plateformes logistiques (zones de stockage, allées de circulation, marquage de quais et de portes), nous utilisons des peintures époxy ou polyuréthane résistantes aux passages d'engins. Devis sur visite, intervention par zones pour ne pas immobiliser le site.",
      },
      {
        question: 'Le marquage PMR des cliniques privées est-il votre spécialité ?',
        answer: "C'est l'une de nos prestations récurrentes. Nous appliquons les dimensions réglementaires (3,30 m × 5 m, pente max 2 %, bande d'accès 0,80 m) et fournissons le procès-verbal de conformité utile pour la mise à jour du registre d'accessibilité.",
      },
    ],
    nearbyCities: ['vienne', 'grenoble'],
  },
  {
    slug: 'grenoble',
    name: 'Grenoble',
    fullName: 'Grenoble (38000)',
    postalCode: '38000',
    department: { code: '38', name: 'Isère' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 110,
    coords: { lat: 45.1885, lng: 5.7245 },
    population: 158000,
    description: "Capitale des Alpes. Marquage de parkings de centres commerciaux, copropriétés universitaires et zones tertiaires.",
    emblematic: 'Place Grenette, Caserne de Bonne, Polygone',
    localContext: "Grenoble cumule des contraintes peu courantes ailleurs : climat de cuvette avec gels matinaux fréquents (octobre à mars), forte densité ERP universitaire et hospitalier (CHU Grenoble Alpes), parkings tertiaires des technopôles (Inovallée, GIANT). Les peintures appliquées sur l'agglomération grenobloise doivent être validées pour cycles gel-dégel répétés.",
    interventionLogistics: "Trajet depuis Tassin par A43 puis A48, environ 1h45 à 2h. Pour optimiser les coûts, nous regroupons les chantiers grenoblois sur des journées dédiées (déplacement aller-retour mutualisé) et privilégions les visites de devis pendant des tournées planifiées dans le nord-Isère.",
    targetClients: [
      'CHU et cliniques privées (Belledonne, Mutualiste)',
      'Parkings tertiaires d\'Inovallée et de la Presqu\'île',
      'Centres commerciaux (Grand\'Place, Caserne de Bonne)',
      'Copropriétés universitaires (campus Saint-Martin-d\'Hères)',
    ],
    localFAQ: [
      {
        question: 'Comment gérez-vous le climat grenoblois pour la peinture de marquage ?',
        answer: "Nous suivons strictement la fiche technique du produit : application uniquement entre +5 °C et +30 °C, support sec et hors prévision de gel sous 48h. Sur Grenoble, la fenêtre optimale pour les chantiers extérieurs s'étend d'avril à octobre. Hors saison, nous privilégions les parkings couverts ou intervenons sur le marquage intérieur en résine.",
      },
      {
        question: 'Acceptez-vous les chantiers ponctuels malgré la distance depuis Lyon ?',
        answer: "Oui pour les chantiers significatifs (à partir d'environ 200 m² ou de plusieurs prestations groupées). Pour les très petites interventions isolées, le déplacement peut peser dans le coût. Nous le signalons clairement dans le devis et proposons un regroupement quand c'est possible.",
      },
    ],
    nearbyCities: ['bourgoin-jallieu', 'chambery'],
  },
  {
    slug: 'chambery',
    name: 'Chambéry',
    fullName: 'Chambéry (73000)',
    postalCode: '73000',
    department: { code: '73', name: 'Savoie' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 105,
    coords: { lat: 45.5646, lng: 5.9178 },
    population: 60000,
    description: "Préfecture de Savoie, porte d'entrée des Alpes. Centres commerciaux périphériques (Chamnord) et parkings touristiques.",
    emblematic: 'Château des Ducs, Curial, Chamnord',
    localContext: "Chambéry est un nœud d'entrée des stations de Savoie (Aix, Belledonne, Tarentaise). Le bassin d'emploi connaît une activité tertiaire stable (préfecture, université) et un fort trafic saisonnier (vacances d'hiver, juillet-août). Les parkings de Chamnord et de Carrefour Chambéry subissent une usure marquée en haute saison touristique.",
    interventionLogistics: "Trajet depuis Tassin par A43, 1h30 environ. Nous regroupons systématiquement les chantiers chambériens avec ceux d'Aix-les-Bains et d'Annecy sur un même déplacement de plusieurs jours pour amortir le coût logistique.",
    targetClients: [
      'Centres commerciaux périphériques (Chamnord, Carrefour Chambéry)',
      'ERP de la préfecture et bâtiments tertiaires de Curial',
      'Hôtels et résidences touristiques d\'entrée des Alpes',
      'Copropriétés et résidences de standing',
    ],
    localFAQ: [
      {
        question: 'Privilégiez-vous les chantiers hors saison touristique ?',
        answer: "Pour les parkings touristiques et commerciaux, oui. La fenêtre la plus efficace pour retracer un parking de centre commercial savoyard se situe entre mi-septembre et mi-novembre (avant les vacances de Toussaint et la saison de ski). Pour les parkings tertiaires, l'intervention reste possible toute l'année.",
      },
      {
        question: 'Combien de jours d\'intervention pour un grand parking à Chambéry ?',
        answer: "Pour un parking de 100 à 200 places type grande surface, le chantier dure 2 à 4 jours selon l'ampleur de la préparation (effacement de l'ancien marquage, réparation des nids de poule). L'équipe est mobilisée sur place pour la durée totale du chantier.",
      },
    ],
    nearbyCities: ['aix-les-bains', 'grenoble', 'annecy'],
  },
  {
    slug: 'annecy',
    name: 'Annecy',
    fullName: 'Annecy (74000)',
    postalCode: '74000',
    department: { code: '74', name: 'Haute-Savoie' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 130,
    coords: { lat: 45.8992, lng: 6.1294 },
    population: 130000,
    description: "Préfecture de Haute-Savoie au bord du lac. Forte saisonnalité touristique, parkings commerciaux et hôteliers à entretenir.",
    emblematic: 'Vieille ville, Lac, Pâquier',
    localContext: "Annecy combine une économie touristique très saisonnière (4 millions de visiteurs/an au lac), un tissu industriel haut de gamme (Salomon, Dassault) et des copropriétés haut standing autour du lac. Les parkings de l'Impérial Palace, de Courier et de Carrefour Annecy supportent une rotation intense en juillet-août, avec exigence esthétique élevée du fait de la fréquentation touristique.",
    interventionLogistics: "Trajet depuis Tassin par A41, 1h45 à 2h. Nous planifions les déplacements sur 2 à 3 jours pour amortir le coût et regroupons quand possible avec Chambéry et Aix-les-Bains. Pour les chantiers de moins de 200 m² isolés, nous indiquons clairement la part déplacement dans le devis.",
    targetClients: [
      'Hôtels haut de gamme et résidences touristiques du lac',
      'Centres commerciaux (Courier, Carrefour Annecy, Auchan Cran-Gevrier)',
      'Sièges industriels (Salomon, Dassault, NTN-SNR)',
      'Copropriétés de standing autour du lac',
    ],
    localFAQ: [
      {
        question: 'Intervenez-vous avant la saison touristique pour les hôtels du lac ?',
        answer: "Oui. Pour les hôtels et résidences touristiques, nous programmons les retraçages entre avril et mi-juin, avant l'afflux des visiteurs. Les chantiers de plus de 300 m² doivent être validés en mars au plus tard pour garantir un créneau hors saison.",
      },
      {
        question: 'Acceptez-vous les chantiers en zone piétonne du centre historique ?',
        answer: "Oui, sous réserve des autorisations municipales (arrêtés de circulation) qui restent à la charge du client ou de son syndic. Nous fournissons les attestations nécessaires (assurance RC pro, certificat NF EN 1436) pour faciliter le dossier.",
      },
    ],
    nearbyCities: ['chambery', 'aix-les-bains'],
  },
  {
    slug: 'valence',
    name: 'Valence',
    fullName: 'Valence (26000)',
    postalCode: '26000',
    department: { code: '26', name: 'Drôme' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 95,
    coords: { lat: 44.9333, lng: 4.8919 },
    population: 64000,
    description: "Préfecture de la Drôme sur l'axe Lyon-Marseille. Zones commerciales (Valence 2) et copropriétés du centre.",
    emblematic: 'Champ-de-Mars, Valence 2, Le Polygone',
    localContext: "Valence joue un rôle de carrefour logistique entre l'agglomération lyonnaise et le Sud (A7, ligne TGV Méditerranée). Le tissu commercial est dominé par les ZA en périphérie nord (Valence 2 à Bourg-lès-Valence) et sud (Plaine de Valence). Les hivers sont moins rigoureux que sur Lyon, mais les étés très secs accélèrent l'usure UV des peintures non NF.",
    interventionLogistics: "Trajet depuis Tassin par A7, environ 1h15 à 1h30. Nous regroupons les chantiers valentinois sur des journées dédiées, parfois avec une étape sur Vienne ou Tain-l'Hermitage. Les visites de devis se programment sous 5 à 7 jours ouvrés.",
    targetClients: [
      'Centres commerciaux nord (Valence 2, Auchan Bourg-lès-Valence)',
      'Plateformes logistiques de la Plaine de Valence',
      'Concessions automobiles le long de la RD2007',
      'Copropriétés et résidences du centre-ville',
    ],
    localFAQ: [
      {
        question: 'Comment résistez-vous au fort ensoleillement valentinois ?',
        answer: "Nous appliquons des peintures NF EN 1436 dont les pigments résistent aux UV (durée de vie 2 à 5 ans en extérieur). Pour les zones très exposées (passages piétons sur surface noire, places réservées), nous proposons une finition thermocollée ou résine, plus résistante aux UV et au trafic.",
      },
      {
        question: 'Couvrez-vous aussi Romans-sur-Isère et Montélimar ?',
        answer: "Sur devis. Pour les chantiers à proximité de Valence (jusqu'à 30 km), nous étudions chaque demande et acceptons quand le volume justifie le déplacement. Au-delà, nous orientons vers des confrères locaux pour éviter de gonfler les frais de déplacement.",
      },
    ],
    nearbyCities: [],
  },
  {
    slug: 'bourg-en-bresse',
    name: 'Bourg-en-Bresse',
    fullName: 'Bourg-en-Bresse (01000)',
    postalCode: '01000',
    department: { code: '01', name: 'Ain' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 65,
    coords: { lat: 46.2044, lng: 5.2278 },
    population: 41000,
    description: "Préfecture de l'Ain. Centres commerciaux, zones d'activités tertiaires et plateformes logistiques.",
    emblematic: 'Brou, Centre-ville, Cap Émeraude',
    localContext: "Bourg-en-Bresse est dominée par les zones commerciales périphériques (Cap Émeraude, Carrefour Bourg) et un tissu agroalimentaire historique (volailles, transformateurs). Les ZA de Viriat et de Servas, le long de l'A40, concentrent une activité logistique soutenue qui sollicite fortement les marquages de quais et d'allées de circulation.",
    interventionLogistics: "Trajet depuis Tassin par A40, environ 1h. Nos équipes interviennent sur la journée et regroupent fréquemment plusieurs chantiers bressans sur une même tournée. Pour les sites logistiques, nous planifions les chantiers le week-end ou la nuit pour ne pas interrompre les flux.",
    targetClients: [
      'Plateformes logistiques de Viriat et Servas (A40)',
      'Centres commerciaux (Cap Émeraude, Carrefour Bourg)',
      'Sites agroalimentaires (volailles, transformation)',
      'ERP (CHIRT, sous-préfecture, écoles)',
    ],
    localFAQ: [
      {
        question: 'Réalisez-vous des marquages la nuit pour ne pas bloquer les flux logistiques ?',
        answer: "Oui. Pour les plateformes en flux tendu, nous intervenons en horaires décalés (nuit, week-end) avec des peintures à séchage rapide (1 à 3 heures). Cela permet de redonner accès aux quais et allées le matin même sans interruption d'activité.",
      },
      {
        question: 'Le marquage de zones agroalimentaires a-t-il des contraintes particulières ?',
        answer: "Oui. Sur les sites de transformation alimentaire, nous utilisons des résines polyuréthane validées pour les zones humides et lavables au jet haute pression, conformes aux contraintes hygiène. Nous adaptons aussi les pigments aux zones de production (couleurs HACCP de circulation).",
      },
    ],
    nearbyCities: [],
  },
  {
    slug: 'roanne',
    name: 'Roanne',
    fullName: 'Roanne (42300)',
    postalCode: '42300',
    department: { code: '42', name: 'Loire' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 90,
    coords: { lat: 46.0367, lng: 4.0689 },
    population: 35000,
    description: "Sous-préfecture de la Loire au bord du fleuve. Reconversion industrielle et nouveaux parkings de centres-villes.",
    emblematic: 'Centre-ville, Quai du Commandant Lherminier',
    localContext: "Roanne vit une reconversion économique post-textile vers le tertiaire et la logistique. Les nouvelles ZA (Saint-Vincent-de-Boisset, Mably) attirent les enseignes de bricolage et d'ameublement. Le centre-ville rénové autour des quais de Loire concentre des copropriétés modernes avec parkings souterrains à entretenir.",
    interventionLogistics: "Trajet depuis Tassin par A89, environ 1h15. Notre intervention est plus efficace quand nous regroupons un chantier roannais avec un chantier stéphanois ou un site de la plaine du Forez. Les visites de devis se programment dans ce cadre groupé pour limiter les frais.",
    targetClients: [
      'Enseignes de bricolage et ameublement (Mably, Riorges)',
      'Parkings souterrains des copropriétés du centre rénové',
      'Plateformes logistiques de la reconversion industrielle',
      'ERP du centre-ville historique',
    ],
    localFAQ: [
      {
        question: 'Marquage de parking souterrain à Roanne : quelles solutions ?',
        answer: "Pour les parkings souterrains (centre-ville rénové), nous utilisons des peintures époxy ou polyuréthane à séchage rapide, plus durables que les peintures routières sur sols intérieurs. La ventilation pendant la pose est essentielle : nous coordonnons avec le gestionnaire pour le bon timing.",
      },
      {
        question: 'Peut-on grouper un chantier Roanne et Saint-Étienne pour économiser ?',
        answer: "Oui, c'est même recommandé. Pour des chantiers proches dans le temps, nous mutualisons le déplacement et appliquons une remise sur la part logistique. Indiquez votre date de souhait : nous proposons un calendrier groupé si une autre demande est en cours dans le secteur.",
      },
    ],
    nearbyCities: ['saint-etienne'],
  },
  {
    slug: 'aix-les-bains',
    name: 'Aix-les-Bains',
    fullName: 'Aix-les-Bains (73100)',
    postalCode: '73100',
    department: { code: '73', name: 'Savoie' },
    region: RAA,
    isRhoneAlpes: true,
    distanceFromTassin: 100,
    coords: { lat: 45.6886, lng: 5.9156 },
    population: 30000,
    description: "Ville thermale au bord du lac du Bourget. Parkings hôteliers, casino et établissements thermaux à signaler avec soin.",
    emblematic: 'Thermes, Lac du Bourget, Casino',
    localContext: "Aix-les-Bains a la spécificité d'une économie thermale et touristique très saisonnière (Thermes nationaux, Casino Grand Cercle, hôtels du lac). Les parkings de la Mémard, du Centre-Bourg et du Casino doivent rester impeccables d'avril à octobre. La ville reçoit une clientèle senior, ce qui justifie un effort particulier sur les places PMR et la signalétique très lisible.",
    interventionLogistics: "Trajet depuis Tassin par A43 puis A41, environ 1h30. Nous regroupons Aix-les-Bains avec Chambéry et Annecy lors de tournées de 2 à 3 jours pour amortir le coût de déplacement, particulièrement entre novembre et mars (basse saison touristique).",
    targetClients: [
      'Hôtels du bord du lac et résidences thermales',
      'Casino Grand Cercle et établissements de loisirs',
      'Thermes Chevalley et établissements de cure',
      'Parkings ERP recevant une clientèle senior (PMR renforcé)',
    ],
    localFAQ: [
      {
        question: 'Adaptez-vous le marquage PMR à la clientèle senior d\'Aix-les-Bains ?',
        answer: "Oui. Pour les parkings thermaux et hôteliers recevant majoritairement une clientèle senior et à mobilité réduite, nous proposons un sur-dimensionnement des places PMR (au-delà des 3,30 m réglementaires) et une signalétique au sol agrandie pour faciliter le repérage. Conformité totale aux normes ERP.",
      },
      {
        question: 'Quel calendrier idéal pour un retraçage à Aix-les-Bains ?',
        answer: "Entre novembre et mars, en basse saison touristique. C'est la période où les parkings hôteliers et thermaux peuvent être fermés partiellement sans impacter l'activité. Pour les chantiers d'urgence en haute saison (avril-octobre), nous travaillons la nuit ou en demi-parking.",
      },
    ],
    nearbyCities: ['chambery', 'annecy'],
  },
]

export const CITIES_BY_SLUG: Record<string, City> = Object.fromEntries(
  CITIES.map(c => [c.slug, c])
)

export function getCityBySlug(slug: string): City | undefined {
  return CITIES_BY_SLUG[slug]
}

export function getNearbyCities(city: City, limit = 4): City[] {
  return city.nearbyCities
    .map(slug => CITIES_BY_SLUG[slug])
    .filter((c): c is City => Boolean(c))
    // Les arrondissements redirigent en 301 vers /marquage-au-sol-lyon/ : ne pas y lier.
    .filter(c => !CONSOLIDATED_CITY_SLUGS.has(c.slug))
    .slice(0, limit)
}

/**
 * Arrondissements de Lyon : consolidés en 301 vers /marquage-au-sol-lyon/.
 * Ces pages ne sont plus générées (voir src/app/[slug]/page.tsx et vercel.json).
 */
export const CONSOLIDATED_CITY_SLUGS = new Set([
  'lyon-1', 'lyon-2', 'lyon-3', 'lyon-4', 'lyon-5', 'lyon-6', 'lyon-7', 'lyon-8', 'lyon-9',
])

/**
 * Une page ville n'est indexable que si elle apporte quelque chose qu'aucune
 * autre page du site n'apporte déjà.
 *
 * Sans ce garde-fou, 22 des 34 pages générées ne contiennent qu'un nom de
 * commune injecté dans un gabarit identique — le schéma classique des doorway
 * pages. Search Console le confirme : la plupart plafonnent entre 1 et 26
 * impressions sur 90 jours, pour 0 clic. Les laisser indexées expose tout le
 * domaine à un signal de qualité négatif pour un gain de trafic nul.
 *
 * Ces pages restent accessibles aux visiteurs et au maillage interne : seule
 * l'indexation est coupée. Documenter `localContext`, `interventionLogistics`,
 * `localFAQ` ou `references` sur une commune la rend automatiquement indexable.
 */
export function isIndexableCity(city: City): boolean {
  // Le siège social : contenu spécifique généré et légitimité locale réelle.
  if (city.distanceFromTassin === 0) return true

  return Boolean(
    city.localContext ||
    city.interventionLogistics ||
    city.localFAQ?.length ||
    city.references?.length
  )
}
