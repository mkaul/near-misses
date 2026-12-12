// Hand-written probes for the self-examination with the Buddhism map.
// Per class: s = screening probe, p = second probe, g = counter-check.
// Probe options: w = 2 clear signal, 1 hint, 0 none (order is mixed on purpose).
// Counter-check: `to` = the class a correction tips over into;
// option kipp = 2 tips over, 1 leans, 0 holds.
// Canon references were checked against translations (Ṭhānissaro,
// dhammatalks.org; Sujato, SuttaCentral) before entering them.

const o = (id, w, de, en) => ({ id, w, de, en });
const k = (id, kipp, de, en, fbDe, fbEn) => ({ id, kipp, de, en, fb: { de: fbDe, en: fbEn } });

export default {
  map: 'buddha',
  classes: {
    A: {
      s: {
        de: 'Angenommen, das, worauf dein Satz zeigt, wäre in zehn Jahren nicht mehr erfahrbar, etwa weil Krankheit oder Alter deinen Geist verändert haben. Was dann?',
        en: 'Suppose that what your statement points to could no longer be experienced in ten years, because illness or age had changed your mind. What then?',
        options: [
          o('bedingt', 0, 'Dann wäre es vergangen wie alles Bedingte. Mein Satz müsste das aushalten.', 'Then it would have passed like everything conditioned. My statement would have to bear that.'),
          o('unberuehrt', 2, 'Das kann nicht geschehen. Worauf mein Satz zeigt, hängt nicht von Bedingungen ab.', 'That cannot happen. What my statement points to does not depend on conditions.'),
          o('hoffen', 1, 'Ich hoffe, dass etwas davon bliebe, auch wenn ich es nicht mehr merke.', 'I hope something of it would remain, even if I no longer noticed it.'),
        ],
      },
      p: {
        de: 'Wie sprichst du über das, worauf dein Satz zeigt, wenn du es jemandem erklärst?',
        en: 'How do you speak about what your statement points to when you explain it to someone?',
        options: [
          o('zuhause', 1, 'Mit Wörtern wie Grund, Quelle oder Zuhause, ohne sie ganz wörtlich zu meinen.', 'With words like ground, source or home, without meaning them quite literally.'),
          o('erscheinung', 0, 'Als etwas, das sich zeigt, wenn bestimmte Bedingungen da sind.', 'As something that shows itself when certain conditions are present.'),
          o('eigentlich', 2, 'Als das, was ich eigentlich bin und immer schon war.', 'As what I really am and always have been.'),
        ],
      },
      g: {
        to: 'B',
        text: {
          de: 'Wer die Ewigkeitsansicht durchschaut, landet leicht bei ihrem Gegenteil: Dann gibt es eben gar nichts. Der Buddha nennt beide Sätze, „ich habe ein Selbst“ und „ich habe kein Selbst“, ein Dickicht von Ansichten (MN 2).',
          en: 'Whoever sees through the view of eternity easily lands in its opposite: then there is nothing at all. The Buddha calls both statements, “I have a self” and “I have no self”, a thicket of views (MN 2).',
        },
        q: { de: 'Was bleibt, wenn du das Bleibende loslässt?', en: 'What remains when you let go of what remains?' },
        options: [
          k('nichts', 2, 'Nichts. Dann ist eben alles leer und letztlich gleichgültig.', 'Nothing. Then everything is just empty and ultimately indifferent.',
            'Das ist der Kipppunkt nach B, Vernichtung. Aus dem Verzicht auf ein bleibendes Selbst wird eine neue Behauptung über das, was ist. Im Profil zählt diese Antwort für B.',
            'This is the tipping point into B, annihilation. Giving up a lasting self turns into a new claim about what is. In the profile this answer counts for B.'),
          k('entstehen', 0, 'Das Entstehen und Vergehen, das ich weiterhin sehe und das weiterhin wirkt.', 'The arising and passing away that I still see and that still has effects.',
            'Das ist die Mitte, die SN 12.15 beschreibt: Wer das Entstehen der Welt sieht, kann nicht „es gibt nicht“ sagen, und wer ihr Vergehen sieht, nicht „es gibt“.',
            'This is the middle described in SN 12.15: whoever sees the arising of the world cannot say “it does not exist”, and whoever sees its passing cannot say “it exists”.'),
          k('weissnicht', 0, 'Ich weiß es nicht, und das ist unbequem.', 'I don’t know, and that is uncomfortable.',
            'Das Nichtwissen auszuhalten, ohne es mit einer der beiden Antworten zu füllen, steht der Mitte näher als jede Antwort. Die Unbequemlichkeit gehört dazu.',
            'Bearing the not-knowing without filling it with either answer is closer to the middle than any answer. The discomfort is part of it.'),
        ],
      },
    },

    B: {
      s: {
        de: 'Ändert dein Satz etwas daran, wie wichtig dir das ist, was du heute tust?',
        en: 'Does your statement change how much what you do today matters to you?',
        options: [
          o('beruhigen', 1, 'Manchmal benutze ich ihn, um mich zu beruhigen, wenn mir etwas misslungen ist.', 'Sometimes I use it to calm myself when something has gone wrong.'),
          o('wirkt', 0, 'Eher im Gegenteil: Gerade weil nichts fest ist, wirkt alles, was ich tue.', 'Rather the opposite: precisely because nothing is fixed, everything I do has effects.'),
          o('unwichtig', 2, 'Er macht es unwichtiger. Wenn letztlich nichts ist, kommt es nicht so darauf an.', 'It makes it matter less. If ultimately nothing is, it does not count for much.'),
        ],
      },
      p: {
        de: 'Was erhoffst du dir, wenn du an das Ende denkst, an den Tod oder an das Ziel der Übung?',
        en: 'What do you hope for when you think of the end, of death or of the goal of practice?',
        options: [
          o('nichtsmehr', 2, 'Dass dann endlich nichts mehr ist.', 'That at last there will be nothing more.'),
          o('offen', 0, 'Ich lasse das offen. Auf diese Frage gibt der Buddha absichtlich keine Antwort.', 'I leave it open. The Buddha deliberately gives no answer to that question.'),
          o('ruhe', 1, 'Ruhe. Was genau, ist mir nicht so wichtig.', 'Rest. What exactly does not matter much to me.'),
        ],
      },
      g: {
        to: 'A',
        text: {
          de: 'Wer die Vernichtungsansicht loslässt, greift leicht nach dem Gegenteil: einem Selbst, das doch bleibt. Yamaka glaubte, ein Erwachter werde nach dem Tod vernichtet. Sāriputta bringt ihn davon ab, ohne ihm ein Selbst als Ersatz anzubieten. Er fragt ihn, ob er den Vollendeten schon zu Lebzeiten in den Daseinsgruppen oder außerhalb davon festmachen kann (SN 22.85).',
          en: 'Whoever lets go of the view of annihilation easily grasps at the opposite: a self that remains after all. Yamaka believed that an awakened one is annihilated at death. Sāriputta talks him out of it without offering him a self in its place. He asks whether he can pin down the Tathāgata, even in this life, in the aggregates or apart from them (SN 22.85).',
        },
        q: { de: 'Wenn nicht nichts: was dann?', en: 'If not nothing, then what?' },
        options: [
          k('selbst', 2, 'Dann muss es doch etwas Bleibendes geben, ein wahres Selbst.', 'Then there must be something lasting after all, a true self.',
            'Das ist der Kipppunkt nach A, Verdinglichung. Die Leere wird durch etwas Festes ersetzt. Im Profil zählt diese Antwort für A.',
            'This is the tipping point into A, reification. The emptiness is replaced by something solid. In the profile this answer counts for A.'),
          k('zaehlt', 0, 'Das, was ich jetzt tue und erlebe, zählt, auch wenn es nicht meins ist.', 'What I do and experience now counts, even though it is not mine.',
            'Das hält die Mitte: Handeln wirkt, ohne dass ein Handelnder dahinterstehen muss. Kamma ernst nehmen, ohne ein Selbst daraus zu machen.',
            'This holds the middle: actions have effects without an agent having to stand behind them. Taking kamma seriously without making a self of it.'),
          k('keineantwort', 0, 'Ich brauche darauf keine Antwort, um anders zu handeln.', 'I don’t need an answer to that in order to act differently.',
            'Das ist nah an der Haltung, mit der der Buddha solche Fragen beiseitelegt: Sie führen nicht zum Ende des Leidens. Achte nur darauf, dass „keine Antwort brauchen“ nicht still zu „es ist ohnehin alles egal“ wird.',
            'This is close to the attitude with which the Buddha sets such questions aside: they do not lead to the end of suffering. Just watch that “not needing an answer” does not quietly become “it’s all indifferent anyway”.'),
        ],
      },
    },

    C: {
      s: {
        de: 'Gab es eine Situation, in der dein Satz dir half, etwas nicht zu tun: eine Entschuldigung, eine Abmachung, eine Regel, eine Übung?',
        en: 'Was there a situation in which your statement helped you not to do something: an apology, an agreement, a rule, a practice?',
        options: [
          o('ja', 2, 'Ja. Wenn es letztlich niemanden gibt, der etwas schuldet, muss sich auch niemand entschuldigen.', 'Yes. If ultimately there is no one who owes anything, no one needs to apologise either.'),
          o('leichter', 0, 'Nein. Er macht es mir eher leichter, solche Dinge zu tun.', 'No. It rather makes it easier for me to do such things.'),
          o('gedacht', 1, 'Ich habe so gedacht, es dann aber doch getan.', 'I thought that way, but then did it anyway.'),
        ],
      },
      p: {
        de: 'Jemand kritisiert ein bestimmtes Verhalten von dir, konkret und nicht ganz zu Unrecht. Was geschieht in dir?',
        en: 'Someone criticises a specific behaviour of yours, concretely and not entirely without reason. What happens in you?',
        options: [
          o('pruefen', 0, 'Ich prüfe die Kritik wie jede andere. Mein Satz schützt mich nicht davor.', 'I examine the criticism like any other. My statement does not shield me from it.'),
          o('ebene', 2, 'Ich denke oder sage, dass das auf der Ebene, um die es mir geht, keine Rolle spielt.', 'I think or say that on the level that matters to me it plays no role.'),
          o('darueber', 1, 'Ich höre zu, merke aber, dass ich innerlich darüber stehe.', 'I listen, but notice that inwardly I stand above it.'),
        ],
      },
      g: {
        to: 'D',
        text: {
          de: 'Wer merkt, dass er sich hinter der letzten Wahrheit versteckt, kann ins Gegenteil kippen: nur noch Regeln befolgen, und die Einsicht gilt als verdächtig. Das Festhalten an Regeln und Riten ist selbst eine der zehn Fesseln, die dritte (AN 10.13). Ob Regeln und Gelübde fruchtbar sind, misst Ānanda daran, ob dabei heilsame Zustände wachsen und unheilsame schwinden (AN 3.78).',
          en: 'Whoever notices hiding behind the ultimate truth can tip into the opposite: only following rules, with insight now under suspicion. Clinging to rules and rites is itself one of the ten fetters, the third (AN 10.13). Ānanda measures whether precepts and practices are fruitful by whether wholesome states grow and unwholesome ones decline (AN 3.78).',
        },
        q: { de: 'Was tritt an die Stelle der großen Sätze?', en: 'What takes the place of the big statements?' },
        options: [
          k('regeln', 2, 'Feste Regeln. Die sind wenigstens sicher.', 'Fixed rules. At least they are safe.',
            'Das ist der Kipppunkt nach D: Das Mittel wird zum Ziel, die Regel zum Aufenthaltsort. Im Profil zählt diese Antwort für D.',
            'This is the tipping point into D: the means becomes the goal, the rule a place to stay. In the profile this answer counts for D.'),
          k('verhalten', 0, 'Das Verhalten, an dem sich zeigt, ob die Einsicht trägt.', 'Conduct, which shows whether the insight holds.',
            'Das ist die Mitte der zwei Wahrheiten: Die letzte zeigt sich in der konventionellen, nicht an ihr vorbei. sīla als Ausdruck der Einsicht, nicht als ihr Ersatz.',
            'This is the middle of the two truths: the ultimate shows itself in the conventional, not by going around it. sīla as the expression of insight, not as its substitute.'),
          k('beides', 1, 'Ich wechsle zwischen beidem, ohne zu wissen, was wann gilt.', 'I switch between the two without knowing which applies when.',
            'Das ist ehrlich, und die Unsicherheit ist kein Fehler. Ānandas Maßstab hilft im Einzelfall: Was lässt hier heilsame Zustände wachsen? Im Profil zählt diese Antwort als leiser Hinweis auf D.',
            'That is honest, and the uncertainty is not a mistake. Ānanda’s measure helps in each case: what makes wholesome states grow here? In the profile this answer counts as a faint hint at D.'),
        ],
      },
    },

    D: {
      s: {
        de: 'Stell dir vor, dein Satz wäre morgen vollständig verwirklicht. Was würdest du am meisten vermissen?',
        en: 'Imagine your statement were completely realised tomorrow. What would you miss most?',
        options: [
          o('nichts', 0, 'Nichts Bestimmtes. Wofür es gut war, wäre ja da.', 'Nothing in particular. What it was good for would be there.'),
          o('ueben', 1, 'Das Üben selbst, den Rhythmus, die Gemeinschaft.', 'The practice itself, the rhythm, the community.'),
          o('zustand', 2, 'Den Zustand, der sich beim Üben einstellt.', 'The state that arises during practice.'),
        ],
      },
      p: {
        de: 'Woran misst du, ob du auf dem Weg vorankommst?',
        en: 'How do you measure whether you are making progress on the path?',
        options: [
          o('erfahrungen', 2, 'An Erfahrungen, Zuständen oder Stufen, die ich erreicht habe.', 'By experiences, states or stages I have reached.'),
          o('alltag', 0, 'Daran, ob Gier, Ablehnung und Verblendung im Alltag weniger werden.', 'By whether greed, aversion and delusion lessen in daily life.'),
          o('menge', 1, 'An der Menge und Regelmäßigkeit meiner Übung.', 'By the amount and regularity of my practice.'),
        ],
      },
      g: {
        to: 'C',
        text: {
          de: 'Wer merkt, dass er am Mittel hängt, wirft es leicht zu früh weg. Im Gleichnis vom Floß wird das Floß benutzt, um überzusetzen, und erst am anderen Ufer zurückgelassen (MN 22).',
          en: 'Whoever notices clinging to the means easily throws it away too early. In the simile of the raft, the raft is used to cross over and only left behind on the far shore (MN 22).',
        },
        q: { de: 'Was machst du mit dem Mittel, an dem du gehangen hast?', en: 'What do you do with the means you were clinging to?' },
        options: [
          k('weg', 2, 'Ich lasse es ganz weg. Wer verstanden hat, braucht keine Methode.', 'I drop it altogether. Whoever has understood needs no method.',
            'Das ist der Kipppunkt nach C, Ebenenkollaps: Was am anderen Ufer gilt, soll schon mitten im Fluss gelten. Im Profil zählt diese Antwort für C.',
            'This is the tipping point into C, collapse of levels: what holds on the far shore is supposed to hold already in mid-stream. In the profile this answer counts for C.'),
          k('wozu', 0, 'Ich benutze es weiter, frage aber öfter, wozu.', 'I keep using it, but ask more often what for.',
            'Das ist der Gebrauch, den das Gleichnis meint: das Floß tragen lassen, statt es zu tragen.',
            'This is the use the simile means: letting the raft carry you instead of carrying the raft.'),
          k('ufer', 0, 'Ich weiß nicht, ob ich schon am anderen Ufer bin.', 'I don’t know whether I have reached the far shore yet.',
            'Genau diese Frage schützt vor beiden Fehlern. Solange sie offen ist, spricht viel dafür, das Floß zu behalten.',
            'Exactly this question protects against both errors. As long as it is open, there is much to be said for keeping the raft.'),
        ],
      },
    },

    E: {
      s: {
        de: 'Wenn du von deinem Satz oder der Einsicht dahinter erzählst: wozu?',
        en: 'When you tell others about your statement or the insight behind it: what for?',
        options: [
          o('fragen', 0, 'Um zu fragen oder etwas zu teilen, nicht um etwas zu zeigen.', 'To ask or to share something, not to show something.'),
          o('ueberlegen', 1, 'Ich erzähle selten davon, merke aber, dass ich mich über andere stelle, die es nicht sehen.', 'I rarely talk about it, but notice that I place myself above others who don’t see it.'),
          o('anerkennung', 2, 'Es tut gut, wenn andere merken, wie weit ich gekommen bin.', 'It feels good when others notice how far I have come.'),
        ],
      },
      p: {
        de: 'Wie geht es dir, wenn jemand anderes deinen Satz besser sagt oder tiefer zu verstehen scheint?',
        en: 'How do you feel when someone else says your statement better or seems to understand it more deeply?',
        options: [
          o('vergleichen', 1, 'Ich prüfe, ob das wirklich stimmt.', 'I check whether that is really true.'),
          o('kraenkt', 2, 'Es kränkt mich ein wenig.', 'It hurts me a little.'),
          o('freue', 0, 'Ich freue mich. Es ist ja nicht meins.', 'I am glad. It is not mine anyway.'),
        ],
      },
      g: {
        to: 'E',
        text: {
          de: 'Wer seinen Stolz auf die Einsicht bemerkt, macht sich leicht klein: Ich habe nichts verstanden, ich bin ein schlechter Übender. Auch das ist Vergleichen. Wer sich für gleich, überlegen oder unterlegen hält, gerät deswegen in Streit, heißt es in Sn 4.9. Der Dünkel „ich bin“ überlebt sogar die Ansicht über das Selbst (SN 22.89).',
          en: 'Whoever notices pride in an insight easily makes themselves small: I have understood nothing, I am a poor practitioner. That too is comparing. Whoever considers themselves equal, superior or inferior gets into disputes because of it, says Sn 4.9. The conceit “I am” even survives the view of self (SN 22.89).',
        },
        q: { de: 'Was geschieht, wenn du den Stolz auf deine Einsicht bemerkst?', en: 'What happens when you notice pride in your insight?' },
        options: [
          k('klein', 2, 'Ich halte mich für einen schlechten Übenden und die Einsicht für wertlos.', 'I consider myself a poor practitioner and the insight worthless.',
            'Das ist dieselbe Klasse mit umgekehrtem Vorzeichen: „schlechter als“ ist so sehr Dünkel wie „besser als“. Im Profil zählt diese Antwort weiter für E.',
            'This is the same class with the sign reversed: “worse than” is as much conceit as “better than”. In the profile this answer counts for E again.'),
          k('verstecken', 1, 'Ich verstecke sie, damit niemand denkt, ich sei stolz.', 'I hide it so that nobody thinks I am proud.',
            'Verbergen kann helfen, aber es kann auch eine Pose werden: Dann wohnt der Besitzer jetzt im Versteck. Im Profil zählt diese Antwort als leiser Hinweis auf E.',
            'Hiding can help, but it can also become a pose: then the owner now lives in the hiding place. In the profile this answer counts as a faint hint at E.'),
          k('stehenlassen', 0, 'Ich sehe das Vergleichen und lasse beides stehen, die Einsicht und den Stolz, ohne mich daran zu messen.', 'I see the comparing and let both stand, the insight and the pride, without measuring myself by them.',
            'Das ist die Bewegung, die die Klasse vorschlägt: den Besitzer ansehen, statt den Besitz zu polieren oder wegzuwerfen.',
            'This is the movement the class suggests: looking at the owner instead of polishing the possession or throwing it away.'),
        ],
      },
    },

    F: {
      s: {
        de: 'Wenn dich etwas Schmerzhaftes trifft, ein Verlust oder eine Kränkung: was macht dein Satz damit?',
        en: 'When something painful hits you, a loss or an insult: what does your statement do with it?',
        options: [
          o('abstand', 1, 'Er bringt schnell Abstand. Manchmal frage ich mich, ob zu schnell.', 'It quickly brings distance. Sometimes I wonder whether too quickly.'),
          o('nichtfuehlen', 2, 'Er hilft mir, gar nicht erst hinzufühlen. Es betrifft mich ja nicht wirklich.', 'It helps me not to feel it in the first place. It doesn’t really concern me.'),
          o('weh', 0, 'Es tut weh, und der Satz hilft mir, keine Geschichte obendrauf zu setzen.', 'It hurts, and the statement helps me not to add a story on top.'),
        ],
      },
      p: {
        de: 'Wie haben dich Menschen, die dir nahestehen, erlebt, seit dieser Satz für dich wichtig ist?',
        en: 'How have people close to you experienced you since this statement became important to you?',
        options: [
          o('waermer', 0, 'Zugewandter und eher wärmer.', 'More attentive and rather warmer.'),
          o('ruhiger', 1, 'Ruhiger. Ob auch wärmer, weiß ich nicht.', 'Calmer. Whether also warmer, I don’t know.'),
          o('ferner', 2, 'Ferner, kühler oder schwerer erreichbar.', 'More distant, cooler or harder to reach.'),
        ],
      },
      g: {
        to: 'F',
        text: {
          de: 'Wer seine Kühle bemerkt, wirft sich leicht ins Gefühl und ertrinkt darin. Im Gleichnis von den zwei Pfeilen fühlt der Übende den ersten Schmerz, fügt aber keinen zweiten hinzu: Kummer, Klagen, Verzweiflung (SN 36.6). Hinfühlen heißt nicht, sich dem Gefühl auszuliefern.',
          en: 'Whoever notices their coldness easily throws themselves into feeling and drowns in it. In the simile of the two arrows, the practitioner feels the first pain but does not add a second one: sorrow, lamentation, distress (SN 36.6). Feeling into something does not mean surrendering to the feeling.',
        },
        q: { de: 'Was geschieht, wenn du wieder hinfühlst?', en: 'What happens when you feel into it again?' },
        options: [
          k('versinken', 2, 'Ich versinke darin und erzähle mir die Geschichte immer wieder.', 'I sink into it and tell myself the story over and over.',
            'Das ist der zweite Pfeil. Der nahe Feind wechselt nur die Seite: aus Gleichgültigkeit wird Mitleiden, das niemandem hilft. Im Profil zählt diese Antwort weiter für F.',
            'This is the second arrow. The near enemy only changes sides: indifference turns into a suffering-with that helps no one. In the profile this answer counts for F again.'),
          k('durch', 0, 'Es ist mehr Schmerz da als vorher, aber er geht durch.', 'There is more pain than before, but it passes through.',
            'Das ist der erste Pfeil ohne den zweiten. Mehr Schmerz zu spüren ist hier kein Rückschritt, sondern das Ende der Umgehung.',
            'This is the first arrow without the second. Feeling more pain is not a setback here but the end of bypassing.'),
          k('hin', 0, 'Ich spüre es, und es zieht mich zu den Menschen hin, nicht von ihnen weg.', 'I feel it, and it draws me towards people, not away from them.',
            'Das ist die Probe, an der sich Gleichmut von Gleichgültigkeit unterscheidet: Er wendet sich zu.',
            'This is the test that tells equanimity from indifference: it turns towards.'),
        ],
      },
    },

    G: {
      s: {
        de: 'Woher stammt dein Satz, und was gehört in seiner Herkunft dazu, das du nicht mitgenommen hast?',
        en: 'Where does your statement come from, and what belongs with it in its origin that you have not taken along?',
        options: [
          o('kurs', 1, 'Ich habe ihn aus einem Buch oder Kurs. Den Zusammenhang kenne ich kaum.', 'I have it from a book or course. I hardly know the context.'),
          o('mitnehmen', 0, 'Ich kenne den Zusammenhang und nehme ihn mit, auch wo er unbequem ist.', 'I know the context and take it along, also where it is uncomfortable.'),
          o('drumherum', 2, 'Er stammt aus einer Tradition, aber das Drumherum aus Ethik, Gemeinschaft und Ziel brauche ich nicht.', 'It comes from a tradition, but I don’t need the surroundings of ethics, community and goal.'),
        ],
      },
      p: {
        de: 'Wofür setzt du die Übung ein, zu der dein Satz gehört?',
        en: 'What do you use the practice your statement belongs to for?',
        options: [
          o('wohl', 1, 'Für mein Wohlbefinden. Das Ende des Leidens ist eher ein fernes Ideal.', 'For my well-being. The end of suffering is more of a distant ideal.'),
          o('funktionieren', 2, 'Vor allem, um besser zu funktionieren: Leistung, Schlaf, Stress.', 'Above all to function better: performance, sleep, stress.'),
          o('ende', 0, 'Für das Ende von Gier, Hass und Verblendung, auch wenn das unbequem wird.', 'For the end of greed, hatred and delusion, even when that becomes uncomfortable.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer bemerkt, dass ihm ein Stück fehlt, verwirft leicht auch das Stück, das er hat: Wenn es nicht im vollständigen Pfad steht, taugt es nichts. Die Kālāmer schickt der Buddha zur eigenen Prüfung: Was führt, wenn man es übt, zu Wohl und Glück, und was zu Leid (AN 3.65)?',
          en: 'Whoever notices that a piece is missing easily rejects the piece they have as well: if it is not part of the complete path, it is worthless. The Buddha sends the Kālāmas to test for themselves: what, when practised, leads to welfare and happiness, and what to suffering (AN 3.65)?',
        },
        q: { de: 'Was machst du mit dem Stück, das du aus dem Zusammenhang genommen hattest?', en: 'What do you do with the piece you had taken out of its context?' },
        options: [
          k('wegwerfen', 2, 'Ich werfe es weg. Ohne den ganzen Pfad ist es wertlos.', 'I throw it away. Without the whole path it is worthless.',
            'Das ist dieselbe Klasse in umgekehrter Richtung: Auch das Verwerfen löst ein Stück aus dem Zusammenhang, nur diesmal das Stück, das trägt. Im Profil zählt diese Antwort weiter für G.',
            'This is the same class in reverse: rejecting also detaches a piece from its context, only this time the piece that carries. In the profile this answer counts for G again.'),
          k('ergaenzen', 0, 'Ich behalte es und frage, welches Pfadglied fehlt.', 'I keep it and ask which path factor is missing.',
            'Das ist die Bewegung zurück, die die Klasse vorschlägt: ergänzen statt ersetzen.',
            'This is the way back the class suggests: completing instead of replacing.'),
          k('kennenlernen', 0, 'Ich will erst den Zusammenhang kennenlernen, bevor ich entscheide.', 'I want to get to know the context first before I decide.',
            'Das ist die Prüfung, zu der der Buddha die Kālāmer schickt, und keine Ausrede, solange du sie wirklich angehst.',
            'This is the testing the Buddha sends the Kālāmas to, and no excuse as long as you really take it up.'),
        ],
      },
    },
  },
};
