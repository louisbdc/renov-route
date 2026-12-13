import type { Guide } from '../guides'
import { meta as renovationParkingCopropriete } from './renovation-parking-copropriete'
import { meta as prixMarquageSolParking } from './prix-marquage-sol-parking'
import { meta as normesPmrParking } from './normes-pmr-parking'
import { meta as enrobeFroidVsResine } from './enrobe-froid-vs-resine-nids-de-poule'
import { meta as nidDePouleResponsabilite } from './nid-de-poule-responsabilite-parking'
import { meta as nidDePouleCausesDangerReparation } from './nid-de-poule-causes-danger-reparation'
import { meta as entretienParkingSignes } from './entretien-parking-signes-renovation'
import { meta as dimensionsPlacesPmr } from './dimensions-nombre-places-pmr-parking'
import { meta as renovationParkingEntreprise } from './renovation-parking-entreprise'
import { meta as coutRenovationParking } from './cout-renovation-parking'
import { meta as signalisationPmrParking } from './signalisation-pmr-parking'
import { meta as signalisationRoutierePanneauxRegles } from './signalisation-routiere-panneaux-regles'
import { meta as peintureMarquageSolParking } from './peinture-marquage-sol-parking'
import { meta as commentTracerParking } from './comment-tracer-parking'
import { meta as ralentisseurParkingNorme } from './ralentisseur-parking-norme'
import { meta as passagePietonParkingNorme } from './passage-pieton-parking-norme'
import { meta as signalisationParkingReglementation } from './signalisation-parking-reglementation'
import { meta as resineSolParkingPrixTypes } from './resine-sol-parking-prix-types'
import { meta as barriereParkingTypesPrix } from './barriere-parking-types-prix'
import { meta as peintureSolGarageTypesApplication } from './peinture-sol-garage-types-application'
import { meta as buteeParkingTypesPosePrix } from './butee-parking-types-pose-prix'
import { meta as dosDaneParkingReglementationPose } from './dos-dane-parking-reglementation-pose'
import { meta as revetementSolIndustrielTypesPrix } from './revetement-sol-industriel-types-prix'
import { meta as panneauLimitationVitesseParking } from './panneau-limitation-vitesse-parking'
import { meta as ombrierePvParking2026 } from './ombriere-photovoltaique-parking-2026'
import { meta as solEpoxyEntrepotAvantagesPose } from './sol-epoxy-entrepot-avantages-pose'
import { meta as signalisationParkingCopropriete } from './signalisation-parking-copropriete'
import { meta as reparationChausseeParking } from './reparation-chaussee-parking-methodes-prix'
import { meta as normeNfEn1436 } from './norme-nf-en-1436-marquage-routier'
import { meta as calendrierEntretienParking } from './calendrier-entretien-parking'
import { meta as bumperSupermarcheProtectionFrigo } from './bumper-supermarche-protection-frigo'
import { meta as marquageSolSupermarcheGrandeSurface } from './marquage-sol-supermarche-grande-surface'
import { meta as reparerNidDePouleSoiMeme } from './reparer-nid-de-poule-soi-meme'
import { meta as dureeVieMarquageSolParking } from './duree-vie-marquage-sol-parking'
import { meta as resineSolParkingSouterrain } from './resine-sol-parking-souterrain'
import { meta as resineSolExterieurPrixTypes } from './resine-sol-exterieur-prix-types'
import { meta as accessibiliteParkingErpNormes } from './accessibilite-parking-erp-normes'
import { meta as preparationSolAvantResineEpoxy } from './preparation-sol-avant-resine-epoxy'
import { meta as resineEpoxyOuPeintureSolComparatif } from './resine-epoxy-ou-peinture-sol-comparatif'
import { meta as rampePourPmrNormesTypes } from './rampe-pour-pmr-normes-types'
import { meta as dimensionPlaceDeParkingNormes } from './dimension-place-de-parking-normes'
import { meta as parkingVisiteursAmenagement } from './parking-visiteurs-amenagement'
import { meta as marquageAuSolSignificationCouleurs } from './marquage-au-sol-signification-couleurs'
import { meta as logoParkingPictogrammes } from './logo-parking-pictogrammes'
import { meta as placeBleuParkingZoneBleue } from './place-bleu-parking-zone-bleue'
import { meta as panneauxParkingTypesReglementation } from './panneaux-parking-types-reglementation'
import { meta as marquageAuSolTravauxChantier } from './marquage-au-sol-travaux-chantier'
import { meta as marquageAuSolEntrepriseIndustriel } from './marquage-au-sol-entreprise-industriel'
import { meta as signalisationHorizontaleEtVerticale } from './signalisation-horizontale-et-verticale'
import { meta as marquageAuSolParkingPrive } from './marquage-au-sol-parking-prive'
import { meta as marquageAuSolPisteCyclable } from './marquage-au-sol-piste-cyclable'
import { meta as arceauParkingTypesPrix } from './arceau-parking-types-prix'
import { meta as codeDeLaRouteMarquageAuSol } from './code-de-la-route-marquage-au-sol'
import { meta as choisirEntrepriseMarquageAuSol } from './choisir-entreprise-marquage-au-sol'
import { meta as solResineEpoxyPrixTypesPose } from './sol-resine-epoxy-prix-types-pose'

const GUIDES: Guide[] = [
  choisirEntrepriseMarquageAuSol,
  renovationParkingCopropriete,
  prixMarquageSolParking,
  normesPmrParking,
  enrobeFroidVsResine,
  nidDePouleResponsabilite,
  nidDePouleCausesDangerReparation,
  entretienParkingSignes,
  dimensionsPlacesPmr,
  renovationParkingEntreprise,
  coutRenovationParking,
  signalisationPmrParking,
  signalisationRoutierePanneauxRegles,
  peintureMarquageSolParking,
  commentTracerParking,
  ralentisseurParkingNorme,
  passagePietonParkingNorme,
  signalisationParkingReglementation,
  resineSolParkingPrixTypes,
  barriereParkingTypesPrix,
  peintureSolGarageTypesApplication,
  buteeParkingTypesPosePrix,
  dosDaneParkingReglementationPose,
  revetementSolIndustrielTypesPrix,
  panneauLimitationVitesseParking,
  ombrierePvParking2026,
  solEpoxyEntrepotAvantagesPose,
  signalisationParkingCopropriete,
  reparationChausseeParking,
  normeNfEn1436,
  calendrierEntretienParking,
  bumperSupermarcheProtectionFrigo,
  marquageSolSupermarcheGrandeSurface,
  reparerNidDePouleSoiMeme,
  dureeVieMarquageSolParking,
  resineSolParkingSouterrain,
  resineSolExterieurPrixTypes,
  accessibiliteParkingErpNormes,
  preparationSolAvantResineEpoxy,
  resineEpoxyOuPeintureSolComparatif,
  rampePourPmrNormesTypes,
  dimensionPlaceDeParkingNormes,
  parkingVisiteursAmenagement,
  marquageAuSolSignificationCouleurs,
  logoParkingPictogrammes,
  placeBleuParkingZoneBleue,
  marquageAuSolTravauxChantier,
  marquageAuSolEntrepriseIndustriel,
  marquageAuSolParkingPrive,
  signalisationHorizontaleEtVerticale,
  panneauxParkingTypesReglementation,
  marquageAuSolPisteCyclable,
  arceauParkingTypesPrix,
  codeDeLaRouteMarquageAuSol,
  solResineEpoxyPrixTypesPose,
]

GUIDES.sort((a, b) => {
  const dateA = a.updatedDate ?? a.publishDate
  const dateB = b.updatedDate ?? b.publishDate
  return dateB.localeCompare(dateA)
})

export default GUIDES
