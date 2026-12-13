import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'dimension-place-de-parking-normes',
  title: 'Place de parking : dimension, taille, largeur et longueur selon les normes',
  metaTitle: 'Place de parking : dimension 2,50 × 5 m',
  metaDescription: "Taille d'une place de parking : 2,50 m de largeur, 5 m de longueur, soit 12,5 m². Dimensions en épi, bataille, longitudinale, PMR (3,30 m) et largeur de voie.",
  publishDate: '2026-03-31',
  updatedDate: '2026-11-11',
  category: 'marquage-parking',
  readingTime: 12,
  excerpt: 'Toutes les dimensions de places de parking : perpendiculaire, épi, longitudinale, PMR. Tableaux pratiques, erreurs courantes et conseils d\'optimisation.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Quelle est la dimension d’une place de parking ?">
        <p>
        Une place de stationnement perpendiculaire mesure <strong>2,50 m de large sur 5 m de long</strong>, soit <strong>12,5 m²</strong>,
        avec une voie de circulation de 5 m. En épi à 45°, la largeur
        descend à 2,20 m pour une voie de 3,50 m. Une place PMR fait <strong>3,30 m de large</strong>.
        </p>
      </KeyAnswer>

      <p>
        Votre parking de 40 places n&apos;en contient que 32 après traçage ? Vos clients se
        plaignent de portières rayées et de rétroviseurs arrachés ? Vos places PMR ne passent
        pas le contrôle de la commission d&apos;accessibilité ? <strong>Le problème vient souvent d&apos;une seule chose : des dimensions de places de parking mal calculées.</strong>
      </p>
      <p>
        Un écart de 20 centimètres sur la largeur d&apos;une place suffit à transformer un
        parking fonctionnel en source de conflits quotidiens. À l&apos;inverse, des places trop
        larges gaspillent de l&apos;espace et réduisent votre capacité d&apos;accueil.
      </p>
      <p>
        Ce guide vous donne toutes les <strong>dimensions place de parking</strong> à connaître
        avec les repères des normes NF P 91-100 (parcs publics) et NF P 91-120 (parcs privés), des tableaux pratiques, les erreurs à éviter et des
        solutions concrètes pour optimiser chaque mètre carré.
      </p>

      <h2>Normes NF P 91-100 et NF P 91-120 : le cadre des dimensions de parking</h2>

      <h3>Quelle norme pour quel parking ?</h3>
      <p>
        Deux normes AFNOR encadrent les <strong>dimensions place de parking</strong> : la
        NF P 91-100 pour les parcs accessibles au public et la NF P 91-120 pour les parcs à
        usage privatif. La largeur de 2,50 m donnée dans ce guide est une cote de confort
        courante. Une largeur minimale de 2,30 m est souvent citée : vérifiez le texte de la
        norme applicable et le PLU de votre commune avant de fixer vos cotes.
      </p>
      <p>
        Pour les places PMR, les dimensions relèvent de la réglementation accessibilité, et
        non de ces seules normes dimensionnelles.
      </p>

      <h3>Pourquoi respecter ces dimensions</h3>
      <p>
        Au-delà de la conformité, respecter la <strong>norme dimension
        parking</strong> répond à trois enjeux concrets :
      </p>
      <ul>
        <li>
          <strong>Sécurité</strong> : des places trop étroites provoquent des accrochages. Des
          voies de circulation sous-dimensionnées empêchent les manoeuvres en sécurité.
        </li>
        <li>
          <strong>Accessibilité</strong> : les places PMR doivent respecter des dimensions
          strictes pour permettre le transfert en fauteuil roulant.
        </li>
        <li>
          <strong>Rentabilité</strong> : un dimensionnement optimal maximise le nombre de places
          sans compromettre le confort d&apos;utilisation.
        </li>
      </ul>

      <blockquote>
        <p>
          <strong>Vous concevez ou rénovez un parking ?</strong> Renov&apos;Route réalise
          votre <Link href="/competences/conseil-expertise">étude de faisabilité</Link> et
          optimise votre plan de stationnement. Plus de 1 000 projets réalisés depuis 2016.
          Appelez le 07 86 81 96 92 ou{' '}
          <Link href="/devis">demandez un devis gratuit</Link>.
        </p>
      </blockquote>

      <h2>Dimensions standards par type de stationnement</h2>
      <p>
        La <strong>taille place de parking</strong> varie selon l&apos;angle de stationnement.
        Voici les dimensions courantes pour concevoir un parking confortable.
      </p>

      <h3>Place perpendiculaire (90 degrés)</h3>
      <p>
        C&apos;est la configuration la plus courante dans les parkings. Le véhicule se gare à angle droit par rapport à la voie de circulation.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paramètre</th>
              <th>Dimension courante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Largeur place de parking</strong></td>
              <td>2,50 m</td>
            </tr>
            <tr>
              <td><strong>Longueur place de parking</strong></td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td><strong>Surface de la place</strong></td>
              <td>12,5 m² (2,50 × 5 m)</td>
            </tr>
            <tr>
              <td>Voie de circulation</td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td>Emprise totale (place + demi-voie)</td>
              <td>7,50 m</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        La <strong>largeur place de parking</strong> de 2,50 m est la référence courante. En
        pratique, 2,60 m offrent un meilleur confort, surtout dans les parkings de centre commercial où le taux de rotation est élevé.
      </p>

      <h3>Place en épi à 45 degrés</h3>
      <p>
        Le stationnement en épi à 45 degrés facilite les manoeuvres d&apos;entrée. Il convient
        aux parkings où le flux est unidirectionnel.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paramètre</th>
              <th>Dimension courante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Largeur de place</td>
              <td>2,20 m</td>
            </tr>
            <tr>
              <td>Longueur de place</td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td>Voie de circulation</td>
              <td>3,50 m</td>
            </tr>
            <tr>
              <td>Emprise totale</td>
              <td>4,85 m</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        L&apos;avantage de l&apos;épi à 45 degrés : une voie de circulation plus étroite
        suffit. L&apos;inconvénient : chaque place consomme plus de linéaire en façade.
      </p>

      <h3>Place en épi à 60 degrés</h3>
      <p>
        Compromis entre le stationnement perpendiculaire et l&apos;épi à 45 degrés,
        l&apos;épi à 60 degrés combine maniabilité et densité raisonnable.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paramètre</th>
              <th>Dimension courante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Largeur de place</td>
              <td>2,40 m</td>
            </tr>
            <tr>
              <td>Longueur de place</td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td>Voie de circulation</td>
              <td>4,00 m</td>
            </tr>
            <tr>
              <td>Emprise totale</td>
              <td>5,80 m</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Place longitudinale (en créneau)</h3>
      <p>
        Le stationnement longitudinal longe la voie de circulation. Utilisé en voirie et dans
        les parkings linéaires.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paramètre</th>
              <th>Dimension courante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Largeur de place</td>
              <td>2,00 m</td>
            </tr>
            <tr>
              <td><strong>Longueur place de parking</strong></td>
              <td>6,00 m</td>
            </tr>
            <tr>
              <td>Voie de circulation</td>
              <td>3,50 m</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        La <strong>longueur place de parking</strong> de 6 mètres en longitudinal
        s&apos;explique par la nécessité de manoeuvrer en créneau. C&apos;est la configuration
        qui consomme le plus de linéaire par place.
      </p>

      <h3>Tableau récapitulatif des dimensions place de parking</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Largeur</th>
              <th>Longueur</th>
              <th>Voie circulation</th>
              <th>Emprise totale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Perpendiculaire (90 degrés)</strong></td>
              <td>2,50 m</td>
              <td>5,00 m</td>
              <td>5,00 m</td>
              <td>7,50 m</td>
            </tr>
            <tr>
              <td><strong>Épi 45 degrés</strong></td>
              <td>2,20 m</td>
              <td>5,00 m</td>
              <td>3,50 m</td>
              <td>4,85 m</td>
            </tr>
            <tr>
              <td><strong>Épi 60 degrés</strong></td>
              <td>2,40 m</td>
              <td>5,00 m</td>
              <td>4,00 m</td>
              <td>5,80 m</td>
            </tr>
            <tr>
              <td><strong>Longitudinale</strong></td>
              <td>2,00 m</td>
              <td>6,00 m</td>
              <td>3,50 m</td>
              <td>-</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Places PMR : des dimensions spécifiques et obligatoires</h2>

      <h3>Dimensions réglementaires</h3>
      <p>
        Les places réservées aux personnes à mobilité réduite répondent à des exigences
        renforcées. La <strong>dimension place de parking</strong> PMR doit permettre
        l&apos;ouverture complète des portières et le déploiement d&apos;un fauteuil roulant.
        Les repères essentiels sont résumés ci-dessous ; le détail des{' '}
        <Link href="/guides/dimensions-nombre-places-pmr-parking/">dimensions et du nombre de places PMR obligatoires</Link>{' '}
        fait l&apos;objet d&apos;un guide dédié.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paramètre</th>
              <th>Dimension courante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Largeur totale (place + bande latérale)</td>
              <td>3,30 m</td>
            </tr>
            <tr>
              <td>Dont bande de circulation latérale</td>
              <td>0,80 m</td>
            </tr>
            <tr>
              <td>Longueur</td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td>Pente maximale</td>
              <td>2 %</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        La bande de circulation latérale de 0,80 m est indispensable pour le transfert du
        fauteuil. Elle peut être partagée entre deux places PMR adjacentes. Pour les places en
        épi ou en bataille, l&apos;article 3 de l&apos;arrêté du 20 avril 2017 impose en plus une
        surlongueur de 1,20 m matérialisée au sol sur la voie de circulation, pour sortir le
        fauteuil par l&apos;arrière du véhicule.
      </p>

      <h3>Exemple : des places PMR trop étroites</h3>
      <p>
        Prenons l&apos;exemple de Marc, qui gérait un parking de 200 places pour un centre commercial de 3 000 m2. Lors du
        contrôle d&apos;accessibilité de 2025, les quatre places PMR ont été jugées non
        conformes. Le problème : une <strong>largeur place de parking</strong> PMR de 3,00 m
        au lieu des 3,30 m exigés par l&apos;arrêté du 20 avril 2017. La bande de circulation mesurait 50 cm au lieu de
        80 cm.
      </p>
      <p>
        Résultat : une mise en demeure avec un délai de trois mois pour corriger. Marc a fait reprendre le{' '}
        <Link href="/competences/tracage-retracage-parking">traçage de parking</Link> et la
        remise en conformité. L&apos;équipe a retracé les six places PMR (le nombre avait aussi été recalculé selon la capacité totale), installé la{' '}
        <Link href="/competences/signalisation-verticale">signalisation verticale</Link>{' '}
        réglementaire et repris le marquage au sol en cinq jours. Coût : 3 200 EUR, loin de l&apos;amende encourue, qui peut atteindre 45 000 EUR.
      </p>

      <h3>Places famille et places élargies</h3>
      <p>
        De plus en plus de parkings proposent des places élargies pour les familles avec
        poussettes ou les véhicules de grande taille (SUV, utilitaires).
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Largeur recommandée</th>
              <th>Longueur</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Place famille</td>
              <td>2,80 à 3,00 m</td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td>Place véhicule électrique</td>
              <td>2,50 m</td>
              <td>5,50 m (borne)</td>
            </tr>
            <tr>
              <td>Place utilitaire</td>
              <td>2,80 m</td>
              <td>6,00 m</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ces places élargies ne sont pas imposées par la norme, mais elles améliorent
        considérablement l&apos;expérience utilisateur et réduisent les sinistres.
      </p>

      <h2>Voies de circulation : l&apos;élément souvent sous-estimé</h2>

      <h3>Largeurs minimales selon le sens de circulation</h3>
      <p>
        La voie de circulation est aussi importante que la <strong>taille place de
        parking</strong> elle-même. Une voie trop étroite rend les manoeuvres impossibles et
        génère des embouteillages internes.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Configuration</th>
              <th>Largeur minimale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sens unique, stationnement perpendiculaire</td>
              <td>5,00 m</td>
            </tr>
            <tr>
              <td>Sens unique, stationnement en épi</td>
              <td>3,50 à 4,00 m</td>
            </tr>
            <tr>
              <td>Double sens</td>
              <td>5,50 à 6,00 m</td>
            </tr>
            <tr>
              <td>Voie de desserte sans stationnement</td>
              <td>3,00 m</td>
            </tr>
            <tr>
              <td>Rampe d&apos;accès entre niveaux</td>
              <td>3,00 m (sens unique) / 6,00 m (double sens)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Rayons de braquage</h3>
      <p>
        Les angles et intersections du parking doivent respecter des rayons de braquage
        minimaux. Pour un véhicule de tourisme standard, le rayon intérieur minimal est de
        5,00 m. Pour les véhicules utilitaires, comptez 6,50 m minimum.
      </p>
      <p>
        Un rayon de braquage insuffisant oblige les conducteurs à effectuer des manoeuvres
        multiples, ce qui ralentit le flux et augmente le risque d&apos;accrochage.
      </p>

      <h2>Impact du dimensionnement sur la capacité totale</h2>

      <h3>Exemple : gagner des places sur 12 parkings</h3>
      <p>
        Prenons l&apos;exemple de Karim, qui supervisait la rénovation de 12 parkings pour une chaîne de restauration rapide
        dans la région lyonnaise. L&apos;objectif : gagner des places sans agrandir les
        surfaces.
      </p>
      <p>
        L&apos;audit initial a révélé que 8 parkings sur 12 utilisaient un stationnement
        perpendiculaire avec des voies de 6,00 m de large, soit 1 mètre de plus que le minimum
        requis. En optimisant les voies à 5,20 m (au-dessus du minimum pour garder du confort)
        et en passant certaines zones en épi 60 degrés, il a dégagé en moyenne
        4 places supplémentaires par parking. Sur 12 sites, cela représente 48 places gagnées
        sans un seul mètre carré de foncier supplémentaire.
      </p>
      <p>
        Le{' '}
        <Link href="/competences/tracage-retracage-parking">marquage de places</Link> a été réalisé en une nuit par site pour ne pas perturber l&apos;activité commerciale.
      </p>

      <h3>Comment optimiser le nombre de places</h3>
      <p>
        Voici les leviers pour maximiser la capacité sans réduire les <strong>dimensions place
        de parking</strong> en dessous des normes :
      </p>
      <ol>
        <li>
          <strong>Adapter l&apos;angle de stationnement à la géométrie du terrain.</strong> Un
          parking tout en longueur sera plus efficace en épi qu&apos;en perpendiculaire.
        </li>
        <li>
          <strong>Optimiser les voies de circulation.</strong> Chaque centimètre au-dessus du
          strict minimum est un centimètre perdu si vous manquez de places.
        </li>
        <li>
          <strong>Mixer les configurations.</strong> Rien n&apos;interdit de combiner
          perpendiculaire et épi dans un même parking, selon les zones.
        </li>
        <li>
          <strong>Réduire les zones mortes.</strong> Les angles, îlots et zones tampon méritent
          une étude spécifique pour être valorisés.
        </li>
        <li>
          <strong>Penser au sens de circulation.</strong> Un flux unidirectionnel permet des
          voies plus étroites et donc plus de places.
        </li>
      </ol>

      <blockquote>
        <p>
          <strong>Vous voulez gagner des places ?</strong> Nos équipes analysent votre parking
          existant et proposent un plan optimisé. Consultez{' '}
          <Link href="/realisations">nos réalisations</Link> ou appelez le 07 86 81 96 92.
        </p>
      </blockquote>

      <h2>Les 5 erreurs de dimensionnement les plus courantes</h2>

      <h3>1. Appliquer 2,50 m de large partout</h3>
      <p>
        La largeur courante de 2,50 m convient aux parkings standards. Mais dans un parking de
        supermarché où les clients chargent des caddies, 2,60 m est un minimum pratique.
        Résultat de places trop étroites : portières endommagées, portières cognées, plaintes
        des clients.
      </p>

      <h3>2. Oublier les surlargeurs en bout de rangée</h3>
      <p>
        Les places situées contre un mur ou un pilier nécessitent une surlargeur de 20 à 30 cm.
        Sans cette marge, la dernière place de chaque rangée est inutilisable dans les faits.
      </p>

      <h3>3. Sous-dimensionner les voies de circulation</h3>
      <p>
        Réduire la voie de 50 cm semble anodin sur le plan. Sur le terrain, cela se traduit par
        des manoeuvres en trois temps au lieu d&apos;une, des embouteillages aux heures de
        pointe et des accrochages réguliers.
      </p>

      <h3>4. Ne pas anticiper les places PMR</h3>
      <p>
        Les places PMR ne sont pas un ajout de dernière minute. Elles doivent être positionnées
        au plus près des accès et dimensionnées dès la phase de conception. Les intégrer après
        coup oblige souvent à supprimer des places standards.
      </p>

      <h3>5. Ignorer l&apos;évolution du parc automobile</h3>
      <p>
        Les véhicules d&apos;aujourd&apos;hui sont plus larges qu&apos;il y a 20 ans. Un SUV
        standard mesure 1,90 m de large avec les rétroviseurs. Avec deux SUV côte à côte dans
        des places de 2,50 m, il reste 60 cm pour ouvrir quatre portières. C&apos;est
        insuffisant.
      </p>

      <h2>FAQ : vos questions sur les dimensions place de parking</h2>

      <h3>Quelle est la dimension standard d&apos;une place de parking ?</h3>
      <p>
        La <strong>dimension place de parking</strong> standard en France est de{' '}
        <strong>2,50 m de large sur 5,00 m de long</strong> pour un stationnement
        perpendiculaire. C&apos;est la référence courante pour les parkings neufs, soit une surface de 12,5 m² par place.
      </p>

      <h3>Quelle est la largeur minimale d&apos;une place de parking ?</h3>
      <p>
        La <strong>largeur place de parking</strong> dépend de la configuration. Les cotes
        courantes sont de 2,50 m en perpendiculaire, 2,40 m en épi 60 degrés, 2,20 m en épi
        45 degrés et 2,00 m en longitudinal. Le minimum exact dépend de la norme applicable
        (NF P 91-100 pour un parc ouvert au public, NF P 91-120 pour un parc privatif) et du PLU.
      </p>

      <h3>Quelle est la dimension d&apos;une place de parking PMR ?</h3>
      <p>
        Selon l&apos;article 3 de l&apos;arrêté du 20 avril 2017, une place PMR mesure au minimum{' '}
        <strong>3,30 m de large</strong> sur <strong>5,00 m de long</strong>, avec un dévers
        inférieur ou égal à 2 %. En pratique, on y réserve une bande latérale de 0,80 m pour
        le transfert du fauteuil.
      </p>

      <h3>Combien de places PMR sont obligatoires ?</h3>
      <p>
        Dans un ERP neuf, l&apos;article 3 de l&apos;arrêté du 20 avril 2017 fixe les places PMR à
        2 % au moins des places destinées au public, arrondis à l&apos;unité supérieure : il en faut
        donc une dès la première place. Pour un parking de 100 places, il faut au moins 2 places PMR.
      </p>

      <h3>Quelle est la largeur minimale d&apos;une voie de circulation de parking ?</h3>
      <p>
        La voie de circulation doit mesurer au minimum 5,00 m pour un stationnement
        perpendiculaire en sens unique, 3,50 m pour un épi 45 degrés et 5,50 à 6,00 m en
        double sens.
      </p>

      <h3>Peut-on réduire les dimensions des places de parking ?</h3>
      <p>
        Il est déconseillé de descendre en dessous des minimums applicables (NF P 91-100 ou NF P 91-120, et PLU). Pour un parking existant, des
        places trop étroites génèrent des problèmes concrets (accrochages, plaintes,
        sous-utilisation).
      </p>

      <h2>Un parking bien dimensionné se joue au centimètre près</h2>
      <p>
        La <strong>dimension place de parking</strong> n&apos;est pas un détail technique
        réservé aux bureaux d&apos;études. C&apos;est ce qui détermine si votre parking
        fonctionne ou dysfonctionne au quotidien. Chaque centimètre compte : trop étroit, vos
        usagers subissent des accrochages. Trop large, vous perdez des places et du chiffre
        d&apos;affaires.
      </p>
      <p>
        Les normes posent un cadre clair, mais chaque parking est unique. La géométrie
        du terrain, le type de clientèle, les flux de circulation et les obligations PMR
        imposent une approche sur mesure. Une fois le plan arrêté, reste à choisir le
        revêtement : notre guide{' '}
        <Link href="/guides/resine-epoxy-ou-peinture-sol-comparatif">peinture époxy sol</Link>{' '}
        compare peinture et résine, prix au m² à l&apos;appui.
      </p>
      <p>
        <strong>Renov&apos;Route accompagne les gestionnaires de parkings depuis
        2016.</strong> De l&apos;
        <Link href="/competences/conseil-expertise">étude de faisabilité</Link> au{' '}
        <Link href="/competences/tracage-retracage-parking">traçage de parking</Link>, nos
        équipes conçoivent et réalisent des plans de stationnement conformes, optimisés et
        durables. Carrefour, Lidl, McDonald&apos;s, l&apos;Armée de Terre et EM Lyon nous font
        confiance.
      </p>
      <p>
        <strong>
          <Link href="/devis">Demandez votre devis gratuit</Link> en 48h
        </strong>{' '}
        ou appelez le 07 86 81 96 92 pour discuter de votre projet.
      </p>
    </>
  )
}
