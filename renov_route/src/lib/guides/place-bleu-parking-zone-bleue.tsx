import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'place-bleu-parking-zone-bleue',
  title: 'Zone bleue : règles de stationnement, disque et marquage des places',
  metaTitle: 'Zone bleue : durée, disque, panneau et amende',
  metaDescription: 'Zone bleue : gratuite, souvent limitée à 1h30, disque obligatoire. Panneau B6b4, horaires, place bleue le dimanche, marquage et amende de 35 €.',
  publishDate: '2026-03-31',
  updatedDate: '2026-07-28',
  category: 'marquage-parking',
  readingTime: 12,
  excerpt: 'Place bleue parking : réglementation, disque de stationnement, marquage au sol conforme et sanctions. Guide complet pour collectivités et gestionnaires de parkings.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Comment fonctionne une place en zone bleue ?">
        <p>
        Le stationnement y est <strong>gratuit mais limité dans le temps</strong>, le plus souvent à
        1h30, et contrôlé par un disque de stationnement au format européen placé à l’avant du véhicule.
        Une zone bleue n’a de valeur réglementaire qu’avec un <strong>arrêté municipal</strong>. L’absence de disque relève d’une contravention de 2e classe, soit 35 € (<a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000030851507" target="_blank" rel="noopener noreferrer">article R. 417-3 du Code de la route</a>).
        </p>
      </KeyAnswer>

      <p>
        Prenons l&apos;exemple d&apos;un parking de supermarché. Le gérant fait tracer 15 places bleues devant l&apos;entrée principale pour fluidifier la rotation des véhicules. Trois semaines plus tard, il reçoit un courrier de la mairie : sans arrêté municipal, ces places n&apos;ont aucune valeur réglementaire. Les clients ignorent le disque de stationnement, certains restent garés toute la journée. L&apos;investissement de 2 800 euros n&apos;a servi à rien.
      </p>
      <p>
        La <strong>place bleue parking</strong> est un dispositif de stationnement à durée limitée, gratuit mais encadré par des règles précises. Sa mise en place exige un marquage au sol conforme, une signalisation verticale adaptée et, dans la plupart des cas, un arrêté municipal. Sans ces trois éléments, le dispositif est juridiquement inopérant.
      </p>
      <p>
        Ce guide détaille la réglementation des places bleues, les règles du disque de stationnement, les spécifications techniques du marquage au sol et les démarches pour les collectivités et gestionnaires de parking.
      </p>

      <h2>Qu&apos;est-ce qu&apos;une place bleue en zone de stationnement ?</h2>
      <p>
        Une <strong>place bleue</strong> désigne un emplacement de stationnement situé en <strong>zone bleue parking</strong>, où la durée d&apos;arrêt est limitée et contrôlée par un disque de stationnement. Le principe est simple : stationner gratuitement, mais pas indéfiniment.
      </p>

      <h3>Le principe de la zone bleue</h3>
      <p>
        La <strong>zone bleue parking</strong> a été inventée en 1957 à Paris pour lutter contre le stationnement ventouse en centre-ville. Le concept repose sur trois piliers :
      </p>
      <ul>
        <li><strong>Gratuité</strong> : aucune redevance ni horodateur</li>
        <li><strong>Durée limitée</strong> : généralement 1h30, parfois 30 minutes ou 2 heures selon l&apos;arrêté municipal pris en application de l&apos;article R. 417-3 du code de la route</li>
        <li><strong>Contrôle par disque</strong> : l&apos;automobiliste affiche son heure d&apos;arrivée sur un disque normalisé</li>
      </ul>
      <p>
        Ce système favorise la <strong>rotation des véhicules</strong> dans les zones à forte demande : centres-villes commerçants, abords de gares, parkings de surfaces commerciales.
      </p>

      <h3>Qui peut créer une zone bleue ?</h3>
      <p>
        Seule l&apos;autorité investie du pouvoir de police de la circulation peut instaurer une zone bleue. En pratique, c&apos;est le maire qui prend un <strong>arrêté municipal</strong> définissant le périmètre, les horaires d&apos;application et la durée maximale autorisée.
      </p>
      <p>
        Un gestionnaire de parking privé peut s&apos;inspirer du code couleur bleu pour ses emplacements à rotation rapide, mais les sanctions du Code de la route ne s&apos;appliqueront pas sans arrêté.
      </p>
      <p>
        <strong>Vous gérez un parking et souhaitez mettre en place des places à rotation rapide ?</strong>{' '}
        <Link href="/competences/conseil-expertise">Demandez un diagnostic gratuit</Link> à nos experts en signalisation.
      </p>

      <h2>Réglementation de la place bleue : ce que dit la loi</h2>
      <p>
        Le <strong>stationnement zone bleue</strong> est encadré par plusieurs textes. Les connaître évite les erreurs de mise en place et les contestations.
      </p>

      <h3>Le Code de la route</h3>
      <p>
        Les articles R. 417-1 à R. 417-13 du Code de la route définissent les règles de stationnement. L&apos;<a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000030851507" target="_blank" rel="noopener noreferrer">article R. 417-3</a> permet au maire de limiter la durée du stationnement et d&apos;imposer un dispositif de contrôle. Le marquage et les panneaux suivent l&apos;Instruction Interministérielle sur la Signalisation Routière (IISR).
      </p>

      <h3>L&apos;arrêté municipal</h3>
      <p>
        C&apos;est la pièce maîtresse. Sans arrêté, pas de zone bleue opposable. L&apos;arrêté doit préciser :
      </p>
      <ul>
        <li>Le périmètre exact (rues, portions de parking)</li>
        <li>Les jours et horaires d&apos;application (souvent du lundi au samedi, 9h-19h)</li>
        <li>La durée maximale de stationnement autorisée</li>
        <li>Les éventuelles dérogations (résidents, PMR, véhicules de livraison)</li>
      </ul>

      <h3>Le disque européen de stationnement</h3>
      <p>
        Le <strong>disque de stationnement</strong> doit respecter le modèle type fixé par l&apos;arrêté du 6 décembre 2007, <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000036902956" target="_blank" rel="noopener noreferrer">modifié le 30 avril 2018</a>. Son cadran gradué indique l&apos;heure d&apos;arrivée, avec des repères de 10 minutes.
      </p>
      <p>
        Les anciens modèles ne sont plus admis depuis le 31 décembre 2011. Utiliser un disque non conforme expose à la même sanction qu&apos;une absence de disque.
      </p>

      <h2>Le marquage au sol des places bleues : spécifications techniques</h2>
      <p>
        Le <strong>marquage bleu parking</strong> obéit à des règles précises. La couleur ne suffit pas : dimensions, matériaux et normes de visibilité entrent en jeu.
      </p>

      <h3>Couleur et dimensions réglementaires</h3>
      <p>
        Le marquage d&apos;une <strong>place bleue stationnement</strong> se compose de :
      </p>
      <ul>
        <li><strong>Bandes de délimitation bleues</strong> : largeur de 10 à 12 cm, peinture routière bleue conforme à la norme NF EN 1436</li>
        <li><strong>Dimensions de la place</strong> : 5 mètres de longueur sur 2,30 mètres de largeur minimum (identiques aux places standards)</li>
        <li><strong>Numérotation</strong> (optionnelle) : en blanc, pour faciliter le contrôle</li>
      </ul>

      <h3>Matériaux et durabilité</h3>
      <p>
        Trois types de produits sont utilisés pour le marquage des places bleues :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Matériau</th>
              <th>Durée de vie</th>
              <th>Usage recommandé</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Peinture routière acrylique</td>
              <td>1 à 2 ans</td>
              <td>Parkings à faible trafic</td>
            </tr>
            <tr>
              <td>Résine à froid</td>
              <td>3 à 5 ans</td>
              <td>Parkings de centre-ville</td>
            </tr>
            <tr>
              <td>Enduit thermoplastique</td>
              <td>5 à 8 ans</td>
              <td>Zones à fort trafic, chaussées</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        La norme <strong>NF EN 1436</strong> impose des seuils minimaux de rétroréflexion et d&apos;adhérence pour garantir la visibilité de nuit et par temps de pluie.
      </p>
      <p>
        Chez Renov&apos;Route, nous utilisons des peintures certifiées NF EN 1436 avec microbilles de verre intégrées. Chaque chantier de <Link href="/competences/tracage-retracage-parking">traçage de parking</Link> est couvert par notre garantie de 2 ans.
      </p>

      <h3>Erreurs fréquentes de marquage</h3>
      <p>
        En 1 000 projets réalisés depuis 2016, nous avons constaté ces erreurs récurrentes sur les zones bleues :
      </p>
      <ul>
        <li><strong>Bleu trop clair</strong> : confusion avec le marquage PMR ou les zones de dépose-minute</li>
        <li><strong>Absence de panneau</strong> : le marquage seul ne crée pas juridiquement la zone bleue</li>
        <li><strong>Marquage sur enrobé dégradé</strong> : la peinture ne tient pas sur un sol fissure ou poreux, il faut d&apos;abord réparer le support</li>
      </ul>

      <h2>La signalisation verticale associée aux places bleues</h2>
      <p>
        Le marquage au sol ne fonctionne pas seul. La <Link href="/competences/signalisation-verticale">signalisation verticale</Link> est indispensable pour rendre la zone bleue opposable juridiquement.
      </p>

      <h3>Les panneaux obligatoires</h3>
      <p>
        Deux panneaux encadrent une zone bleue :
      </p>
      <ul>
        <li><strong>Panneau B6b4</strong> : début de zone bleue. Carre bleu avec la mention &laquo; ZONE &raquo; et le pictogramme de disque de stationnement. Il indique la durée maximale autorisée.</li>
        <li><strong>Panneau B6b5</strong> : fin de zone bleue. Même panneau barre d&apos;une diagonale.</li>
      </ul>
      <p>
        Ces panneaux doivent être implantes à chaque entrée et sortie de la zone. Pour un parking, ils se placent aux accès véhicules.
      </p>

      <h3>Panonceau complémentaire</h3>
      <p>
        Un panonceau peut préciser :
      </p>
      <ul>
        <li>Les horaires d&apos;application (&laquo; 9h-19h sauf dimanche &raquo;)</li>
        <li>La durée maximale (&laquo; 1h30 &raquo;)</li>
        <li>Les catégories exonérées (&laquo; sauf résidents munis de la carte &raquo;)</li>
      </ul>
      <p>
        Prenons l&apos;exemple d&apos;une commune qui fait équiper 40 places en zone bleue sur le parking de la place du marché. Le projet comprenait le marquage au sol, la pose de 6 panneaux B6b4/B6b5 et 3 panonceaux horaires. Délai de réalisation : 4 jours ouvrés. Résultat : une rotation des véhicules multipliée par trois les jours de marché.
      </p>

      <h2>Disque de stationnement : règles d&apos;utilisation et sanctions</h2>
      <p>
        Le <strong>disque de stationnement</strong> est l&apos;outil central du dispositif de zone bleue. Son utilisation obéit à des règles strictes.
      </p>

      <h3>Comment utiliser le disque ?</h3>
      <ol>
        <li><strong>Indiquez votre heure d&apos;arrivée</strong> sur le disque</li>
        <li><strong>Placez le disque</strong> derrière le pare-brise, visible depuis l&apos;extérieur</li>
        <li><strong>Ne deplacez jamais le disque</strong> une fois garé, c&apos;est considéré comme une fraude</li>
      </ol>
      <p>
        Le disque doit rester visible depuis l&apos;extérieur du véhicule pendant tout le stationnement.
      </p>

      <h3>Sanctions en cas d&apos;infraction</h3>
      <p>
        Le non-respect du <strong>stationnement zone bleue</strong> est passible d&apos;une amende forfaitaire. Depuis le 1er janvier 2018, les communes qui ont instauré le Forfait Post-Stationnement (FPS) fixent librement le montant. Dans les autres communes, les sanctions sont :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Infraction</th>
              <th>Montant</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Absence de disque</td>
              <td>35 euros (amende de 2e classe)</td>
            </tr>
            <tr>
              <td>Dépassement de durée</td>
              <td>35 euros (amende de 2e classe)</td>
            </tr>
            <tr>
              <td>Disque non conforme</td>
              <td>35 euros (amende de 2e classe)</td>
            </tr>
            <tr>
              <td>Stationnement gênant (hors place)</td> <td>35 euros ou 135 euros selon le cas</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Contester un PV en zone bleue</h3>
      <p>
        La contestation est possible dans un délai de 45 jours, fixé par l&apos;article 529-2 du code de procédure pénale pour les amendes forfaitaires. Les motifs recevables incluent :
      </p>
      <ul>
        <li>Signalisation absente ou non conforme (panneau manquant, marquage effacé)</li>
        <li>Erreur sur le lieu ou l&apos;heure du constat</li>
        <li>Véhicule en panne justifiée</li>
        <li>Stationnement hors des horaires d&apos;application</li>
      </ul>
      <p>
        Un marquage au sol dégradé ou un panneau manquant peut constituer un motif d&apos;annulation. C&apos;est pourquoi l&apos;entretien régulier de la signalisation est un enjeu juridique autant qu&apos;esthétique.
      </p>

      <h2>Place bleue vs place payante vs place gratuite : quelles différences ?</h2>
      <p>
        Trois regimes de stationnement coexistent sur la voirie française. Comprendre leurs différences permet de choisir le bon dispositif.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Critère</th>
              <th>Place bleue</th>
              <th>Place payante</th>
              <th>Place gratuite</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Coût pour l&apos;automobiliste</td>
              <td>Gratuit</td>
              <td>Payant (horodateur ou FPS)</td>
              <td>Gratuit</td>
            </tr>
            <tr>
              <td>Durée limitée</td>
              <td>Oui (disque obligatoire)</td>
              <td>Oui (durée du ticket)</td>
              <td>Non</td>
            </tr>
            <tr>
              <td>Contrôle</td>
              <td>Agents municipaux / ASVP</td>
              <td>Agents / LAPI</td>
              <td>Aucun</td>
            </tr>
            <tr>
              <td>Rotation des véhicules</td>
              <td>Élevée</td>
              <td>Élevée</td>
              <td>Faible</td>
            </tr>
            <tr>
              <td>Coût de mise en place</td>
              <td>Faible (marquage + panneaux)</td>
              <td>Eleve (horodateurs)</td>
              <td>Nul</td>
            </tr>
            <tr>
              <td>Revenu pour la collectivité</td>
              <td>Aucun</td>
              <td>Oui</td>
              <td>Aucun</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        La <strong>place bleue</strong> est le compromis idéal pour les collectivités qui souhaitent fluidifier le stationnement sans imposer de redevance aux usagers.
      </p>

      <h2>Comment une collectivité met en place une zone bleue ?</h2>
      <p>
        La création d&apos;une <strong>zone bleue parking</strong> suit un processus administratif et technique en cinq étapes.
      </p>

      <h3>1. Étude de besoin</h3>
      <p>
        Analyse des flux de stationnement, du taux d&apos;occupation et de la durée moyenne de stationnement. Cette étude justifie la décision et dimensionne la zone.
      </p>

      <h3>2. Délibération et arrêté municipal</h3>
      <p>
        Le conseil municipal délibère. Le maire prend un arrêté fixant le périmètre, les horaires et la durée maximale. L&apos;arrêté est affiché en mairie et publié.
      </p>

      <h3>3. Conception du plan de marquage</h3>
      <p>
        Un plan côté définit l&apos;emplacement exact de chaque place, des panneaux et de la signalisation horizontale. Renov&apos;Route propose un <Link href="/competences/conseil-expertise">service de conseil et expertise</Link> qui inclut cette phase de conception.
      </p>

      <h3>4. Travaux de marquage et signalisation</h3>
      <p>
        Le marquage au sol et la pose des panneaux sont réalisés simultanément. Un chantier de 30 à 50 places se réalise en 2 à 5 jours ouvrés selon les conditions.
      </p>

      <h3>5. Communication aux usagers</h3>
      <p>
        Information des riverains, signalétique provisoire pendant la période de transition, diffusion dans le bulletin municipal.
      </p>

      <h2>Prix du marquage zone bleue pour les collectivités</h2>
      <p>
        Le budget dépend du nombre de places, de l&apos;état du sol et du type de produit choisi.
      </p>

      <h3>Fourchettes de prix indicatives</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Poste</th>
              <th>Prix indicatif HT</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Marquage d&apos;une place (bandes bleues)</td>
              <td>25 à 45 euros / place</td>
            </tr>
            <tr>
              <td>Panneau B6b4 ou B6b5 (fourni pose)</td>
              <td>180 à 350 euros / panneau</td>
            </tr>
            <tr>
              <td>Panonceau complémentaire</td>
              <td>80 à 150 euros / pièce</td>
            </tr>
            <tr>
              <td>Étude et plan de marquage</td>
              <td>500 à 1 500 euros selon surface</td>
            </tr>
            <tr>
              <td>Préparation du sol (si nécessaire)</td>
              <td>8 à 15 euros / m2</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Pour un projet de 30 places avec 4 panneaux et un plan de marquage, comptez entre <strong>2 500 et 5 500 euros HT</strong> selon les prestations.
      </p>
      <p>
        Renov&apos;Route etablit un <Link href="/devis">devis gratuit en 48h</Link> pour tout projet de marquage zone bleue. Appelez-nous au <strong>07 86 81 96 92</strong> ou remplissez le formulaire en ligne.
      </p>

      <h2>Parkings privés : peut-on utiliser le marquage bleu ?</h2>
      <p>
        Un gestionnaire de parking privé (centre commercial, entreprise, copropriété) peut utiliser la couleur bleue pour signaler des places à rotation rapide. Mais il y à des nuances importantes.
      </p>

      <h3>Ce qui est possible</h3>
      <ul>
        <li>Tracer des bandes bleues pour signaler visuellement des places à durée limitée</li>
        <li>Installer une signalétique interne demandant l&apos;usage du disque</li>
        <li>Appliquer un règlement intérieur prévoyant des pénalités contractuelles</li>
      </ul>

      <h3>Ce qui n&apos;est pas possible</h3>
      <ul>
        <li>Verbaliser un automobiliste (seuls les agents assermentes le peuvent sur voie publique)</li>
        <li>Invoquer le Code de la route pour justifier une sanction</li>
        <li>Faire enlever un véhicule en infraction sans procédure judiciaire</li>
      </ul>
      <p>
        En pratique, le marquage bleu dans un parking privé à une valeur <strong>incitative</strong>, pas <strong>coercitive</strong>. Il fonctionne très bien dans les parkings de grandes surfaces et les zones commerciales, où la pression sociale et la signalétique suffisent a assurer la rotation.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;une directrice de centre médical, qui a fait tracer 8 places bleues &laquo; 1 heure max &raquo; devant l&apos;accueil . Résultat : les patients trouvent désormais une place dans 90% des cas, contre moins de 50% avant le marquage. Le dispositif repose uniquement sur la signalétique interne et la bonne volonté des usagers, et ça fonctionne.
      </p>
      <p>
        Consultez nos <Link href="/realisations">réalisations</Link> pour voir des exemples concrets de parkings avec zones bleues.
      </p>

      <h2>FAQ : place bleue parking</h2>

      <h3>Qu&apos;est-ce qu&apos;une zone bleue ?</h3>
      <p>
        Une zone bleue est un secteur de stationnement gratuit mais limité dans le temps, contrôlé par un disque de stationnement. Un arrêté municipal fixe son périmètre, ses horaires et sa durée maximale, généralement 1h30. Ses places sont délimitées par des bandes bleues. Elle favorise la rotation des véhicules dans les secteurs à forte demande : centres-villes commerçants, abords de gares, parkings de surfaces commerciales.
      </p>

      <h3>Comment fonctionne le disque de stationnement ?</h3>
      <p>
        Indiquez votre heure d&apos;arrivée sur le disque, placez-le derrière le pare-brise, visible depuis l&apos;extérieur, et ne le déplacez plus une fois garé. Le disque doit respecter le modèle européen : un ancien modèle expose à la même sanction qu&apos;une absence de disque.
      </p>

      <h3>Le disque de stationnement est-il obligatoire sur une place bleue ?</h3>
      <p>
        Oui. En zone bleue réglementée par arrêté municipal, le disque de stationnement au format européen est obligatoire. Son absence expose à une amende de 35 euros. Sur un parking privé utilisant le code couleur bleu, le disque est recommandé mais ne peut pas faire l&apos;objet d&apos;une verbalisation au titre du Code de la route.
      </p>

      <h3>Combien de temps peut-on rester sur une place bleue ?</h3>
      <p>
        La durée maximale est fixée par l&apos;arrêté municipal, que le maire prend sur le fondement de l&apos;article R. 417-3 du code de la route. Elle varie généralement entre 30 minutes et 2 heures. La durée la plus courante est <strong>1 heure 30</strong>. Au-delà, le véhicule est en infraction.
      </p>

      <h3>Les places bleues sont-elles gratuites ?</h3>
      <p>
        Oui. Le stationnement en zone bleue est toujours gratuit. C&apos;est sa différence principale avec le stationnement payant à horodateur. Le seul coût pour l&apos;automobiliste est l&apos;achat du disque de stationnement (en vente notamment dans les bureaux de tabac et stations-service).
      </p>

      <h3>Une zone bleue fonctionne-t-elle le dimanche ?</h3>
      <p>
        Cela dépend de l&apos;arrêté municipal. Beaucoup de zones bleues sont actives du lundi au samedi, avec des horaires calqués sur l&apos;activité commerciale. Certaines communes incluent le dimanche matin pour les jours de marché. Hors des horaires d&apos;application, le stationnement est libre et sans limitation de durée.
      </p>

      <h3>Peut-on contester un PV en zone bleue si le marquage est effacé ?</h3>
      <p>
        Oui. Un marquage au sol illisible ou des panneaux manquants constituent un défaut de signalisation. Ce motif est recevable dans le cadre d&apos;une contestation. La collectivité a l&apos;obligation d&apos;entretenir la signalisation pour que la zone bleue reste opposable.
      </p>

      <h3>Quelle est la différence entre une place bleue et une place PMR ?</h3>
      <p>
        La place bleue est une place à durée limitée ouverte à tous les véhicules. La place PMR est réservée aux personnes handicapées titulaires d&apos;une carte mobilité inclusion (CMI). Le marquage PMR est blanc, avec un pictogramme de fauteuil roulant et parfois un fond bleu facultatif. Ce sont deux dispositifs distincts, et la place PMR est aussi plus large (voir la <Link href="/guides/dimensions-nombre-places-pmr-parking/">largeur d&apos;une place PMR</Link>).
      </p>

      <h2>Conclusion : un marquage conforme pour des places bleues efficaces</h2>
      <p>
        La <strong>place bleue parking</strong> est un outil de gestion du stationnement redoutablement efficace quand elle est mise en place dans les règles. Arrêté municipal, marquage au sol conforme à la norme NF EN 1436, signalisation verticale complète : chaque élément compte.
      </p>
      <p>
        Que vous soyez une collectivité souhaitant créer une zone bleue ou un gestionnaire de parking privé cherchant à améliorer la rotation des véhicules, Renov&apos;Route vous accompagne de l&apos;étude à la réception du chantier. Plus de 1 000 projets réalisés depuis 2016, des clients comme Carrefour, Lidl et McDonald&apos;s, et une garantie de 2 ans sur tous nos marquages.
      </p>
      <p>
        <strong><Link href="/devis">Demandez votre devis gratuit</Link></strong> ou appelez-nous au <strong>07 86 81 96 92</strong>. Réponse en 48h.
      </p>
    </>
  )
}
