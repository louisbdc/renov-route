import type { Guide } from '../guides'
import KeyAnswer from '@/components/KeyAnswer'
import Link from 'next/link'

export const meta: Guide = {
  slug: 'preparation-sol-avant-resine-epoxy',
  title: 'Préparation du sol avant résine époxy : les 6 étapes',
  metaTitle: 'Préparation sol avant résine époxy : 6 étapes',
  metaDescription: 'Préparation sol avant résine époxy : diagnostic, grenaillage, réparation fissures, primaire. 6 étapes pour une adhérence parfaite et un résultat durable.',
  publishDate: '2026-03-04',
  updatedDate: '2026-07-28',
  category: 'marquage-parking',
  readingTime: 8,
  excerpt: 'Les 6 étapes de préparation d\'un sol béton avant application de résine époxy : diagnostic, nettoyage, grenaillage, réparation, primaire et contrôle.',
  howTo: {
    name: 'Préparer un sol béton avant application de résine époxy',
    description:
      "Procédure en 6 étapes pour préparer un sol avant résine époxy : diagnostic, nettoyage, grenaillage, réparation des défauts, application du primaire et contrôle avant finition.",
    steps: [
      {
        name: 'Diagnostic du support',
        text: "Évaluer le sol sur 4 critères : test d'humidité (bombe carbure ou hygromètre, seuil 4,5% pour époxy), test de dureté (résistance minimum 25 MPa), test d'adhérence (pull-off test, minimum 1,5 MPa) et inspection visuelle (fissures, joints, contaminants, laitance).",
      },
      {
        name: 'Nettoyage et décontamination',
        text: "Éliminer tous les contaminants : dégraissage chimique puis rinçage haute pression pour huiles et graisses, décapage mécanique ou chimique pour peinture existante, ponçage pour la laitance du béton neuf, aspiration industrielle des poussières après chaque opération mécanique.",
      },
      {
        name: 'Grenaillage ou ponçage',
        text: "Grenaillage (méthode préférée) : projection de billes d'acier qui créent un profil rugueux CSP 3-5 (0,5-1,5 mm de profondeur) et retirent la couche superficielle. Alternative : ponçage diamant pour petites surfaces. Vérifier avec le test de la goutte d'eau (absorption en moins de 20 secondes).",
      },
      {
        name: 'Réparation des défauts',
        text: 'Fissures passives : élargir en V, aspirer, mortier époxy, durcissement 24h, ponçage. Fissures actives : élargir, fond de joint, mastic polyuréthane souple (48h). Trous et éclats : mortier époxy autolissant, épaisseur maximale 30 mm par couche.',
      },
      {
        name: 'Application du primaire',
        text: "Appliquer le primaire d'accrochage dans les 4 heures suivant le grenaillage : primaire époxy classique pour supports secs (< 4,5% d'humidité), primaire anti-humidité pour supports humides ou parkings souterrains, primaire de consolidation pour bétons poreux ou friables.",
      },
      {
        name: 'Contrôle avant application de la résine',
        text: "Vérifier la température (sol entre 10 et 30°C, 3°C au-dessus du point de rosée), re-mesurer l'humidité du support si plus de 24h depuis le grenaillage. Si les conditions ne sont pas réunies, reporter l'application de la résine.",
      },
    ],
  },
}

export default function Content() {
  return (
    <>
      <KeyAnswer question="Comment préparer un sol avant une résine époxy ?">
        <p>
          La <strong>préparation du sol avant résine époxy</strong> suit 6 étapes : diagnostic, nettoyage, grenaillage ou ponçage, réparation des défauts, primaire, puis contrôle final. L&apos;humidité du support doit rester sous 4,5 %. Bien préparé, le revêtement dure 10 à 15 ans ; mal préparé, il peut se décoller en 6 à 12 mois.
        </p>
      </KeyAnswer>

      <p>
        La pr&eacute;paration du sol repr&eacute;sente 80% de la r&eacute;ussite d&apos;un rev&ecirc;tement en r&eacute;sine &eacute;poxy. Un sol bien pr&eacute;par&eacute; garantit une adh&eacute;rence optimale et une dur&eacute;e de vie de 10-15 ans. Un sol mal pr&eacute;par&eacute;, m&ecirc;me avec la meilleure r&eacute;sine du march&eacute;, se d&eacute;colle en 6-12 mois.
      </p>
      <p>
        Prenons l&apos;exemple d&apos;un responsable maintenance d&apos;un entrepôt logistique de 2 000 m², qui a fait appliquer une résine époxy sur le sol en béton de son entrepôt. Le prestataire a saut&eacute; l&apos;&eacute;tape du grenaillage pour gagner du temps et r&eacute;duire le devis. En 10 mois, la r&eacute;sine se d&eacute;collait par plaques sur 40% de la surface. La reprise (d&eacute;capage + grenaillage + nouvelle r&eacute;sine) a co&ucirc;t&eacute; le double du devis initial. L&apos;&eacute;conomie r&eacute;alis&eacute;e sur la pr&eacute;paration a fini par co&ucirc;ter plusieurs fois son montant en travaux suppl&eacute;mentaires.
      </p>
      <p>
        Ce guide d&eacute;taille les 6 &eacute;tapes de pr&eacute;paration d&apos;un sol avant application de r&eacute;sine &eacute;poxy. Pour choisir le syst&egrave;me lui-m&ecirc;me et conna&icirc;tre son prix au m&sup2;, consultez notre guide du <Link href="/guides/sol-resine-epoxy-prix-types-pose/">sol en r&eacute;sine &eacute;poxy</Link>.
      </p>

      <h2>&Eacute;tape 1 : Diagnostic du support</h2>
      <p>
        Avant toute intervention, le sol doit &ecirc;tre &eacute;valu&eacute; sur 4 crit&egrave;res :
      </p>

      <h3>Test d&apos;humidit&eacute;</h3>
      <p>
        Le taux d&apos;humidit&eacute; du b&eacute;ton doit &ecirc;tre inf&eacute;rieur &agrave; 4,5% pour la r&eacute;sine &eacute;poxy (6% pour le polyur&eacute;thane). Deux m&eacute;thodes de mesure :
      </p>
      <ul>
        <li><strong>Bombe carbure</strong> (m&eacute;thode de r&eacute;f&eacute;rence) : &eacute;chantillon de b&eacute;ton broy&eacute; dans un r&eacute;cipient &eacute;tanche avec du carbure de calcium. La pression d&eacute;gag&eacute;e indique le taux d&apos;humidit&eacute;. Pr&eacute;cision : +/- 0,2%. Co&ucirc;t : accessible</li>
        <li><strong>Hygrom&egrave;tre &eacute;lectronique</strong> : sonde enfonc&eacute;e dans le b&eacute;ton. Moins pr&eacute;cis (+/- 1%) mais non destructif. Co&ucirc;t : mesure incluse dans le diagnostic</li>
      </ul>
      <p>
        Si le taux d&apos;humidit&eacute; d&eacute;passe le seuil, deux options : attendre le s&eacute;chage naturel (plusieurs semaines) ou appliquer un primaire anti-humidit&eacute; (surcoût &agrave; pr&eacute;voir).
      </p>

      <h3>Test de duret&eacute;</h3>
      <p>
        Le b&eacute;ton doit avoir une r&eacute;sistance en compression suffisante (25 MPa minimum, soit au moins la classe C25/30 de la norme NF EN 206, dont la r&eacute;sistance caract&eacute;ristique sur cylindre est de 25 MPa). Un b&eacute;ton trop tendre (parking ancien, b&eacute;ton de mauvaise qualit&eacute;) ne supporte pas la r&eacute;sine qui se d&eacute;colle avec la couche superficielle du b&eacute;ton.
      </p>

      <h3>Test d&apos;adh&eacute;rence</h3>
      <p>
        Un test de traction (pull-off test) mesure l&apos;adh&eacute;rence du support : un plot coll&eacute; sur le sol est arrach&eacute; avec un dynamom&egrave;tre, selon la m&eacute;thode d&apos;arrachement par traction directe d&eacute;crite par la norme NF EN 1542. L&apos;adh&eacute;rence doit &ecirc;tre sup&eacute;rieure &agrave; 1,5 MPa. En dessous, le grenaillage seul ne suffit pas, un renforcement du support est n&eacute;cessaire.
      </p>

      <h3>Inspection visuelle</h3>
      <ul>
        <li>Fissures : actives (qui bougent) ou passives (stabilis&eacute;es) ?</li>
        <li>Joints de dilatation : &eacute;tat, espacement</li>
        <li>Contaminants : huiles, graisses, peinture ancienne</li>
        <li>Laitance : couche superficielle friable sur b&eacute;ton neuf</li>
      </ul>

      <h2>&Eacute;tape 2 : Nettoyage et d&eacute;contamination</h2>
      <p>
        Le sol doit &ecirc;tre d&eacute;barrass&eacute; de tout contaminant qui emp&ecirc;che l&apos;adh&eacute;rence de la r&eacute;sine :
      </p>
      <ul>
        <li><strong>Huiles et graisses</strong> : d&eacute;graissage chimique (produit alcalin), puis rin&ccedil;age haute pression. Les taches d&apos;huile anciennes (&gt; 5 ans) ont impr&eacute;gn&eacute; le b&eacute;ton en profondeur : un d&eacute;graissage par bio-rem&eacute;diation est parfois n&eacute;cessaire (48-72h de traitement)</li>
        <li><strong>Peinture existante</strong> : d&eacute;capage m&eacute;canique (grenaillage, sablage) ou chimique (d&eacute;capant). La peinture existante doit &ecirc;tre int&eacute;gralement retir&eacute;e</li>
        <li><strong>Laitance</strong> : la couche superficielle friable du b&eacute;ton neuf (moins de 28 jours, l&apos;&acirc;ge auquel la norme NF EN 206 &eacute;value sa r&eacute;sistance caract&eacute;ristique) doit &ecirc;tre &eacute;limin&eacute;e par pon&ccedil;age ou grenaillage</li>
        <li><strong>Poussi&egrave;res</strong> : aspiration industrielle apr&egrave;s chaque op&eacute;ration m&eacute;canique</li>
      </ul>

      <h2>&Eacute;tape 3 : Grenaillage ou pon&ccedil;age</h2>
      <p>
        C&apos;est l&apos;&eacute;tape la plus importante. Le grenaillage ouvre les pores du b&eacute;ton pour que la r&eacute;sine p&eacute;n&egrave;tre et adh&egrave;re m&eacute;caniquement au support.
      </p>

      <h3>Grenaillage (m&eacute;thode pr&eacute;f&eacute;r&eacute;e)</h3>
      <p>
        Une machine projette des billes d&apos;acier &agrave; grande vitesse sur le sol. Les billes cr&eacute;ent un profil rugueux (CSP 3-5 selon la norme ICRI) et retirent la couche superficielle du b&eacute;ton.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Param&egrave;tre</th>
              <th>Sp&eacute;cification</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Profondeur de profil</td><td>0,5-1,5 mm (CSP 3-5)</td></tr>
            <tr><td>Rendement</td><td>100-300 m&sup2;/heure</td></tr>
            <tr><td>Co&ucirc;t</td><td>&agrave; partir de 7 euros/m&sup2;</td></tr>
            <tr><td>Avantage</td><td>Propre (aspiration int&eacute;gr&eacute;e), rapide</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Pon&ccedil;age diamant</h3>
      <p>
        Alternative au grenaillage pour les surfaces de petite taille ou les zones difficiles d&apos;acc&egrave;s :
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Param&egrave;tre</th>
              <th>Sp&eacute;cification</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Profondeur de profil</td><td>0,3-0,8 mm (CSP 2-3)</td></tr>
            <tr><td>Rendement</td><td>50-150 m&sup2;/heure</td></tr>
            <tr><td>Co&ucirc;t</td><td>&agrave; partir de 10 euros/m&sup2;</td></tr>
            <tr><td>Avantage</td><td>Adapt&eacute; aux petites surfaces, coins</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Le test de la goutte d&apos;eau</h3>
      <p>
        Apr&egrave;s grenaillage, versez une goutte d&apos;eau sur le sol : elle doit &ecirc;tre absorb&eacute;e en moins de 20 secondes. Si elle reste en surface, le grenaillage n&apos;est pas assez profond. Ce test simple permet de v&eacute;rifier que la r&eacute;sine pourra p&eacute;n&eacute;trer dans les pores du b&eacute;ton.
      </p>

      <h2>&Eacute;tape 4 : R&eacute;paration des d&eacute;fauts</h2>

      <h3>Fissures passives (stabilis&eacute;es)</h3>
      <p>Les fissures passives sont remplies avec un mortier de r&eacute;paration &eacute;poxy :</p>
      <ol>
        <li>&Eacute;largir la fissure en V (disqueuse)</li>
        <li>Aspirer les poussi&egrave;res</li>
        <li>Appliquer le mortier &eacute;poxy</li>
        <li>Laisser durcir 24h</li>
        <li>Poncer &agrave; niveau</li>
      </ol>

      <h3>Fissures actives (qui bougent)</h3>
      <p>Les fissures actives n&eacute;cessitent un traitement souple :</p>
      <ol>
        <li>&Eacute;largir la fissure</li>
        <li>Poser un fond de joint</li>
        <li>Appliquer un mastic polyur&eacute;thane souple</li>
        <li>Laisser durcir 48h</li>
        <li>Ne pas poncer (le mastic doit rester souple)</li>
      </ol>

      <h3>Trous et &eacute;clats</h3>
      <p>
        Les trous et &eacute;clats sont r&eacute;par&eacute;s avec un mortier &eacute;poxy autolissant. L&apos;&eacute;paisseur maximale de r&eacute;paration en une couche est de 30 mm. Au-del&agrave;, appliquer en plusieurs couches de 24h d&apos;intervalle.
      </p>

      <h2>&Eacute;tape 5 : Application du primaire</h2>
      <p>
        Le primaire d&apos;accrochage est la couche de liaison entre le b&eacute;ton et la r&eacute;sine de finition :
      </p>
      <ul>
        <li><strong>Primaire &eacute;poxy classique</strong> : pour les supports secs (&lt; 4,5% d&apos;humidit&eacute;). Co&ucirc;t : &agrave; partir de 4 euros/m&sup2;</li>
        <li><strong>Primaire anti-humidit&eacute;</strong> (&eacute;poxy tol&eacute;rant l&apos;eau) : pour les supports humides ou les <Link href="/guides/resine-sol-parking-souterrain">parkings souterrains</Link>. Co&ucirc;t : &agrave; partir de 10 euros/m&sup2;</li>
        <li><strong>Primaire de consolidation</strong> : pour les b&eacute;tons poreux ou friables. P&eacute;n&egrave;tre en profondeur et renforce la couche superficielle. Co&ucirc;t : &agrave; partir de 7 euros/m&sup2;</li>
      </ul>
      <p>
        Le primaire doit &ecirc;tre appliqu&eacute; dans les 4 heures suivant le grenaillage pour &eacute;viter la re-contamination du support (poussi&egrave;re, humidit&eacute;). Primaire et r&eacute;sine contiennent des constituants &eacute;poxydiques allergisants, dont l&apos;ecz&eacute;ma figure au <a href="https://www.inrs.fr/publications/bdd/mp/tableau.html?refINRS=RG+51" target="_blank" rel="noopener noreferrer">tableau n° 51 des maladies professionnelles</a> : gants, manches longues et lunettes s&apos;imposent pendant l&apos;application. Consultez notre guide sur les <Link href="/guides/resine-sol-parking-prix-types">r&eacute;sines sol parking</Link> pour les syst&egrave;mes complets.
      </p>

      <h2>&Eacute;tape 6 : Contr&ocirc;le avant application de la r&eacute;sine</h2>
      <p>Avant d&apos;appliquer la r&eacute;sine de finition, v&eacute;rifier :</p>
      <ul>
        <li><strong>Temp&eacute;rature</strong> : sol entre 10&deg;C et 30&deg;C, au moins 3&deg;C au-dessus du point de ros&eacute;e</li>
        <li><strong>Humidit&eacute; du support</strong> : re-mesurer si plus de 24h entre le grenaillage et l&apos;application</li>
        <li><strong>Propret&eacute;</strong> : aucune poussi&egrave;re, aucun d&eacute;bris (passer la main, elle doit rester propre)</li>
        <li><strong>Primaire</strong> : sec au toucher mais encore collant (dans la fen&ecirc;tre de recouvrement indiqu&eacute;e par le fabricant)</li>
        <li><strong>Ventilation</strong> : assurer une ventilation minimale pendant et apr&egrave;s l&apos;application (surtout en parking souterrain)</li>
      </ul>

      <h2>Co&ucirc;t total de la pr&eacute;paration</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>&Eacute;tape</th>
              <th>Prix/m&sup2;</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Diagnostic (humidit&eacute;, duret&eacute;, adh&eacute;rence)</td><td>&agrave; partir de 2 euros</td></tr>
            <tr><td>Nettoyage/d&eacute;contamination</td><td>&agrave; partir de 3 euros</td></tr>
            <tr><td>Grenaillage</td><td>&agrave; partir de 7 euros</td></tr>
            <tr><td>R&eacute;paration fissures/d&eacute;fauts</td><td>&agrave; partir de 5 euros</td></tr>
            <tr><td>Primaire d&apos;accrochage</td><td>&agrave; partir de 4 euros</td></tr>
            <tr><td><strong>Total pr&eacute;paration</strong></td><td><strong>&agrave; partir de 20 euros/m&sup2;</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>
        La pr&eacute;paration repr&eacute;sente typiquement 40-50% du co&ucirc;t total d&apos;un syst&egrave;me r&eacute;sine (pr&eacute;paration + finition). C&apos;est la part du budget qu&apos;il ne faut jamais r&eacute;duire.
      </p>

      <h2>FAQ : pr&eacute;paration sol avant r&eacute;sine</h2>

      <h3>Comment préparer un sol avant une résine époxy ?</h3>
      <p>
        La préparation suit 6 étapes : diagnostic du support (humidité, dureté, adhérence), nettoyage et décontamination, grenaillage ou ponçage, réparation des fissures et éclats, application du primaire, puis contrôle final. L&apos;humidité doit rester sous 4,5 % et le sol entre 10 et 30 °C. Bien préparé, le revêtement dure 10 à 15 ans ; mal préparé, il peut se décoller en 6 à 12 mois.
      </p>

      <h3>Peut-on appliquer de la r&eacute;sine &eacute;poxy sur un sol peint ?</h3>
      <p>
        Non, la peinture existante doit &ecirc;tre int&eacute;gralement retir&eacute;e par grenaillage ou d&eacute;capage chimique. La r&eacute;sine &eacute;poxy appliqu&eacute;e sur une peinture se d&eacute;collera avec la peinture sous-jacente.
      </p>

      <h3>Faut-il grenailler un sol en b&eacute;ton neuf ?</h3>
      <p>
        Oui. Le b&eacute;ton neuf pr&eacute;sente une couche de laitance en surface qui emp&ecirc;che l&apos;adh&eacute;rence de la r&eacute;sine. Le grenaillage ou le pon&ccedil;age est obligatoire, m&ecirc;me sur un b&eacute;ton lisse d&apos;apparence propre. Pour les sols neufs, consultez notre guide sur la <Link href="/guides/peinture-sol-garage-types-application">peinture sol garage</Link> qui couvre les primaires adapt&eacute;s.
      </p>

      <h3>Combien de temps dure la pr&eacute;paration ?</h3>
      <p>
        Pour un parking de 50 places (~650 m&sup2;) : 2-3 jours de pr&eacute;paration (diagnostic + nettoyage + grenaillage + primaire). L&apos;application de la r&eacute;sine de finition prend 1-2 jours suppl&eacute;mentaires. Pour les syst&egrave;mes complets, consultez notre guide sur les <Link href="/guides/sol-epoxy-entrepot-avantages-pose">sols &eacute;poxy entrep&ocirc;t</Link>.
      </p>

      <h3>Quel taux d&apos;humidité faut-il avant une résine époxy ?</h3>
      <p>
        Le support doit rester sous 4,5 % d&apos;humidité pour une résine époxy, mesuré à la bombe carbure ou à l&apos;hygromètre. Le contrôle est à refaire juste avant l&apos;application, avec un sol entre 10 et 30 °C et 3 °C au-dessus du point de rosée.
      </p>

      <h2>La pr&eacute;paration fait la diff&eacute;rence</h2>
      <p>
        Un sol bien pr&eacute;par&eacute; tient 15 ans. Un sol mal pr&eacute;par&eacute; tient 12 mois. Le co&ucirc;t de la pr&eacute;paration repr&eacute;sente 40-50% du budget total, mais &eacute;vite 100% des &eacute;checs. Ne laissez jamais un prestataire r&eacute;duire cette &eacute;tape pour baisser un devis.
      </p>
      <p>
        <strong>Vous avez un sol &agrave; pr&eacute;parer pour une r&eacute;sine ?</strong>{' '}
        <Link href="/devis">Demandez un devis gratuit en 48h</Link>. Notre &eacute;quipe r&eacute;alise le diagnostic, la pr&eacute;paration et l&apos;application de <Link href="/competences/resine-sol-marquage-interieur">r&eacute;sine de sol</Link> pour un r&eacute;sultat durable et garanti.
      </p>
    </>
  )
}
