import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'butee-parking-types-pose-prix',
  title: 'Butée de parking : types, pose et guide des prix',
  metaTitle: "Butée de parking : types, pose et prix",
  metaDescription: 'Butée de parking dès 30 € pose incluse en plastique, 35 € en béton, 40 € en caoutchouc, 60 € en acier. Tableau comparatif, distance au mur et pose.',
  publishDate: '2026-03-04',
  updatedDate: '2026-07-28',
  category: 'securite-parking',
  readingTime: 10,
  excerpt: 'Béton, caoutchouc, acier ou plastique : comparatif des butées de parking avec prix unitaires, règles de pose et erreurs à éviter.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Combien coûte une butée de parking ?">
        <p>
          Une <strong>butée de parking</strong> coûte à partir de <strong>30 €</strong> pose incluse en plastique recyclé, 35 € en béton, 40 € en caoutchouc et 60 € en acier galvanisé. Placez-la à <strong>80 cm du mur</strong> pour une voiture, 1 m pour un utilitaire, et évitez d&apos;en poser sur les places PMR.
        </p>
      </KeyAnswer>

      <p>
        Une butée de parking, c&apos;est un détail qui évite les dégâts. Sans elle, les véhicules roulent trop loin, cognent les murs, écrasent les bordures ou empiètent sur la place voisine. Un bloc de 55 centimètres au sol qui protège les structures, les piétons et les véhicules eux-mêmes.
      </p>
      <p>
        Prenons l&apos;exemple de Marc, gestionnaire d&apos;un parking de centre commercial à Bron (69) : il a fait poser 180 butées en caoutchouc recyclé après un incident : un SUV avait percuté le mur du fond en se garant, endommageant un tuyau d&apos;évacuation des eaux. La réparation a coûté plusieurs milliers d&apos;euros. L&apos;équipement complet en butées a représenté un investissement comparable. Depuis l&apos;installation, zéro impact contre les murs. L&apos;investissement a été remboursé au premier incident évité.
      </p>
      <p>
        Butée béton, caoutchouc, acier, plastique : chaque matériau répond à un usage et un budget différent. Ce guide compare les options, détaille les prix et explique les règles de pose.
      </p>

      <h2>Les types de butées de parking</h2>
      <p>
        Quatre matériaux dominent le marché.
      </p>

      <h3>Butée en caoutchouc recyclé</h3>
      <p>
        La plus répandue dans les parkings modernes. Fabriquée à partir de pneus recyclés, elle est souple, légère et absorbe les chocs sans endommager les véhicules.
      </p>
      <p><strong>Avantages :</strong></p>
      <ul>
        <li>Absorbe les chocs (protège les pare-chocs)</li>
        <li>Légère (8 à 12 kg selon les modèles)</li>
        <li>Résistante aux UV, au gel et aux produits chimiques</li>
        <li>Bandes réfléchissantes intégrées (visibilité de nuit)</li>
        <li>Installation simple (chevilles au sol)</li>
        <li>100% recyclable en fin de vie</li>
      </ul>
      <p><strong>Limites :</strong></p>
      <ul>
        <li>Peut se déplacer si mal fixée (sol meuble ou non adapté)</li>
        <li>Esthétique moins noble que le béton ou l&apos;acier</li>
        <li>Durée de vie : 5 à 10 ans (décoloration progressive)</li>
      </ul>
      <p>
        <strong>Dimensions standard :</strong> 55 x 15 x 10 cm (longueur x largeur x hauteur).{' '}
        <strong>Prix :</strong> à partir de 25 euros l&apos;unité (hors pose).
      </p>
      <p>
        <strong>Usage recommandé :</strong> Parkings de copropriété, centres commerciaux, parkings couverts, zones à trafic modéré à élevé.
      </p>

      <h3>Butée en béton</h3>
      <p>
        Le classique. Robuste, lourde et pratiquement indestructible. La butée béton s&apos;impose par sa masse et ne bouge pas.
      </p>
      <p><strong>Avantages :</strong></p>
      <ul>
        <li>Extrêmement robuste (supporte les véhicules lourds)</li>
        <li>Stabilité totale (15 à 30 kg)</li>
        <li>Durée de vie : 20 à 30 ans</li>
        <li>Aspect brut ou finition peinte</li>
        <li>Coût unitaire faible</li>
      </ul>
      <p><strong>Limites :</strong></p>
      <ul>
        <li>Lourde et difficile à déplacer ou réinstaller</li>
        <li>Risque d&apos;endommager les pare-chocs en cas de contact brutal</li>
        <li>Peut se fissurer sous un impact violent</li>
        <li>Pas de bandes réfléchissantes intégrées (à ajouter)</li>
        <li>Installation plus lourde (scellement au sol)</li>
      </ul>
      <p>
        <strong>Dimensions standard :</strong> 60 x 15 x 10 cm.{' '}
        <strong>Prix :</strong> à partir de 18 euros l&apos;unité (hors pose).
      </p>
      <p>
        <strong>Usage recommandé :</strong> Parkings extérieurs, parkings industriels, zones de livraison, parkings à fort trafic poids lourds.
      </p>

      <h3>Butée en acier galvanisé</h3>
      <p>
        La solution haut de gamme. Un profil métallique galvanisé, fixé au sol par boulonnage. Résistante, fine et dissuasive.
      </p>
      <p><strong>Avantages :</strong></p>
      <ul>
        <li>Très résistante (aucune casse même sous impact violent)</li>
        <li>Profil bas et discret</li>
        <li>Durée de vie : 15 à 25 ans</li>
        <li>Finition galvanisée ou peinte (jaune, gris)</li>
        <li>Compatible circulation piétons (faible hauteur)</li>
      </ul>
      <p><strong>Limites :</strong></p>
      <ul>
        <li>Prix élevé</li>
        <li>Peut rayer les pare-chocs</li>
        <li>Risque de corrosion si la galvanisation est endommagée</li>
        <li>Installation par boulonnage lourd</li>
      </ul>
      <p>
        <strong>Dimensions standard :</strong> 80 x 10 x 8 cm.{' '}
        <strong>Prix :</strong> à partir de 40 euros l&apos;unité (hors pose).
      </p>
      <p>
        <strong>Usage recommandé :</strong> Parkings prestige, concessions automobiles, parkings aéroportuaires, sites où l&apos;esthétique compte.
      </p>

      <h3>Butée en plastique recyclé (HDPE)</h3>
      <p>
        L&apos;alternative écologique légère. Fabriquée en polyéthylène haute densité recyclé, elle combine légèreté et résistance.
      </p>
      <p><strong>Avantages :</strong></p>
      <ul>
        <li>Très légère (4 à 6 kg)</li>
        <li>Imputrescible (pas de corrosion, pas de moisissure)</li>
        <li>Couleurs vives intégrées dans la masse (pas de peinture à refaire)</li>
        <li>Installation rapide (collage ou chevillage)</li>
        <li>100% recyclable</li>
      </ul>
      <p><strong>Limites :</strong></p>
      <ul>
        <li>Résistance mécanique inférieure au béton et à l&apos;acier</li>
        <li>Peut se déformer sous un impact très violent</li>
        <li>Durée de vie : 5 à 8 ans</li>
      </ul>
      <p>
        <strong>Prix :</strong> à partir de 20 euros l&apos;unité (hors pose).
      </p>
      <p>
        <strong>Usage recommandé :</strong> Parkings résidentiels, parkings de bureaux, zones temporaires, parkings à faible trafic.
      </p>
      <p>
        Pour la fourniture et la pose de{' '}
        <Link href="/competences/accessoires-parking">butées et accessoires de parking</Link>, faites appel à un installateur qualifié.
      </p>

      <h2>Prix des butées de parking</h2>

      <h3>Tableau comparatif</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Matériau</th>
              <th>Prix unitaire</th>
              <th>Prix pose incluse</th>
              <th>Durée de vie</th>
              <th>Poids</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Plastique recyclé (HDPE)</td>
              <td>à partir de 20 euros</td>
              <td>à partir de 30 euros</td>
              <td>5-8 ans</td>
              <td>4-6 kg</td>
            </tr>
            <tr>
              <td>Caoutchouc recyclé</td>
              <td>à partir de 25 euros</td>
              <td>à partir de 40 euros</td>
              <td>5-10 ans</td>
              <td>8-12 kg</td>
            </tr>
            <tr>
              <td>Béton</td>
              <td>à partir de 18 euros</td>
              <td>à partir de 35 euros</td>
              <td>20-30 ans</td>
              <td>15-30 kg</td>
            </tr>
            <tr>
              <td>Acier galvanisé</td>
              <td>à partir de 40 euros</td>
              <td>à partir de 60 euros</td>
              <td>15-25 ans</td>
              <td>5-10 kg</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Budget pour un parking complet</h3>
      <p>
        Le nombre de butées dépend du nombre de places et de la configuration :
      </p>
      <ul>
        <li><strong>Parking linéaire</strong> (places en épi ou en bataille) : 1 butée par place</li>
        <li><strong>Parking double rangée</strong> (face à face) : 1 butée par place côté mur + aucune au centre si une voie de circulation sépare les rangées</li>
        <li><strong>Places PMR</strong> : pas de butée (la butée gêne l&apos;ouverture des portes et l&apos;accès en fauteuil)</li>
      </ul>
      <p><strong>Exemples de budget :</strong></p>
      <ul>
        <li><strong>Copropriété 30 places</strong> (caoutchouc) : à partir de 1 800 euros pose incluse</li>
        <li><strong>Centre commercial 200 places</strong> (caoutchouc) : à partir de 10 000 euros pose incluse</li>
        <li><strong>Parking industriel 50 places</strong> (béton) : à partir de 2 500 euros pose incluse</li>
      </ul>
      <p>
        Prenons l&apos;exemple de Nathalie, syndic d&apos;une copropriété de 45 logements à Oullins (69) : elle a fait voter la pose de butées en caoutchouc lors de la rénovation du parking souterrain. Le devis retenu représentait quelques milliers d&apos;euros pour 38 butées posées (les 7 places PMR n&apos;ont pas de butées). Réparti sur 45 copropriétaires, l&apos;investissement par lot était très raisonnable. Depuis la pose, les rayures sur les murs du parking ont cessé et les plaintes en AG ont disparu.
      </p>

      <h2>Règles de pose</h2>

      <h3>Positionnement</h3>
      <p>
        La butée doit être posée à une distance précise du mur ou de l&apos;obstacle :
      </p>
      <ul>
        <li><strong>Distance du mur</strong> : le pare-chocs arrière du véhicule doit rester à au moins 50 cm du mur après contact avec la butée. En pratique, placez la butée à 80 cm du mur pour les voitures standard, 1 mètre pour les places accueillant des utilitaires</li>
        <li><strong>Centrage</strong> : la butée doit être centrée sur la largeur de la place de stationnement</li>
        <li><strong>Places en épi</strong> : la butée suit l&apos;angle de la place (installation en biais)</li>
      </ul>

      <h3>Fixation</h3>
      <p>
        Quatre méthodes selon le support :
      </p>
      <ul>
        <li><strong>Sol béton (parking couvert)</strong> : chevillage mécanique (chevilles à frapper ou à expansion). 2 à 4 points de fixation par butée</li>
        <li><strong>Sol enrobé (parking extérieur)</strong> : chevillage chimique (scellement résine). Plus solide sur sol souple</li>
        <li><strong>Sol pavé ou dalle</strong> : collage structurel + chevillage de sécurité</li>
        <li><strong>Sol meuble (gravier, terre)</strong> : scellement dans un plot béton coulé sur place</li>
      </ul>

      <h3>Places PMR : pas de butée</h3>
      <p>
        Évitez de poser des butées sur les places réservées aux personnes à mobilité réduite. La butée constitue un obstacle au déplacement en fauteuil roulant et gêne l&apos;ouverture complète des portes. Dans un ERP neuf, l&apos;article 3 de l&apos;arrêté du 20 avril 2017 fixe la place adaptée à 3,30 m x 5 m au minimum et exige qu&apos;un usager en fauteuil roulant puisse la quitter une fois le véhicule garé. Consultez notre{' '}
        <Link href="/guides/dimensions-nombre-places-pmr-parking">guide des dimensions PMR</Link> et notre{' '}
        <Link href="/guides/normes-pmr-parking">guide des normes PMR</Link> pour les détails.
      </p>

      <h3>Signalisation</h3>
      <p>
        Les butées doivent être visibles. Deux options :
      </p>
      <ul>
        <li><strong>Bandes réfléchissantes</strong> : intégrées sur les butées en caoutchouc, à coller sur les butées béton</li>
        <li><strong>Peinture jaune ou blanche</strong> : 2 bandes diagonales sur les butées béton ou acier</li>
      </ul>
      <p>
        Le <Link href="/competences/tracage-retracage-parking">marquage au sol</Link> des places doit intégrer la position des butées dans le plan de traçage.
      </p>

      <h2>Les 4 erreurs de pose les plus fréquentes</h2>

      <h3>1. Poser des butées sur les places PMR</h3>
      <p>
        C&apos;est la plus courante. La butée gêne l&apos;accès en fauteuil roulant et l&apos;ouverture des portières. Les places PMR doivent rester libres de tout obstacle au sol : l&apos;arrêté du 20 avril 2017 exige d&apos;ailleurs qu&apos;elles se raccordent au cheminement d&apos;accès sans ressaut de plus de 2 cm.
      </p>

      <h3>2. Placer la butée trop près du mur</h3>
      <p>
        Si la butée est à 30 cm du mur au lieu de 80 cm, les véhicules touchent quand même le mur avec leur pare-chocs arrière. La butée ne sert à rien. Mesurez la distance réelle entre la butée et le mur en tenant compte du débord du pare-chocs (30 à 50 cm selon les véhicules).
      </p>

      <h3>3. Fixer avec des chevilles trop courtes</h3>
      <p>
        En parking souterrain, le sol béton est souvent recouvert de 2 à 3 cm de chape. Si les chevilles ne traversent pas la chape pour atteindre le béton structural, la butée s&apos;arrache au premier contact. Utilisez des chevilles de 8 cm minimum.
      </p>

      <h3>4. Oublier les bandes réfléchissantes</h3>
      <p>
        Une butée grise sur un sol gris en parking souterrain est invisible. Les conducteurs ne la voient pas et roulent dessus à chaque fois. Les bandes jaunes ou blanches réfléchissantes sont indispensables pour la sécurité.
      </p>

      <h2>Entretien et remplacement</h2>

      <h3>Entretien</h3>
      <p>
        Les butées de parking demandent très peu d&apos;entretien :
      </p>
      <ul>
        <li><strong>Nettoyage</strong> : un coup de balai ou un jet d&apos;eau suffit</li>
        <li><strong>Vérification semestrielle</strong> : contrôler la fixation (chevilles, collage). Resserrer si nécessaire</li>
        <li><strong>Bandes réfléchissantes</strong> : remplacer quand elles perdent leur pouvoir réfléchissant (tous les 3 à 5 ans)</li>
      </ul>

      <h3>Remplacement</h3>
      <p>
        Une butée endommagée (cassée, fendue, déplacée) doit être remplacée rapidement. Le remplacement d&apos;une butée chevillée prend 15 à 30 minutes. Le coût de remplacement (fourniture + pose) : à partir de 40 euros par butée.
      </p>

      <h2>FAQ : butée de parking</h2>

      <h3>Butée de parking en caoutchouc ou en béton : laquelle choisir ?</h3>
      <p>
        Le caoutchouc recyclé absorbe les chocs, protège les pare-chocs et intègre des bandes réfléchissantes : il convient aux copropriétés, centres commerciaux et parkings couverts (5 à 10 ans, à partir de 40 euros pose incluse). Le béton, très stable, supporte les véhicules lourds et convient aux parkings extérieurs, industriels et zones de livraison (20 à 30 ans, à partir de 35 euros pose incluse), mais il peut endommager les pare-chocs.
      </p>

      <h3>Les butées de parking sont-elles obligatoires ?</h3>
      <p>
        Non. Aucune réglementation n&apos;impose la pose de butées dans un parking privé. Elles sont cependant fortement recommandées pour protéger les structures, les véhicules et les piétons. En copropriété, la pose est décidée en AG.
      </p>

      <h3>Quelle butée choisir pour un parking souterrain ?</h3>
      <p>
        La butée en caoutchouc recyclé est le meilleur choix pour un parking souterrain : légère, absorbante, avec bandes réfléchissantes intégrées. Le béton est aussi adapté si le budget est serré, mais ajoutez des bandes réfléchissantes.
      </p>

      <h3>Peut-on coller une butée au lieu de la cheviller ?</h3>
      <p>
        Le collage seul n&apos;est pas recommandé pour les parkings à trafic régulier. Le collage structurel (résine époxy ou polyuréthane) peut fonctionner sur sol béton propre et sec, mais un chevillage de sécurité en complément est toujours préférable.
      </p>

      <h3>Combien de butées faut-il pour un parking de 50 places ?</h3>
      <p>
        Comptez 1 butée par place, moins les places PMR (qui ne doivent pas avoir de butées). Pour 50 places dont 3 PMR : 47 butées. Dans un parc d&apos;ERP neuf de 50 places, l&apos;arrêté du 20 avril 2017 impose au moins une place adaptée (2 %, arrondi à l&apos;unité supérieure). Budget indicatif en caoutchouc pose incluse : à partir de 2 500 euros.
      </p>

      <h3>Les butées gênent-elles le nettoyage du parking ?</h3>
      <p>
        Légèrement. Les butées chevillées sont fixes et obligent à nettoyer autour. Pour faciliter l&apos;entretien, les butées collées sont plus faciles à retirer temporairement. Prévoyez un passage de l&apos;autolaveuse de chaque côté de la butée.
      </p>

      <h2>Protéger son parking, une butée à la fois</h2>
      <p>
        La butée de parking est un accessoire simple, peu coûteux et très efficace. Elle protège les murs, les structures et les véhicules tout en organisant le stationnement. Le choix du matériau dépend du type de parking, du trafic et du budget.
      </p>
      <p>
        L&apos;erreur la plus courante : oublier les places PMR. Les butées ne doivent jamais être posées sur les places réservées aux personnes à mobilité réduite.
      </p>
      <p>
        <strong>Vous équipez votre parking en butées ou accessoires ?</strong>{' '}
        <Link href="/devis">Demandez un devis gratuit</Link> en 48h. Notre équipe vous conseille sur le type de butée adaptée et assure la pose complète,{' '}
        <Link href="/competences/tracage-retracage-parking">traçage des places</Link> inclus.
      </p>
    </>
  )
}
