import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'passage-pieton-parking-norme',
  title: 'Passage piéton parking : normes, largeur et cheminement piéton',
  metaTitle: 'Cheminement piéton parking : largeur, normes',
  metaDescription: 'Cheminement piéton en parking : largeur du passage piéton (2,50 à 4 m), bandes blanches de 50 cm, bandes podotactiles, signalisation. Dès 350 € par passage.',
  publishDate: '2026-03-04',
  updatedDate: '2026-12-13',
  category: 'securite-parking',
  readingTime: 10,
  excerpt: 'Dimensions, couleur, signalisation verticale, bandes podotactiles : toutes les normes du passage piéton en parking privé et public.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Quelles sont les normes d'un passage piéton de parking ?">
        <p>
          Selon l&apos;article 118 de la 7e partie de l&apos;IISR, un <strong>passage piéton</strong> se trace en bandes blanches de 50 cm de large, espacées de 50 à 80 cm, longues d&apos;au moins 2,50 m en ville. En parking, une largeur de 2,50 à 4 m est courante. Le jaune n&apos;a pas de valeur réglementaire. Comptez dès 350 € par passage.
        </p>
      </KeyAnswer>

      <p>
        Dans un parking, piétons et véhicules partagent le même espace. C&apos;est pourquoi le passage piéton mérite toute l&apos;attention du gestionnaire.
      </p>
      <p>
        Pourtant, sur le terrain, les passages piétons sont souvent le parent pauvre de l&apos;aménagement de parking. Des bandes effacées, des dimensions fantaisistes, une absence totale de signalisation verticale. Prenons l&apos;exemple d&apos;un centre commercial de 350 places audité après un accident piéton : le diagnostic est accablant : aucun des six passages piétons n&apos;était conforme. Largeur insuffisante, absence de bandes podotactiles, zéro panneau. Co&ucirc;t de la mise en conformit&eacute; : plusieurs milliers d&apos;euros. Co&ucirc;t de l&apos;accident (arr&ecirc;t de travail + indemnisation) : plusieurs dizaines de milliers d&apos;euros.
      </p>
      <p>
        Le passage piéton en parking est encadré par des normes précises, que le parking soit public ou privé. Ce guide vous donne toutes les règles : dimensions, couleur, signalisation, accessibilité PMR et erreurs à éviter.
      </p>

      <h2>Réglementation : quels textes s&apos;appliquent aux passages piétons de parking ?</h2>
      <p>
        Le marquage des passages piétons est régi par plusieurs textes, dont l&apos;application dépend du caractère public ou privé du parking.
      </p>

      <h3>Le Code de la route</h3>
      <p>
        Le passage piéton est matérialisé par des bandes blanches parallèles à l&apos;axe de la chaussée. L&apos;<a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037411323" target="_blank" rel="noopener noreferrer">article R. 415-11 du Code de la route</a> impose aux conducteurs de céder le passage, au besoin en s&apos;arrêtant, au piéton qui s&apos;engage régulièrement dans la traversée ou manifeste clairement son intention de le faire. Cette règle s&apos;applique sur toutes les voies ouvertes à la circulation publique, y compris les parkings commerciaux.
      </p>

      <h3>L&apos;IISR (7e partie)</h3>
      <p>
        L&apos;Instruction Interministérielle sur la Signalisation Routière précise les dimensions et les caractéristiques techniques du marquage. Selon son article 118, les bandes du passage piéton sont blanches, parallèles à l&apos;axe de la chaussée, larges de 50 centimètres et espacées de 50 à 80 centimètres, sur une longueur minimale de 2,50 mètres en ville.
      </p>

      <h3>La réglementation accessibilité</h3>
      <p>
        L&apos;<a href="https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000646680/" target="_blank" rel="noopener noreferrer">arrêté du 15 janvier 2007</a> relatif à l&apos;accessibilité de la voirie et des espaces publics impose des aménagements spécifiques aux passages piétons : bandes d&apos;éveil de vigilance podotactiles, abaissement de bordure, contraste visuel suffisant.
      </p>

      <h3>Et les parkings privés ?</h3>
      <p>
        Un parking privé ouvert au public (centre commercial, hôtel, clinique, copropriété avec accès visiteurs) est soumis aux mêmes obligations qu&apos;un parking public concernant l&apos;accessibilité PMR et la sécurité des piétons. Un parking strictement privé (réservé aux résidents ou employés) n&apos;a pas d&apos;obligation légale de marquage, mais la responsabilité civile du propriétaire est engagée en cas d&apos;accident.
      </p>
      <p>
        <strong>Votre parking est-il conforme ?</strong>{' '}
        <Link href="/competences/tracage-retracage-parking">Demandez un diagnostic gratuit</Link> par notre équipe technique.
      </p>

      <h2>Dimensions d&apos;un passage piéton : les cotes officielles</h2>
      <p>
        Les dimensions d&apos;un passage piéton sont fixées par l&apos;article 118 de la 7e partie de l&apos;Instruction interministérielle sur la signalisation routière (IISR). En parking, elles s&apos;appliquent telles quelles sur les voies ouvertes à la circulation publique et servent de référence ailleurs.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Élément</th>
              <th>Dimension réglementaire (IISR, art. 118)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Largeur de chaque bande</td><td>0,50 m</td></tr>
            <tr><td>Espacement entre deux bandes</td><td>0,50 à 0,80 m</td></tr>
            <tr><td>Longueur des bandes (largeur du passage)</td><td>2,50 m minimum en ville ; 4 à 6 m en rase campagne ou dans les traverses de petites agglomérations</td></tr>
            <tr><td>Interruption du marquage axial</td><td>0,50 m de part et d&apos;autre du passage</td></tr>
            <tr><td>Passage sur ralentisseur trapézoïdal</td><td>Bandes prolongées de 0,50 m de part et d&apos;autre du plateau</td></tr>
            <tr><td>Couleur</td><td>Blanc</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Largeur des bandes</h3>
      <ul>
        <li><strong>Largeur de chaque bande</strong> : 50 cm (standard IISR)</li>
        <li><strong>Espace entre les bandes</strong> : 50 à 80 cm selon l&apos;article 118 de la 7e partie de l&apos;IISR (50 cm, soit la largeur des bandes, est le choix le plus courant)</li>
        <li><strong>Nombre de bandes</strong> : fonction de la largeur roulable traversée, selon le même article 118 : 3 à 5 bandes pour une chaussée de 4 à 6 m, 5 à 7 bandes pour 6 à 8 m, 6 à 9 bandes pour 8 à 10 m, 8 à 11 bandes pour 10 à 12 m et 9 à 13 bandes pour 12 à 14 m</li>
      </ul>
      <p>
        L&apos;article 118 de la 7e partie de l&apos;IISR fixe la longueur des bandes, c&apos;est-à-dire la largeur du passage sur laquelle marchent les piétons, à 2,50 m au minimum en ville. En parking, où la vitesse est limitée à 15-30 km/h, une largeur totale de 2,50 à 4 mètres est courante et suffisante.
      </p>

      <h3>Longueur du passage</h3>
      <p>
        La longueur du passage piéton correspond à la largeur de la voie de circulation qu&apos;il traverse. En parking, cela représente généralement 5 à 7 mètres. Le passage doit couvrir toute la largeur de la chaussée pour ne laisser aucun espace non protégé.
      </p>

      <h3>Épaisseur du marquage</h3>
      <p>
        La peinture doit être appliquée en couche suffisante pour garantir la visibilité et la durabilité. Les peintures certifiées NF EN 1436 assurent une rétroréflexion nocturne grâce aux microbilles de verre intégrées. L&apos;épaisseur recommandée est de 1,5 à 3 mm selon le type de peinture (acrylique ou thermoplastique).
      </p>

      <h3>Couleur</h3>
      <p>
        Les passages piétons sont <strong>toujours blancs</strong> en France. Pas de jaune, pas de couleur personnalisée. Le blanc est la seule couleur réglementaire pour le marquage des passages piétons, que ce soit en voirie ou en parking. Pour comprendre le code couleur complet, consultez notre{' '}
        <Link href="/guides/marquage-au-sol-signification-couleurs">guide des couleurs de marquage au sol</Link>.
      </p>

      <h2>Réglementation du passage piéton en agglomération</h2>
      <p>
        En agglomération, le passage piéton n&apos;est pas qu&apos;un marquage : le code de la route fixe des obligations aux piétons, aux conducteurs et aux gestionnaires de voirie. Ces règles valent aussi dans un parking ouvert à la circulation publique.
      </p>

      <h3>Ce que doivent les piétons et les conducteurs</h3>
      <ul>
        <li><strong>Piétons</strong> : selon l&apos;article R. 412-37 du code de la route, ils doivent emprunter un passage piéton lorsqu&apos;il en existe un à moins de 50 mètres.</li>
        <li><strong>Conducteurs</strong> : selon l&apos;article R. 415-11, ils doivent céder le passage, au besoin en s&apos;arrêtant, au piéton qui s&apos;engage ou manifeste clairement l&apos;intention de traverser. L&apos;infraction coûte 6 points sur le permis.</li>
        <li><strong>Arrêt et stationnement</strong> : l&apos;article R. 417-11 qualifie de très gênant l&apos;arrêt ou le stationnement sur le passage lui-même, ainsi que celui d&apos;un véhicule motorisé sur cinq mètres en amont du passage, dans le sens de la circulation, hors emplacements matérialisés. C&apos;est une contravention de 4e classe.</li>
      </ul>

      <h3>Dégagement de 5 mètres en amont : l&apos;obligation de la loi LOM</h3>
      <p>
        L&apos;article L. 118-5-1 du code de la voirie routière, créé par l&apos;article 52 de la loi n° 2019-1428 du 24 décembre 2019 (loi d&apos;orientation des mobilités), interdit d&apos;aménager un emplacement de stationnement sur la chaussée dans les cinq mètres en amont d&apos;un passage piéton. Seuls les emplacements réservés aux vélos, aux vélos à assistance électrique et aux engins de déplacement personnel y sont admis.
      </p>
      <p>
        Le même article impose de mettre les passages existants en conformité au plus tard le 31 décembre 2026, ou plus tôt lors de travaux d&apos;aménagement, de réhabilitation ou de réfection de la chaussée. Concrètement, la place située juste avant le passage doit être supprimée, neutralisée par des hachures ou transformée en stationnement vélo.
      </p>

      <h3>La ligne d&apos;effet du passage piéton</h3>
      <p>
        L&apos;article 117-4 de la 7e partie de l&apos;IISR autorise une ligne d&apos;effet des passages pour piétons, tracée entre 2 et 5 mètres en amont du passage : une ligne discontinue blanche de 0,15 m de large, qui indique aux conducteurs où s&apos;arrêter pour bien voir les piétons et être vus d&apos;eux.
      </p>

      <h2>Types de passages piétons pour parking</h2>
      <p>
        Selon la configuration du parking, plusieurs types de passages piétons peuvent être envisagés.
      </p>

      <h3>Le passage piéton classique (bandes parallèles)</h3>
      <p>
        Le plus courant. Des bandes blanches parallèles à l&apos;axe de la chaussée, perpendiculaires au trottoir ou au cheminement piéton. C&apos;est le standard recommandé pour la majorité des parkings.
      </p>

      <h3>Le passage piéton surélevé</h3>
      <p>
        Le passage piéton est intégré à un plateau surélevé de 10 centimètres, ce qui force les véhicules à ralentir. Cette solution combine deux fonctions : traversée protégée et ralentissement. C&apos;est la solution la plus sûre pour les zones à fort trafic piéton.
      </p>
      <p>
        Pour en savoir plus sur les plateaux surélevés, consultez notre{' '}
        <Link href="/guides/ralentisseur-parking-norme">guide des ralentisseurs de parking</Link>.
      </p>

      <h3>Le passage piéton en résine colorée</h3>
      <p>
        Le marquage classique est complété par un revêtement en résine colorée (souvent rouge ou ocre) appliqué sur toute la surface du passage. Ce traitement améliore la visibilité et le contraste, et offre un effet antidérapant. Plus coûteux qu&apos;un marquage simple, il est recommandé pour les zones à risque élevé.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;une responsable sécurité de zone commerciale, qui a fait installer des passages piétons surélevés en résine rouge aux deux entrées principales de son parking. Le trafic piéton y est intense (2 000 piétons/jour entre les magasins et le parking). Depuis l&apos;installation, aucun incident piéton n&apos;a été signalé en deux ans. Les véhicules ralentissent systématiquement grâce à l&apos;effet combiné du plateau et du contraste visuel.
      </p>

      <h2>Signalisation complémentaire</h2>
      <p>
        Un passage piéton ne se résume pas à des bandes au sol. La signalisation complémentaire est indispensable.
      </p>

      <h3>Panneaux de signalisation verticale</h3>
      <p>
        Selon l&apos;article 118 de la 7e partie de l&apos;IISR, le passage piéton est marqué au sol et, éventuellement, signalé par un panneau. Le panneau C20a (passage piéton), placé à droite de la chaussée, est recommandé lorsque le passage est peu visible. Dans un parking, un panneau de chaque côté de la voie est recommandé pour les voies à double sens. Les autres pictogrammes, dont le symbole parking, sont détaillés dans notre guide du{' '}
        <Link href="/guides/logo-parking-pictogrammes/">logo parking et des pictogrammes</Link>.
      </p>
      <p>
        Pour la{' '}
        <Link href="/competences/signalisation-verticale">pose de panneaux de signalisation</Link>{' '}
        conformes, faites appel à un professionnel qualifié.
      </p>

      <h3>Bandes d&apos;éveil de vigilance (BEV)</h3>
      <p>
        Les bandes podotactiles sont obligatoires aux abords des passages piétons dans les parkings ouverts au public. Ces dalles à reliefs (plots en demi-sphère) alertent les personnes malvoyantes de la proximité d&apos;une zone de danger. Elles doivent être posées à 50 centimètres du bord de la chaussée, sur une largeur de 40 centimètres minimum, et contraster visuellement avec le sol environnant.
      </p>

      <h3>Abaissement de bordure</h3>
      <p>
        Si le passage piéton débouche sur un trottoir, la bordure doit être abaissée à zéro (pas de ressaut supérieur à 2 centimètres) pour permettre le passage des fauteuils roulants, poussettes et chariots. C&apos;est une exigence de la réglementation PMR. Consultez notre{' '}
        <Link href="/guides/normes-pmr-parking">guide des normes PMR parking</Link> pour les détails.
      </p>

      <h3>Éclairage</h3>
      <p>
        En parking extérieur ou couvert avec éclairage artificiel, les passages piétons doivent être correctement éclairés. Un éclairage spécifique en surplomb du passage améliore la visibilité nocturne et aide les conducteurs à repérer les piétons.
      </p>

      <h2>Où placer les passages piétons dans un parking ?</h2>
      <p>
        L&apos;emplacement des passages piétons n&apos;est pas aléatoire. Il répond à des logiques de flux et de sécurité.
      </p>

      <h3>Emplacements prioritaires</h3>
      <ul>
        <li><strong>Entrées et sorties du parking</strong> : là où les piétons croisent les véhicules qui entrent ou sortent</li>
        <li><strong>Devant les entrées de bâtiment</strong> : accès aux magasins, hall d&apos;immeuble, réception d&apos;hôtel</li>
        <li><strong>Entre les îlots de stationnement</strong> : quand les piétons doivent traverser une voie de circulation pour rejoindre leur véhicule</li>
        <li><strong>À proximité des places PMR</strong> : le cheminement entre les places PMR et l&apos;entrée du bâtiment doit être sécurisé et continu</li>
      </ul>

      <h3>Nombre de passages piétons</h3>
      <p>
        Il n&apos;existe pas de ratio réglementaire (nombre de passages par nombre de places). La règle de bon sens : un passage piéton chaque fois qu&apos;un flux piéton régulier croise une voie de circulation véhicule. En pratique, comptez 1 passage piéton pour 50 à 80 places de parking.
      </p>
      <p>
        Autre exemple : un syndic de copropriété de 200 logements a fait tracer quatre passages piétons dans le parking souterrain de la résidence après qu&apos;un résident âgé a été frôlé par un véhicule. Les passages ont été placés aux quatre points de croisement entre les voies de circulation et les accès aux ascenseurs. Co&ucirc;t total : quelques milliers d&apos;euros pour les quatre passages (marquage + panneaux + bandes podotactiles).
      </p>

      <h2>Les 5 erreurs les plus fréquentes</h2>

      <h3>1. Bandes trop étroites ou trop espacées</h3>
      <p>
        Des bandes de 30 centimètres au lieu de 50 ne sont pas conformes à l&apos;IISR. De même, un espacement irrégulier nuit à la lisibilité. Utilisez un gabarit calibré pour garantir les dimensions.
      </p>

      <h3>2. Passage piéton effacé non retracé</h3>
      <p>
        Un passage piéton usé ou effacé ne protège plus personne. Pire, il peut donner un faux sentiment de sécurité aux piétons qui pensent être dans une zone protégée. Retracez les passages dès que la visibilité descend en dessous de 50%.
      </p>

      <h3>3. Absence de bandes podotactiles</h3>
      <p>
        L&apos;oubli le plus fréquent en parking. Les bandes d&apos;éveil de vigilance sont obligatoires dans les ERP. Leur absence expose le gestionnaire à une mise en demeure de la commission d&apos;accessibilité.
      </p>

      <h3>4. Passage piéton sans panneau</h3>
      <p>
        Les bandes au sol seules ne suffisent pas. Le panneau C20a est recommandé pour signaler le passage aux conducteurs, surtout lorsque la visibilité est réduite.
      </p>

      <h3>5. Passage piéton mal placé</h3>
      <p>
        Un passage piéton en plein milieu d&apos;un virage ou dans un angle mort n&apos;est pas visible. Il doit être placé en ligne droite, avec une visibilité dégagée d&apos;au moins 15 mètres pour les conducteurs.
      </p>

      <h2>Entretien et fréquence de retraçage</h2>
      <p>
        Le passage piéton est la zone de marquage la plus sollicitée d&apos;un parking. Les véhicules y passent et freinent régulièrement, ce qui accélère l&apos;usure.
      </p>

      <h3>Fréquence de retraçage recommandée</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Type de peinture</th>
              <th>Durée de vie estimée</th>
              <th>Retraçage recommandé</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Peinture acrylique</td>
              <td>1-2 ans (fort trafic)</td>
              <td>Annuel</td>
            </tr>
            <tr>
              <td>Peinture thermoplastique</td>
              <td>3-5 ans</td>
              <td>Tous les 3 ans</td>
            </tr>
            <tr>
              <td>Résine colorée</td>
              <td>5-8 ans</td>
              <td>Tous les 5 ans</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Pour les parkings à fort trafic (centres commerciaux, hôpitaux), la peinture thermoplastique ou la résine sont recommandées malgré un coût initial plus élevé. Le{' '}
        <Link href="/guides/peinture-marquage-sol-parking">guide du choix de peinture</Link>{' '}
        détaille les avantages de chaque type.
      </p>

      <h3>Signes d&apos;usure à surveiller</h3>
      <ul>
        <li>Bandes à peine visibles ou partiellement effacées</li>
        <li>Perte de rétroréflexion nocturne (bandes invisibles la nuit)</li>
        <li>Écaillage ou décollement de la peinture</li>
        <li>Bandes podotactiles descellées ou cassées</li>
      </ul>

      <h2>FAQ : passage piéton parking</h2>

      <h3>Le passage piéton est-il obligatoire dans un parking privé ?</h3>
      <p>
        Pas d&apos;obligation légale dans un parking strictement privé. Mais pour un parking ouvert au public (commerce, ERP), l&apos;accessibilité PMR impose des cheminements sécurisés incluant des passages piétons. La responsabilité civile du propriétaire est engagée en cas d&apos;accident piéton, avec ou sans obligation légale.
      </p>

      <h3>Quelle est la largeur réglementaire d&apos;un passage piéton ?</h3>
      <p>
        Selon l&apos;article 118 de la 7e partie de l&apos;IISR, les bandes mesurent 50 centimètres de large, espacées de 50 à 80 centimètres, et leur longueur, qui donne la largeur du passage, atteint au moins 2,50 mètres en ville. En parking, une largeur de 2,50 à 4 mètres est courante.
      </p>

      <h3>Peut-on utiliser du jaune pour un passage piéton en parking ?</h3>
      <p>
        Non. Le passage piéton est toujours blanc en France. Le jaune est réservé aux interdictions de stationner et aux zébras. Utiliser du jaune pour un passage piéton n&apos;a aucune valeur réglementaire.
      </p>

      <h3>Les bandes podotactiles sont-elles obligatoires ?</h3>
      <p>
        Oui, dans les parkings d&apos;ERP (centres commerciaux, cliniques, hôtels), aux traversées du cheminement accessible. Les bandes d&apos;éveil de vigilance doivent être placées à 50 centimètres du bord de la chaussée, sur toute la largeur du passage.
      </p>

      <h3>Combien coûte le marquage d&apos;un passage piéton ?</h3>
      <p>
        Comptez &agrave; partir de 350 euros par passage pi&eacute;ton en peinture acrylique (marquage + panneau). En thermoplastique ou r&eacute;sine, le co&ucirc;t monte &agrave; partir de 800 euros. L&apos;ajout de bandes podotactiles repr&eacute;sente &agrave; partir de 200 euros suppl&eacute;mentaires par passage.
      </p>

      <h3>Peut-on stationner à moins de 5 mètres d&apos;un passage piéton ?</h3>
      <p>
        Non pour un véhicule motorisé. L&apos;article R. 417-11 du code de la route qualifie de très gênant le stationnement sur cinq mètres en amont d&apos;un passage piéton, hors emplacements matérialisés : c&apos;est une contravention de 4e classe. L&apos;article L. 118-5-1 du code de la voirie routière, issu de la loi LOM de 2019, interdit d&apos;y aménager des places, sauf pour les vélos et engins de déplacement personnel, avec une mise en conformité exigée au plus tard le 31 décembre 2026.
      </p>

      <h2>Protéger les piétons, protéger votre responsabilité</h2>
      <p>
        Le passage piéton est l&apos;élément de sécurité le plus critique d&apos;un parking. Son marquage, sa signalisation et son accessibilité sont encadrés par des normes claires. Un passage piéton conforme, c&apos;est des bandes blanches de 50 centimètres, un panneau C20a recommandé, des bandes podotactiles dans les ERP et un entretien régulier.
      </p>
      <p>
        Ne laissez pas un marquage effacé ou une signalisation absente mettre en danger vos usagers et engager votre responsabilité.
      </p>
      <p>
        <strong>Vous souhaitez tracer ou retracer les passages piétons de votre parking ?</strong>{' '}
        <Link href="/devis">Demandez un devis gratuit</Link> en 48h. Nous assurons un marquage conforme, signalisation et accessibilité PMR comprises.
      </p>
    </>
  )
}
