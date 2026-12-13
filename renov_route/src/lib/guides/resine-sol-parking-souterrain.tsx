import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'resine-sol-parking-souterrain',
  title: 'Résine sol parking souterrain : quel revêtement choisir ?',
  metaTitle: 'Parking souterrain : quelle résine de sol ?',
  metaDescription: 'Résine sol parking souterrain : époxy dès 35 €/m², polyuréthane dès 45 €, MMA dès 55 €. Tableau des prix pour 50 places, humidité du support et délais.',
  publishDate: '2026-03-04',
  updatedDate: '2026-07-28',
  category: 'marquage-parking',
  readingTime: 8,
  excerpt: 'Comparatif époxy, polyuréthane et MMA pour les parkings souterrains : prix, durée de vie, préparation du support et erreurs à éviter.',
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Quelle résine de sol pour un parking souterrain ?">
        <p>
          Pour une <strong>résine sol parking souterrain</strong>, le choix dépend de l&apos;humidité du support : moins de 4,5 % pour l&apos;époxy, moins de 6 % pour le polyuréthane, sinon un primaire anti-humidité s&apos;impose. L&apos;époxy et le polyuréthane immobilisent chaque zone 48 à 72 heures, contre 4 à 8 heures pour la résine MMA.
        </p>
      </KeyAnswer>

      <p>
        Un parking souterrain subit des contraintes que les parkings de surface ne connaissent pas. Humidit&eacute; permanente, remont&eacute;es capillaires, faible ventilation, absence de lumi&egrave;re naturelle : le sol doit r&eacute;sister &agrave; tout cela en plus du trafic v&eacute;hicule. Un simple coup de peinture ne suffit pas.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;un gestionnaire de parking souterrain de 85 places sous un immeuble de bureaux, qui a fait appliquer une peinture époxy monocomposant. En 14 mois, le rev&ecirc;tement se d&eacute;collait par plaques dans les zones humides (joints de dilatation, bas de rampe). Le probl&egrave;me : pas de traitement pr&eacute;alable des remont&eacute;es d&apos;humidit&eacute;. La reprise avec une r&eacute;sine polyur&eacute;thane souple + primaire anti-humidit&eacute; a repr&eacute;sent&eacute; un investissement bien plus cons&eacute;quent, mais tient depuis 2 ans sans d&eacute;gradation.
      </p>
      <p>
        Ce guide compare les r&eacute;sines adapt&eacute;es aux parkings souterrains et explique comment &eacute;viter les erreurs de choix.
      </p>

      <h2>Pourquoi un parking souterrain n&eacute;cessite une r&eacute;sine sp&eacute;cifique</h2>

      <h3>Les contraintes propres au sous-sol</h3>
      <p>
        Un parking souterrain cumule 4 contraintes que le rev&ecirc;tement doit supporter :
      </p>
      <ul>
        <li><strong>Humidit&eacute;</strong> : taux d&apos;humidit&eacute; de 70-90% en permanence, remont&eacute;es capillaires depuis la dalle</li>
        <li><strong>Temp&eacute;rature stable mais fra&icirc;che</strong> : 10-18 degr&eacute;s toute l&apos;ann&eacute;e, condensation possible sur le sol</li>
        <li><strong>Ventilation limit&eacute;e</strong> : les temps de s&eacute;chage des produits sont plus longs</li>
        <li><strong>&Eacute;clairage artificiel</strong> : la clart&eacute; du rev&ecirc;tement influence la luminosit&eacute; du parking (un sol clair r&eacute;duit la consommation d&apos;&eacute;clairage de 15-25%)</li>
      </ul>

      <h3>Pourquoi la peinture classique ne suffit pas</h3>
      <p>
        La peinture acrylique utilis&eacute;e en parking de surface ne convient pas en souterrain :
      </p>
      <ul>
        <li>Elle ne r&eacute;siste pas aux remont&eacute;es d&apos;humidit&eacute; (d&eacute;collement en 6-12 mois)</li>
        <li>Elle ne supporte pas le taux d&apos;humidit&eacute; &eacute;lev&eacute; (cloquage)</li>
        <li>Elle n&apos;offre pas assez de r&eacute;sistance chimique (huiles moteur, liquide de frein)</li>
      </ul>
      <p>
        Pour les parkings de surface, la peinture acrylique reste pertinente : consultez notre guide sur la <Link href="/guides/peinture-sol-garage-types-application">peinture sol garage</Link>. Pour d&eacute;cider entre les deux, notre <Link href="/guides/resine-epoxy-ou-peinture-sol-comparatif">comparatif r&eacute;sine ou peinture</Link> d&eacute;taille les crit&egrave;res de choix.
      </p>

      <h2>Les 3 r&eacute;sines adapt&eacute;es aux parkings souterrains</h2>

      <h3>R&eacute;sine &eacute;poxy bicomposant</h3>
      <p>
        La r&eacute;sine &eacute;poxy est le choix le plus courant pour les parkings souterrains :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Caract&eacute;ristique</th>
              <th>D&eacute;tail</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>&Eacute;paisseur</td><td>0,3-2 mm (syst&egrave;me multicouche)</td></tr>
            <tr><td>Dur&eacute;e de vie</td><td>8-15 ans</td></tr>
            <tr><td>R&eacute;sistance chimique</td><td>Excellente (huiles, carburants, sel)</td></tr>
            <tr><td>Prix pose</td><td>&agrave; partir de 35 euros/m&sup2;</td></tr>
            <tr><td>Temps de s&eacute;chage</td><td>24-48h (circulable), 7 jours (durcissement complet)</td></tr>
            <tr><td>Contrainte</td><td>N&eacute;cessite un taux d&apos;humidit&eacute; du support &lt; 4,5%</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        L&apos;&eacute;poxy offre un sol lisse, brillant et facile &agrave; nettoyer. Sa principale limite : la sensibilit&eacute; &agrave; l&apos;humidit&eacute; du support lors de l&apos;application. Un test &agrave; la bombe carbure est obligatoire avant la pose. Pour en savoir plus, consultez notre guide sur les <Link href="/guides/sol-epoxy-entrepot-avantages-pose">sols &eacute;poxy</Link>.
      </p>

      <h3>R&eacute;sine polyur&eacute;thane</h3>
      <p>
        La r&eacute;sine polyur&eacute;thane est plus souple que l&apos;&eacute;poxy et mieux adapt&eacute;e aux supports qui travaillent :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Caract&eacute;ristique</th>
              <th>D&eacute;tail</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>&Eacute;paisseur</td><td>1-3 mm</td></tr>
            <tr><td>Dur&eacute;e de vie</td><td>10-20 ans</td></tr>
            <tr><td>R&eacute;sistance chimique</td><td>Tr&egrave;s bonne</td></tr>
            <tr><td>Prix pose</td><td>&agrave; partir de 45 euros/m&sup2;</td></tr>
            <tr><td>Temps de s&eacute;chage</td><td>24-72h</td></tr>
            <tr><td>Avantage</td><td>Souple, absorbe les micro-fissures</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le polyur&eacute;thane est recommand&eacute; quand la dalle pr&eacute;sente des micro-fissures ou des joints de dilatation actifs. Il co&ucirc;te plus cher que l&apos;&eacute;poxy mais dure plus longtemps sur les supports difficiles.
      </p>

      <h3>R&eacute;sine MMA (m&eacute;thyl m&eacute;thacrylate)</h3>
      <p>
        La r&eacute;sine MMA est la solution la plus rapide &agrave; mettre en &oelig;uvre :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Caract&eacute;ristique</th>
              <th>D&eacute;tail</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>&Eacute;paisseur</td><td>2-4 mm</td></tr>
            <tr><td>Dur&eacute;e de vie</td><td>10-15 ans</td></tr>
            <tr><td>R&eacute;sistance chimique</td><td>Excellente</td></tr>
            <tr><td>Prix pose</td><td>&agrave; partir de 55 euros/m&sup2;</td></tr>
            <tr><td>Temps de s&eacute;chage</td><td>1-2h (circulable)</td></tr>
            <tr><td>Avantage</td><td>Pose possible &agrave; basse temp&eacute;rature (jusqu&apos;&agrave; -20&deg;C)</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        La MMA est id&eacute;ale quand le parking ne peut pas &ecirc;tre ferm&eacute; longtemps. Son s&eacute;chage ultra-rapide (1-2h) permet une intervention de nuit sans perte d&apos;exploitation. Son inconv&eacute;nient : l&apos;odeur forte lors de l&apos;application n&eacute;cessite une ventilation forc&eacute;e. Le m&eacute;thacrylate de m&eacute;thyle est en effet volatil, et l&apos;article R. 4412-149 du code du travail lui fixe une valeur limite d&apos;exposition contraignante de 50 ppm sur 8 heures (<a href="https://www.inrs.fr/accueil/publications/bdd/fichetox/fiche.html?refINRS=FICHETOX_62" target="_blank" rel="noopener noreferrer">fiche toxicologique INRS n° 62</a>).
      </p>

      <h2>Comparatif des 3 r&eacute;sines</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Crit&egrave;re</th>
              <th>&Eacute;poxy</th>
              <th>Polyur&eacute;thane</th>
              <th>MMA</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Prix/m&sup2;</td><td>&agrave; partir de 35 euros</td><td>&agrave; partir de 45 euros</td><td>&agrave; partir de 55 euros</td></tr>
            <tr><td>Dur&eacute;e de vie</td><td>8-15 ans</td><td>10-20 ans</td><td>10-15 ans</td></tr>
            <tr><td>Co&ucirc;t/m&sup2;/an</td><td>&agrave; partir de 3 euros</td><td>&agrave; partir de 3 euros</td><td>&agrave; partir de 4 euros</td></tr>
            <tr><td>R&eacute;sistance humidit&eacute;</td><td>Moyenne</td><td>Bonne</td><td>Bonne</td></tr>
            <tr><td>Souplesse</td><td>Rigide</td><td>Souple</td><td>Semi-souple</td></tr>
            <tr><td>Temps d&apos;arr&ecirc;t</td><td>48-72h</td><td>48-72h</td><td>2-4h</td></tr>
            <tr><td>Id&eacute;al pour</td><td>Parking sec, trafic moyen</td><td>Dalle fissur&eacute;e, remont&eacute;es</td><td>Fermeture impossible</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Pour la majorit&eacute; des parkings souterrains, l&apos;&eacute;poxy bicomposant offre le meilleur rapport qualit&eacute;/prix. Le polyur&eacute;thane est pr&eacute;f&eacute;r&eacute; quand le support est humide ou fissur&eacute;. La MMA est r&eacute;serv&eacute;e aux situations o&ugrave; le temps d&apos;arr&ecirc;t est critique. Pour les prix d&eacute;taill&eacute;s, consultez notre guide sur les <Link href="/guides/resine-sol-parking-prix-types">r&eacute;sines sol parking</Link>.
      </p>

      <h2>Pr&eacute;paration du support : la cl&eacute; de la durabilit&eacute;</h2>
      <p>
        La pr&eacute;paration du support repr&eacute;sente 40-50% du co&ucirc;t total et 80% de la r&eacute;ussite d&apos;un rev&ecirc;tement en r&eacute;sine. En parking souterrain, les &eacute;tapes sp&eacute;cifiques sont :
      </p>
      <ol>
        <li><strong>Diagnostic humidit&eacute;</strong> : test &agrave; la bombe carbure (taux &lt; 4,5% pour l&apos;&eacute;poxy, &lt; 6% pour le polyur&eacute;thane)</li>
        <li><strong>Traitement des remont&eacute;es</strong> : application d&apos;un primaire anti-humidit&eacute; si n&eacute;cessaire (surcoût &agrave; pr&eacute;voir)</li>
        <li><strong>Grenaillage ou pon&ccedil;age</strong> : ouverture des pores du b&eacute;ton pour garantir l&apos;adh&eacute;rence de la r&eacute;sine</li>
        <li><strong>R&eacute;paration des fissures</strong> : injection de r&eacute;sine dans les fissures actives</li>
        <li><strong>Nettoyage</strong> : aspiration industrielle + d&eacute;graissage</li>
      </ol>
      <p>
        Autre exemple : un syndic de résidence de 120 lots a fait poser une r&eacute;sine &eacute;poxy dans le parking souterrain de 65 places sans diagnostic humidit&eacute; pr&eacute;alable. En 8 mois, 30% de la surface se d&eacute;collait. La reprise compl&egrave;te (grenaillage + primaire anti-humidit&eacute; + r&eacute;sine polyur&eacute;thane) a co&ucirc;t&eacute; le double du budget initial. Le diagnostic humidit&eacute; aurait co&ucirc;t&eacute; une fraction infime de ce montant.
      </p>
      <p>
        Pour les &eacute;tapes d&eacute;taill&eacute;es, consultez notre guide sur la <Link href="/guides/preparation-sol-avant-resine-epoxy">pr&eacute;paration de sol avant r&eacute;sine</Link>.
      </p>

      <h2>Prix d&apos;un rev&ecirc;tement r&eacute;sine en parking souterrain</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Prestation</th>
              <th>Prix/m&sup2;</th>
              <th>Pour 50 places (~650 m&sup2;)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>&Eacute;poxy syst&egrave;me complet</td><td>&agrave; partir de 35 euros</td><td>&agrave; partir de 23 000 euros</td></tr>
            <tr><td>Polyur&eacute;thane syst&egrave;me complet</td><td>&agrave; partir de 45 euros</td><td>&agrave; partir de 30 000 euros</td></tr>
            <tr><td>MMA syst&egrave;me complet</td><td>&agrave; partir de 55 euros</td><td>&agrave; partir de 36 000 euros</td></tr>
            <tr><td>Pr&eacute;paration seule (grenaillage)</td><td>&agrave; partir de 10 euros</td><td>&agrave; partir de 6 500 euros</td></tr>
            <tr><td>Primaire anti-humidit&eacute;</td><td>&agrave; partir de 10 euros</td><td>&agrave; partir de 6 500 euros</td></tr>
            <tr><td>Marquage (lignes, num&eacute;ros, PMR)</td><td>&agrave; partir de 10 euros</td><td>&agrave; partir de 6 500 euros</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Les prix incluent la pr&eacute;paration du support, le primaire et 2 couches de r&eacute;sine. Le marquage des places est factur&eacute; en suppl&eacute;ment.
      </p>

      <h2>FAQ : r&eacute;sine sol parking souterrain</h2>

      <h3>Peut-on mettre de la r&eacute;sine sur un sol humide ?</h3>
      <p>
        Pas directement. L&apos;humidit&eacute; du support doit &ecirc;tre inf&eacute;rieure &agrave; 4,5% pour l&apos;&eacute;poxy et 6% pour le polyur&eacute;thane. Si le taux est sup&eacute;rieur, un primaire anti-humidit&eacute; doit &ecirc;tre appliqu&eacute; avant la r&eacute;sine. Ce traitement repr&eacute;sente un surcoût &agrave; pr&eacute;voir dans le budget.
      </p>

      <h3>Combien de temps faut-il fermer le parking ?</h3>
      <p>
        De 48 &agrave; 72 heures pour l&apos;&eacute;poxy et le polyur&eacute;thane (24h entre chaque couche). De 4 &agrave; 8 heures pour la r&eacute;sine MMA. L&apos;intervention se fait par zones (1/3 du parking &agrave; la fois) pour maintenir l&apos;acc&egrave;s aux r&eacute;sidents.
      </p>

      <h3>La r&eacute;sine r&eacute;siste-t-elle aux pneus chauds ?</h3>
      <p>
        Oui, l&apos;&eacute;poxy et le polyur&eacute;thane r&eacute;sistent aux temp&eacute;ratures de pneus apr&egrave;s roulage (jusqu&apos;&agrave; 80&deg;C). La r&eacute;sine MMA r&eacute;siste jusqu&apos;&agrave; 100&deg;C. Aucune de ces r&eacute;sines ne marque sous le poids d&apos;un v&eacute;hicule &agrave; l&apos;arr&ecirc;t.
      </p>

      <h3>Quelle résine choisir pour un parking souterrain humide ?</h3>
      <p>
        Mesurez d&apos;abord l&apos;humidité du support à la bombe carbure. Sous 4,5 %, l&apos;époxy est possible ; jusqu&apos;à 6 %, préférez le polyuréthane. Au-delà, appliquez un primaire anti-humidité avant la résine.
      </p>

      <h2>Le bon rev&ecirc;tement pour le bon usage</h2>
      <p>
        Un parking souterrain m&eacute;rite un rev&ecirc;tement adapt&eacute; &agrave; ses contraintes sp&eacute;cifiques. L&apos;investissement initial est plus &eacute;lev&eacute; qu&apos;une simple peinture, mais la dur&eacute;e de vie (10-20 ans vs 1-2 ans) rend le co&ucirc;t annuel comparable, voire inf&eacute;rieur.
      </p>
      <p>
        <strong>Vous avez un parking souterrain &agrave; r&eacute;nover ?</strong>{' '}
        <Link href="/devis">Demandez un devis gratuit en 48h</Link>. Notre &eacute;quipe r&eacute;alise le diagnostic humidit&eacute;, la pr&eacute;paration du support et la <Link href="/competences/resine-sol-marquage-interieur">pose de r&eacute;sine</Link> pour un r&eacute;sultat durable.
      </p>
    </>
  )
}
