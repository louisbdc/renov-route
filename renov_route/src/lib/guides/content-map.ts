import type { ComponentType } from 'react'
import RenovationParkingCopropriete from './renovation-parking-copropriete'
import PrixMarquageSolParking from './prix-marquage-sol-parking'
import NormesPmrParking from './normes-pmr-parking'
import EnrobeFroidVsResine from './enrobe-froid-vs-resine-nids-de-poule'
import NidDePouleResponsabilite from './nid-de-poule-responsabilite-parking'
import NidDePouleCausesDangerReparation from './nid-de-poule-causes-danger-reparation'
import EntretienParkingSignes from './entretien-parking-signes-renovation'
import DimensionsPlacesPmr from './dimensions-nombre-places-pmr-parking'
import RenovationParkingEntreprise from './renovation-parking-entreprise'
import CoutRenovationParking from './cout-renovation-parking'
import SignalisationPmrParking from './signalisation-pmr-parking'
import SignalisationRoutierePanneauxRegles from './signalisation-routiere-panneaux-regles'
import PeintureMarquageSolParking from './peinture-marquage-sol-parking'
import CommentTracerParking from './comment-tracer-parking'
import RalentisseurParkingNorme from './ralentisseur-parking-norme'
import PassagePietonParkingNorme from './passage-pieton-parking-norme'
import SignalisationParkingReglementation from './signalisation-parking-reglementation'
import ResineSolParkingPrixTypes from './resine-sol-parking-prix-types'
import BarriereParkingTypesPrix from './barriere-parking-types-prix'
import PeintureSolGarageTypesApplication from './peinture-sol-garage-types-application'
import ButeeParkingTypesPosePrix from './butee-parking-types-pose-prix'
import DosDaneParkingReglementationPose from './dos-dane-parking-reglementation-pose'
import RevetementSolIndustrielTypesPrix from './revetement-sol-industriel-types-prix'
import PanneauLimitationVitesseParking from './panneau-limitation-vitesse-parking'
import OmbrierePvParking2026 from './ombriere-photovoltaique-parking-2026'
import SolEpoxyEntrepotAvantagesPose from './sol-epoxy-entrepot-avantages-pose'
import SignalisationParkingCopropriete from './signalisation-parking-copropriete'
import ReparationChausseeParking from './reparation-chaussee-parking-methodes-prix'
import NormeNfEn1436 from './norme-nf-en-1436-marquage-routier'
import CalendrierEntretienParking from './calendrier-entretien-parking'
import BumperSupermarcheProtectionFrigo from './bumper-supermarche-protection-frigo'
import MarquageSolSupermarcheGrandeSurface from './marquage-sol-supermarche-grande-surface'
import ReparerNidDePouleSoiMeme from './reparer-nid-de-poule-soi-meme'
import DureeVieMarquageSolParking from './duree-vie-marquage-sol-parking'
import ResineSolParkingSouterrain from './resine-sol-parking-souterrain'
import ResineSolExterieurPrixTypes from './resine-sol-exterieur-prix-types'
import AccessibiliteParkingErpNormes from './accessibilite-parking-erp-normes'
import PreparationSolAvantResineEpoxy from './preparation-sol-avant-resine-epoxy'
import ResineEpoxyOuPeintureSolComparatif from './resine-epoxy-ou-peinture-sol-comparatif'
import RampePourPmrNormesTypes from './rampe-pour-pmr-normes-types'
import ArceauParkingTypesPrix from './arceau-parking-types-prix'
import ParkingVisiteursAmenagement from './parking-visiteurs-amenagement'
import PanneauxParkingTypesReglementation from './panneaux-parking-types-reglementation'
import DimensionPlaceDeParkingNormes from './dimension-place-de-parking-normes'
import CodeDeLaRouteMarquageAuSol from './code-de-la-route-marquage-au-sol'
import LogoParkingPictogrammes from './logo-parking-pictogrammes'
import PlaceBleuParkingZoneBleue from './place-bleu-parking-zone-bleue'
import MarquageAuSolSignificationCouleurs from './marquage-au-sol-signification-couleurs'
import MarquageAuSolEntrepriseIndustriel from './marquage-au-sol-entreprise-industriel'
import MarquageAuSolParkingPrive from './marquage-au-sol-parking-prive'
import MarquageAuSolPisteCyclable from './marquage-au-sol-piste-cyclable'
import SignalisationHorizontaleEtVerticale from './signalisation-horizontale-et-verticale'
import MarquageAuSolTravauxChantier from './marquage-au-sol-travaux-chantier'
import ChoisirEntrepriseMarquageAuSol from './choisir-entreprise-marquage-au-sol'
import SolResineEpoxyPrixTypesPose from './sol-resine-epoxy-prix-types-pose'

const CONTENT_MAP: Record<string, ComponentType> = {
  'renovation-parking-copropriete': RenovationParkingCopropriete,
  'prix-marquage-sol-parking': PrixMarquageSolParking,
  'normes-pmr-parking': NormesPmrParking,
  'enrobe-froid-vs-resine-nids-de-poule': EnrobeFroidVsResine,
  'nid-de-poule-responsabilite-parking': NidDePouleResponsabilite,
  'nid-de-poule-causes-danger-reparation': NidDePouleCausesDangerReparation,
  'entretien-parking-signes-renovation': EntretienParkingSignes,
  'dimensions-nombre-places-pmr-parking': DimensionsPlacesPmr,
  'renovation-parking-entreprise': RenovationParkingEntreprise,
  'cout-renovation-parking': CoutRenovationParking,
  'signalisation-pmr-parking': SignalisationPmrParking,
  'signalisation-routiere-panneaux-regles': SignalisationRoutierePanneauxRegles,
  'peinture-marquage-sol-parking': PeintureMarquageSolParking,
  'comment-tracer-parking': CommentTracerParking,
  'ralentisseur-parking-norme': RalentisseurParkingNorme,
  'passage-pieton-parking-norme': PassagePietonParkingNorme,
  'signalisation-parking-reglementation': SignalisationParkingReglementation,
  'resine-sol-parking-prix-types': ResineSolParkingPrixTypes,
  'barriere-parking-types-prix': BarriereParkingTypesPrix,
  'peinture-sol-garage-types-application': PeintureSolGarageTypesApplication,
  'butee-parking-types-pose-prix': ButeeParkingTypesPosePrix,
  'dos-dane-parking-reglementation-pose': DosDaneParkingReglementationPose,
  'revetement-sol-industriel-types-prix': RevetementSolIndustrielTypesPrix,
  'panneau-limitation-vitesse-parking': PanneauLimitationVitesseParking,
  'ombriere-photovoltaique-parking-2026': OmbrierePvParking2026,
  'sol-epoxy-entrepot-avantages-pose': SolEpoxyEntrepotAvantagesPose,
  'signalisation-parking-copropriete': SignalisationParkingCopropriete,
  'reparation-chaussee-parking-methodes-prix': ReparationChausseeParking,
  'norme-nf-en-1436-marquage-routier': NormeNfEn1436,
  'calendrier-entretien-parking': CalendrierEntretienParking,
  'bumper-supermarche-protection-frigo': BumperSupermarcheProtectionFrigo,
  'marquage-sol-supermarche-grande-surface': MarquageSolSupermarcheGrandeSurface,
  'reparer-nid-de-poule-soi-meme': ReparerNidDePouleSoiMeme,
  'duree-vie-marquage-sol-parking': DureeVieMarquageSolParking,
  'resine-sol-parking-souterrain': ResineSolParkingSouterrain,
  'resine-sol-exterieur-prix-types': ResineSolExterieurPrixTypes,
  'accessibilite-parking-erp-normes': AccessibiliteParkingErpNormes,
  'preparation-sol-avant-resine-epoxy': PreparationSolAvantResineEpoxy,
  'resine-epoxy-ou-peinture-sol-comparatif': ResineEpoxyOuPeintureSolComparatif,
  'rampe-pour-pmr-normes-types': RampePourPmrNormesTypes,
  'arceau-parking-types-prix': ArceauParkingTypesPrix,
  'parking-visiteurs-amenagement': ParkingVisiteursAmenagement,
  'panneaux-parking-types-reglementation': PanneauxParkingTypesReglementation,
  'dimension-place-de-parking-normes': DimensionPlaceDeParkingNormes,
  'code-de-la-route-marquage-au-sol': CodeDeLaRouteMarquageAuSol,
  'logo-parking-pictogrammes': LogoParkingPictogrammes,
  'place-bleu-parking-zone-bleue': PlaceBleuParkingZoneBleue,
  'marquage-au-sol-signification-couleurs': MarquageAuSolSignificationCouleurs,
  'marquage-au-sol-entreprise-industriel': MarquageAuSolEntrepriseIndustriel,
  'marquage-au-sol-parking-prive': MarquageAuSolParkingPrive,
  'marquage-au-sol-piste-cyclable': MarquageAuSolPisteCyclable,
  'signalisation-horizontale-et-verticale': SignalisationHorizontaleEtVerticale,
  'marquage-au-sol-travaux-chantier': MarquageAuSolTravauxChantier,
  'choisir-entreprise-marquage-au-sol': ChoisirEntrepriseMarquageAuSol,
  'sol-resine-epoxy-prix-types-pose': SolResineEpoxyPrixTypesPose,
}

export default CONTENT_MAP
