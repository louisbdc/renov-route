import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'signalisation-parking-reglementation',
  title: 'Signalisation parking : panneaux obligatoires, normes et réglementation',
  metaTitle: 'Signalisation parking : panneaux obligatoires',
  metaDescription: "Panneaux obligatoires, marquage au sol, normes PMR : guide de la signalisation en parking privé. Réglementation, erreurs et conseils d'installation.",
  publishDate: '2026-03-04',
  updatedDate: '2026-08-06',
  category: 'securite-parking',
  readingTime: 10,
  excerpt: 'Panneaux STOP, limitation de vitesse, PMR, sens de circulation : tous les panneaux obligatoires en parking et les normes d\'installation.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Quelle signalisation est obligatoire dans un parking ?">
        <p>
          La <strong>signalisation parking</strong> suit l&apos;arrêté du 24 novembre 1967 et l&apos;IISR dès que le parking est ouvert à la circulation publique. Un parking strictement privé n&apos;a pas d&apos;obligation générale, mais la responsabilité civile de son propriétaire peut être engagée. Les places PMR exigent un marquage au sol et un panneau. Comptez à partir de 200 € par panneau posé.
        </p>
      </KeyAnswer>

      <p>
        Un parking sans signalisation, c&apos;est un parking où chaque croisement devient une négociation silencieuse entre conducteurs. Priorité à droite ? Sens unique ? Zone piétons ? Sans panneaux ni marquage, personne ne sait.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;un responsable technique d&apos;une résidence de 180 logements, qui a découvert ce problème après trois accrochages en deux mois dans le parking souterrain de la copropriété. Les résidents se plaignaient depuis des mois : aucun panneau de sens de circulation, pas de limitation de vitesse, pas de signalisation des places PMR. L&apos;assurance a refusé de couvrir le troisième sinistre, arguant d&apos;un &quot;défaut d&apos;aménagement manifeste&quot;. Co&ucirc;t de la mise en conformit&eacute; : plusieurs milliers d&apos;euros. Co&ucirc;t des trois sinistres non couverts : bien plus de 10 000 euros de r&eacute;parations.
      </p>
      <p>
        La signalisation de parking ne se résume pas à quelques panneaux posés au hasard. C&apos;est un système complet, panneaux verticaux et marquage au sol, encadré par des normes précises. Ce guide détaille les obligations, les types de panneaux, les règles d&apos;installation et les erreurs à éviter.
      </p>

      <h2>Quels textes réglementaires s&apos;appliquent à la signalisation de parking ?</h2>
      <p>
        La signalisation de parking est régie par plusieurs textes complémentaires.
      </p>

      <h3>L&apos;IISR (Instruction Interministérielle sur la Signalisation Routière)</h3>
      <p>
        L&apos;IISR est le texte de référence pour toute signalisation routière en France. Sa 7e partie traite spécifiquement du marquage au sol, et ses parties 1 à 6 couvrent la signalisation verticale. L&apos;IISR s&apos;applique aux voies ouvertes à la circulation publique, ce qui inclut les parkings commerciaux, de centres de santé et d&apos;ERP.
      </p>

      <h3>Le Code de la route</h3>
      <p>
        Le Code de la route définit les règles de circulation applicables dans les parkings ouverts au public. Les panneaux utilisés dans un parking doivent être conformes aux modèles officiels définis par l&apos;arrêté du 24 novembre 1967.
      </p>

      <h3>Les arrêtés d&apos;accessibilité des ERP</h3>
      <p>
        L&apos;<a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000034485459" target="_blank" rel="noopener noreferrer">arrêté du 20 avril 2017</a> (ERP neufs) et l&apos;<a href="https://www.legifrance.gouv.fr/loda/id/JORFTEXT000029893131" target="_blank" rel="noopener noreferrer">arrêté du 8 décembre 2014</a> (ERP existants) imposent de repérer chaque place PMR (Personne à Mobilité Réduite) par un marquage au sol et une signalisation verticale.
      </p>

      <h3>Cas des parkings privés</h3>
      <p>
        Un parking privé ouvert au public (centre commercial, hôtel, clinique) est soumis aux mêmes obligations qu&apos;un parking public. Un parking strictement privé (copropriété sans accès visiteurs, entreprise) n&apos;a pas d&apos;obligation légale de signalisation routière, mais la responsabilité civile du propriétaire reste engagée en cas d&apos;accident lié à un défaut de signalisation.
      </p>
      <p>
        <strong>Votre signalisation est-elle conforme ?</strong>{' '}
        <Link href="/competences/signalisation-verticale">Demandez un diagnostic gratuit</Link> par nos techniciens.
      </p>

      <h2>Les panneaux obligatoires en parking</h2>
      <p>
        Tous les parkings ouverts à la circulation publique doivent comporter certains panneaux. Voici les panneaux les plus courants et leurs conditions d&apos;usage.
      </p>

      <h3>Panneau STOP (B2)</h3>
      <p>
        Obligatoire aux intersections de voies de circulation internes où le conducteur doit marquer un arrêt complet. En parking, le STOP est placé aux sorties de voies secondaires sur une voie principale, ou aux croisements à visibilité réduite.
      </p>

      <h3>Panneau cédez le passage (AB3a)</h3>
      <p>
        Utilisé aux intersections où la visibilité est suffisante mais où une priorité doit être établie. Plus adapté que le STOP dans les parkings à faible trafic.
      </p>

      <h3>Panneau limitation de vitesse (B14)</h3>
      <p>
        La vitesse en parking n&apos;est pas réglementée par le Code de la route (pas de limitation par défaut en parking privé). C&apos;est au gestionnaire de fixer la vitesse maximale autorisée. Les valeurs courantes : 10 km/h en parking souterrain, 15 km/h en parking extérieur, 30 km/h en voie d&apos;accès. Le panneau B14 matérialise cette limitation.
      </p>

      <h3>Panneau sens interdit (B1) et sens unique (B21)</h3>
      <p>
        Indispensables pour organiser la circulation dans un parking. Un parking sans sens de circulation défini génère des croisements dangereux, des embouteillages et de la frustration. Chaque voie de circulation doit indiquer clairement son sens.
      </p>

      <h3>Panneau passage piéton (C20a)</h3>
      <p>
        Obligatoire à chaque passage piéton. Le panneau doit être visible par les conducteurs qui approchent. Pour plus de détails, consultez notre{' '}
        <Link href="/guides/passage-pieton-parking-norme">guide des passages piétons en parking</Link>.
      </p>

      <h3>Panneau place PMR (panneau B6d + panonceau M6h)</h3>
      <p>
        Le panneau de stationnement réservé aux PMR est obligatoire dans les ERP. Il doit être visible depuis la voie de circulation. Le nombre de places PMR est réglementé : consultez notre{' '}
        <Link href="/guides/normes-pmr-parking">guide des normes PMR parking</Link> pour les détails.
      </p>

      <h3>Panneau sortie de parking</h3>
      <p>
        Un panneau de sortie clair évite les manoeuvres dangereuses et les conducteurs perdus qui remontent une voie en sens inverse. Les flèches directionnelles (M3) complètent utilement la signalisation de sortie.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;une directrice d&apos;hôtel, qui a fait refaire toute la signalisation de son parking de 80 places après un audit de conformité. Le parking n&apos;avait que deux panneaux : un STOP rouillé et un sens interdit à moitié caché par un buisson. L&apos;installateur a posé 14 panneaux au total (3 limitations de vitesse, 2 STOP, 4 sens uniques, 2 PMR, soit le minimum de 2 % qu&apos;impose l&apos;article 3 de l&apos;arrêté du 20 avril 2017 pour 80 places, 2 passages piétons, 1 sortie). Co&ucirc;t total : plusieurs milliers d&apos;euros, pose comprise. Depuis, plus un seul accrochage.
      </p>

      <h2>Le marquage au sol : complément indispensable</h2>
      <p>
        Les panneaux seuls ne suffisent pas. Le marquage au sol est le second pilier de la signalisation de parking.
      </p>

      <h3>Les flèches directionnelles</h3>
      <p>
        Les flèches au sol indiquent le sens de circulation. Elles doivent être peintes en blanc, avec une longueur minimale de 2 mètres pour être visibles à distance. En parking, une flèche tous les 30 à 50 mètres est recommandée.
      </p>

      <h3>Les lignes de délimitation des places</h3>
      <p>
        Chaque place de stationnement est délimitée par des lignes blanches (places standard) ou bleues (<Link href="/guides/place-bleu-parking-zone-bleue/">zone bleue</Link>). La largeur des lignes est de 5 à 7 centimètres. Les places PMR sont délimitées par des lignes bleues avec le pictogramme fauteuil roulant peint au sol. Retrouvez les règles de couleur dans notre{' '}
        <Link href="/guides/marquage-au-sol-signification-couleurs">guide du marquage au sol par couleur</Link>.
      </p>

      <h3>Les bandes d&apos;arrêt et lignes STOP</h3>
      <p>
        La ligne d&apos;arrêt au sol accompagne le panneau STOP. Elle est blanche, continue, d&apos;une largeur de 50 centimètres et perpendiculaire à la voie.
      </p>

      <h3>Les zébras et hachures</h3>
      <p>
        Les zones hachurées (zébras) en jaune ou blanc délimitent les zones où le stationnement est interdit : devant les accès pompiers, les sorties de secours, les zones de livraison, les passages piétons.
      </p>
      <p>
        Pour un{' '}
        <Link href="/competences/tracage-retracage-parking">marquage au sol conforme</Link>, faites appel à un professionnel qualifié.
      </p>

      <h2>Signalisation spécifique des parkings de copropriété</h2>
      <p>
        La <Link href="/guides/signalisation-parking-copropriete">signalisation en copropriété</Link> répond à des enjeux particuliers.
      </p>

      <h3>Obligations légales</h3>
      <p>
        Un parking de copropriété est généralement un espace privé non ouvert au public. Il n&apos;est donc pas soumis aux mêmes obligations qu&apos;un parking commercial. Toutefois, si le parking accueille des visiteurs réguliers (médecin, commerce en rez-de-chaussée), les règles d&apos;accessibilité PMR et de sécurité s&apos;appliquent.
      </p>

      <h3>Signalisation recommandée</h3>
      <p>
        Même sans obligation légale stricte, la signalisation d&apos;un parking de copropriété est fortement recommandée pour :
      </p>
      <ul>
        <li>Éviter les accrochages entre résidents</li>
        <li>Clarifier les sens de circulation</li>
        <li>Identifier les places attribuées (numérotation)</li>
        <li>Prévenir les litiges entre copropriétaires</li>
      </ul>

      <h3>Le vote en AG</h3>
      <p>
        L&apos;installation de signalisation dans un parking de copropriété doit être votée en assemblée générale. C&apos;est une décision qui relève de l&apos;article 24 de la loi du 10 juillet 1965 (majorité simple des copropriétaires présents ou représentés).
      </p>
      <p>
        Prenons l&apos;exemple d&apos;un président de conseil syndical d&apos;une copropriété de 95 lots, qui a fait voter un plan de signalisation complet pour le parking souterrain. Le devis présentait trois niveaux : signalisation minimale, standard et compl&egrave;te, avec des budgets croissants adapt&eacute;s &agrave; chaque niveau. L&apos;AG a voté le niveau standard : 6 panneaux de sens de circulation, 2 limitations de vitesse à 10 km/h, numérotation des places et 3 flèches directionnelles au sol. Les accrochages sont passés de 5 par an à zéro depuis l&apos;installation.
      </p>

      <h2>Parking privé vs parking public : quelles obligations ?</h2>
      <p>
        La distinction est fondamentale. Elle détermine le niveau d&apos;obligation en matière de marquage.
      </p>

      <h3>Parking public ou ouvert au public</h3>
      <p>
        Centre commercial, hôpital, hôtel, restaurant, supermarché, gare, mairie : tout parking accessible aux visiteurs et clients est considéré comme ouvert au public. Obligations de marquage :
      </p>
      <ul>
        <li>Places de stationnement délimitées par des lignes</li>
        <li>Places PMR conformes (<Link href="/guides/dimensions-nombre-places-pmr-parking/">nombre, dimensions</Link>, signalisation)</li>
        <li>Passages piétons marqués et signalisés</li>
        <li>Voies de circulation identifiées</li>
        <li>Zones interdites matérialisées (zébras, hachures)</li>
      </ul>

      <h3>Parking privé fermé</h3>
      <p>
        Parking de copropriété sans accès public, parking d&apos;entreprise réservé aux employés : aucune obligation légale de <Link href="/guides/marquage-au-sol-parking-prive/">marquage au sol</Link>. Mais la responsabilité civile du propriétaire est engagée en cas d&apos;accident. Un parking sans marquage ou un marquage défaillant constitue un &quot;défaut d&apos;aménagement&quot; qui peut être retenu contre le propriétaire.
      </p>

      <h3>Parking de copropriété avec accès visiteurs</h3>
      <p>
        Si le parking dessert un ERP (cabinet médical, commerce, garderie) et accueille son public, les règles d&apos;accessibilité PMR peuvent s&apos;appliquer. Faites vérifier la situation exacte.
      </p>
      <p>
        <strong>Un doute sur vos obligations ?</strong> Notre équipe réalise un{' '}
        <Link href="/competences/conseil-expertise">diagnostic gratuit de votre parking</Link>{' '}
        avec identification précise de vos obligations réglementaires.
      </p>

      <h2>Les spécifications techniques du marquage</h2>

      <h3>Couleurs autorisées</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Couleur</th>
              <th>Usage</th>
              <th>Référence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Blanc</td>
              <td>Places standard, passages piétons, flèches, lignes de rive</td>
              <td>Couleur principale</td>
            </tr>
            <tr>
              <td>Jaune</td>
              <td>Interdiction de stationnement, zébras, zones de livraison</td>
              <td>Zones réglementées</td>
            </tr>
            <tr>
              <td>Bleu</td>
              <td>Places PMR, zones bleues</td>
              <td>Stationnement réglementé</td>
            </tr>
            <tr>
              <td>Vert</td>
              <td>Places électriques (recommandé, non normalisé)</td>
              <td>Usage récent</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Aucune autre couleur n&apos;a de valeur réglementaire. Le rouge, l&apos;orange ou le noir ne sont pas des couleurs de marquage normalisées pour le stationnement.
      </p>

      <h3>Dimensions des lignes</h3>
      <ul>
        <li><strong>Lignes de délimitation de places</strong> : blanches, de largeur 2u selon l&apos;article 118-2 de la 7e partie de l&apos;IISR, soit 10 centimètres avec l&apos;unité courante u = 5 cm</li>
        <li><strong>Lignes de rive (bord de voie)</strong> : 10 à 15 centimètres</li>
        <li><strong>Bandes de passage piéton</strong> : 50 centimètres de large, espacées de 50 à 80 centimètres (article 118 de la 7e partie de l&apos;IISR)</li>
        <li><strong>Ligne STOP</strong> : continue, 50 centimètres de large (article 113-2 de la 7e partie de l&apos;IISR)</li>
        <li><strong><Link href="/guides/dimension-place-de-parking-normes/">Largeur d&apos;une place standard</Link></strong> : 2,30 mètres minimum (2,50 mètres recommandé)</li>
        <li><strong>Longueur d&apos;une place standard</strong> : 5 mètres minimum</li>
      </ul>

      <h3>Peintures conformes</h3>
      <p>
        Les peintures de marquage doivent être certifiées NF EN 1436 pour la rétroréflexion et l&apos;adhérence. Cette norme garantit la visibilité du marquage de nuit et par temps de pluie. Pour choisir la bonne peinture, consultez notre{' '}
        <Link href="/guides/peinture-marquage-sol-parking">guide des peintures de marquage</Link>.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;un gestionnaire de parking de centre commercial de 200 places, qui a commis l&apos;erreur d&apos;utiliser une peinture décorative au lieu d&apos;une peinture routière certifiée pour retracer son parking. Résultat : après 6 mois, le marquage était quasi invisible. Il a dû tout refaire avec une peinture thermoplastique certifiée NF EN 1436. Double coût, double perte de temps. La peinture certifiée, 30% plus chère à l&apos;achat, aurait duré 5 fois plus longtemps.
      </p>

      <h2>Conséquences du non-respect</h2>

      <h3>Responsabilité civile</h3>
      <p>
        En cas d&apos;accident dans un parking sans marquage ou avec un marquage défaillant, la responsabilité du propriétaire ou du gestionnaire peut être engagée. Le &quot;défaut d&apos;aménagement&quot; est un motif fréquent de condamnation. Les tribunaux retiennent régulièrement la responsabilité des gestionnaires qui n&apos;ont pas maintenu un marquage lisible et conforme.
      </p>

      <h3>Sanctions administratives</h3>
      <p>
        Pour les ERP, la commission d&apos;accessibilité peut ordonner une mise en conformité sous astreinte. L&apos;amende peut atteindre 45 000 euros, et 225 000 euros pour une personne morale. La fermeture administrative de l&apos;établissement est possible dans les cas les plus graves.
      </p>

      <h3>Conséquences assurantielles</h3>
      <p>
        Un assureur peut contester la prise en charge d&apos;un sinistre survenu dans un parking mal entretenu ou non conforme, selon les clauses du contrat.
      </p>

      <h2>Les 5 erreurs les plus fréquentes</h2>

      <h3>1. Panneaux non conformes</h3>
      <p>
        Utiliser des panneaux &quot;maison&quot; (imprimés, plastifiés, taille non standard) n&apos;a aucune valeur réglementaire. Les panneaux doivent être conformes aux modèles officiels (classe 1 ou 2 de rétroréflexion) et respecter les dimensions normalisées (700 mm de diamètre minimum pour les panneaux ronds en parking).
      </p>

      <h3>2. Hauteur d&apos;installation incorrecte</h3>
      <p>
        Un panneau trop bas sera masqué par les véhicules. Un panneau trop haut ne sera pas vu. Vérifiez la hauteur de pose selon le type de panneau et la circulation des piétons.
      </p>

      <h3>3. Signalisation contradictoire</h3>
      <p>
        Un sens interdit suivi d&apos;une flèche dans la même direction, un STOP sans ligne d&apos;arrêt au sol, un passage piéton sans panneau C20a. La cohérence entre signalisation verticale et marquage au sol est fondamentale.
      </p>

      <h3>4. Absence de signalisation PMR</h3>
      <p>
        L&apos;oubli le plus courant et le plus sanctionné. Les places PMR doivent être identifiées par un panneau vertical ET un marquage au sol (<Link href="/guides/logo-parking-pictogrammes/">pictogramme</Link> + lignes bleues). L&apos;absence de signalisation PMR expose le gestionnaire à une amende et à une mise en demeure.
      </p>

      <h3>5. Signalisation usée non remplacée</h3>
      <p>
        Un panneau décoloré, un marquage effacé : une signalisation illisible est aussi grave qu&apos;une signalisation absente. La rétroréflexion des panneaux doit être vérifiée régulièrement (classe 1 : 7 ans, classe 2 : 10 ans).
      </p>

      <h2>Entretien et durée de vie de la signalisation</h2>

      <h3>Panneaux verticaux</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Type de panneau</th>
              <th>Durée de vie</th>
              <th>Entretien</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Aluminium classe 1</td>
              <td>7-10 ans</td>
              <td>Nettoyage annuel, vérification rétroréflexion</td>
            </tr>
            <tr>
              <td>Aluminium classe 2</td>
              <td>10-15 ans</td>
              <td>Nettoyage annuel, vérification rétroréflexion</td>
            </tr>
            <tr>
              <td>Panneau sur poteau acier</td>
              <td>15-20 ans (support)</td>
              <td>Vérification corrosion, resserrage fixations</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Marquage au sol</h3>
      <p>
        Le marquage au sol est plus sensible à l&apos;usure que les panneaux. Comptez 1 à 2 ans pour la peinture acrylique en zone de fort trafic, 3 à 5 ans pour la peinture thermoplastique. L&apos;entretien du marquage est détaillé dans notre guide sur les{' '}
        <Link href="/guides/ralentisseur-parking-norme">ralentisseurs et équipements de parking</Link>.
      </p>

      <h3>Budget d&apos;entretien annuel</h3>
      <p>
        Pour un parking de 100 places, pr&eacute;voyez un budget annuel de signalisation &agrave; partir de 1 000 euros, couvrant le remplacement des panneaux abîmés et le retraçage partiel du marquage au sol. C&apos;est un investissement dérisoire comparé au coût d&apos;un accident ou d&apos;une mise en demeure pour non-conformité.
      </p>

      <h2>FAQ : signalisation de parking</h2>

      <h3>La signalisation est-elle obligatoire dans un parking privé ?</h3>
      <p>
        Pas d&apos;obligation légale pour un parking strictement privé (copropriété fermée, entreprise sans accès public). Mais la responsabilité civile du propriétaire est engagée en cas d&apos;accident lié à un défaut de signalisation. Pour un parking ouvert au public (ERP, commerce), la signalisation est obligatoire.
      </p>

      <h3>Quels panneaux sont obligatoires dans un parking de centre commercial ?</h3>
      <p>
        Au minimum : panneau STOP ou cédez le passage aux intersections, limitation de vitesse, signalisation des places PMR, panneau passage piéton, panneau de sortie. La signalisation doit couvrir la totalité des voies de circulation.
      </p>

      <h3>Combien coûte la signalisation d&apos;un parking ?</h3>
      <p>
        Comptez &agrave; partir de 200 euros par panneau (fourniture et pose), soit &agrave; partir de 3 000 euros pour un parking de 50 &agrave; 200 places. Le marquage au sol repr&eacute;sente un budget suppl&eacute;mentaire &agrave; partir de 2 500 euros selon la surface.
      </p>

      <h3>Qui peut installer la signalisation d&apos;un parking ?</h3>
      <p>
        L&apos;installation doit être réalisée par un professionnel qualifié pour garantir la conformité des panneaux (modèle, dimensions, rétroréflexion, hauteur). Demandez à l&apos;installateur de préciser par écrit les modèles et références posés.
      </p>

      <h3>Faut-il un permis pour installer des panneaux dans un parking privé ?</h3>
      <p>
        Non. L&apos;installation de signalisation dans un parking privé ne nécessite pas d&apos;autorisation administrative. En copropriété, une nouvelle signalisation se vote en AG. Un remplacement à l&apos;identique relève de l&apos;entretien courant.
      </p>

      <h2>Sécuriser votre parking, c&apos;est sécuriser vos usagers</h2>
      <p>
        La signalisation de parking est un investissement de sécurité et de conformité. Un parking bien signalisé réduit les accrochages, protège les piétons, respecte les obligations PMR et limite la responsabilité du gestionnaire.
      </p>
      <p>
        Un audit de votre signalisation prend moins d&apos;une heure et peut éviter des milliers d&apos;euros de sinistres.
      </p>
      <p>
        <strong>Vous souhaitez installer ou mettre à jour la signalisation de votre parking ?</strong>{' '}
        <Link href="/devis">Demandez un devis gratuit</Link> en 48h. Nos techniciens assurent la fourniture, la pose et la conformité de toute votre signalisation.
      </p>
    </>
  )
}
