import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

const DTU_54_1_URL = 'https://www.ffbatiment.fr/techniques-batiment/amenagement-finitions/sols-souples-sols-coules/calepin/revetement-sol-resine-synthese-nf-dtu-54-1'
const ARRETE_ERP_2017_URL = 'https://www.drome.gouv.fr/contenu/telechargement/10291/82403/file/arrete_du_20_avril_2017_relatif_a_l_accessibilite_aux_personnes_handicapees_des_erp_lors_de_leur_construction_et_des_iop.pdf'
const INRS_MMA_URL = 'https://www.inrs.fr/accueil/publications/bdd/fichetox/fiche.html?refINRS=FICHETOX_62'

export const meta: Guide = {
  slug: 'resine-sol-exterieur-prix-types',
  title: 'Résine sol extérieur : prix au m², types (PU, MMA, gravillonnée, drainante) et usages',
  metaTitle: 'Résine sol extérieur : prix au m² et types',
  metaDescription: 'Sol en résine extérieur : polyuréthane dès 50 €/m², MMA dès 60 €/m², gravillonnée ou drainante. Pourquoi pas d’époxy seule, parkings, rampes, quais.',
  publishDate: '2026-12-13',
  updatedDate: '2026-12-13',
  category: 'prix-tarifs',
  readingTime: 11,
  excerpt: 'Sol en résine extérieur : quelle résine résiste aux UV et au gel, prix au m² posé, résine gravillonnée et drainante, parkings, rampes, quais et cheminements PMR.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Quelle résine pour un sol extérieur et à quel prix ?">
        <p>
          Un <strong>sol en résine extérieur</strong> se fait en polyuréthane aliphatique, à partir de 50 €/m² posé, ou en méthacrylate (MMA), à partir de 60 €/m², car l&apos;époxy seule jaunit et farine aux UV. Pour les cheminements piétons, on pose aussi des résines gravillonnées ou drainantes. Ajoutez la préparation du support, à partir de 20 €/m², pour 10 à 20 ans de tenue.
        </p>
      </KeyAnswer>

      <p>
        Dehors, une résine de sol affronte ce qu&apos;elle ne connaît pas en intérieur : le soleil, la pluie, le gel, les écarts de température entre l&apos;hiver et l&apos;été, le sel de déneigement et les graviers ramenés par les pneus. Un produit parfait dans un atelier peut se dégrader en une saison sur un parking aérien.
      </p>
      <p>
        Ce guide s&apos;adresse d&apos;abord aux gestionnaires de sites professionnels (parkings de magasins, quais de livraison, rampes, accès d&apos;établissements recevant du public), notre terrain depuis 2016. Il explique quelle résine choisir en extérieur, ce qu&apos;elle coûte au m² et comment la poser pour qu&apos;elle dure. Les allées et terrasses de particuliers sont traitées plus bas, à titre informatif.
      </p>

      <h2>Pourquoi la résine époxy seule ne tient pas en extérieur</h2>
      <p>
        La plupart des résines époxy de sol sont formulées à partir de molécules aromatiques, qui absorbent les ultraviolets. Au soleil, la surface jaunit, perd son brillant puis se met à « fariner » : une fine poudre se forme et part au lavage. En quelques mois, une époxy claire posée en plein air a changé d&apos;aspect.
      </p>
      <p>
        L&apos;époxy est aussi un matériau dur et peu déformable. Sur une dalle extérieure qui se dilate au soleil et se contracte au gel, cette rigidité favorise les fissures et les décollements en bordure. Tous nos guides le disent de la même façon : époxy en intérieur, polyuréthane ou méthacrylate dehors. Le détail des systèmes époxy est dans notre guide du <Link href="/guides/sol-resine-epoxy-prix-types-pose/">sol en résine époxy</Link>.
      </p>

      <h3>Ce qu&apos;on utilise à la place</h3>
      <ul>
        <li><strong>Polyuréthane aliphatique (PU)</strong> : souple, stable aux UV, il ne jaunit pas. C&apos;est la référence pour les sols extérieurs exposés.</li>
        <li><strong>Méthacrylate (MMA ou PMMA)</strong> : stable aux UV, il polymérise en 1 à 2 heures et se pose par temps froid.</li>
        <li><strong>Époxy + finition PU</strong> : l&apos;époxy assure l&apos;épaisseur et l&apos;accroche, une couche de polyuréthane aliphatique la protège des UV. Bien adapté aux zones couvertes mais éclairées.</li>
      </ul>
      <p>
        En plein soleil, le montage époxy + finition PU reste moins sûr qu&apos;un système PU ou MMA complet : si la finition s&apos;use sous les roues, l&apos;époxy mis à nu recommence à jaunir. Le <a href={DTU_54_1_URL} target="_blank" rel="noopener noreferrer">NF DTU 54.1</a> (NF P 62-206) range d&apos;ailleurs l&apos;époxy, le polyuréthane, le méthacrylate et l&apos;époxy-uréthane parmi les liants de sols coulés d&apos;au moins 1 mm : le choix entre eux dépend de l&apos;exposition.
      </p>

      <h2>Les types de sols en résine pour l&apos;extérieur</h2>

      <h3>Résine polyuréthane</h3>
      <p>
        Le polyuréthane absorbe les petits mouvements du support et les cycles gel-dégel mieux que l&apos;époxy. Saupoudré de quartz, il devient antidérapant pour les rampes et les zones de circulation. Prix : à partir de 50 €/m² posé, pour 10 à 20 ans, un liant couvert par le NF DTU 54.1 (NF P 62-206).
      </p>

      <h3>Résine méthacrylate (MMA)</h3>
      <p>
        Le méthacrylate se pose même par temps froid et rouvre une zone aux véhicules en 4 à 6 heures. Son odeur est forte : l&apos;article R. 4412-149 du code du travail fixe pour le méthacrylate de méthyle une valeur limite d&apos;exposition de 50 ppm sur 8 heures (<a href={INRS_MMA_URL} target="_blank" rel="noopener noreferrer">fiche toxicologique INRS n° 62</a>). Prix : à partir de 60 €/m², 70 €/m² en milieu industriel.
      </p>

      <h3>Résine gravillonnée (moquette de pierre)</h3>
      <p>
        La résine gravillonnée, souvent appelée moquette de pierre, lie des granulats (quartz, marbre, galets colorés) dans une résine transparente. La surface obtenue est rugueuse, donc peu glissante, et garde l&apos;aspect minéral de la pierre. Elle sert aux cheminements piétons, aux abords de bâtiments, aux passages et aux zones d&apos;accès.
      </p>
      <p>
        C&apos;est la solution que nous avons posée pour la <Link href="/realisations/lidl-normes-pmr-resine/">mise aux normes PMR de plus de 12 magasins Lidl en Rhône-Alpes</Link> en 2019 : cheminements piétons en résine, passages et bandes de guidage jusqu&apos;à l&apos;entrée des magasins. Nous ne publions pas de prix de départ pour ce système, chiffré sur devis selon la surface et les granulats.
      </p>

      <h3>Résine drainante</h3>
      <p>
        La résine drainante assemble des granulats plus gros, liés seulement à leurs points de contact. Il reste des vides entre les grains : l&apos;eau de pluie traverse le revêtement au lieu de ruisseler, à condition que le support en dessous soit lui-même perméable. On la voit surtout sur les allées, terrasses, entourages d&apos;arbres et abords de maisons.
      </p>
      <p>
        Elle ne convient pas aux zones de manœuvre de poids lourds ni aux quais, où les roues qui braquent arrachent les grains. Sur un site professionnel, elle se limite aux espaces piétons et aux espaces verts aménagés.
      </p>

      <h2>Prix d&apos;un sol en résine extérieur au m²</h2>
      <p>
        Les prix ci-dessous sont des prix de départ fourniture et pose, hors préparation lourde du support. Ce sont ceux que nous publions dans nos guides spécialisés ; nous n&apos;en affichons pas pour les systèmes gravillonnés et drainants, trop dépendants des granulats choisis.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Système extérieur</th>
              <th>Prix posé (m²)</th>
              <th>Durée de vie</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Résine polyuréthane aliphatique</td><td>à partir de 50 €</td><td>10-20 ans</td><td>Parking aérien, rampe, zone exposée</td></tr>
            <tr><td>Résine méthacrylate (MMA)</td><td>à partir de 60 € (70 € industriel)</td><td>10-15 ans</td><td>Quai, zone à rouvrir vite, pose par temps froid</td></tr>
            <tr><td>Résine gravillonnée</td><td>sur devis</td><td>selon système</td><td>Cheminement piéton, accès PMR</td></tr>
            <tr><td>Résine drainante</td><td>sur devis</td><td>selon système</td><td>Allée, terrasse, abords piétons</td></tr>
            <tr><td>Préparation du support</td><td>à partir de 20 €</td><td>-</td><td>Grenaillage, réparations, primaire</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le primaire d&apos;accrochage compte à partir de 4 €/m². La préparation pèse souvent 40 à 50 % du budget : notre guide de la <Link href="/guides/preparation-sol-avant-resine-epoxy/">préparation du sol avant résine</Link> détaille chaque étape, valable aussi pour un polyuréthane.
      </p>
      <ul>
        <li><strong>Surface</strong> : au-delà de quelques centaines de m², l&apos;installation du chantier se répartit et le prix au m² baisse.</li>
        <li><strong>État du support</strong> : béton fissuré, faïencé ou gorgé d&apos;eau, ancienne peinture à retirer.</li>
        <li><strong>Antidérapant</strong> : saupoudrage de quartz sur rampe et zone de manœuvre.</li>
        <li><strong>Délai</strong> : un méthacrylate coûte plus cher mais évite plusieurs jours de fermeture.</li>
        <li><strong>Marquage</strong> : places, flèches et passages piétons tracés sur la résine.</li>
      </ul>

      <h2>Résine extérieure pour sites professionnels</h2>

      <h3>Parking extérieur et peinture de sol de parking</h3>
      <p>
        La majorité des parkings extérieurs de magasins sont en enrobé. Sur ce support, on ne coule pas un sol en résine sur toute la surface : on trace les places et les voies en peinture routière certifiée NF EN 1436, à partir de 8 €/m² en acrylique et 15 €/m² en thermoplastique, et on réserve la résine aux zones colorées ou aux dalles béton.
      </p>
      <p>
        Le choix de la peinture est détaillé dans notre guide des <Link href="/guides/peinture-marquage-sol-parking/">peintures de marquage de parking</Link>. Pour un revêtement complet de parking, époxy en couvert et polyuréthane ou méthacrylate dehors, consultez notre guide de la <Link href="/guides/resine-sol-parking-prix-types/">résine de sol pour parking</Link>.
      </p>

      <h3>Rampes d&apos;accès</h3>
      <p>
        Une rampe extérieure cumule pente, pluie et freinage : elle demande une résine polyuréthane saupoudrée de quartz, antidérapante. Si elle sert d&apos;accès PMR à un ERP neuf, l&apos;article 2 de l&apos;arrêté du 20 avril 2017 limite la pente à 5 % et impose un palier de repos tous les 10 m dès 4 %. Voir notre guide des <Link href="/guides/rampe-pour-pmr-normes-types/">rampes PMR</Link>.
      </p>

      <h3>Quais et zones de livraison</h3>
      <p>
        Les quais subissent le trafic lourd, les transpalettes et les hydrocarbures, souvent sans pouvoir fermer longtemps. Le méthacrylate y est le plus pratique, puisqu&apos;il accepte les véhicules 4 à 6 heures après la pose. Sur les zones de stationnement de poids lourds, un nid-de-poule se répare d&apos;abord, comme expliqué dans notre comparatif <Link href="/guides/enrobe-froid-vs-resine-nids-de-poule/">enrobé à froid ou résine</Link>.
      </p>

      <h3>Cheminements piétons et accès PMR</h3>
      <p>
        Pour un ERP neuf, l&apos;article 2 de l&apos;<a href={ARRETE_ERP_2017_URL} target="_blank" rel="noopener noreferrer">arrêté du 20 avril 2017</a> exige un revêtement de cheminement non meuble, non glissant, non réfléchissant et sans obstacle à la roue, sur 1,40 m de large au minimum. Une résine gravillonnée ou un polyuréthane antidérapant répondent à ces exigences, là où un gravier libre ne les respecte pas.
      </p>
      <p>
        Les règles complètes (largeur, dévers, places adaptées) sont dans notre guide des <Link href="/guides/normes-pmr-parking/">normes PMR de parking</Link>.
      </p>

      <h3>Et les parkings couverts ?</h3>
      <p>
        Sous un toit, à l&apos;abri des UV, l&apos;époxy redevient le meilleur choix ; seules les rampes et entrées éclairées passent en polyuréthane. Ventilation, humidité du béton et condensation sont traitées dans notre guide de la <Link href="/guides/resine-sol-parking-souterrain/">résine pour parking souterrain</Link>.
      </p>

      <h2>Allée et terrasse en résine : ce qu&apos;il faut savoir</h2>
      <p>
        Pour une allée de maison ou une terrasse, les particuliers choisissent surtout la résine drainante ou la moquette de pierre, pour leur aspect minéral et parce qu&apos;elles laissent passer l&apos;eau. Ces chantiers résidentiels ne sont pas notre cœur de métier : ce guide vous donne les repères pour comparer les devis.
      </p>
      <ul>
        <li><strong>Liant stable aux UV</strong> : demandez un liant polyuréthane aliphatique ; une résine qui jaunit gâche l&apos;aspect pierre en une saison.</li>
        <li><strong>Support</strong> : une drainante n&apos;évacue l&apos;eau que si le fond est lui-même perméable ; sur une dalle béton pleine, prévoyez une pente.</li>
        <li><strong>Garage</strong> : à l&apos;intérieur, une peinture ou une résine époxy suffit, comme l&apos;explique notre <Link href="/guides/resine-epoxy-ou-peinture-sol-comparatif/">comparatif résine époxy ou peinture de garage</Link>.</li>
      </ul>

      <h2>Conditions de pose en extérieur</h2>
      <p>
        Une résine polyuréthane ou époxy se pose avec un sol entre 10 et 30 °C, au moins 3 °C au-dessus du point de rosée et sous 80 % d&apos;humidité de l&apos;air. En extérieur, il faut en plus une météo sèche pendant toute la polymérisation : une averse sur une résine fraîche la blanchit ou la rend poisseuse.
      </p>
      <ul>
        <li><strong>Saison</strong> : printemps et début d&apos;automne, hors canicule qui accélère trop la prise.</li>
        <li><strong>Hiver</strong> : le méthacrylate reste possible par temps froid, là où le polyuréthane attend.</li>
        <li><strong>Humidité du béton</strong> : moins de 4,5 % pour l&apos;époxy et 6 % pour un polyuréthane, mesurés à la bombe à carbure.</li>
        <li><strong>Remise en service</strong> : environ 24 heures pour les piétons et 48 à 72 heures pour les véhicules en PU, 4 à 6 heures en MMA.</li>
      </ul>

      <h2>Durée de vie et entretien</h2>
      <p>
        Un polyuréthane extérieur bien posé tient 10 à 20 ans, un méthacrylate 10 à 15 ans. La durée réelle dépend surtout de la préparation du béton et du trafic de véhicules qui braquent, bien plus que de la marque de résine.
      </p>
      <ul>
        <li>Balayage régulier : les graviers ramenés par les pneus rayent la résine.</li>
        <li>Lavage à l&apos;eau et au détergent neutre, nettoyeur haute pression tenu à distance.</li>
        <li>Déneigement à la lame caoutchouc plutôt qu&apos;à la lame métallique.</li>
        <li>Nettoyage rapide des taches d&apos;huile et de carburant.</li>
      </ul>

      <h2>FAQ : sol en résine extérieur</h2>

      <h3>Quel est le prix d&apos;un sol en résine extérieur au m² ?</h3>
      <p>
        Comptez à partir de 50 €/m² posé pour une résine polyuréthane et à partir de 60 €/m² pour un méthacrylate (70 €/m² en milieu industriel). La préparation du support s&apos;ajoute, à partir de 20 €/m². Les résines gravillonnées et drainantes se chiffrent sur devis.
      </p>

      <h3>Pourquoi la résine époxy seule ne convient-elle pas en extérieur ?</h3>
      <p>
        Parce qu&apos;elle jaunit et farine sous les UV et qu&apos;elle est trop rigide pour suivre les dilatations d&apos;une dalle au gel et au soleil. Dehors, on pose un polyuréthane aliphatique ou un méthacrylate, ou à défaut une époxy protégée par une finition polyuréthane.
      </p>

      <h3>Quelle résine pour une rampe ou un quai extérieur ?</h3>
      <p>
        Pour une rampe, un polyuréthane saupoudré de quartz, antidérapant et stable aux UV. Pour un quai qui ne peut pas fermer longtemps, un méthacrylate, qui accepte les véhicules 4 à 6 heures après la pose.
      </p>

      <h3>Quelle différence entre résine gravillonnée et résine drainante ?</h3>
      <p>
        La résine gravillonnée enrobe les granulats dans une couche continue et étanche, adaptée aux cheminements piétons et accès PMR. La résine drainante ne lie les grains qu&apos;à leurs points de contact et laisse passer l&apos;eau, pour les allées et terrasses sur support perméable.
      </p>

      <h3>Combien de temps dure un sol en résine extérieur ?</h3>
      <p>
        Comptez 10 à 20 ans pour un polyuréthane et 10 à 15 ans pour un méthacrylate, si le béton a été grenaillé et réparé avant la pose. Le trafic de véhicules et l&apos;entretien comptent autant que le produit.
      </p>

      <h3>Peut-on poser une résine extérieure en hiver ?</h3>
      <p>
        Un polyuréthane ou une époxy demande un sol entre 10 et 30 °C et une météo sèche : en hiver, on attend. Le méthacrylate se pose par temps froid et polymérise en 1 à 2 heures, ce qui en fait la solution des chantiers hivernaux.
      </p>

      <h2>Un sol extérieur qui dure se choisit selon l&apos;exposition</h2>
      <p>
        En extérieur, le bon sol en résine est d&apos;abord le bon liant : polyuréthane aliphatique ou méthacrylate, jamais une époxy seule au soleil. Ensuite, tout se joue sur la préparation du béton, la météo pendant la pose et l&apos;antidérapant là où l&apos;on freine.
      </p>
      <p>
        Rénov&apos;Route pose des <Link href="/competences/resine-sol-marquage-interieur/">sols en résine</Link> et trace le <Link href="/competences/tracage-retracage-parking/">marquage de parking</Link> sur les sites professionnels depuis Tassin-la-Demi-Lune, près de Lyon. <strong>Vous avez un parking, une rampe ou un quai à traiter ?</strong>{' '}
        <Link href="/devis/">Demandez un devis gratuit</Link> : nous venons voir le support et vous proposons le système adapté.
      </p>
    </>
  )
}
