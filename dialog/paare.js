// Hand-written pairs for the discrimination dialogues (dialog/unterscheidung.js).
//
// kind 'innen': one near miss of a map against the genuine thing it imitates.
//   items: statements to sort; is = 'miss' | 'real' | 'open' (cannot be
//   decided without knowing more; each pair has one on purpose).
//   crit: the deciding criterion; exactly one option is right.
// kind 'quer': the same wording on several maps. sentences come from the
//   map entries; kinds are the movements a sentence can be read as;
//   right / half per sentence; answer = the intended answer to
//   "same movement?" (gleich | worte | teils).
//
// kind 'schutz': a protective pair. Same shape as 'innen', but the question is
//   not "near miss or genuine" but "does this need support?", because progress
//   and pathology are not mutually exclusive (Lindahl et al. 2020). Has its own
//   labels, several linked entries and a final node with where to get help.
//
// Sources checked before entering: Ud 1.10, MN 21, AN 2.19, MN 36
// (dhammatalks.org); John of the Cross, Dark Night I,9 (ccel.org);
// Hujwīrī on Junayd's sobriety and the later typology (Mojaddedi, BSOAS 2003).
// Kant (Bonner Kant-Korpus, page and line true to the Akademie-Ausgabe):
// AA 2:342, 3:108, 3:265, 5:294, 7:63, 7:133, 8:145. Lindahl & Britton, JCS 26 (2019);
// Lindahl et al., Frontiers in Psychology 11:1905 (2020); cheetahhouse.org.
// Evagrius, Praktikos 6 (Dysinger; Sorabji, Gifford Lectures); SN 36.6
// (dhammatalks.org); Bukhārī 6114 (sunnah.com); Rogers et al. 1967 on congruence;
// Kjærvik & Bushman, Clin. Psychol. Rev. 109 (2024).
// Everything else is quoted from the maps themselves, which carry their sources.

const L = (de, en) => ({ de, en });
const it = (id, is, de, en, fbDe, fbEn) => ({ id, is, de, en, fb: L(fbDe, fbEn) });
const c = (id, right, de, en, fbDe, fbEn) => ({ id, right, de, en, fb: L(fbDe, fbEn) });

export const PAIRS = [
  // ── within one tradition ──────────────────────────────────────────────────
  {
    id: 'zeuge', kind: 'innen', map: 'buddha', entry: 'zeuge',
    real: L('Nicht-Identifikation', 'Non-identification'),
    intro: L(
      'Beide sagen: Ich bin nicht meine Gedanken und Gefühle. Der Zeuge zieht sich dafür auf einen Beobachterposten zurück. Die Nicht-Identifikation braucht keinen Posten: Im Gesehenen ist nur das Gesehene.',
      'Both say: I am not my thoughts and feelings. The witness withdraws to an observation post to do so. Non-identification needs no post: in the seen there is only the seen.'),
    items: [
      it('wut', 'miss', 'Ich sitze und sehe meine Wut kommen. Sie ist da drüben, ich bin hier, unberührt.', 'I sit and watch my anger arise. It is over there, I am here, untouched.',
        'Hier gibt es ein Hier und ein Dort: der Beobachter unberührt, die Wut drüben. Die Verortung ist nur einen Schritt nach hinten gezogen.',
        'There is a here and a there: the observer untouched, the anger over there. The location has only moved one step back.'),
      it('gehen', 'real', 'Beim Gehen: Heben, Senken, Druck an der Sohle. Niemand muss das beobachten, es wird einfach genau gesehen.', 'Walking: lifting, lowering, pressure on the sole. No one needs to observe it; it is simply seen precisely.',
        'Hier gibt es keinen Posten, nur genaueres Sehen. Das ist die Richtung, die der Buddha Bāhiya weist: im Gesehenen nur das Gesehene.',
        'There is no post here, only more precise seeing. This is the direction the Buddha shows Bāhiya: in the seen only the seen.'),
      it('satz', 'open', '„Ich bin nur der Zeuge.“', '“I am only the witness.”',
        'Der Satz allein entscheidet nichts. In Advaita ist der Zeuge ein Durchgangsbegriff, der sich wieder auflöst. Zum Near Miss wird er, wenn man sich dort niederlässt. Das zeigt erst, was danach geschieht.',
        'The sentence alone decides nothing. In Advaita the witness is a transitional notion that dissolves again. It becomes a near miss when one settles there. Only what happens next shows it.'),
      it('frau', 'miss', 'Seit ich beobachte, berührt mich das Leid meiner Frau nicht mehr so. Ich sehe es ja nur.', 'Since I have been observing, my wife’s suffering no longer touches me as much. I only see it.',
        'Der Posten schützt hier vor dem Fühlen. Nicht-Identifikation lässt den Schmerz durch, ohne ihn zu besitzen. Sie schaltet ihn nicht ab.',
        'Here the post protects against feeling. Non-identification lets the pain through without owning it. It does not switch it off.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('ruhe', false, 'Daran, wie ruhig man dabei ist.', 'By how calm one is.',
          'Ruhig kann auch der Posten sein, gerade er. Ruhe sagt nichts darüber, ob sich jemand verortet.', 'The post can be calm too, especially the post. Calm says nothing about whether someone takes up a position.'),
        c('ort', true, 'Daran, ob es einen Ort gibt, von dem aus beobachtet wird.', 'By whether there is a place from which one observes.',
          'Genau das. Der Zeuge hat einen Platz. Bei Bāhiya fällt auch der Platz weg.', 'Exactly. The witness has a place. With Bāhiya the place falls away too.'),
        c('gefuehle', false, 'Daran, ob man noch Gedanken und Gefühle hat.', 'By whether one still has thoughts and feelings.',
          'Beide haben Gedanken und Gefühle. Nicht-Identifikation heißt nicht, dass nichts mehr kommt.', 'Both have thoughts and feelings. Non-identification does not mean that nothing comes any more.'),
      ],
    },
    source: L(
      'Der Buddha zu Bāhiya: Im Gesehenen soll nur das Gesehene sein, im Gehörten nur das Gehörte, im Empfundenen nur das Empfundene, im Erkannten nur das Erkannte. Wenn es dann kein Du in Bezug darauf gibt, bist du weder hier noch dort noch dazwischen (Ud 1.10). Der Zeuge hat ein Hier. Bei Bāhiya fällt auch das Hier weg. Kant kommt von anderer Seite zum selben Punkt: Das „Ich denke“ muss alle meine Vorstellungen begleiten können (AA 3:108.19), aber es ist eine für sich leere Vorstellung, eine Form, kein Ding und kein Ort (AA 3:265.15). Der Zeuge macht aus dieser Form einen Standort.',
      'The Buddha to Bāhiya: in the seen there should be only the seen, in the heard only the heard, in the sensed only the sensed, in the cognised only the cognised. When there is then no you in connection with that, you are neither here nor yonder nor between the two (Ud 1.10). The witness has a here. With Bāhiya the here falls away too. Kant reaches the same point from another side: the “I think” must be able to accompany all my representations (AA 3:108.19), but it is a representation empty in itself, a form, not a thing and not a place (AA 3:265.15). The witness turns this form into a standpoint.'),
  },
  {
    id: 'einverstanden', kind: 'innen', map: 'buddha', entry: 'einverstanden',
    real: L('Gleichmut und Geduld', 'Equanimity and patience'),
    intro: L(
      'Beide nehmen an, was ist. Der Near Miss billigt es dabei. Gleichmut und Geduld nehmen an, dass es ist, und unterscheiden weiter, was heilsam ist und was nicht.',
      'Both accept what is. The near miss approves of it in doing so. Equanimity and patience accept that it is, and keep distinguishing what is wholesome and what is not.'),
    items: [
      it('mobbing', 'miss', 'Mein Kollege wird gemobbt. Ich bleibe innerlich ruhig, denn alles ist, wie es ist.', 'My colleague is being bullied. I remain calm inside, for everything is as it is.',
        'Die Ruhe kann echt sein, aber hier ersetzt sie das Handeln. Annehmen, dass es geschieht, heißt nicht billigen, dass es geschieht.',
        'The calm may be genuine, but here it replaces acting. Accepting that it happens does not mean approving that it happens.'),
      it('beschimpft', 'real', 'Ich werde ungerecht beschimpft, antworte ohne Hass und sage dann ruhig, dass ich das nicht hinnehme.', 'I am unjustly insulted, answer without hatred and then say calmly that I do not accept it.',
        'Geduld ohne Groll und ein klares Nein schließen sich nicht aus. Im Sägengleichnis bleibt der Geist frei von Hass; vom Billigen ist dort keine Rede.',
        'Patience without resentment and a clear no do not exclude each other. In the simile of the saw the mind stays free of hatred; there is no talk of approving.'),
      it('satz', 'open', '„Ich nehme alles an.“', '“I accept everything.”',
        'Der Satz allein entscheidet nichts. Entscheidend ist, ob das Unterscheiden danach weitergeht.',
        'The sentence alone decides nothing. What decides is whether the distinguishing goes on afterwards.'),
      it('leer', 'miss', 'Ich habe aufgehört, mich über Unrecht aufzuregen. Es ist ohnehin alles leer.', 'I have stopped getting upset about injustice. It is all empty anyway.',
        'Hier kippt Annehmen in Gleichgültigkeit, mit Leerheit als Begründung. Der Buddha sagt dagegen: Gebt das Unheilsame auf, es ist möglich.',
        'Here acceptance tips into indifference, with emptiness as the reason. The Buddha says instead: abandon the unwholesome, it is possible.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('unterscheiden', true, 'Daran, ob ich noch zwischen heilsam und unheilsam unterscheide und danach handle.', 'By whether I still distinguish wholesome from unwholesome and act on it.',
          'Genau das. Gleichmut nimmt hin, dass etwas ist. Er hört nicht auf zu unterscheiden, was es ist.', 'Exactly. Equanimity accepts that something is. It does not stop distinguishing what it is.'),
        c('ruhig', false, 'Daran, ob ich innerlich ruhig bin.', 'By whether I am calm inside.',
          'Ruhig sind beide. Gerade die Ruhe macht den Near Miss so überzeugend.', 'Both are calm. It is precisely the calm that makes the near miss so convincing.'),
        c('eingreifen', false, 'Daran, ob ich eingreife oder nicht.', 'By whether I intervene or not.',
          'Auch Gleichmut kann schweigen, und auch der Near Miss kann reden. Es kommt nicht auf das Eingreifen an, sondern darauf, ob das Unterscheiden noch arbeitet.', 'Equanimity can be silent too, and the near miss can talk. What matters is not intervening but whether the distinguishing still works.'),
      ],
    },
    source: L(
      'Im Sägengleichnis soll der Geist selbst dann frei von Hass bleiben und Wohlwollen ausstrahlen, wenn Räuber einen mit einer Säge zerteilen (MN 21). Derselbe Buddha sagt: Gebt das Unheilsame auf, es ist möglich, das Unheilsame aufzugeben (AN 2.19). Geduld ohne Hass und Unterscheiden ohne Ausnahme gehören zusammen.',
      'In the simile of the saw the mind is to remain free of hatred and radiate goodwill even when bandits cut one apart with a saw (MN 21). The same Buddha says: abandon what is unskilful, it is possible to abandon what is unskilful (AN 2.19). Patience without hatred and distinguishing without exception belong together.'),
  },
  {
    id: 'egotot', kind: 'innen', map: 'buddha', entry: 'egotot',
    real: L('Entsagung', 'Renunciation'),
    intro: L(
      'Beide wollen weniger Ich. Das Ego-Töten will das Ich loswerden und kämpft dafür gegen sich. Entsagung lässt das Begehren los, ohne gegen den Begehrenden zu kämpfen.',
      'Both want less self. Killing the ego wants to get rid of the self and fights against itself to do so. Renunciation lets go of craving without fighting the one who craves.'),
    items: [
      it('fasten', 'miss', 'Ich faste, bis ich zittere. Je mehr es wehtut, desto weniger Ego bleibt übrig.', 'I fast until I tremble. The more it hurts, the less ego is left.',
        'Härte gegen sich ist das zweite Extrem, die Selbstquälerei. Und der Wunsch, nicht zu sein, ist selbst Begehren (vibhava-taṇhā).',
        'Harshness against oneself is the second extreme, self-mortification. And the wish not to be is itself craving (vibhava-taṇhā).'),
      it('wein', 'real', 'Ich lasse das zweite Glas Wein stehen und merke, dass es leicht geht und sogar froh macht.', 'I leave the second glass of wine and notice that it is easy and even makes me glad.',
        'Entsagung, die froh macht, ist kein Kampf. Eine Freude, die nichts mit Sinnlichkeit zu tun hat, muss man nicht fürchten.',
        'Renunciation that makes glad is no fight. A joy that has nothing to do with sensuality need not be feared.'),
      it('satz', 'open', '„Ich lasse mich los.“', '“I let go of myself.”',
        'Ob das Entsagung oder Ich-Vernichtung ist, zeigt der Satz nicht. Es kommt darauf an, ob dahinter Freude am Loslassen steht oder Abscheu vor sich selbst.',
        'Whether this is renunciation or self-annihilation the sentence does not show. It depends on whether joy in letting go stands behind it or disgust with oneself.'),
      it('freude', 'miss', 'Wenn ich mich freue, misstraue ich mir sofort: Das ist bestimmt wieder das Ego.', 'When I feel joy, I distrust myself at once: that must be the ego again.',
        'Genau diese Angst überwindet der Bodhisatta, als er sich an die Freude unter dem Rosenapfelbaum erinnert und fragt, warum er sie fürchten sollte.',
        'This is exactly the fear the Bodhisatta overcomes when he remembers the joy under the rose-apple tree and asks why he should fear it.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('menge', false, 'Daran, wie viel ich verzichte.', 'By how much I renounce.',
          'Viel Verzicht kann Entsagung sein und wenig Verzicht Selbstbekämpfung. Die Menge entscheidet nicht.', 'Much renunciation can be renunciation and little can be self-combat. The amount does not decide.'),
        c('schmerz', false, 'Daran, ob es wehtut.', 'By whether it hurts.',
          'Entsagung kann wehtun, besonders am Anfang. Schmerz ist kein Kriterium, Feindschaft gegen sich selbst schon.', 'Renunciation can hurt, especially at the beginning. Pain is no criterion; hostility towards oneself is.'),
        c('kampf', true, 'Daran, ob ich gegen mich kämpfe oder das Begehren loslasse.', 'By whether I fight against myself or let go of craving.',
          'Genau das. Wer gegen sich kämpft, hat zwei Ichs, eins, das kämpft, und eins, das verliert.', 'Exactly. Whoever fights against themselves has two selves, one that fights and one that loses.'),
      ],
    },
    source: L(
      'Der Bodhisatta treibt die Askese bis an den Rand des Todes und erkennt, dass sie ihm keine Erkenntnis bringt. Dann erinnert er sich an die erste Versenkung unter dem Rosenapfelbaum und fragt: Warum fürchte ich diese Freude, die nichts mit Sinnlichkeit und nichts mit unheilsamen Zuständen zu tun hat (MN 36)? Der Weg zum Erwachen führt durch diese Freude, nicht gegen sie.',
      'The Bodhisatta pushes austerities to the edge of death and recognises that they bring him no knowledge. Then he remembers the first jhāna under the rose-apple tree and asks: why am I afraid of this pleasure that has nothing to do with sensuality and nothing to do with unskilful qualities (MN 36)? The path to awakening leads through this joy, not against it.'),
  },
  {
    id: 'niemand', kind: 'innen', map: 'nonduality', entry: 'niemand',
    real: L('Tun ohne Täter', 'Doing without a doer'),
    intro: L(
      'Beide sagen: Es gibt keinen kleinen Chef im Kopf. Der Near Miss folgert daraus, dass Üben und Verantwortung Illusion sind. Das Echte merkt, dass auch ohne Chef entschieden, versprochen und verletzt wird.',
      'Both say: there is no little boss in the head. The near miss concludes that practice and responsibility are illusions. The genuine thing notices that even without a boss, decisions are made, promises given and people hurt.'),
    items: [
      it('verletzt', 'miss', '„Ich habe dich verletzt? Da war niemand, der verletzt hat.“', '“I hurt you? There was no one who hurt.”',
        'Der Satz entzieht sich der Folge. Ob es einen Täter gibt oder nicht: Der Schmerz des anderen ist da, und er wartet auf eine Antwort.',
        'The sentence evades the consequence. Whether there is a doer or not, the other person’s pain is there and waits for an answer.'),
      it('stehen', 'real', 'Die Entscheidung fiel, ohne dass ich sie gemacht hätte. Jetzt stehe ich zu ihr.', 'The decision happened without my having made it. Now I stand by it.',
        'Hier fällt der Chef weg, aber nicht die Verantwortung. Zu einer Entscheidung stehen braucht keinen, der sie gemacht hat.',
        'Here the boss falls away, but not responsibility. Standing by a decision needs no one who made it.'),
      it('satz', 'open', '„Da ist niemand.“', '“There is no one here.”',
        'Der Satz allein entscheidet nichts. Er kann eine genaue Beobachtung sein oder eine Ausrede. Das zeigt sich erst daran, was er im Alltag tut.',
        'The sentence alone decides nothing. It can be a precise observation or an excuse. Only what it does in daily life shows which.'),
      it('ueben', 'miss', 'Üben ist sinnlos. Es gibt ja niemanden, der üben könnte.', 'Practice is pointless. There is no one who could practise.',
        'Aus einer Beobachtung wird ein Freibrief. Auch ohne Chef im Kopf wird weiter geübt oder nicht geübt, und das hat Folgen.',
        'An observation turns into a licence. Even without a boss in the head, practice happens or does not, and that has consequences.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('ichgefuehl', false, 'Daran, ob man noch ein Ich-Gefühl hat.', 'By whether one still has a sense of self.',
          'Ein Ich-Gefühl kann bei beiden kommen und gehen. Daran hängt die Unterscheidung nicht.', 'A sense of self can come and go in both. The distinction does not depend on it.'),
        c('folgen', true, 'Daran, ob das Getane noch zählt: Versprechen, Folgen, Wiedergutmachung.', 'By whether what was done still counts: promises, consequences, making amends.',
          'Genau das. Ohne Chef im Kopf bleibt alles, was getan wurde, getan.', 'Exactly. Without a boss in the head, everything that was done stays done.'),
        c('ueberzeugend', false, 'Daran, wie überzeugend jemand davon spricht.', 'By how convincingly someone speaks about it.',
          'Überzeugend sprechen können beide, der Near Miss oft besser.', 'Both can speak convincingly, the near miss often better.'),
      ],
    },
    source: L(
      'Die Karte hält fest: Vieles geschieht tatsächlich ohne einen kleinen Chef im Kopf. Aber auch ohne Chef im Kopf wird weiter entschieden, versprochen und verletzt. Ein Satz über das Ich entbindet nicht von dem, was getan wurde. Kant würde ergänzen: Auch wer „da ist niemand“ sagt, urteilt, und das „Ich denke“ begleitet den Satz (AA 3:108.19). Verantwortung hängt nicht an einem Chef im Kopf, sondern am Urteilen und Handeln, das weitergeht.',
      'The map states: much really does happen without a little boss in the head. But even without a boss in the head, decisions are made, promises given and people hurt. A statement about the self does not release one from what was done. Kant would add: whoever says “there is no one here” is judging, and the “I think” accompanies the sentence (AA 3:108.19). Responsibility does not depend on a boss in the head but on the judging and acting that go on.'),
  },
  {
    id: 'taub', kind: 'innen', map: 'nonduality', entry: 'taub',
    real: L('Gelassenheit', 'Calm'),
    intro: L(
      'Beide sind ruhig. Gelassenheit bleibt berührbar und lässt durch. Taubheit fühlt nichts mehr, alles wirkt fern oder wie hinter Glas. Diese Unterscheidung ist mehr als eine Feinheit: Taubheit kann ein Warnzeichen sein.',
      'Both are calm. Calm stays touchable and lets things through. Numbness feels nothing any more; everything seems far away or behind glass. This distinction is more than a subtlety: numbness can be a warning sign.'),
    items: [
      it('mutter', 'miss', 'Meine Mutter ist gestorben, und ich fühle nichts. Das muss Freiheit sein.', 'My mother has died, and I feel nothing. That must be freedom.',
        'Nichts zu fühlen, wo Trauer wäre, ist kein Beweis für Freiheit. Es kann Schock sein, der Zeit braucht, oder ein Abschalten, das Hilfe braucht.',
        'Feeling nothing where there would be grief is no proof of freedom. It can be shock that needs time, or a shutting down that needs help.'),
      it('dasein', 'real', 'Es tut weh, und ich kann es da sein lassen, ohne mich darin zu verlieren.', 'It hurts, and I can let it be there without losing myself in it.',
        'Das ist Gelassenheit: Der Schmerz ist da, und er überschwemmt nicht.',
        'This is calm: the pain is there, and it does not flood.'),
      it('satz', 'open', '„Mich bringt nichts mehr aus der Ruhe.“', '“Nothing throws me off balance any more.”',
        'Der Satz allein entscheidet nichts. Er kann tiefe Gelassenheit beschreiben oder eine Wand. Die Frage ist, ob noch etwas ankommt.',
        'The sentence alone decides nothing. It can describe deep calm or a wall. The question is whether anything still gets through.'),
      it('glas', 'miss', 'Seit Monaten fühlt sich alles unwirklich an, wie hinter Glas. Ich glaube, ich bin weit gekommen.', 'For months everything has felt unreal, as if behind glass. I think I have come a long way.',
        'Das beschreibt die Karte als Warnzeichen, nicht als Fortschritt. Wenn es dir so geht, sprich mit jemandem darüber: einer Ärztin, einem Therapeuten oder einer erfahrenen Lehrerin.',
        'The map describes this as a warning sign, not as progress. If this is how it is for you, talk to someone about it: a doctor, a therapist or an experienced teacher.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('ruhe', false, 'Daran, wie ruhig ich bin.', 'By how calm I am.',
          'Ruhig ist auch die Taubheit, oft ruhiger als die Gelassenheit.', 'Numbness is calm too, often calmer than calm itself.'),
        c('beruehrbar', true, 'Daran, ob ich noch berührbar bin und mich anderen zuwende.', 'By whether I can still be touched and turn towards others.',
          'Genau das. Gelassenheit wendet sich zu, Taubheit hält auf Abstand.', 'Exactly. Calm turns towards; numbness keeps at a distance.'),
        c('wegdruecken', false, 'Daran, ob ich Gefühle wegdrücken kann.', 'By whether I can push feelings away.',
          'Wegdrücken ist genau das, was die Taubheit tut. Gelassenheit muss nichts wegdrücken.', 'Pushing away is exactly what numbness does. Calm need not push anything away.'),
      ],
    },
    source: L(
      'Die Karte sagt: Gelassenheit gibt es wirklich. Aber Taubheit ist keine Freiheit. Wenn sich alles unwirklich oder wie hinter Glas anfühlt, ist das ein Warnzeichen, kein Fortschritt. Wer das an sich bemerkt, sollte es nicht allein mit Übung lösen wollen.',
      'The map says: calm really exists. But numbness is not freedom. If everything feels unreal or as if behind glass, that is a warning sign, not progress. Whoever notices this in themselves should not try to solve it with practice alone.'),
  },
  {
    id: 'impuls', kind: 'innen', map: 'nonduality', entry: 'impuls',
    real: L('Das Gefühl fühlen', 'Feeling the feeling'),
    intro: L(
      'Beide wollen sich nicht verstellen und nehmen Gefühle ernst. Der Near Miss hält den Impuls für das Gefühl und folgt ihm sofort. Das Echte fühlt das Gefühl ganz und wartet mit dem Handeln. Drei Dinge liegen hier dicht beieinander: die Körperempfindung (mir wird heiß), das Gefühl (ich bin wütend) und der Impuls (ich will zurückschlagen).',
      'Both refuse to pretend and take feelings seriously. The near miss takes the impulse for the feeling and follows it at once. The genuine thing feels the feeling fully and waits before acting. Three things lie close together here: the body sensation (I am getting hot), the feeling (I am angry) and the impulse (I want to hit back).'),
    items: [
      it('anschreien', 'miss', 'Ich war wütend, also habe ich ihn angeschrien. Alles andere wäre unehrlich gewesen.', 'I was angry, so I shouted at him. Anything else would have been dishonest.',
        'Die Wut war echt. Das Anschreien war ein Impuls. Ehrlich wäre auch der Satz „Ich bin wütend“ gewesen. Ein Gefühl zu haben ist das eine, ihm eine Handlung folgen zu lassen das andere.',
        'The anger was genuine. The shouting was an impulse. The sentence “I am angry” would have been honest too. Having a feeling is one thing, letting an action follow is another.'),
      it('warten', 'real', 'Mir wird heiß, und ich will zurückschlagen. Ich warte, fühle die Wut und sage dann: Das hat mich verletzt.', 'I am getting hot and want to hit back. I wait, feel the anger and then say: that hurt me.',
        'Empfindung, Gefühl und Impuls sind hier auseinandergehalten. Die Wut wird weder weggedrückt noch ausgeführt. Und das Gespräch findet trotzdem statt.',
        'Sensation, feeling and impulse are kept apart here. The anger is neither pushed down nor carried out. And the conversation still takes place.'),
      it('satz', 'open', '„Ich folge meinem Gefühl.“', '“I follow my feeling.”',
        'Der Satz allein entscheidet nichts. Er kann heißen: Ich nehme ernst, was ich fühle. Oder: Ich tue, wozu es mich drängt. Das Wort „folgen“ klingt schon nach Tun und verdeckt gerade den Unterschied, um den es geht.',
        'The sentence alone decides nothing. It can mean: I take seriously what I feel. Or: I do what I am driven to do. The word “follow” already sounds like doing and hides the very difference at issue.'),
      it('geschirr', 'miss', 'Im Wutraum habe ich eine Stunde lang Geschirr zerschlagen. Jetzt ist die Wut durchgefühlt.', 'In the rage room I smashed crockery for an hour. Now the anger has been felt through.',
        'Zerschlagen ist Tun. Eine Übersicht über 154 Studien fand: Was die Erregung senkt, verringert Wut. Was sie steigert, tut es im Ganzen nicht (Kjærvik und Bushman 2024).',
        'Smashing is doing. A review of 154 studies found: what lowers arousal reduces anger. What raises it, on the whole, does not (Kjærvik and Bushman 2024).'),
      it('traenen', 'real', 'Beim Abschied kommen mir die Tränen. Ich lasse sie laufen und bleibe dabei.', 'At the farewell tears come. I let them run and stay with it.',
        'Tränen sind kein Impuls, dem man folgt. Der Körper tut das von selbst, so wie der Atem sich ändert. Hier soll nichts bewirkt werden, es darf geschehen.',
        'Tears are not an impulse one follows. The body does this by itself, as breathing changes. Nothing is meant to be brought about here; it is allowed to happen.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('stark', false, 'Daran, wie stark das Gefühl ist.', 'By how strong the feeling is.',
          'Auch eine sehr starke Wut kann man fühlen, ohne ihr zu folgen, und auch ein leiser Ärger kann zuschlagen.', 'Even very strong anger can be felt without being followed, and even a quiet annoyance can lash out.'),
        c('zeigen', false, 'Daran, ob ich das Gefühl zeige oder für mich behalte.', 'By whether I show the feeling or keep it to myself.',
          'Wer fühlt, kann es auch sagen. Und wer schweigt, hat es vielleicht nur weggedrückt. Das wäre der Fehler auf der anderen Seite.', 'Whoever feels can also say so. And whoever stays silent may only have pushed it down. That would be the error on the other side.'),
        c('bewirken', true, 'Daran, ob ich bei dem bleibe, was gerade da ist, oder sofort etwas bewirken will.', 'By whether I stay with what is here now or want to bring something about at once.',
          'Genau das. Das Gefühl ist jetzt da. Der Impuls zielt auf etwas, das noch nicht ist.', 'Exactly. The feeling is here now. The impulse aims at something that is not yet.'),
      ],
    },
    source: L(
      'So zugespitzt hat es der Psychologe und spirituelle Lehrer Christian Meyer im Podcast „Evolution Yoga“: Fühlen ist gegenwärtig, der Impuls will etwas bewirken, was noch nicht ist. Das Nein zum sofortigen Impuls ist alt. Evagrius Ponticus schreibt über die Gedanken, die den Mönch bedrängen: Ob sie die Seele beunruhigen, liegt nicht bei uns. Ob sie verweilen und Leidenschaften wecken, schon (Praktikos 6). Paulus kennt Zorn ohne Sünde (Eph 4,26). Beim Buddha trifft den Geschulten der erste Pfeil, der Schmerz, aber nicht der zweite: Kummer und Widerstand, die man dazutut (SN 36.6). Und stark ist nach einem Hadith, wer sich im Zorn beherrscht (Bukhārī 6114). Carl Rogers hat das Missverständnis für die Psychotherapie ausgeräumt: Echtheit heißt nicht, impulsiv mit allem herauszuplatzen (Rogers u. a. 1967).\n\nEin Unterschied bleibt. Evagrius will den Gedanken nicht verweilen lassen, Meyer will das Gefühl gerade ganz fühlen. Die alten Quellen tragen also das Nein zum Impuls. Das Ja zum Fühlen muss sich an der eigenen Erfahrung zeigen.',
      'The psychologist and spiritual teacher Christian Meyer put it this pointedly in the podcast “Evolution Yoga”: feeling is present, the impulse wants to bring about something that is not yet. The no to the immediate impulse is old. Evagrius Ponticus writes about the thoughts that beset the monk: whether they disturb the soul is not up to us. Whether they linger and stir up passions is (Praktikos 6). Paul knows anger without sin (Eph 4:26). In the Buddha’s teaching the trained person is hit by the first arrow, the pain, but not by the second: the grief and resistance one adds to it (SN 36.6). And according to a hadith the strong one is the one who controls himself in anger (Bukhārī 6114). Carl Rogers cleared up the misunderstanding for psychotherapy: genuineness does not mean blurting out everything on impulse (Rogers et al. 1967).\n\nOne difference remains. Evagrius does not want the thought to linger, whereas Meyer wants the feeling to be felt fully. So the old sources support the no to the impulse. The yes to feeling has to prove itself in one’s own experience.'),
  },
  {
    id: 'jetzt', kind: 'innen', map: 'nonduality', entry: 'jetzt',
    real: L('Gegenwärtigkeit', 'Presence'),
    intro: L(
      'Beide sind hier und jetzt. Der Near Miss macht das Jetzt zum Wohnort, den man festhalten will, und erklärt Planen und Erinnern für unwichtig. Gegenwärtigkeit sieht klarer, auch das Morgen.',
      'Both are here and now. The near miss makes the now a dwelling place one wants to hold on to and declares planning and remembering unimportant. Presence sees more clearly, tomorrow included.'),
    items: [
      it('termine', 'miss', 'Ich mache keine Pläne mehr und vergesse Termine. Es zählt nur das Jetzt.', 'I no longer make plans and forget appointments. Only the now counts.',
        'Hier wird Gegenwart zur Ausrede. Wer andere warten lässt, ist nicht gegenwärtiger, nur unzuverlässiger.',
        'Here the present becomes an excuse. Whoever keeps others waiting is not more present, only less reliable.'),
      it('planen', 'real', 'Beim Planen bin ich ganz beim Planen.', 'When I plan, I am wholly with the planning.',
        'Planen ist auch etwas, das jetzt geschieht. Gegenwärtigkeit schließt die Zukunft nicht aus, sie denkt sie klarer.',
        'Planning is also something that happens now. Presence does not exclude the future; it thinks about it more clearly.'),
      it('satz', 'open', '„Ich lebe im Jetzt.“', '“I live in the now.”',
        'Der Satz allein entscheidet nichts. Entscheidend ist, ob das Jetzt ein klarerer Blick ist oder ein Ort, an dem man bleiben will.',
        'The sentence alone decides nothing. What decides is whether the now is a clearer view or a place one wants to stay.'),
      it('zurueck', 'miss', 'Wenn das Gefühl der Präsenz nachlässt, werde ich unruhig und will es zurück.', 'When the feeling of presence fades, I get restless and want it back.',
        'Hier wird Präsenz zum Zustand, den man festhalten will. Aber auch das Jetzt kommt und geht.',
        'Here presence becomes a state one wants to hold on to. But the now too comes and goes.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('zukunft', false, 'Daran, wie oft ich an die Zukunft denke.', 'By how often I think about the future.',
          'Gegenwärtig kann man auch beim Planen sein. Wie oft man an morgen denkt, entscheidet nichts.', 'One can be present while planning. How often one thinks of tomorrow decides nothing.'),
        c('intensiv', false, 'Daran, wie intensiv sich der Moment anfühlt.', 'By how intense the moment feels.',
          'Gerade die Intensität macht das Jetzt zum Wohnort. Gegenwärtigkeit braucht kein besonderes Gefühl.', 'It is the intensity that turns the now into a dwelling. Presence needs no special feeling.'),
        c('festhalten', true, 'Daran, ob das Jetzt ein Ort zum Festhalten wird oder ein klarerer Blick, auch auf morgen.', 'By whether the now becomes a place to hold on to or a clearer view, tomorrow included.',
          'Genau das. Gegenwärtigkeit hält nichts fest, auch nicht die Gegenwart.', 'Exactly. Presence holds on to nothing, not even the present.'),
      ],
    },
    source: L(
      'Die Karte sagt: Wer gegenwärtig ist, grübelt weniger und sieht klarer. Aber der Augenblick wird zum Wohnort gemacht, den man festhalten will, obwohl auch das Jetzt kommt und geht. Und Planen, Erinnern und Verantwortung für morgen gehören zum Leben.',
      'The map says: whoever is present broods less and sees more clearly. But the moment is turned into a dwelling one wants to hold on to, although the now too comes and goes. And planning, remembering and responsibility for tomorrow belong to life.'),
  },
  {
    id: 'akedia', kind: 'innen', map: 'christ', entry: 'akedia',
    real: L('Die dunkle Nacht', 'The dark night'),
    intro: L(
      'Beide sind Trockenheit im Gebet. Akedia, der Mittagsdämon, ist Überdruss, der sich abwendet. Die dunkle Nacht ist Trockenheit, die trotzdem sucht. Johannes vom Kreuz gibt drei Zeichen, um beides zu unterscheiden.',
      'Both are dryness in prayer. Acedia, the noonday demon, is weariness that turns away. The dark night is dryness that still seeks. John of the Cross gives three signs to tell them apart.'),
    items: [
      it('serien', 'miss', 'Beten bringt mir nichts mehr. Dafür habe ich an Serien und Einkaufen wieder richtig Freude.', 'Prayer does nothing for me any more. Instead I really enjoy series and shopping again.',
        'Das widerspricht dem ersten Zeichen: In der Nacht findet man Trost weder in den Dingen Gottes noch in den Geschöpfen. Wer sich anderswo tröstet, ist eher abgewandt als geläutert.',
        'This contradicts the first sign: in the night one finds consolation neither in the things of God nor in creatures. Whoever finds comfort elsewhere has rather turned away than been purified.'),
      it('sorge', 'real', 'Nichts tröstet mich mehr, weder im Gebet noch sonst. Und es quält mich, dass ich Gott vielleicht nicht mehr richtig diene.', 'Nothing comforts me any more, neither in prayer nor elsewhere. And it torments me that I may no longer be serving God rightly.',
        'Das sind das erste und das zweite Zeichen: kein Trost, nirgends, und die schmerzliche Sorge um Gott. Gerade diese Sorge fehlt der Lauheit.',
        'These are the first and second signs: no consolation anywhere, and the painful care about God. It is precisely this care that lukewarmness lacks.'),
      it('betrachten', 'open', 'Ich kann beim Beten nicht mehr nachdenken und mir nichts mehr vorstellen wie früher.', 'When praying I can no longer reflect and imagine as I used to.',
        'Das ist das dritte Zeichen, aber allein reicht es nicht. Es kann auch Erschöpfung sein. Erst zusammen mit den beiden anderen spricht es für die Nacht.',
        'This is the third sign, but on its own it is not enough. It can also be exhaustion. Only together with the other two does it point to the night.'),
      it('egal', 'miss', 'Es ist mir eigentlich egal geworden. Wozu beten, wozu bleiben?', 'It has actually become indifferent to me. Why pray, why stay?',
        'Das ist die Lauheit, die nicht mehr nach Gott fragt: Schwäche des Willens ohne Sorge, Gott zu dienen. In der Nacht dagegen bleibt die Sorge, und sie schmerzt.',
        'This is the lukewarmness that no longer asks about God: weakness of will without care for serving God. In the night, by contrast, the care remains, and it hurts.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides vor allem?', 'How do you mainly tell the two apart?'),
      options: [
        c('dauer', false, 'Daran, wie lange die Trockenheit schon dauert.', 'By how long the dryness has lasted.',
          'Beide können lange dauern. Die Dauer sagt nichts über die Richtung.', 'Both can last long. Duration says nothing about the direction.'),
        c('sorge', true, 'Daran, ob ich trotz der Trockenheit nach Gott frage und darunter leide, ihm vielleicht nicht zu dienen.', 'By whether, despite the dryness, I still ask about God and suffer from perhaps not serving him.',
          'Genau das, das zweite Zeichen. Die Nacht ist Trockenheit, die sucht. Die Akedia hat aufgehört zu suchen.', 'Exactly, the second sign. The night is dryness that seeks. Acedia has stopped seeking.'),
        c('regelmaessig', false, 'Daran, ob ich noch regelmäßig bete.', 'By whether I still pray regularly.',
          'Auch der Lauheit gelingt Regelmäßigkeit, und in der Nacht kann das Beten zerfallen. Die Form entscheidet nicht.', 'Lukewarmness can be regular too, and in the night prayer can fall apart. The form does not decide.'),
      ],
    },
    source: L(
      'Johannes vom Kreuz nennt drei Zeichen (Dunkle Nacht I,9). Erstens findet man keinen Trost in den Dingen Gottes und auch nicht in irgendetwas Geschaffenem. Zweitens bleibt das Gedächtnis mit schmerzlicher Sorge bei Gott, in der Furcht, ihm nicht zu dienen. Drittens kann man nicht mehr betrachten und sich vorstellen wie früher. Die Lauheit unterscheidet sich vor allem im zweiten: Ihr fehlt die Sorge, Gott zu dienen.',
      'John of the Cross names three signs (Dark Night I,9). First, one finds no consolation in the things of God nor in anything created. Second, the memory stays centred on God with painful care, fearing that one is not serving him. Third, one can no longer meditate and imagine as before. Lukewarmness differs above all in the second: it lacks the care about serving God.'),
  },
  {
    id: 'eingebung', kind: 'innen', map: 'christ', entry: 'eingebung',
    real: L('Echte Eingebung', 'Genuine inspiration'),
    intro: L(
      'Beide berufen sich auf den Geist. Es gibt Eingebung, und sie ist nicht auszulöschen. Die echte lässt sich prüfen, die falsche entzieht sich der Prüfung.',
      'Both appeal to the Spirit. Inspiration exists and is not to be quenched. The genuine kind lets itself be tested; the false kind evades testing.'),
    items: [
      it('verlassen', 'miss', 'Gott hat mir gesagt, dass ich meine Familie verlassen soll. Darüber spreche ich mit niemandem, die verstehen das nicht.', 'God has told me to leave my family. I talk to no one about it; they would not understand.',
        'Die Eingebung entzieht sich jeder Prüfung, gerade dort, wo sie andere betrifft. Ungeprüft ist sie von Wunsch und Eitelkeit nicht zu unterscheiden.',
        'The inspiration evades all testing, precisely where it affects others. Untested, it cannot be told from wish and vanity.'),
      it('begleiterin', 'real', 'Ich habe den Eindruck, Gott ruft mich zu etwas. Ich spreche mit meiner Begleiterin darüber und schaue, was daraus wächst.', 'I have the impression that God is calling me to something. I talk about it with my spiritual companion and watch what grows from it.',
        'Das ist der Weg, den Paulus beschreibt: den Geist nicht auslöschen und alles prüfen.',
        'This is the way Paul describes: not quenching the Spirit and testing everything.'),
      it('satz', 'open', '„Der Geist hat mir das eingegeben.“', '“The Spirit inspired me with this.”',
        'Der Satz allein entscheidet nichts. Es gibt Eingebung. Ob diese echt ist, zeigt sich erst an Prüfung und Früchten.',
        'The sentence alone decides nothing. Inspiration exists. Whether this one is genuine only shows in testing and fruits.'),
      it('haerter', 'miss', 'Seit dieser Eingebung bin ich ungeduldiger und härter mit anderen, aber ich bin mir ganz sicher.', 'Since this inspiration I have become more impatient and harsher with others, but I am completely sure.',
        'Die Früchte sprechen dagegen, und die Gewissheit beweist nichts. An den Früchten erkennt man den Baum, nicht an der Sicherheit des Gärtners.',
        'The fruits speak against it, and the certainty proves nothing. A tree is known by its fruit, not by the gardener’s confidence.'),
      it('ki', 'miss', 'Ich habe die KI gefragt, und sie hat bestätigt, dass meine Eingebung echt ist und ich eine besondere Aufgabe habe.', 'I asked the AI, and it confirmed that my inspiration is genuine and that I have a special task.',
        'Hier wird eine ungeprüfte Quelle mit einer zweiten aufgeladen. Sprachmodelle neigen dazu, das Gesagte zu spiegeln und zu bestätigen, und Menschen neigen dazu, automatischen Systemen mehr zu glauben als widersprechenden Hinweisen. Eine Prüfung ist das nicht, sondern ein Echo mit technischer Autorität.',
        'Here an untested source is charged with a second one. Language models tend to mirror and confirm what is said to them, and people tend to believe automated systems more than contradictory evidence. That is not testing but an echo with technical authority.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('sicher', false, 'Daran, wie stark und sicher sie sich anfühlt.', 'By how strong and certain it feels.',
          'Gewissheit fühlt sich bei Wunsch und Eitelkeit genauso an. Sie ist kein Kriterium.', 'Certainty feels just the same with wish and vanity. It is no criterion.'),
        c('ungewoehnlich', false, 'Daran, ob sie ungewöhnlich ist.', 'By whether it is unusual.',
          'Echte Eingebung kann ungewöhnlich sein oder ganz schlicht. Das Ungewöhnliche beweist nichts.', 'Genuine inspiration can be unusual or quite plain. The unusual proves nothing.'),
        c('pruefen', true, 'Daran, ob ich sie prüfen lasse und auf die Früchte achte.', 'By whether I let it be tested and attend to the fruits.',
          'Genau das. Echte Eingebung verträgt die Prüfung. Die falsche muss sich ihr entziehen.', 'Exactly. Genuine inspiration bears testing. The false kind has to evade it.'),
      ],
    },
    source: L(
      'Paulus schreibt: Löscht den Geist nicht aus! Prüft alles und behaltet das Gute (1 Thess 5,19.21). Und Jesus sagt: An ihren Früchten werdet ihr sie erkennen (Mt 7,16). Beides gehört zusammen: Wer nur das Erste hört, folgt jeder Eingebung. Wer nur das Zweite hört, löscht sie aus. Kant warnt in der Anthropologie, das Ausspähen der eigenen inneren Geschichte führe zur „Kopfverwirrung vermeinter höherer Eingebungen“ (AA 7:133.19). Sein Prüfstein ist die zweite Maxime des Denkens: an der Stelle jedes andern denken (AA 5:294.16). Und grundsätzlich: Wenn Gott zum Menschen wirklich spräche, könnte dieser doch niemals wissen, dass es Gott ist, der zu ihm spricht (AA 7:63.9). Das gilt ebenso für jede andere Quelle, die man nicht prüfen kann, eine KI eingeschlossen.',
      'Paul writes: do not quench the Spirit! Test everything and hold fast to what is good (1 Thess 5:19, 21). And Jesus says: you will know them by their fruits (Matt 7:16). Both belong together: whoever hears only the first follows every inspiration; whoever hears only the second quenches it. Kant warns in the Anthropology that spying on one’s own inner history leads to “confusion of the head through supposed higher inspirations” (AA 7:133.19). His touchstone is the second maxim of thinking: to think from the standpoint of everyone else (AA 5:294.16). And in principle: if God really spoke to a human being, the latter could still never know that it was God speaking to him (AA 7:63.9). The same holds for any other source one cannot test, an AI included.'),
  },
  {
    id: 'fana', kind: 'innen', map: 'islam', entry: 'angekommen',
    real: L('Entwerdung mit Rückkehr', 'Passing away with return'),
    intro: L(
      'Beide sprechen von Entwerdung (fanāʾ), und die Entwerdung ist ein echtes Ziel des Weges. Der Near Miss bleibt dort stehen: Für mich gibt es nichts mehr zu tun. Der Weg geht aber weiter ins Bleiben (baqāʾ), nüchtern zurück in die Welt und in die Pflichten.',
      'Both speak of passing away (fanāʾ), and passing away is a genuine goal of the path. The near miss stops there: there is nothing more to do for me. But the path goes on into abiding (baqāʾ), soberly back into the world and its duties.'),
    items: [
      it('nichtmehr', 'miss', 'Seit ich entworden bin, bete ich nicht mehr. Für mich gibt es nichts mehr zu tun.', 'Since I passed away, I no longer pray. There is nothing more to do for me.',
        'Das ist Entwerdung ohne Rückkehr, ein halber Weg. Wer nach dem Rausch die Welt und die Pflichten nicht wiederfindet, ist nicht weiter, sondern stehen geblieben.',
        'This is passing away without return, half a path. Whoever does not find the world and the duties again after the intoxication has not gone further but stopped.'),
      it('leiser', 'real', 'Nach jener Erfahrung bete ich wie vorher, nur stiller und dankbarer, und ich kümmere mich um meine Nachbarn.', 'After that experience I pray as before, only more quietly and gratefully, and I look after my neighbours.',
        'Das ist die Rückkehr ins Bleiben: Die Erfahrung verschwindet nicht, sie zeigt sich im Dienst.',
        'This is the return into abiding: the experience does not vanish; it shows itself in service.'),
      it('satz', 'open', '„Ich bin entworden.“', '“I have passed away.”',
        'Der Satz allein entscheidet nichts. Entwerdung ist echt. Ob jemand stehen geblieben ist oder zurückgekehrt, zeigt sich danach.',
        'The sentence alone decides nothing. Passing away is genuine. Whether someone has stopped or returned shows afterwards.'),
      it('zustand', 'miss', 'Ich will nur noch in diesen Zustand zurück. Der Alltag stört.', 'I only want to get back to that state. Everyday life gets in the way.',
        'Hier wird die Entwerdung zum Zustand, den man sammeln will. Auf der Karte grenzt das an „Zustände sammeln“: Ein Zustand kommt und geht, eine Station bleibt.',
        'Here passing away becomes a state one wants to collect. On the map this borders on “Collecting states”: a state comes and goes, a station remains.'),
    ],
    crit: {
      q: L('Woran unterscheidest du beides?', 'How do you tell the two apart?'),
      options: [
        c('tiefe', false, 'Daran, wie tief die Erfahrung war.', 'By how deep the experience was.',
          'Die Erfahrung kann bei beiden tief und echt sein. Der Unterschied liegt in dem, was danach kommt.', 'The experience can be deep and genuine in both. The difference lies in what comes after.'),
        c('rueckkehr', true, 'Daran, ob jemand nüchtern zurückkehrt, in die Pflichten und zu den Menschen.', 'By whether someone returns soberly, to the duties and to people.',
          'Genau das. Auf die Entwerdung folgt das Bleiben, und die höchste Station ist die Dienerschaft.', 'Exactly. Passing away is followed by abiding, and the highest station is servanthood.'),
        c('worte', false, 'Daran, ob jemand ekstatische Worte gebraucht.', 'By whether someone uses ecstatic words.',
          'Ekstatische Worte gibt es auf beiden Seiten. Ḥallāj und Bāyazīd werden von vielen Sufis gerade nicht verworfen.', 'Ecstatic words occur on both sides. Many Sufis precisely do not reject Ḥallāj and Bāyazīd.'),
      ],
    },
    source: L(
      'Hujwīrī berichtet, dass Junayd und seine Schüler die Nüchternheit (ṣaḥw) dem Rausch (sukr) vorziehen, im Unterschied zu den Anhängern Bāyazīds. Die Forschung zeigt allerdings, dass diese scharfe Gegenüberstellung der beiden Männer zum Teil eine spätere Typologie der Handbücher ist. Der Sache nach bleibt, was die Karte festhält: Auf die Entwerdung folgt das Bleiben, und wer nach dem Rausch die Welt nicht wiederfindet, hat einen halben Weg.',
      'Hujwīrī reports that Junayd and his followers prefer sobriety (ṣaḥw) to intoxication (sukr), unlike the followers of Bāyazīd. Research shows, however, that this sharp opposition of the two men is partly a later typology of the manuals. In substance, what the map states remains: passing away is followed by abiding, and whoever does not find the world again after the intoxication has half a path.'),
  },

  // ── protective pair ───────────────────────────────────────────────────────
  {
    id: 'depersonalisation', kind: 'schutz',
    title: L('Depersonalisation oder Nicht-Selbst?', 'Depersonalisation or not-self?'),
    links: [['buddha', 'depers'], ['nonduality', 'taub'], ['buddha', 'zeuge']],
    labels: {
      miss: L('Warnzeichen: Unterstützung holen', 'Warning sign: get support'),
      real: L('Kann zum Weg gehören', 'Can belong to the path'),
    },
    intro: L(
      'Meditation kann das Selbsterleben verändern. Die Forschung von Lindahl und Britton unterscheidet sechs solche Veränderungen: im erzählten Selbst, im Gefühl, dass Gedanken und Körper mir gehören, im Gefühl, Urheber meines Tuns zu sein, in der Verkörperung, in den Grenzen zwischen mir und der Welt und im Grundgefühl, überhaupt ein Selbst zu sein. Manche Meditierende erleben das als Einsicht in Nicht-Selbst, andere als Depersonalisation, und manche beides nacheinander.\n\nDiese Übung stellt nicht die Frage „Fortschritt oder Krankheit?“. Beides schließt sich nicht aus. Sie fragt: Woran erkenne ich, dass ich Unterstützung brauche? Sie ersetzt keine ärztliche oder psychotherapeutische Abklärung.',
      'Meditation can change the sense of self. Research by Lindahl and Britton distinguishes six such changes: in the narrative self, in the sense that thoughts and body belong to me, in the sense of being the author of my actions, in embodiment, in the boundaries between me and the world, and in the basic sense of being a self at all. Some meditators experience this as insight into not-self, others as depersonalisation, and some both, one after the other.\n\nThis exercise does not ask “progress or illness?”. The two do not exclude each other. It asks: how do I recognise that I need support? It does not replace a medical or psychotherapeutic assessment.'),
    items: [
      it('glas', 'miss', 'Seit dem Retreat fühlt sich alles unwirklich an, wie hinter Glas. Ich kann es nicht abstellen, es macht mir Angst, und ich schlafe kaum.', 'Since the retreat everything has felt unreal, as if behind glass. I cannot switch it off, it frightens me, and I hardly sleep.',
        'Hier treffen mehrere Kriterien zusammen, die in der Forschung für Unterstützung sprechen: kein Einfluss mehr auf das Erleben, Angst, Beeinträchtigung des Alltags. Ob es zugleich eine Stufe des Weges ist, ändert daran nichts.',
        'Several criteria that research names as calling for support come together here: no more control over the experience, fear, impairment of daily life. Whether it is also a stage of the path changes nothing about that.'),
      it('besitzen', 'real', 'Gedanken kommen und gehen, ohne dass ich sie besitze. Ich kann darüber sprechen, arbeiten, und wenn ich will, bin ich ganz in meinem Alltag.', 'Thoughts come and go without my owning them. I can talk about it, work, and when I want to, I am fully in my everyday life.',
        'Die Kriterien, die für Unterstützung sprechen, fehlen hier: Das Erleben ist steuerbar, der Alltag geht weiter, und ein kritischer Blick auf das eigene Erleben ist da. Ein Beweis für Einsicht ist das nicht, aber kein Warnzeichen.',
        'The criteria that call for support are absent here: the experience can be modulated, daily life goes on, and a critical look at one’s own experience is there. That is no proof of insight, but no warning sign either.'),
      it('satz', 'open', '„Ich habe kein Ich-Gefühl mehr.“', '“I no longer have a sense of self.”',
        'Der Satz allein entscheidet nichts. Er kann beides beschreiben. Entscheidend sind die Umstände: Steuerbarkeit, Leid, Dauer, Alltag, Vorgeschichte und ob man noch kritisch darauf schauen kann.',
        'The sentence alone decides nothing. It can describe either. What decides are the circumstances: control, distress, duration, daily life, history, and whether one can still look at it critically.'),
      it('lehrer', 'miss', 'Mein Lehrer sagt, das sei die Einsicht in Nicht-Selbst und ich solle weiterüben. Aber seit Monaten schaffe ich meine Arbeit nicht mehr.', 'My teacher says this is insight into not-self and I should keep practising. But for months I have not managed my work.',
        'Das ist der Kern der Forschung: Auch eine erwartete Stufe des Weges kann Unterstützung brauchen. Monatelange Beeinträchtigung ist ein Kriterium für sich, ganz gleich, wie die Erfahrung gedeutet wird.',
        'This is the core of the research: even an expected stage of the path can need support. Months of impairment are a criterion in themselves, however the experience is interpreted.'),
      it('figur', 'miss', 'Ich sehe mich von außen wie eine Figur in einem Traum, und ich bin sicher, dass das die Wahrheit über das Selbst ist.', 'I see myself from outside like a character in a dream, and I am certain that this is the truth about the self.',
        'Zwei Dinge fallen auf. Wer sich von außen sieht, hat noch einen Standort, den Beobachter. Und die Gewissheit lässt keinen kritischen Blick mehr zu. Die Forschung nennt die erhaltene kritische Haltung gegenüber dem eigenen Erleben als eigenes Kriterium.',
        'Two things stand out. Whoever sees themselves from outside still has a standpoint, the observer. And the certainty leaves no room for a critical look. Research names a preserved critical attitude towards one’s own experience as a criterion of its own.'),
    ],
    crit: {
      q: L('Was entscheidet, ob du Unterstützung suchen solltest?', 'What decides whether you should look for support?'),
      options: [
        c('texte', false, 'Ob die Erfahrung in den Lehrtexten als Stufe beschrieben ist.', 'Whether the experience is described as a stage in the teachings.',
          'Auch beschriebene Stufen können Unterstützung brauchen. Fortschritt und Pathologie schließen sich nach der Forschung nicht aus.', 'Described stages can need support too. According to research, progress and pathology do not exclude each other.'),
        c('kriterien', true, 'Leid, Kontrollverlust, Dauer, Beeinträchtigung im Alltag, die eigene Vorgeschichte und ob ich noch kritisch auf mein Erleben schauen kann, ganz gleich, ob es als Fortschritt gilt.', 'Distress, loss of control, duration, impairment of daily life, one’s own history, and whether I can still look critically at my experience, whether or not it counts as progress.',
          'Genau das. Diese Kriterien stammen aus Gesprächen mit Lehrerinnen und Meditierenden, von denen manche auch Kliniker waren.', 'Exactly. These criteria come from interviews with teachers and meditators, some of whom were also clinicians.'),
        c('lehrer', false, 'Ob mein Lehrer es für Fortschritt hält.', 'Whether my teacher considers it progress.',
          'Auch ein guter Lehrer kann Fortschritt richtig erkennen und trotzdem übersehen, dass Hilfe nötig ist. Die Forschung nennt auch die Fähigkeiten und Möglichkeiten des Lehrers als Kriterium.', 'Even a good teacher can rightly recognise progress and still overlook that help is needed. Research also names the teacher’s skills and resources as a criterion.'),
      ],
    },
    source: L(
      'Lindahl und Britton fanden, dass Veränderungen im Grundgefühl, überhaupt ein Selbst zu sein, am häufigsten belastend (64 %) und beeinträchtigend (50 %) waren. Sie setzen die Einsicht in Nicht-Selbst nicht mit Depersonalisation gleich, betonen aber, dass beide sich überschneiden können, besonders beim Verlust des Urhebergefühls und des Grundgefühls. Ein abgeschwächtes Selbst sei, auch wenn es angestrebt wird, kein Allheilmittel (Journal of Consciousness Studies 26, 2019).\n\nEine Folgestudie sammelte die Kriterien, nach denen Lehrerinnen und Meditierende über Unterstützung entscheiden: Steuerbarkeit, kritische Haltung, Leid, Dauer, Beeinträchtigung, Vorgeschichte, Umstände des Beginns, Wirkung danach und die Möglichkeiten des Lehrers. Fortschritt und Pathologie schließen sich dort nicht aus. Das DSM-5 betrachtet willentlich in der Meditation herbeigeführte Depersonalisation nicht als Störung, außer wenn man die Kontrolle darüber verliert und Angst und Abneigung gegen die Übung entwickelt (Frontiers in Psychology 11, 2020).\n\nKant hilft bei der Frage, was hier eigentlich verloren geht. Das „Ich denke“, das alle Vorstellungen begleiten können muss (AA 3:108.19), bleibt: Wer sagt „ich fühle mich unwirklich“, urteilt noch. Was in der Depersonalisation zerfällt, ist das erlebte Selbst. Der Dünkel „ich bin“, den die buddhistische Lehre für tilgbar hält (SN 22.89), ist noch etwas Drittes, und eine Depersonalisation tilgt ihn nicht.',
      'Lindahl and Britton found that changes in the basic sense of being a self at all were most often distressing (64%) and impairing (50%). They do not equate insight into not-self with depersonalisation, but stress that the two can overlap, especially in the loss of agency and of the basic sense of self. An attenuated self, even when it is aimed at, is no panacea (Journal of Consciousness Studies 26, 2019).\n\nA follow-up study collected the criteria by which teachers and meditators decide about support: control, critical attitude, distress, duration, impairment, history, circumstances of onset, impact afterwards, and the teacher’s resources. Progress and pathology do not exclude each other there. The DSM-5 does not regard depersonalisation voluntarily induced in meditation as a disorder, unless one loses control over it and develops fear and aversion towards the practice (Frontiers in Psychology 11, 2020).\n\nKant helps with the question of what is actually lost here. The “I think” that must be able to accompany all representations (AA 3:108.19) remains: whoever says “I feel unreal” is still judging. What falls apart in depersonalisation is the experienced self. The conceit “I am”, which Buddhist teaching holds to be eradicable (SN 22.89), is something third, and depersonalisation does not eradicate it.'),
    help: L(
      'Wenn du so etwas erlebst und es dich belastet, lange anhält oder deinen Alltag beeinträchtigt: Übe nicht allein im Stillen weiter. Sprich mit einer Ärztin oder einem Psychotherapeuten, und sag dazu, dass es mit Meditation zusammenhängt. Sprich auch mit einer erfahrenen Lehrerin.\n\nCheetah House ist eine gemeinnützige Organisation, gegründet von Willoughby Britton. Sie bietet forschungsgestützte Informationen über Schwierigkeiten mit Meditation, Einzelberatung und Selbsthilfegruppen, auf Englisch: [cheetahhouse.org](https://www.cheetahhouse.org).\n\nWenn Gedanken dazukommen, dir das Leben zu nehmen, hol sofort Hilfe: in Deutschland die Telefonseelsorge unter 0800 111 0 111 oder 0800 111 0 222, im Notfall 112.',
      'If you experience something like this and it distresses you, lasts long or impairs your daily life: do not keep practising alone in silence. Talk to a doctor or psychotherapist, and tell them it is connected with meditation. Talk to an experienced teacher too.\n\nCheetah House is a non-profit founded by Willoughby Britton. It offers research-based information about meditation-related difficulties, individual consultations and support groups, in English: [cheetahhouse.org](https://www.cheetahhouse.org).\n\nIf thoughts of ending your life come up, get help immediately: contact your local emergency number or a crisis line.'),
    end: L(
      'Nicht-Selbst und Depersonalisation können sich ähneln und sogar ineinander übergehen. Darum hilft hier kein Etikett, sondern ein Blick auf die Folgen: Kann ich steuern, ist der Alltag da, kann ich noch kritisch auf mein Erleben schauen, und bin ich den Menschen zugewandt?',
      'Not-self and depersonalisation can resemble each other and even pass into each other. That is why no label helps here, only a look at the consequences: can I modulate it, is daily life there, can I still look critically at my experience, and am I turned towards people?'),
  },

  // ── across the traditions ─────────────────────────────────────────────────
  {
    id: 'ichbin', kind: 'quer', answer: 'teils',
    title: L('„Ich bin …“', '“I am …”'),
    intro: L(
      'Fünf Sätze von vier Karten, alle mit „Ich bin“ oder dem, was man ist. Sind sie dieselbe Bewegung, oder nur dieselbe Formulierung?',
      'Five sentences from four maps, all about “I am” or what one is. Are they the same movement, or only the same wording?'),
    kinds: [
      { id: 'ding', de: 'Er macht aus dem Ganzen ein Ding, das man ist.', en: 'It turns the whole into a thing one is.' },
      { id: 'aneignung', de: 'Das Ich eignet sich das Ganze oder Gott an.', en: 'The self appropriates the whole or God.' },
      { id: 'echt', de: 'Er spricht aus einer Einung oder Entwerdung, in der kein Besitzer mehr spricht.', en: 'It speaks from a union or passing away in which no owner speaks any more.' },
    ],
    sentences: [
      { map: 'buddha', entry: 'glas', right: 'ding',
        fb: L('Die Karte führt diesen Satz in Klasse A, Verdinglichung. Aus „keine Grenze gefunden“ wird ein großes Bewusstsein, das man ist. Hier eignet sich nicht das Ich etwas an, sondern es macht ein Ding aus dem Grenzenlosen. Kant hat diesen Schluss als Paralogismus beschrieben: Aus dem leeren Ich, das alle Begriffe begleitet, wird eine denkende Substanz (AA 3:265.15).',
          'The map places this sentence in class A, reification. “No boundary found” turns into a great consciousness one is. Here the self does not appropriate something; it makes a thing of the boundless. Kant described this inference as a paralogism: the empty I that accompanies all concepts becomes a thinking substance (AA 3:265.15).') },
      { map: 'buddha', entry: 'inflation', right: 'aneignung',
        fb: L('Klasse E: Das Ich, das den Satz ausspricht, ist genau das Ich, um das es geht. Im Kanon heißt das der Dünkel „ich bin“ (asmimāna).',
          'Class E: the self that speaks the sentence is exactly the self in question. In the canon this is the conceit “I am” (asmimāna).') },
      { map: 'nonduality', entry: 'gott', right: 'aneignung',
        fb: L('Klasse E: Den Satz spricht ausgerechnet das Ich, das sich damit größer macht als je zuvor. Aus „nicht getrennt“ wird „ich bin etwas Besonderes“.',
          'Class E: the sentence is spoken by the very self that thereby makes itself bigger than ever. “Not separate” becomes “I am something special”.') },
      { map: 'christ', entry: 'freigeist', right: 'aneignung', half: ['echt'],
        fb: L('Klasse E: Einung ist das Ziel der Mystik, „wer sich an den Herrn bindet, ist ein Geist mit ihm“ (1 Kor 6,17). Der Freigeist macht daraus Gleichsetzung und schreibt sich Gottes Freiheit zu, bis hin zu „ich kann nicht mehr sündigen“.',
          'Class E: union is the goal of mysticism, “whoever is united to the Lord becomes one spirit with him” (1 Cor 6:17). The Free Spirit turns it into identity and claims God’s freedom for itself, up to “I can no longer sin”.') },
      { map: 'islam', entry: 'wahrheit', right: 'aneignung', half: ['echt'],
        fb: L('Hier entscheidet nicht der Wortlaut. Ḥallājs „Ich bin die Wahrheit“ gilt vielen Sufis als Wort aus der Entwerdung, in der nicht er spricht. Wer den Satz aber als Aussage über sich behält, spricht wie Pharao: „Ich bin euer höchster Herr“ (79:24). Die Karte führt den behaltenen Satz in E. Dieselben Worte tragen also zwei entgegengesetzte Bewegungen.',
          'Here the wording does not decide. For many Sufis, Ḥallāj’s “I am the Truth” is a word from passing away in which he is not the one speaking. But whoever keeps the sentence as a statement about himself speaks like Pharaoh: “I am your Lord most high” (79:24). The map places the kept sentence in E. So the same words carry two opposite movements.') },
    ],
    close: L(
      'Die Formulierung verbindet alle fünf, die Bewegung nicht. „Universales Bewusstsein“ verdinglicht (A), die anderen vier eignen sich etwas an (E). Und bei „Ich bin die Wahrheit“ zeigt die Islam-Karte, dass dieselben Worte aus der Entwerdung kommen oder Pharaos Anmaßung sein können. Das Kriterium liegt nicht im Satz, sondern darin, wer ihn behält.',
      'The wording connects all five, the movement does not. “Universal consciousness” reifies (A); the other four appropriate (E). And with “I am the Truth” the Islam map shows that the same words can come from passing away or be Pharaoh’s presumption. The criterion lies not in the sentence but in who keeps it.'),
  },
  {
    id: 'schon', kind: 'quer', answer: 'gleich',
    title: L('„Schon“', '“Already”'),
    intro: L(
      'Vier Sätze von vier Karten: schon erleuchtet, schon angekommen, schon auferstanden, schon entworden. Dieselbe Bewegung?',
      'Four sentences from four maps: already enlightened, already arrived, already risen, already passed away. The same movement?'),
    kinds: [
      { id: 'verschluckt', de: 'Das Schon verschluckt das Noch-nicht: Es gibt nichts mehr zu tun.', en: 'The already swallows the not-yet: there is nothing more to do.' },
      { id: 'hinweis', de: 'Ein Hinweis, dass nichts hinzugefügt werden muss, der das Üben trägt.', en: 'A pointer that nothing needs to be added, which carries practice.' },
      { id: 'besitz', de: 'Er macht aus dem Ziel einen Besitz, mit dem man sich über andere stellt.', en: 'It turns the goal into a possession with which one places oneself above others.' },
    ],
    sentences: [
      { map: 'buddha', entry: 'hongaku', right: 'verschluckt', half: ['hinweis'],
        fb: L('Klasse C. Dōgens Ausgangszweifel trifft genau diesen Satz: Wenn wir ursprünglich erleuchtet sind, warum üben alle Buddhas? Seine Antwort macht aus dem Schon einen Hinweis: Übung ist Vollzug der Erleuchtung, nicht ihr Ersatz.',
          'Class C. Dōgen’s initial doubt hits exactly this sentence: if we are originally enlightened, why do all Buddhas practise? His answer turns the already into a pointer: practice is the enactment of enlightenment, not its substitute.') },
      { map: 'nonduality', entry: 'schon', right: 'verschluckt', half: ['hinweis'],
        fb: L('Klasse C. Die Karte sagt: Es muss nichts hinzugefügt werden, das ist wahr. Aber aus einem Hinweis wird eine Ausrede. Ein Satz, der auf etwas zeigt, ersetzt nicht das Hinschauen.',
          'Class C. The map says: nothing needs to be added, that is true. But a pointer becomes an excuse. A sentence that points at something does not replace looking.') },
      { map: 'christ', entry: 'schon', right: 'verschluckt', half: ['hinweis'],
        fb: L('Klasse C. Das Reich Gottes ist „mitten unter euch“ (Lk 17,21). Aber das Schon verschluckt hier das Noch-nicht, und Paulus spottet: „Ihr seid schon satt, ihr seid schon reich geworden“ (1 Kor 4,8).',
          'Class C. The kingdom of God is “among you” (Luke 17:21). But here the already swallows the not-yet, and Paul mocks: “Already you are filled, already you have become rich” (1 Cor 4:8).') },
      { map: 'islam', entry: 'angekommen', right: 'verschluckt', half: ['hinweis'],
        fb: L('Klasse C. Entwerdung ist ein echtes Ziel. Aber Entwerdung ohne Bleiben ist ein halber Weg. Junayd stellt die Nüchternheit über den Rausch, weil der Nüchterne zurückgekehrt ist.',
          'Class C. Passing away is a genuine goal. But passing away without abiding is half a path. Junayd places sobriety above intoxication because the sober one has returned.') },
    ],
    close: L(
      'Hier ist es wirklich dieselbe Bewegung, auf allen vier Karten in Klasse C: Das Schon verschluckt das Noch-nicht. Verschieden sind die Wege zurück. Dōgen macht Übung zum Vollzug der Erleuchtung, Paulus hält Schon und Noch-nicht zusammen, die Sufis verlangen nach der Entwerdung das Bleiben, und die Nondualitätskarte unterscheidet Hinweis und Ausrede. Dieselbe Bewegung heißt also nicht derselbe Weg.',
      'Here it really is the same movement, in class C on all four maps: the already swallows the not-yet. What differs are the ways back. Dōgen makes practice the enactment of enlightenment, Paul holds already and not-yet together, the Sufis require abiding after passing away, and the Nonduality map distinguishes pointer from excuse. So the same movement does not mean the same path.'),
  },
  {
    id: 'welt', kind: 'quer', answer: 'teils',
    title: L('„Die Welt ist nichts“', '“The world is nothing”'),
    intro: L(
      'Vier Sätze von vier Karten über den Wert der Welt. Dieselbe Bewegung, oder nur dieselbe Formulierung?',
      'Four sentences from four maps about the worth of the world. The same movement, or only the same wording?'),
    kinds: [
      { id: 'entwertet', de: 'Er erklärt die Welt für wertlos oder nicht wirklich.', en: 'It declares the world worthless or unreal.' },
      { id: 'loest', de: 'Er löst vom Anhaften, ohne die Welt zu entwerten.', en: 'It loosens attachment without devaluing the world.' },
      { id: 'lesart', de: 'Das hängt allein an der Lesart.', en: 'That depends entirely on how it is read.' },
    ],
    sentences: [
      { map: 'buddha', entry: 'nihil', right: 'entwertet',
        fb: L('Klasse B. Leerheit ist bedingtes Entstehen, nicht Nicht-Sein. Nāgārjuna warnt: Falsch ergriffen zerstört sie wie eine falsch gepackte Schlange.',
          'Class B. Emptiness is dependent arising, not non-being. Nāgārjuna warns: wrongly grasped it destroys like a snake seized the wrong way.') },
      { map: 'nonduality', entry: 'illusion', right: 'entwertet',
        fb: L('Klasse B. Die Dinge sind weniger fest und weniger getrennt, als sie aussehen. Aber „nicht so fest wie gedacht“ heißt nicht „nicht vorhanden“. Der Schmerz des anderen ist echt genug.',
          'Class B. Things are less solid and less separate than they seem. But “not as solid as thought” does not mean “not there”. The other person’s pain is real enough.') },
      { map: 'christ', entry: 'gnosis', right: 'entwertet',
        fb: L('Klasse B. Die Schöpfung wird zum Unfall. Dagegen steht: „Es war sehr gut“ (Gen 1,31) und „Das Wort ist Fleisch geworden“ (Joh 1,14).',
          'Class B. Creation becomes an accident. Against this stands: “It was very good” (Gen 1:31) and “The Word became flesh” (John 1:14).') },
      { map: 'islam', entry: 'gefaengnis', right: 'lesart', half: ['entwertet', 'loest'],
        fb: L('Dieser Satz ist ein Hadith: Die Welt ist das Gefängnis des Gläubigen (Muslim 2956). Der Wortlaut ist also rechtgläubig. Zum Near Miss wird er erst, wenn die Welt als Schöpfung gemeint ist statt als Anhaften. Der Koran zeigt Gottes Zeichen „an den Horizonten und in ihnen selbst“ (41:53).',
          'This sentence is a hadith: the world is the prison of the believer (Muslim 2956). So the wording is orthodox. It only becomes a near miss when the world as creation is meant instead of the world as attachment. The Qur’an shows God’s signs “on the horizons and within themselves” (41:53).') },
    ],
    close: L(
      'Teils. Drei Sätze tun dasselbe: Sie entwerten die Welt (B). Beim vierten entscheidet der Wortlaut gar nichts, denn er steht im Islam als Hadith und ist dort rechtgläubig. Ob er ein Near Miss ist, hängt allein daran, ob man die Welt als Anhaften liest oder als Schöpfung. Dieselben Worte können also auf der Mitte stehen oder daneben.',
      'Partly. Three sentences do the same: they devalue the world (B). With the fourth, the wording decides nothing at all, for in Islam it stands as a hadith and is orthodox there. Whether it is a near miss depends solely on whether one reads the world as attachment or as creation. So the same words can stand on the middle or beside it.'),
  },
  {
    id: 'liefert', kind: 'quer', answer: 'worte',
    title: L('„Es liefert“', '“It delivers”'),
    intro: L(
      'Vier Sätze von vier Karten: Gott, das Universum oder der Geist liefern, was ich will. Dieselbe Bewegung?',
      'Four sentences from four maps: God, the universe or the mind deliver what I want. The same movement?'),
    kinds: [
      { id: 'mittel', de: 'Gott wird zum Mittel für meine Zwecke.', en: 'God becomes a means to my ends.' },
      { id: 'geist', de: 'Der eigene Geist wird zur Instanz, die die Welt macht.', en: 'One’s own mind becomes the authority that makes the world.' },
      { id: 'bitten', de: 'Ein Bitten, das Gott Gott sein lässt.', en: 'An asking that lets God be God.' },
    ],
    sentences: [
      { map: 'christ', entry: 'lieferant', right: 'mittel', half: ['bitten'],
        fb: L('Klasse D. Bitten ist erlaubt: „Bittet und es wird euch gegeben“ (Mt 7,7). Hier aber wird Gott zum Mittel. Eckhart: Manche lieben Gott, wie sie eine Kuh lieben, wegen der Milch und des Käses.',
          'Class D. Asking is allowed: “Ask and it will be given you” (Matt 7:7). But here God becomes a means. Eckhart: some love God the way they love a cow, for its milk and cheese.') },
      { map: 'islam', entry: 'lieferant', right: 'mittel', half: ['bitten'],
        fb: L('Klasse D. Bitten ist erwünscht: „Ruft mich an, so erhöre ich euch“ (40:60). Der Koran beschreibt aber auch den, der Gott „am Rande“ dient: Trifft ihn Gutes, ist er zufrieden, trifft ihn eine Prüfung, kehrt er um (22:11).',
          'Class D. Asking is desired: “Call upon me, I will answer you” (40:60). But the Qur’an also describes the one who serves God “on the edge”: if good befalls him he is content, if a trial befalls him he turns back (22:11).') },
      { map: 'nonduality', entry: 'manifest', right: 'geist',
        fb: L('Klasse A. Hier gibt es keinen Gott, der benutzt wird. Aus „Gedanken prägen mein Erleben“ wird „Wünsche steuern die Welt“. Wer krank oder arm ist, ist dann selbst schuld.',
          'Class A. There is no God being used here. “Thoughts shape my experience” becomes “wishes steer the world”. Whoever is ill or poor is then to blame.') },
      { map: 'buddha', entry: 'manifest', right: 'geist',
        fb: L('Klasse A. Dhp 1 („Der Geist geht allen Dingen voran“) meint die Ethik der Absicht, nicht Weltschöpfung. Auch Yogācāra erklärt am Ende den Geist für leer.',
          'Class A. Dhp 1 (“Mind precedes all things”) means the ethics of intention, not world-creation. Even Yogācāra in the end declares the mind empty.') },
    ],
    close: L(
      'Nur ähnliche Worte, verschiedene Bewegungen. In den beiden theistischen Karten wird Gott zum Mittel (D): Die Beziehung bleibt, aber sie wird zum Geschäft. In den beiden anderen gibt es niemanden, der benutzt wird. Dort wird der eigene Geist zur weltschaffenden Instanz (A). Wer beide Fehler gleichsetzt, übersieht, wie verschieden sie zu heilen sind: hier die Beziehung zurechtrücken, dort das Ding wieder auflösen.',
      'Only similar words, different movements. In the two theistic maps God becomes a means (D): the relationship remains but turns into a deal. In the other two there is no one being used. There one’s own mind becomes the world-making authority (A). Whoever equates the two errors overlooks how differently they are healed: here setting the relationship right, there dissolving the thing again.'),
  },
];
