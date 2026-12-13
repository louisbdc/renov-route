import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

const SENAT_REPONSE_URL = 'https://www.senat.fr/questions/base/2024/qSEQ241000305.html'
const SERVICE_PUBLIC_TOUS_RISQUES_URL = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2622'
const DANS_MA_RUE_URL = 'https://www.paris.fr/dossiers/l-application-dansmarue-65'
const TOODEGO_URL = 'https://www.toodego.com/'

export const meta: Guide = {
  slug: 'nid-de-poule-causes-danger-reparation',
  title: 'Nid-de-poule : définition, causes, dangers, signalement et réparation',
  metaTitle: 'Nid-de-poule : causes, dangers et réparation',
  metaDescription: "Nid-de-poule sur la route ou un parking : pourquoi il se forme, ses dangers pour pneus et deux-roues, comment le signaler, qui le répare et quelles solutions.",
  publishDate: '2026-12-13',
  updatedDate: '2026-12-13',
  category: 'nids-de-poule',
  readingTime: 10,
  excerpt: "Tout comprendre du nid-de-poule : définition, formation par l'eau et le gel, dangers pour les usagers, signalement à la mairie ou au gestionnaire, qui répare et avec quelle méthode.",
  howTo: {
    name: 'Signaler un nid-de-poule sur la route',
    description:
      "Les étapes pour signaler un nid-de-poule sur une voie publique et conserver les preuves utiles en cas de dommage.",
    steps: [
      {
        name: 'Se mettre en sécurité',
        text: "Arrêtez-vous plus loin, hors de la chaussée, et ne restez jamais sur la voie pour photographier le trou.",
      },
      {
        name: 'Localiser précisément le trou',
        text: "Notez la commune, le nom ou le numéro de la route, le sens de circulation et un repère proche (numéro de rue, borne, carrefour).",
      },
      {
        name: 'Photographier',
        text: "Prenez le trou avec un objet qui donne l'échelle, la route en amont pour montrer sa visibilité, et l'éventuelle absence de signalisation.",
      },
      {
        name: 'Prévenir le gestionnaire de la voie',
        text: "Mairie pour une voie communale, département pour une route départementale, ou application de signalement de votre ville ou métropole quand elle existe.",
      },
      {
        name: 'Conserver une trace',
        text: "Gardez l'accusé de réception ou le numéro de signalement : il prouve que le gestionnaire a été informé.",
      },
    ],
  },
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Qu'est-ce qu'un nid-de-poule ?">
        <p>
          Un <strong>nid-de-poule</strong> est un trou arrondi qui se forme dans la couche de surface d&apos;une chaussée, le plus souvent en enrobé. L&apos;eau s&apos;infiltre par une fissure, le gel et le passage des véhicules arrachent les granulats, et le trou s&apos;agrandit vite. Sur la route, on le signale au gestionnaire de la voie ; sur un parking privé, c&apos;est au propriétaire de le réparer.
        </p>
      </KeyAnswer>

      <p>
        Chaque fin d&apos;hiver, les nids-de-poule réapparaissent sur les routes, dans les rues et sur les parkings. Ils abîment les pneus et les jantes, déstabilisent les deux-roues et font trébucher les piétons. Ils ne sont pourtant pas une fatalité : ils naissent presque toujours d&apos;une fissure laissée ouverte.
      </p>
      <p>
        Ce guide est la porte d&apos;entrée de nos contenus sur le sujet. Il explique comment se forme un nid-de-poule, pourquoi il est dangereux, comment le signaler, qui doit le réparer et quelles méthodes existent. Il s&apos;appuie sur notre pratique de la réparation de chaussée depuis 2016 et renvoie vers nos guides détaillés.
      </p>

      <h2>Nid-de-poule : définition</h2>
      <p>
        Le nid-de-poule (ou nid de poule, les deux graphies se rencontrent) désigne une cavité de quelques centimètres de profondeur, aux bords francs, qui s&apos;ouvre dans le revêtement d&apos;une route, d&apos;une rue ou d&apos;un parking. Le nom vient de sa forme ronde et creuse, qui évoque un nid.
      </p>
      <p>
        Il se distingue des autres dégradations de chaussée. Une fissure est une simple rupture linéaire du revêtement. Le faïençage est un réseau de fissures en mailles, qui précède souvent l&apos;arrachement. L&apos;affaissement est une déformation en creux sans perte de matière, liée à une fondation qui cède. Le nid-de-poule, lui, correspond à une perte de matière : des morceaux d&apos;enrobé sont partis.
      </p>

      <h2>Pourquoi les nids-de-poule se forment-ils ?</h2>
      <p>
        Un nid-de-poule résulte presque toujours de la combinaison de quatre facteurs. Aucun ne suffit seul, mais ensemble ils détruisent un enrobé en quelques semaines.
      </p>

      <h3>L&apos;eau infiltrée</h3>
      <p>
        Tout commence par une fissure. L&apos;eau de pluie s&apos;y engouffre, ramollit la couche sous le revêtement et décolle le liant bitumineux des granulats. Une chaussée mal drainée, où l&apos;eau stagne en flaque, se dégrade beaucoup plus vite qu&apos;une chaussée bien profilée.
      </p>

      <h3>Les cycles de gel et dégel</h3>
      <p>
        En gelant, l&apos;eau prend du volume et écarte les bords de la fissure. Au dégel, elle laisse un vide que les roues écrasent. Ce cycle, répété nuit après nuit en hiver, explique pourquoi les nids-de-poule se multiplient en février et en mars, au moment où les routes dégèlent.
      </p>

      <h3>Le trafic</h3>
      <p>
        Chaque roue qui passe sur une zone fragilisée fait pression sur l&apos;enrobé ramolli et arrache des granulats. Les poids lourds, les bus et les véhicules de livraison accélèrent nettement le phénomène, tout comme les manœuvres et les braquages à l&apos;arrêt sur les parkings.
      </p>

      <h3>Le vieillissement de l&apos;enrobé</h3>
      <p>
        Avec les années, le soleil et l&apos;oxygène durcissent le bitume, qui devient cassant et fissure plus facilement. Un enrobé ancien, jamais entretenu, ou une couche de roulement trop mince au départ offrent un terrain idéal aux nids-de-poule.
      </p>

      <h2>Les dangers d&apos;un nid-de-poule sur la route</h2>
      <p>
        Un nid-de-poule sur la route est un danger réel, d&apos;autant plus qu&apos;il est souvent rempli d&apos;eau et donc invisible. Les risques varient selon l&apos;usager.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Usager</th>
              <th>Risque principal</th>
              <th>Dommages fréquents</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Voiture</td><td>Choc de la roue au fond du trou</td><td>Pneu coupé ou éclaté, jante voilée, géométrie déréglée, amortisseurs</td></tr>
            <tr><td>Moto, scooter</td><td>Perte d&apos;adhérence ou de trajectoire</td><td>Chute, blessures, carénage et fourche abîmés</td></tr>
            <tr><td>Vélo, trottinette</td><td>Roue avant bloquée dans le trou</td><td>Chute brutale, roue voilée</td></tr>
            <tr><td>Piéton</td><td>Pied qui se tord dans le creux</td><td>Entorse, chute, en particulier pour les personnes âgées</td></tr>
            <tr><td>Tous</td><td>Écart brusque pour l&apos;éviter</td><td>Collision avec un autre véhicule ou un cycliste</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Pour les deux-roues, le nid-de-poule est souvent plus grave que pour une voiture : une roue étroite tombe entièrement dans le trou. Pour un automobiliste, le premier signe est un choc sec, suivi parfois d&apos;une hernie sur le flanc du pneu, d&apos;une perte de pression ou d&apos;un volant qui ne tient plus droit.
      </p>
      <p>
        Pour réduire le risque, gardez vos distances de sécurité pour voir la chaussée devant vous, ralentissez sur les routes dégradées et méfiez-vous des flaques après la pluie. Si vous ne pouvez pas éviter un trou, freinez avant et relâchez le frein au moment du passage, pour que la suspension absorbe mieux le choc.
      </p>

      <h2>Comment signaler un nid-de-poule ?</h2>
      <p>
        Signaler un nid-de-poule sur la voie publique a deux effets : il est réparé plus vite, et le gestionnaire est officiellement informé du danger. Encore faut-il s&apos;adresser au bon interlocuteur, qui dépend du type de voie.
      </p>
      <ul>
        <li><strong>Rue ou route communale</strong> : la mairie, par téléphone, formulaire en ligne ou courrier. L&apos;entretien des voies communales est une dépense obligatoire de la commune selon l&apos;article L2321-2 du code général des collectivités territoriales.</li>
        <li><strong>Route départementale</strong> (numéro en D) : le conseil départemental, souvent via son agence routière locale.</li>
        <li><strong>Route nationale non concédée</strong> : la direction interdépartementale des routes (DIR) dont elle dépend.</li>
        <li><strong>Autoroute à péage</strong> : la société concessionnaire, par le numéro affiché sur les bornes ou son service clients.</li>
        <li><strong>Métropole ou intercommunalité</strong> : dans les grandes agglomérations, la voirie relève souvent de la métropole plutôt que de la commune.</li>
      </ul>
      <p>
        Plusieurs villes proposent un outil de signalement en ligne. À Paris, l&apos;application <a href={DANS_MA_RUE_URL} target="_blank" rel="noopener noreferrer">DansMaRue</a> de la Ville permet de signaler une anomalie sur l&apos;espace public avec photo et géolocalisation. La Métropole de Lyon propose <a href={TOODEGO_URL} target="_blank" rel="noopener noreferrer">Toodego</a>, qui accepte les signalements de chaussée détériorée. Ailleurs, renseignez-vous sur le site de votre mairie.
      </p>
      <p>
        Dans tous les cas, donnez une localisation précise, joignez une photo et conservez la trace de votre signalement. Si un accident survient plus tard au même endroit, la preuve que le gestionnaire connaissait le danger pèse dans l&apos;appréciation de sa responsabilité.
      </p>

      <h2>Qui doit réparer un nid-de-poule ?</h2>

      <h3>Sur la route publique</h3>
      <p>
        L&apos;entretien de la voie revient à son gestionnaire : la commune pour les voies communales, le département pour les routes départementales, l&apos;État ou un concessionnaire pour les routes nationales et autoroutes. Le maire dispose en outre d&apos;un pouvoir de police sur la sûreté et la commodité du passage dans les voies publiques, prévu par l&apos;article L2212-2 du code général des collectivités territoriales.
      </p>
      <p>
        En cas de dommage, la responsabilité du gestionnaire est examinée sous l&apos;angle du défaut d&apos;entretien normal de l&apos;ouvrage public, devant le juge administratif. Dans une <a href={SENAT_REPONSE_URL} target="_blank" rel="noopener noreferrer">réponse ministérielle publiée au Sénat le 6 février 2025</a>, le Gouvernement rappelle que l&apos;usager doit prouver son préjudice et le lien direct avec la chaussée, et que la collectivité s&apos;exonère si elle démontre un entretien normal ou une faute de la victime.
      </p>
      <p>
        Côté assurance, la responsabilité civile seule ne couvre pas les dégâts de votre propre véhicule. Selon la <a href={SERVICE_PUBLIC_TOUS_RISQUES_URL} target="_blank" rel="noopener noreferrer">fiche de service-public.fr sur les garanties facultatives</a>, la garantie « tous accidents » peut couvrir notamment des pneus éclatés. La déclaration doit se faire dans le délai du contrat, qui ne peut être inférieur à 5 jours ouvrés selon l&apos;article L113-2 du code des assurances.
      </p>

      <h3>Sur un parking privé</h3>
      <p>
        Sur un parking de magasin, d&apos;entreprise ou de copropriété, la commune n&apos;intervient pas : la réparation incombe au propriétaire ou au gestionnaire, qui répond aussi des dommages causés aux usagers en tant que gardien de l&apos;ouvrage, sur le fondement de l&apos;article 1242 du code civil. Qui paie entre propriétaire, syndic et exploitant, et comment traiter une demande d&apos;indemnisation : tout est détaillé dans notre guide sur la <Link href="/guides/nid-de-poule-responsabilite-parking/">responsabilité d&apos;un nid-de-poule sur un parking</Link>.
      </p>

      <h2>Les méthodes de réparation d&apos;un nid-de-poule</h2>
      <p>
        Trois techniques dominent. Elles se distinguent par leur durée de tenue, leur coût et le délai avant remise en circulation. Les prix ci-dessous sont ceux que nous publions dans nos guides spécialisés.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Méthode</th>
              <th>Principe</th>
              <th>Durée de tenue</th>
              <th>Prix indicatif</th>
              <th>Usage type</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Enrobé à froid</td><td>Granulats et bitume en sac, tassés dans le trou</td><td>Quelques mois</td><td>20 à 40 € HT par nid-de-poule</td><td>Dépannage, urgence</td></tr>
            <tr><td>Résine polyuréthane</td><td>Résine coulée dans le trou nettoyé, qui adhère aux bords</td><td>5 à 10 ans</td><td>80 à 200 € HT par nid-de-poule</td><td>Parkings, zones de trafic, réparation durable</td></tr>
            <tr><td>Enrobé à chaud</td><td>Découpe, enrobé à 150-180 °C et compactage au rouleau</td><td>10 à 15 ans</td><td>à partir de 55 €/m², 5 m² minimum</td><td>Grandes surfaces dégradées, affaissements</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Enrobé à froid</h3>
      <p>
        C&apos;est la solution d&apos;urgence la plus répandue : on vide le sac dans le trou et on tasse. La circulation reprend tout de suite, mais le matériau adhère mal aux bords et finit par être arraché, souvent en quelques mois. C&apos;est aussi la méthode des particuliers qui veulent <Link href="/guides/reparer-nid-de-poule-soi-meme/">réparer un nid-de-poule soi-même</Link> sur un petit parking privé.
      </p>

      <h3>Résine polyuréthane</h3>
      <p>
        Après nettoyage et séchage du trou, la résine est coulée et s&apos;accroche aux parois de l&apos;ancien enrobé, ce qui empêche l&apos;eau de revenir. Sur la plupart des nids-de-poule, notre intervention dure moins de 2 heures, avec un retour des piétons en moins d&apos;une heure et des véhicules lourds après 2 à 4 heures. Nos réparations par résine sont garanties 2 ans.
      </p>

      <h3>Enrobé à chaud</h3>
      <p>
        Pour une zone large, faïencée ou affaissée, on découpe la partie abîmée, on reprend si besoin la fondation et on pose un enrobé chaud compacté au rouleau. C&apos;est la réparation la plus durable, mais elle demande un minimum de surface et un chantier plus lourd. Les méthodes et budgets par situation sont détaillés dans notre guide de la <Link href="/guides/reparation-chaussee-parking-methodes-prix/">réparation de chaussée en parking</Link>.
      </p>
      <p>
        Pour choisir entre un rebouchage rapide et une réparation qui tient, notre comparatif <Link href="/guides/enrobe-froid-vs-resine-nids-de-poule/">enrobé à froid ou résine pour les nids-de-poule</Link> met en regard durée de vie, coût annuel et conditions de pose.
      </p>

      <h2>Prévenir l&apos;apparition des nids-de-poule</h2>
      <p>
        Un nid-de-poule coûte toujours plus cher que la fissure qu&apos;il a été. Sur un parking ou une voirie privée, quelques gestes suffisent à espacer fortement les réparations.
      </p>
      <ul>
        <li><strong>Inspecter après l&apos;hiver</strong> : un tour du site en mars repère les fissures ouvertes et les premiers arrachements.</li>
        <li><strong>Colmater les fissures</strong> : le pontage de fissures, à partir de 10 €/ml, ferme la porte à l&apos;eau avant qu&apos;elle ne creuse.</li>
        <li><strong>Évacuer l&apos;eau</strong> : avaloirs et caniveaux dégagés, pentes respectées, pas de flaque permanente.</li>
        <li><strong>Réparer tôt et durablement</strong> : un petit trou réparé à la résine évite qu&apos;il ne double de taille en un hiver.</li>
        <li><strong>Planifier l&apos;entretien</strong> : notre <Link href="/guides/calendrier-entretien-parking/">calendrier d&apos;entretien de parking</Link> répartit les contrôles sur l&apos;année.</li>
      </ul>
      <p>
        Quand les nids-de-poule se multiplient malgré les réparations, c&apos;est souvent le signe que l&apos;enrobé arrive en fin de vie. Notre guide sur les <Link href="/guides/entretien-parking-signes-renovation/">signes qu&apos;un parking doit être rénové</Link> aide à faire la différence entre entretien et réfection.
      </p>

      <h2>Faire réparer les nids-de-poule de votre parking</h2>
      <p>
        Rénov&apos;Route intervient depuis 2016, depuis Tassin-la-Demi-Lune près de Lyon, sur les parkings de commerces, d&apos;entreprises et de copropriétés, ainsi que sur des voiries communales. Notre service de <Link href="/competences/reparation-nids-de-poule/">réparation de nids-de-poule à la résine</Link> traite les trous sans fermeture prolongée du site, et peut être combiné avec le retraçage du marquage au sol.
      </p>

      <h2>FAQ : nid-de-poule</h2>

      <h3>Comment se forme un nid-de-poule ?</h3>
      <p>
        L&apos;eau s&apos;infiltre par une fissure de l&apos;enrobé, ramollit la couche inférieure puis gèle et dégèle en écartant le revêtement. Le passage des véhicules arrache ensuite les granulats fragilisés, et le trou s&apos;agrandit. C&apos;est pourquoi les nids-de-poule se multiplient à la fin de l&apos;hiver.
      </p>

      <h3>À qui signaler un nid-de-poule sur la route ?</h3>
      <p>
        Au gestionnaire de la voie : la mairie pour une rue ou une route communale, le conseil départemental pour une route départementale, la DIR pour une route nationale, la société concessionnaire pour une autoroute. Certaines villes ont une application, comme DansMaRue à Paris ou Toodego dans la Métropole de Lyon.
      </p>

      <h3>Un nid-de-poule peut-il endommager une voiture ?</h3>
      <p>
        Oui. Le choc de la roue au fond du trou peut couper ou faire éclater un pneu, voiler une jante, dérégler la géométrie et abîmer les amortisseurs. Après un choc violent, faites contrôler le pneu et le parallélisme, même si rien n&apos;est visible.
      </p>

      <h3>Peut-on être indemnisé après un pneu crevé dans un nid-de-poule ?</h3>
      <p>
        C&apos;est possible. Sur la route publique, il faut prouver le préjudice et son lien avec la chaussée, et le juge administratif apprécie si la voie était normalement entretenue. Une garantie tous accidents peut aussi couvrir des pneus éclatés. Sur un parking privé, le recours vise le propriétaire ou le gestionnaire.
      </p>

      <h3>Qui répare un nid-de-poule sur un parking privé ?</h3>
      <p>
        Le propriétaire ou le gestionnaire du parking : l&apos;enseigne ou le bailleur pour un commerce, le syndic sur décision de la copropriété, l&apos;entreprise pour son propre site. La commune n&apos;a pas à intervenir sur un terrain privé.
      </p>

      <h3>Quelle est la meilleure méthode pour réparer un nid-de-poule ?</h3>
      <p>
        Pour un dépannage, l&apos;enrobé à froid, de 20 à 40 € HT par trou, tient quelques mois. Pour une réparation durable sur un parking, la résine polyuréthane, de 80 à 200 € HT par trou, tient 5 à 10 ans. Pour une grande zone affaissée, l&apos;enrobé à chaud, à partir de 55 €/m², tient 10 à 15 ans.
      </p>

      <h2>Un nid-de-poule se traite à la fissure</h2>
      <p>
        Un nid-de-poule n&apos;est jamais un trou isolé : c&apos;est le symptôme d&apos;une eau qui entre dans la chaussée. Sur la route, le bon réflexe est de le signaler au gestionnaire avec photo et localisation. Sur votre parking, il faut le réparer vite, durablement, et surveiller les fissures autour.
      </p>
      <p>
        <strong>Des nids-de-poule sur votre parking ?</strong>{' '}
        <Link href="/devis/">Demandez un devis gratuit</Link> : nous évaluons l&apos;état de la chaussée et vous proposons la méthode adaptée, du rebouchage localisé à la reprise de surface.
      </p>
    </>
  )
}
