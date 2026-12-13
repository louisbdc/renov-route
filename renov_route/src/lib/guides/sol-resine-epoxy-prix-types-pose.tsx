import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

const DTU_54_1_URL = 'https://www.ffbatiment.fr/techniques-batiment/amenagement-finitions/sols-souples-sols-coules/calepin/revetement-sol-resine-synthese-nf-dtu-54-1'
const NF_EN_13813_URL = 'https://www.boutique.afnor.org/en-gb/standard/nf-en-13813/screed-material-and-floor-screeds-screed-materia-properties-and-requirement/fa106969/21566'

export const meta: Guide = {
  slug: 'sol-resine-epoxy-prix-types-pose',
  title: 'Sol en résine époxy : prix au m², types, intérieur ou extérieur et pose',
  metaTitle: 'Résine époxy sol : prix au m², types et pose',
  metaDescription: 'Sol en résine époxy : prix au m² dès 35 € posé, types (autolissant, multicouche, PU, MMA), intérieur ou extérieur, entrepôt, atelier, étapes de pose et durée de vie.',
  publishDate: '2026-12-13',
  updatedDate: '2026-12-13',
  category: 'prix-tarifs',
  readingTime: 12,
  excerpt: 'Résine époxy pour sol : prix au m² par type de système, choix intérieur ou extérieur, garage, entrepôt, parking, préparation du support, étapes de pose et entretien.',
  howTo: {
    name: 'Poser un sol en résine époxy sur dalle béton',
    description:
      "Les étapes d'un sol en résine époxy coulé sur béton : diagnostic du support, préparation mécanique, réparations, primaire, couche de résine, finition et remise en service.",
    steps: [
      {
        name: 'Diagnostic du support',
        text: "Mesurer l'humidité du béton (sous 4,5 % pour l'époxy), contrôler sa résistance (25 MPa minimum) et son adhérence (1,5 MPa minimum), repérer fissures, joints et contaminants.",
      },
      {
        name: 'Préparation mécanique',
        text: "Grenailler ou poncer au diamant pour retirer la laitance et ouvrir les pores du béton, puis aspirer toutes les poussières.",
      },
      {
        name: 'Réparations',
        text: "Reboucher les trous et fissures passives au mortier époxy, traiter les fissures actives et les joints avec un produit souple.",
      },
      {
        name: 'Primaire',
        text: "Appliquer le primaire d'accrochage dans les 4 heures suivant le grenaillage, avec un sol entre 10 et 30 °C et 3 °C au-dessus du point de rosée.",
      },
      {
        name: 'Couche de résine',
        text: "Couler la résine époxy autolissante à la raclette crantée et la débuller au rouleau, ou monter un système multicouche saupoudré de quartz.",
      },
      {
        name: 'Finition et remise en service',
        text: "Appliquer la couche de fermeture (antidérapante ou polyuréthane anti-UV si besoin), puis respecter 24 heures avant le passage piéton et 48 à 72 heures avant les véhicules.",
      },
    ],
  },
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Qu'est-ce qu'un sol en résine époxy et combien coûte-t-il ?">
        <p>
          Un <strong>sol en résine époxy</strong> est un revêtement bicomposant (résine + durcisseur) coulé sur une dalle béton, de 1 à 5 mm d&apos;épaisseur. Comptez à partir de 35 €/m² posé, plus la préparation du support, pour 8 à 15 ans de tenue. L&apos;époxy est fait pour l&apos;intérieur : il jaunit aux UV, donc en extérieur on choisit un polyuréthane ou un méthacrylate.
        </p>
      </KeyAnswer>

      <p>
        Garage, atelier, entrepôt, local commercial ou parking couvert : la <strong>résine époxy pour sol</strong> transforme un béton brut, poussiéreux et taché en surface lisse, étanche et facile à laver. Encore faut-il choisir le bon système, car une « résine époxy » vendue en pot de peinture et une résine autolissante de 3 mm n&apos;ont ni le même prix, ni la même durée de vie.
      </p>
      <p>
        Ce guide reprend les fourchettes de prix que nous publions sur nos autres guides, les règles de l&apos;art de la profession et notre pratique d&apos;applicateur depuis 2016. Il explique quel type de résine choisir selon le local, l&apos;exposition et le trafic, puis détaille la préparation, la pose et l&apos;entretien.
      </p>

      <h2>Les types de résine de sol</h2>
      <p>
        Le mot « résine » recouvre plusieurs familles. Le <a href={DTU_54_1_URL} target="_blank" rel="noopener noreferrer">NF DTU 54.1</a> (norme NF P 62-206, février 2018), qui encadre les revêtements de sol coulés à base de résine de synthèse, vise les systèmes d&apos;au moins 1 mm à liant époxy, polyuréthane, méthacrylate ou époxy-uréthane, mélangés sur le chantier.
      </p>

      <h3>Résine époxy autolissante</h3>
      <p>
        C&apos;est le sol en résine époxy le plus répandu en intérieur. La résine est coulée puis s&apos;étale d&apos;elle-même en une surface plane, sans joint, de 2 à 3 mm en usage courant, bien au-dessus du seuil de 1 mm du NF DTU 54.1 (NF P 62-206). Elle résiste bien à l&apos;abrasion, aux huiles et à la plupart des produits chimiques. Prix : à partir de 35 €/m² posé, pour 8 à 15 ans de tenue.
      </p>

      <h3>Résine époxy multicouche</h3>
      <p>
        Le système multicouche alterne couches de résine et saupoudrage de quartz, jusqu&apos;à 5 à 8 mm. La surface obtenue est rugueuse, donc antidérapante, et encaisse les chocs et le trafic lourd, une performance que la norme NF EN 13813 classe par la résistance à l&apos;impact. Sur notre guide du <Link href="/guides/sol-epoxy-entrepot-avantages-pose">sol époxy en entrepôt</Link>, ce système démarre à 65 €/m² pour 20 à 25 ans de durée de vie.
      </p>

      <h3>Peinture époxy de sol</h3>
      <p>
        La peinture époxy est un film mince de 0,2 à 0,5 mm, appliqué au rouleau. Ce n&apos;est pas un revêtement coulé au sens du NF DTU 54.1 (NF P 62-206), qui commence à 1 mm. Elle coûte à partir de 14 €/m² posée mais dure 3 à 5 ans : à réserver aux garages et locaux peu sollicités.
      </p>

      <h3>Résine polyuréthane (PU)</h3>
      <p>
        Plus souple que l&apos;époxy, le polyuréthane absorbe les petits mouvements du support et les écarts de température. Il fait partie des liants couverts par le NF DTU 54.1 (NF P 62-206), et ses formulations aliphatiques ne jaunissent pas aux UV, ce qui en fait la référence en extérieur et dans les zones éclairées par le soleil. Prix : à partir de 50 €/m² posé, pour 10 à 20 ans.
      </p>

      <h3>Résine méthacrylate (MMA ou PMMA)</h3>
      <p>
        Le méthacrylate polymérise en 1 à 2 heures et se pose même par temps froid. Il permet de rouvrir un local ou un parking le jour même, au prix d&apos;une odeur forte pendant la pose. Le NF DTU 54.1 (NF P 62-206) le range parmi les liants de sols coulés. Prix : à partir de 60 €/m² posé, et à partir de 70 €/m² en milieu industriel, pour 10 à 15 ans.
      </p>

      <h2>Prix d&apos;un sol en résine au m²</h2>
      <p>
        Les montants ci-dessous sont des prix de départ, fourniture et pose comprises, hors préparation lourde du support. Ce sont ceux que nous affichons dans nos guides spécialisés. Le prix final dépend de l&apos;état du béton, de la surface, de l&apos;épaisseur et de la finition.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Système</th>
              <th>Épaisseur</th>
              <th>Prix posé (m²)</th>
              <th>Durée de vie</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Peinture époxy</td><td>0,2-0,5 mm</td><td>à partir de 14 €</td><td>3-5 ans</td><td>Garage privé, cave</td></tr>
            <tr><td>Résine époxy autolissante</td><td>2-3 mm</td><td>à partir de 35 €</td><td>8-15 ans</td><td>Atelier, local, parking couvert</td></tr>
            <tr><td>Résine polyuréthane</td><td>selon système</td><td>à partir de 50 €</td><td>10-20 ans</td><td>Extérieur, rampe, zone exposée</td></tr>
            <tr><td>Résine méthacrylate</td><td>1-3 mm</td><td>à partir de 60 €</td><td>10-15 ans</td><td>Remise en service rapide</td></tr>
            <tr><td>Époxy multicouche quartz</td><td>5-8 mm</td><td>à partir de 65 €</td><td>20-25 ans</td><td>Industrie lourde, chocs</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        À ces montants s&apos;ajoute la préparation du support : à partir de 20 €/m² pour un béton à grenailler, réparer et primairiser, comme détaillé dans notre guide sur la <Link href="/guides/preparation-sol-avant-resine-epoxy">préparation du sol avant résine époxy</Link>. Elle pèse souvent 40 à 50 % du budget, et c&apos;est elle qui fait durer le sol.
      </p>
      <ul>
        <li><strong>Surface</strong> : au-delà de quelques centaines de m², l&apos;installation du chantier se répartit et le prix au m² baisse.</li>
        <li><strong>État du béton</strong> : fissures, ancienne peinture à retirer, taches d&apos;huile anciennes ou humidité font grimper la préparation.</li>
        <li><strong>Finition</strong> : antidérapant, couleur spéciale, couche polyuréthane anti-UV ou marquage intégré des allées et des places.</li>
        <li><strong>Délai</strong> : un méthacrylate coûte plus cher mais évite plusieurs jours de fermeture.</li>
      </ul>

      <h2>Résine époxy en intérieur ou en extérieur ?</h2>

      <h3>Sol en résine intérieur</h3>
      <p>
        En intérieur, la résine époxy est le meilleur rapport prix-performance : dure, étanche, résistante aux hydrocarbures. Le support doit afficher moins de 4,5 % d&apos;humidité (6 % pour un polyuréthane), mesurée à la bombe à carbure. Le NF DTU 54.1 (NF P 62-206) exclut d&apos;ailleurs de son domaine les supports exposés à des remontées d&apos;humidité.
      </p>

      <h3>Résine époxy en extérieur</h3>
      <p>
        Une résine époxy standard jaunit et farine sous les UV : en plein air, elle perd son aspect en quelques mois. Pour une terrasse, une allée, une rampe ou un parking aérien, on choisit un polyuréthane aliphatique, à partir de 50 €/m², ou un méthacrylate, à partir de 60 €/m². Le support extérieur subit aussi le gel et l&apos;humidité, deux contraintes que la souplesse du PU encaisse mieux. Systèmes, prix et usages sont détaillés dans notre guide de la <Link href="/guides/resine-sol-exterieur-prix-types/">résine de sol extérieur</Link>.
      </p>
      <p>
        Dans une zone couverte mais éclairée, comme un garage dont la porte reste ouverte, une couche de finition polyuréthane aliphatique sur l&apos;époxy limite le jaunissement. En extérieur, nous posons aussi des résines gravillonnées pour les cheminements piétons, comme lors de la <Link href="/realisations/lidl-normes-pmr-resine/">mise aux normes PMR de magasins Lidl</Link>.
      </p>

      <h2>Quelle résine selon le local ?</h2>

      <h3>Sol en résine pour garage</h3>
      <p>
        Pour un garage privé fermé, une peinture époxy bicomposant suffit souvent : à partir de 20 €/m² pose incluse, pour 5 à 10 ans en usage résidentiel. Un garage mécanique ou un atelier, exposé aux huiles, solvants et outils qui tombent, demande une résine autolissante de 2 à 3 mm. Notre guide sur la <Link href="/guides/peinture-sol-garage-types-application">peinture de sol de garage</Link> compare les produits.
      </p>

      <h3>Local industriel et entrepôt</h3>
      <p>
        Sous les chariots élévateurs, l&apos;épaisseur se choisit selon la charge : 2 à 3 mm pour des chariots de moins de 3 tonnes, 3 à 5 mm pour le trafic lourd, multicouche au-delà. La <a href={NF_EN_13813_URL} target="_blank" rel="noopener noreferrer">norme NF EN 13813</a> classe les matériaux pour chapes en résine synthétique (désignation SR) selon leur résistance à l&apos;usure, à l&apos;impact et leur adhérence.
      </p>
      <p>
        Demandez la déclaration de performance du produit, qui indique ces classes selon la NF EN 13813, et comparez-la au trafic réel de votre site. Tous les détails sont dans notre guide sur le <Link href="/guides/sol-epoxy-entrepot-avantages-pose">sol époxy d&apos;entrepôt</Link>.
      </p>

      <h3>Parking couvert ou souterrain</h3>
      <p>
        En parking couvert, l&apos;époxy résiste aux hydrocarbures et facilite le marquage des places, qui tient bien mieux sur résine que sur béton nu. Les rampes et parties à ciel ouvert passent en polyuréthane. Prix, types et délais sont comparés dans notre guide de la <Link href="/guides/resine-sol-parking-prix-types/">résine de sol pour parking</Link>.
      </p>

      <h2>Préparation du support</h2>
      <p>
        Un sol en résine tient par son accroche au béton. Avant toute pose, le support doit présenter au moins 25 MPa de résistance en compression et 1,5 MPa d&apos;adhérence au test d&apos;arrachement, un essai dont la méthode est décrite pour les chapes par la norme NF EN 13892-8. Un béton neuf doit aussi avoir au moins 28 jours.
      </p>
      <ul>
        <li><strong>Mesure d&apos;humidité</strong> : moins de 4,5 % pour l&apos;époxy, sinon primaire spécifique ou attente du séchage.</li>
        <li><strong>Grenaillage ou ponçage diamant</strong> : obligatoire pour retirer la laitance et ouvrir les pores.</li>
        <li><strong>Décontamination</strong> : huiles, graisses et anciennes peintures doivent être entièrement retirées.</li>
        <li><strong>Réparations</strong> : mortier époxy pour les trous, traitement souple pour les fissures actives et les joints.</li>
      </ul>

      <h2>Les étapes de pose d&apos;un sol en résine époxy</h2>
      <ol>
        <li><strong>Diagnostic</strong> : humidité, dureté, adhérence, fissures et joints, relevés sur place avant le devis.</li>
        <li><strong>Préparation mécanique</strong> : grenaillage ou ponçage, puis aspiration complète des poussières.</li>
        <li><strong>Réparations</strong> : rebouchage des défauts, traitement des fissures et reprise des joints.</li>
        <li><strong>Primaire</strong> : appliqué dans les 4 heures suivant le grenaillage, à partir de 4 €/m².</li>
        <li><strong>Couche de résine</strong> : coulage à la raclette crantée et débullage au rouleau, ou montage multicouche.</li>
        <li><strong>Finition</strong> : couche de fermeture, antidérapante ou polyuréthane anti-UV selon l&apos;exposition.</li>
      </ol>
      <p>
        La pose se fait avec un sol entre 10 et 30 °C, au moins 3 °C au-dessus du point de rosée et sous 80 % d&apos;humidité de l&apos;air. Hors de ces conditions, la résine blanchit, colle mal ou reste poisseuse : mieux vaut décaler le chantier.
      </p>
      <p>
        Pour la remise en service d&apos;un sol en résine époxy, comptez environ 24 heures avant le passage piéton et 48 à 72 heures avant les véhicules. Un méthacrylate se pratique au bout de 2 à 4 heures et accepte les véhicules après 4 à 6 heures.
      </p>

      <h2>Durée de vie et entretien</h2>
      <p>
        Un sol en résine époxy bien préparé tient 8 à 15 ans, un polyuréthane 10 à 20 ans, un multicouche industriel 20 à 25 ans. La durée réelle dépend surtout de la préparation, du trafic et de l&apos;entretien, bien plus que de la marque de résine.
      </p>
      <ul>
        <li>Balayage ou aspiration réguliers : le sable et les gravillons rayent la résine comme du papier de verre.</li>
        <li>Lavage à l&apos;eau et au détergent neutre, autolaveuse possible sur les grandes surfaces.</li>
        <li>Nettoyage rapide des taches d&apos;huile, de carburant ou de produits chimiques.</li>
        <li>Pas de produit acide ou chloré concentré, pas d&apos;objet métallique traîné au sol.</li>
      </ul>
      <p>
        Un éclat ou une rayure profonde se répare localement. Quand la surface est usée de façon générale, un ponçage suivi d&apos;une nouvelle couche de finition prolonge le sol de plusieurs années sans tout refaire.
      </p>

      <h2>Les erreurs fréquentes</h2>
      <ul>
        <li><strong>Sauter le grenaillage</strong> : une résine posée sur un béton simplement lavé peut se décoller par plaques en 6 à 12 mois.</li>
        <li><strong>Couler sur un support humide</strong> : au-dessus de 4,5 % d&apos;humidité, l&apos;époxy cloque et se décolle.</li>
        <li><strong>Mettre de l&apos;époxy en plein soleil</strong> : jaunissement et farinage garantis en extérieur.</li>
        <li><strong>Recouvrir une ancienne peinture</strong> : la résine part avec la peinture si celle-ci n&apos;est pas retirée.</li>
        <li><strong>Choisir une peinture pour un usage intensif</strong> : 0,2 à 0,5 mm ne résistent pas aux chariots ni aux huiles.</li>
        <li><strong>Rouvrir trop tôt</strong> : rouler sur une résine avant 48 heures marque la surface pour toujours.</li>
      </ul>

      <h2>Quand faire appel à un professionnel ?</h2>
      <p>
        Une peinture époxy de garage reste à la portée d&apos;un bricoleur soigneux. Une résine autolissante ou multicouche demande une grenailleuse, des mesures d&apos;humidité, une pose rapide pendant la durée de vie du mélange et l&apos;expérience du débullage. Au-delà de quelques dizaines de m², ou dès qu&apos;il y a trafic de véhicules, un applicateur s&apos;impose.
      </p>
      <p>
        Exigez un devis qui détaille le diagnostic du support, la méthode de préparation, le système posé avec ses fiches techniques et l&apos;épaisseur finale. Un devis qui ne parle pas de grenaillage ni d&apos;humidité doit vous alerter, même s&apos;il est le moins cher.
      </p>
      <p>
        Rénov&apos;Route pose des <Link href="/competences/resine-sol-marquage-interieur/">sols en résine et du marquage intérieur</Link> depuis 2016, depuis Tassin-la-Demi-Lune près de Lyon. Si vous hésitez encore avec une simple peinture, notre comparatif <Link href="/guides/resine-epoxy-ou-peinture-sol-comparatif/">résine époxy ou peinture de sol</Link> vous aide à trancher.
      </p>

      <h2>FAQ : sol en résine époxy</h2>

      <h3>Quel est le prix d&apos;un sol en résine époxy au m² ?</h3>
      <p>
        Comptez à partir de 35 €/m² posé pour une résine époxy autolissante, à partir de 14 €/m² pour une peinture époxy et à partir de 65 €/m² pour un multicouche industriel. La préparation du support s&apos;ajoute, à partir de 20 €/m² pour un béton à grenailler et réparer.
      </p>

      <h3>Peut-on mettre de la résine époxy sur un sol extérieur ?</h3>
      <p>
        Ce n&apos;est pas recommandé : l&apos;époxy standard jaunit et farine sous les UV. En extérieur, choisissez un polyuréthane aliphatique, à partir de 50 €/m², ou un méthacrylate, à partir de 60 €/m², plus souples face au gel et aux écarts de température.
      </p>

      <h3>Quelle résine choisir pour un sol de garage ?</h3>
      <p>
        Pour un garage privé fermé, une peinture époxy bicomposant suffit, à partir de 20 €/m² pose incluse. Pour un garage mécanique ou un atelier exposé aux huiles et aux chocs, prenez une résine époxy autolissante de 2 à 3 mm. Si la porte reste souvent ouverte au soleil, ajoutez une finition polyuréthane.
      </p>

      <h3>Combien de temps dure un sol en résine époxy ?</h3>
      <p>
        Un sol en résine époxy autolissante dure 8 à 15 ans, un polyuréthane 10 à 20 ans, un multicouche industriel 20 à 25 ans et une peinture époxy 3 à 5 ans. La préparation du support et l&apos;entretien comptent autant que le produit.
      </p>

      <h3>Combien de temps attendre avant de marcher ou rouler sur une résine époxy ?</h3>
      <p>
        Comptez environ 24 heures avant le passage piéton et 48 à 72 heures avant les véhicules, avec un sol entre 10 et 30 °C. Un méthacrylate permet de rouler dessus après 4 à 6 heures.
      </p>

      <h3>Peut-on poser soi-même une résine époxy au sol ?</h3>
      <p>
        Une peinture époxy de garage, oui, avec un ponçage soigné et un sol sec. Une résine autolissante ou multicouche demande grenaillage, mesure d&apos;humidité et une pose rapide avant que le mélange ne durcisse : au-delà de quelques dizaines de m², faites appel à un applicateur.
      </p>

      <h2>Un sol en résine qui dure se décide avant la pose</h2>
      <p>
        Le bon sol en résine époxy est d&apos;abord le bon système pour votre local : époxy autolissant en intérieur, polyuréthane ou méthacrylate en extérieur, multicouche sous les chariots lourds. Ensuite, tout se joue sur la préparation du béton.
      </p>
      <p>
        <strong>Vous avez un projet de sol en résine ?</strong>{' '}
        <Link href="/devis/">Demandez un devis gratuit</Link> : nous venons mesurer l&apos;humidité et l&apos;état de votre béton, puis nous vous proposons le système adapté, préparation et marquage compris.
      </p>
    </>
  )
}
