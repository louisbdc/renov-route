import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

const IISR_1RE_PARTIE_URL = 'https://equipementsdelaroute.cerema.fr/IMG/pdf/iisr_1epartie_vc_20250904.pdf'
const ARRETE_AVRIL_2025_URL = 'https://www.banquedesterritoires.fr/signalisation-routiere-trois-panneaux-pour-rappeler-le-principe-du-corridor-de-securite'
const ARRETE_SEPTEMBRE_2025_URL = 'https://www.banquedesterritoires.fr/signalisation-routiere-deux-nouveaux-arretes-publies'

export const meta: Guide = {
  slug: 'signalisation-routiere-panneaux-regles',
  title: 'Signalisation routière : panneaux, signification, marquage et règles de l’IISR',
  metaTitle: 'Signalisation routière : panneaux et règles',
  metaDescription: 'Signalisation routière : familles de panneaux (A, AB, B, C, D, K), formes, couleurs, tailles de l’IISR, marquage, feux et qui doit les installer.',
  publishDate: '2026-12-13',
  updatedDate: '2026-12-13',
  category: 'securite-parking',
  readingTime: 13,
  excerpt: 'Les familles de signalisation routière, la signification des panneaux selon leur forme et leur couleur, les 9 parties de l’IISR, les gammes de tailles, l’implantation et les responsabilités.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Qu'est-ce que la signalisation routière ?">
        <p>
          La <strong>signalisation routière</strong> regroupe les panneaux, les feux, le marquage au sol et les balises qui informent et règlent la circulation. En France, elle est fixée par l&apos;arrêté du 24 novembre 1967 et détaillée par l&apos;Instruction interministérielle sur la signalisation routière (IISR), en 9 parties. Elle s&apos;applique à toute voie ouverte à la circulation publique, y compris un parking privé accessible au public.
        </p>
      </KeyAnswer>

      <p>
        Un triangle rouge annonce un danger, un disque rouge interdit, un disque bleu oblige, un rectangle informe : la <strong>signalisation routière</strong> repose sur un code visuel que tout conducteur apprend, mais dont les règles d&apos;emploi, de taille et d&apos;implantation restent mal connues des gestionnaires de voirie et de parking. Ce guide explique ce code et les textes qui l&apos;encadrent.
      </p>
      <p>
        Nous posons des panneaux et traçons du marquage depuis 2016, depuis Tassin-la-Demi-Lune près de Lyon, sur des voiries et des parkings privés ouverts au public. Les chiffres réglementaires de cette page viennent de la version consolidée de l&apos;IISR publiée par le Cerema, à jour de l&apos;arrêté du 4 septembre 2025.
      </p>

      <h2>Les familles de signalisation routière</h2>
      <p>
        L&apos;article 3 de la 1re partie de l&apos;IISR distingue la signalisation selon le dispositif utilisé : panneaux, feux, marquage des chaussées, balisage, bornage et dispositifs de fermeture comme les barrières. Il la classe aussi selon sa fonction : permanente pour les conditions courantes, temporaire pour les chantiers et les dangers fortuits, dynamique pour les messages variables.
      </p>

      <h3>Signalisation verticale : les panneaux</h3>
      <p>
        La signalisation verticale désigne les panneaux et panonceaux posés sur un support, un portique ou une façade. L&apos;article 3-1 de la 1re partie de l&apos;IISR les répartit en types désignés par une lettre : A pour le danger, AB pour les intersections, B pour les prescriptions, C et CE pour les indications et les services, D pour la direction, E et EB pour l&apos;identification de voirie et l&apos;agglomération, K pour la signalisation temporaire.
      </p>

      <h3>Signalisation horizontale : le marquage au sol</h3>
      <p>
        La signalisation horizontale regroupe les lignes, flèches, passages piétons et pictogrammes peints ou collés sur la chaussée, désignés comme marques de type T dans la 7e partie de l&apos;IISR. Le blanc est la couleur du marquage permanent, le jaune celle du marquage temporaire de chantier et de certaines interdictions d&apos;arrêt. Le détail des lignes est expliqué dans notre guide du <Link href="/guides/code-de-la-route-marquage-au-sol/">marquage au sol et du code de la route</Link>.
      </p>
      <p>
        Les produits de marquage eux-mêmes répondent à la norme NF EN 1436, qui fixe leur visibilité de jour et de nuit et leur adhérence. La signification de chaque couleur au sol, y compris sur les sites privés, est détaillée dans notre page sur le <Link href="/guides/marquage-au-sol-signification-couleurs/">marquage au sol et ses couleurs</Link>. Chez nous, le marquage de parking démarre à 2,50 € le mètre linéaire.
      </p>

      <h3>Signalisation lumineuse : les feux</h3>
      <p>
        Les feux sont des signaux de type R selon l&apos;article 3-1 de la 1re partie de l&apos;IISR : feux de circulation tricolores, réglés par la 6e partie, feux d&apos;alerte et feux d&apos;affectation de voies, traités dans la 9e partie consacrée à la signalisation dynamique. La signalisation dynamique comprend aussi les panneaux à messages variables, de type X.
      </p>

      <h3>Signalisation temporaire</h3>
      <p>
        La signalisation temporaire, de types AK, K, KC et KD, signale un chantier, un obstacle ou une déviation et relève de la 8e partie de l&apos;IISR. Ses panneaux se reconnaissent à leur fond jaune. Selon l&apos;article 4 de la 1re partie, les panneaux permanents qui la contredisent doivent être masqués pendant les travaux. Le marquage jaune de chantier est détaillé dans notre guide du <Link href="/guides/marquage-au-sol-travaux-chantier/">marquage au sol de travaux</Link>.
      </p>
      <p>
        La comparaison complète entre marquage et panneaux, avec leurs normes, leur durée de vie et leurs prix, fait l&apos;objet d&apos;un guide à part : <Link href="/guides/signalisation-horizontale-et-verticale/">signalisation horizontale et verticale</Link>. Ici, on se concentre sur la signification des panneaux et sur les règles qui s&apos;imposent à ceux qui les posent.
      </p>

      <h2>Panneaux de signalisation routière et leur signification</h2>
      <p>
        Selon l&apos;article 5-1 de la 1re partie de l&apos;IISR, la forme d&apos;un panneau indique sa catégorie avant même qu&apos;on lise son symbole : triangle pointe en haut pour le danger, triangle pointe en bas, carré sur pointe ou octogone pour les intersections, disque pour les prescriptions, rectangle pour les autres. Le tableau récapitule les catégories, leur partie de l&apos;IISR et quelques exemples.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Catégorie</th>
              <th>Forme et couleur</th>
              <th>Partie de l&apos;IISR</th>
              <th>Exemples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>A</td><td>Danger</td><td>Triangle pointe en haut, bord rouge, fond blanc</td><td>2e partie</td><td>Virage, chaussée glissante, passage piéton</td></tr>
            <tr><td>AB</td><td>Intersection et priorité</td><td>Triangle pointe en bas, octogone rouge, carré sur pointe jaune</td><td>3e partie</td><td>Cédez-le-passage, stop, route prioritaire</td></tr>
            <tr><td>B</td><td>Prescription</td><td>Disque à bord rouge (interdiction) ou fond bleu (obligation)</td><td>4e partie</td><td>Sens interdit, vitesse limitée, stationnement interdit</td></tr>
            <tr><td>C</td><td>Indication</td><td>Rectangle, le plus souvent bleu</td><td>5e partie</td><td>Parking, sens unique, impasse</td></tr>
            <tr><td>CE</td><td>Services</td><td>Rectangle bleu à cartouche blanc</td><td>5e partie</td><td>Station-service, téléphone, restaurant</td></tr>
            <tr><td>D</td><td>Direction et repérage</td><td>Rectangle ou flèche, blanc, vert ou bleu</td><td>5e partie</td><td>Présignalisation, direction, confirmation</td></tr>
            <tr><td>E, EB</td><td>Identification de voirie, agglomération</td><td>Rectangle</td><td>5e partie</td><td>Numéro de route, entrée et sortie d&apos;agglomération</td></tr>
            <tr><td>AK, K</td><td>Temporaire</td><td>Fond jaune</td><td>8e partie</td><td>Travaux, déviation, chaussée rétrécie</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Danger (A) et intersections (AB)</h3>
      <p>
        Les panneaux de danger, de type A, sont triangulaires, pointe vers le haut, et annoncent un risque : virage, descente dangereuse, passage d&apos;animaux. L&apos;article 15 de la 1re partie de l&apos;IISR précise que les services de voirie les placent sans arrêté de l&apos;autorité compétente. Les panneaux AB règlent la priorité : le triangle pointe en bas impose de céder le passage, l&apos;octogone rouge impose l&apos;arrêt, le carré sur pointe signale une route prioritaire.
      </p>

      <h3>Prescription (B) : interdiction et obligation</h3>
      <p>
        Les panneaux de prescription, de type B, sont des disques selon l&apos;article 5-1 de la 1re partie de l&apos;IISR, sauf les panneaux de prescription zonale, carrés ou rectangulaires, comme une zone 30 ou une zone de stationnement à durée limitée. Un bord rouge interdit, un fond bleu oblige, une barre oblique marque la fin de la prescription. Pour un parking, notre guide du <Link href="/guides/panneau-limitation-vitesse-parking/">panneau de limitation de vitesse</Link> détaille le B14.
      </p>
      <p>
        Contrairement aux panneaux de danger, un panneau de prescription ne peut être posé que si l&apos;autorité compétente a pris une décision réglementaire, en pratique un arrêté de circulation, selon l&apos;article 15 de la 1re partie de l&apos;IISR. Un sens interdit ou une limitation de vitesse sans arrêté n&apos;a pas de base juridique, ce qui fragilise toute verbalisation.
      </p>

      <h3>Indication (C), services (CE) et direction (D)</h3>
      <p>
        Les panneaux rectangulaires donnent une information sans rien imposer : parking, sens unique, impasse, hôpital. En signalisation de direction, la couleur du fond indique le réseau : bleu pour les autoroutes, vert pour les itinéraires principaux, blanc pour les destinations locales, comme le prévoit la 5e partie de l&apos;IISR. Les panneaux CE signalent les services, avec un pictogramme dans un cartouche blanc sur fond bleu.
      </p>

      <h3>Couleurs autorisées</h3>
      <p>
        L&apos;article 5-2 de la 1re partie de l&apos;IISR limite les couleurs des panneaux permanents et temporaires au noir, bleu, vert, jaune, jaune vif, rouge, gris, blanc, marron, cyan et orange. Toutes doivent être rétroréfléchissantes, sauf le noir et le gris, pour rester lisibles de nuit dans les phares. Le marron sert à la signalisation d&apos;intérêt culturel et touristique, de type H.
      </p>

      <h2>Nouveaux panneaux de signalisation routière</h2>
      <p>
        L&apos;IISR évolue plusieurs fois par an. L&apos;<a href={ARRETE_AVRIL_2025_URL} target="_blank" rel="noopener noreferrer">arrêté du 4 avril 2025</a>, publié au Journal officiel le 9 avril 2025, a créé trois panneaux SR53a, SR53b et SR53c qui rappellent la règle du corridor de sécurité de l&apos;article R. 412-11-1 du code de la route, sur autoroute et route à chaussées séparées. Ils sont indissociables et espacés de 300 m.
      </p>
      <p>
        L&apos;<a href={ARRETE_SEPTEMBRE_2025_URL} target="_blank" rel="noopener noreferrer">arrêté du 4 septembre 2025</a>, publié le 7 septembre 2025, a ajouté un panneau d&apos;information facultatif contre l&apos;arrêt sur un passage à niveau, une signalisation obligatoire du péage en flux libre et la possibilité d&apos;intégrer des signaux dynamiques aux panneaux de direction. Il a aussi complété la signalisation des villages étapes sur routes bidirectionnelles.
      </p>

      <h2>L&apos;instruction interministérielle sur la signalisation routière</h2>
      <p>
        L&apos;<strong>instruction interministérielle sur la signalisation routière</strong> (IISR) date du 22 octobre 1963. Elle a été approuvée par l&apos;arrêté du 7 juin 1977 et complète l&apos;arrêté du 24 novembre 1967 relatif à la signalisation des routes et autoroutes, auquel renvoie l&apos;article R. 411-25 du code de la route. Elle fixe la nature des signaux et leurs règles d&apos;implantation.
      </p>
      <p>
        Le Cerema publie sa <a href={IISR_1RE_PARTIE_URL} target="_blank" rel="noopener noreferrer">version consolidée</a>, à valeur documentaire : seuls les arrêtés parus au Journal officiel font foi. Selon son préambule, l&apos;IISR s&apos;applique à toutes les routes ouvertes à la circulation publique, quelle que soit l&apos;autorité qui les gère : État, département, commune ou gestionnaire privé.
      </p>

      <h3>Les 9 parties de l&apos;IISR</h3>
      <ol>
        <li><strong>1re partie, généralités</strong> : catégories, formes, couleurs, dimensions, supports, implantation, hauteur, balises et entretien.</li>
        <li><strong>2e partie</strong> : signalisation de danger, panneaux de type A.</li>
        <li><strong>3e partie</strong> : intersections et régimes de priorité, panneaux de type AB.</li>
        <li><strong>4e partie</strong> : signalisation de prescription, panneaux de type B.</li>
        <li><strong>5e partie</strong> : signalisation d&apos;indication, des services et de repérage (C, CE, D, E, EB, H, SR).</li>
        <li><strong>6e partie</strong> : feux de circulation permanents.</li>
        <li><strong>7e partie</strong> : marques sur chaussées, c&apos;est-à-dire le marquage au sol.</li>
        <li><strong>8e partie</strong> : signalisation temporaire, dont les chantiers.</li>
        <li><strong>9e partie</strong> : signalisation dynamique, panneaux à messages variables et feux d&apos;affectation de voies.</li>
      </ol>

      <h3>Qui applique l&apos;IISR ?</h3>
      <p>
        L&apos;IISR s&apos;impose, selon l&apos;article 2 de sa 1re partie, à tous ceux qui sont habilités à mettre en place la signalisation sur les voies ouvertes à la circulation publique : services de l&apos;État, départements, communes, concessionnaires d&apos;autoroutes et entreprises qui posent pour leur compte. Elle interdit aussi d&apos;utiliser des signaux non réglementaires, au nom du principe d&apos;uniformité énoncé dans son préambule.
      </p>

      <h2>Tailles des panneaux : les gammes de l&apos;IISR</h2>
      <p>
        L&apos;article 5-3 de la 1re partie de l&apos;IISR définit sept gammes de dimensions pour les panneaux de type A, AB, B, C et CE. Les gammes exceptionnelle et supérieure, de 1 500 et 1 200 mm, ne concernent que les panneaux carrés de présignalisation des aires annexes. Les cinq autres sont résumées ci-dessous, en millimètres.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Gamme</th>
              <th>Triangle (côté)</th>
              <th>Disque (diamètre)</th>
              <th>Octogone</th>
              <th>Carré (côté)</th>
              <th>Emploi</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Très grande</td><td>1 500</td><td>1 250</td><td>1 200</td><td>1 050</td><td>Autoroutes</td></tr>
            <tr><td>Grande</td><td>1 250</td><td>1 050</td><td>1 000</td><td>900</td><td>Vitesse élevée hors autoroute</td></tr>
            <tr><td>Normale</td><td>1 000</td><td>850</td><td>800</td><td>700</td><td>Règle générale</td></tr>
            <tr><td>Petite</td><td>700</td><td>650</td><td>600</td><td>500</td><td>Implantation difficile, trottoir étroit</td></tr>
            <tr><td>Miniature</td><td>500</td><td>450</td><td>400</td><td>350</td><td>Exceptionnel, agglomération et tunnel</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Selon l&apos;article 5-3 de la 1re partie de l&apos;IISR, on utilise en règle générale la gamme normale, la très grande gamme sur autoroute et la grande gamme quand la vitesse pratiquée l&apos;exige. La petite gamme sert quand la place manque, et la signalisation destinée aux cyclistes peut être de petite dimension, voire miniature en agglomération. Dans un parking, la petite gamme est la plus courante.
      </p>

      <h2>Implantation des panneaux</h2>
      <p>
        Selon l&apos;article 8 de la 1re partie de l&apos;IISR, un panneau se place en principe à droite de la chaussée, face à l&apos;usager à qui il s&apos;adresse, sur accotement, terre-plein, îlot ou au-dessus de la chaussée, mais jamais sur un îlot seulement peint. Le bord du panneau doit rester à au moins 0,70 m de la rive, et en rase campagne les supports se placent si possible à 2 m du bord.
      </p>
      <ul>
        <li><strong>Hauteur en rase campagne</strong> : 1 m sous le bord inférieur du panneau, selon l&apos;article 9 de la 1re partie de l&apos;IISR.</li>
        <li><strong>Hauteur en agglomération éclairée</strong> : jusqu&apos;à 2,30 m, pour ne pas être masqué par les véhicules ni gêner les piétons (article 9).</li>
        <li><strong>Orientation</strong> : face légèrement tournée vers l&apos;extérieur de la route, avec un angle hors de 88 à 92° pour éviter le reflet des phares (article 8).</li>
        <li><strong>Accessibilité</strong> : en ville, le support ne doit pas gêner le cheminement des piétons, conformément à la loi du 11 février 2005 (article 8).</li>
      </ul>
      <p>
        L&apos;article 4 de la 1re partie de l&apos;IISR ajoute un principe de lisibilité : un conducteur ne perçoit pas plus de deux symboles d&apos;un seul coup d&apos;œil. Mieux vaut donc deux supports échelonnés qu&apos;un mât surchargé, et retirer les panneaux devenus inutiles plutôt que d&apos;en ajouter.
      </p>

      <h2>Qui est responsable de la signalisation routière ?</h2>
      <p>
        Selon l&apos;article L. 411-6 du code de la route, seules les autorités chargées de la voirie peuvent placer des signaux de circulation en vue du public. Sur une route nationale, c&apos;est l&apos;État, sur une départementale le département, sur une voie communale la commune. Les prescriptions, comme un stop ou une limitation de vitesse, exigent en plus un arrêté de l&apos;autorité de police, le maire en agglomération.
      </p>
      <p>
        L&apos;entretien fait partie de cette responsabilité : l&apos;article 18 de la 1re partie de l&apos;IISR demande de nettoyer, restaurer ou remplacer les panneaux qui perdent leur couleur ou leur rétroréflexion, de redresser ceux qui sont renversés et de dégager la végétation qui les masque. Un panneau enlevé pour réparation doit être remplacé par un panneau provisoire.
      </p>

      <h3>Le cas des parkings privés</h3>
      <p>
        Un parking privé ouvert au public, comme celui d&apos;un supermarché, d&apos;une clinique ou d&apos;une entreprise qui reçoit des visiteurs, est une voie ouverte à la circulation publique : le code de la route s&apos;y applique et sa signalisation suit les modèles de l&apos;IISR. Le propriétaire ou l&apos;exploitant en est responsable, et une signalisation absente ou trompeuse engage sa responsabilité en cas d&apos;accident.
      </p>
      <p>
        Les panneaux à poser dans un parking, leurs dimensions et leurs prix sont détaillés dans notre guide des <Link href="/guides/panneaux-parking-types-reglementation/">panneaux de parking</Link>, et les obligations de marquage dans celui de la <Link href="/guides/signalisation-parking-reglementation/">signalisation de parking</Link>. Pour les places réservées, voir la <Link href="/guides/signalisation-pmr-parking/">signalisation PMR</Link>, obligatoire dès qu&apos;un parking accueille du public.
      </p>

      <h2>Faire appel à une entreprise de signalisation routière</h2>
      <p>
        Une <strong>entreprise de signalisation routière</strong> pose des panneaux homologués et trace un marquage conforme, mais ne décide pas de la réglementation : sur voie publique, elle travaille sur commande du gestionnaire et applique son arrêté. Selon l&apos;article 5 de la 1re partie de l&apos;IISR, les panneaux soumis à homologation doivent l&apos;avoir obtenue. Exigez donc la référence des panneaux et du film rétroréfléchissant dans le devis.
      </p>
      <p>
        Rénov&apos;Route intervient sur les voiries privées, les parkings et les sites industriels autour de Lyon, pour Carrefour, Lidl, Intermarché ou McDonald&apos;s. Découvrez nos <Link href="/competences/">compétences</Link>, notre offre de <Link href="/competences/signalisation-verticale/">signalisation verticale</Link>, à partir de 120 € HT posé pour un panneau standard, et nos <Link href="/guides/choisir-entreprise-marquage-au-sol/">critères pour choisir une entreprise de marquage</Link>.
      </p>

      <h2>FAQ : signalisation routière</h2>

      <h3>Quels sont les différents types de panneaux de signalisation routière ?</h3>
      <p>
        L&apos;IISR classe les panneaux par lettre : A pour le danger, AB pour les intersections et priorités, B pour les prescriptions, C pour les indications, CE pour les services, D pour la direction, E et EB pour l&apos;identification de voirie et l&apos;agglomération, AK et K pour la signalisation temporaire. Les feux sont de type R et les marques au sol de type T.
      </p>

      <h3>Que signifient la forme et la couleur d&apos;un panneau routier ?</h3>
      <p>
        Le triangle pointe en haut annonce un danger, le triangle pointe en bas et l&apos;octogone règlent la priorité, le disque impose une prescription : bord rouge pour interdire, fond bleu pour obliger. Le rectangle donne une information, et le fond jaune signale une situation temporaire comme un chantier.
      </p>

      <h3>Qu&apos;est-ce que l&apos;IISR ?</h3>
      <p>
        L&apos;IISR est l&apos;Instruction interministérielle sur la signalisation routière du 22 octobre 1963, approuvée par l&apos;arrêté du 7 juin 1977. En 9 parties, elle fixe la forme, les couleurs, les dimensions et l&apos;implantation de tous les signaux, panneaux, feux et marquages, sur toutes les voies ouvertes à la circulation publique.
      </p>

      <h3>Quelle taille de panneau choisir ?</h3>
      <p>
        Selon l&apos;article 5-3 de la 1re partie de l&apos;IISR, la gamme normale est la règle : disque de 850 mm, triangle de 1 000 mm. La petite gamme, avec un disque de 650 mm et un triangle de 700 mm, sert quand la place manque, comme dans un parking ou sur un trottoir étroit. La très grande gamme équipe les autoroutes.
      </p>

      <h3>À quelle hauteur poser un panneau de signalisation ?</h3>
      <p>
        L&apos;article 9 de la 1re partie de l&apos;IISR fixe en principe 1 m entre le sol et le bord inférieur du panneau en rase campagne. En agglomération éclairée, la hauteur peut monter jusqu&apos;à 2,30 m, pour que le panneau reste visible derrière les véhicules et ne gêne pas les piétons.
      </p>

      <h3>Qui peut installer des panneaux de signalisation routière ?</h3>
      <p>
        Sur la voie publique, seules les autorités chargées de la voirie peuvent placer des signaux, selon l&apos;article L. 411-6 du code de la route : État, département ou commune, qui peuvent confier la pose à une entreprise. Dans un parking privé ouvert au public, c&apos;est le propriétaire ou l&apos;exploitant qui installe et entretient la signalisation.
      </p>

      <h2>Une signalisation lisible est une signalisation réglementaire</h2>
      <p>
        La signalisation routière n&apos;est efficace que si elle parle le même langage partout : formes, couleurs et tailles de l&apos;IISR, panneaux homologués, marquage conforme à la norme NF EN 1436, implantation à la bonne hauteur. C&apos;est vrai sur une départementale comme dans le parking d&apos;un magasin.
      </p>
      <p>
        <strong>Vous devez mettre à niveau la signalisation d&apos;une voirie privée ou d&apos;un parking ?</strong>{' '}
        <Link href="/devis/">Demandez un devis gratuit</Link> : nous relevons l&apos;existant, proposons les panneaux et le marquage réglementaires, puis nous les posons.
      </p>
    </>
  )
}
