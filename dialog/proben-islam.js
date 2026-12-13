// Hand-written probes for the self-examination with the Islam map.
// Same structure as proben-buddha.js. Counter-check targets follow the
// map's own entries: A → B ("the empty God"), B → A ("everything is God"),
// C → D ("the right words"), D → C ("beyond the law"), E → F ("God is only
// a judge"), F → G (hope without fear), G → G (the pendulum between "it is
// all written" and "by my own strength").
// Sources checked: Qur'an 42:11, 6:103, 22:37, 15:99 (with Ibn Kathīr),
// 39:53, 7:56 on quran.com; Tirmidhī 2517 on sunnah.com (graded hasan,
// called munkar by Yaḥyā ibn Saʿīd; the animal is not named).

const o = (id, w, de, en) => ({ id, w, de, en });
const k = (id, kipp, de, en, fbDe, fbEn) => ({ id, kipp, de, en, fb: { de: fbDe, en: fbEn } });

export default {
  map: 'islam',
  classes: {
    A: {
      s: {
        de: 'Jemand, den du achtest, spricht von Gott ganz anders, als dein Satz es tut. Was denkst du?',
        en: 'Someone you respect speaks of God quite differently from your statement. What do you think?',
        options: [
          o('still', 1, 'Ich höre zu, bin aber im Stillen sicher, dass mein Bild stimmt.', 'I listen, but quietly I am sure that my image is right.'),
          o('irrt', 2, 'Dann irrt er. Mein Satz sagt, wie Gott ist.', 'Then he is wrong. My statement says what God is like.'),
          o('akbar', 0, 'Allāhu akbar: Gott ist größer, auch als mein Satz.', 'Allāhu akbar: God is greater, also than my statement.'),
        ],
      },
      p: {
        de: 'Wenn du an Gottes Nähe denkst: Wie sprichst du von ihr?',
        en: 'When you think of God’s nearness: how do you speak of it?',
        options: [
          o('halsschlagader', 0, 'Er ist mir näher als meine Halsschlagader, und doch ist nichts ihm gleich.', 'He is nearer to me than my jugular vein, and yet nothing is like him.'),
          o('alles', 2, 'Gott ist alles, was ist, auch ich. Es gibt keinen Abstand mehr.', 'God is everything that is, including me. There is no distance any more.'),
          o('deutlich', 1, 'Ich stelle ihn mir recht deutlich vor, auch wenn ich weiß, dass das nur ein Bild ist.', 'I imagine him quite clearly, even though I know it is only an image.'),
        ],
      },
      g: {
        to: 'B',
        text: {
          de: 'Wer merkt, dass er Gott festgelegt hat, verneint leicht alles: Dann ist Gott so erhaben, dass er weder hört noch spricht noch nahe ist. Der Koran hält beides in einem Vers zusammen: Nichts ist ihm gleich, und er ist der Hörende, der Sehende (42:11).',
          en: 'Whoever notices having pinned God down easily negates everything: then God is so exalted that he neither hears nor speaks nor is near. The Qur’an holds both together in one verse: there is nothing like him, and he is the All-Hearing, the All-Seeing (42:11).',
        },
        q: { de: 'Was bleibt, wenn du dein Bild von Gott verneinst?', en: 'What remains when you negate your image of God?' },
        options: [
          k('leer', 2, 'Ein Gott, von dem man nichts sagen kann und der nicht antwortet.', 'A God of whom nothing can be said and who does not answer.',
            'Das ist der Kipppunkt nach B: aus dem festgelegten Gott wird der leere Gott. Die Karte führt ihn als Eintrag „Der leere Gott“. Im Profil zählt diese Antwort für B.',
            'This is the tipping point into B: the pinned-down God becomes the empty God. The map has him as the entry “The empty God”. In the profile this answer counts for B.'),
          k('hoert', 0, 'Der Nahe, der hört, auch wenn ich ihn mir nicht vorstellen kann.', 'The Near One who hears, even if I cannot imagine him.',
            'Das ist die Bewegung, die die Karte vorschlägt: erst verneinen, dann bejahen. Das Bild lassen, ohne die Nähe zu verlieren.',
            'This is the movement the map suggests: first negate, then affirm. Letting go of the image without losing the nearness.'),
          k('bete', 0, 'Ich weiß es nicht, und ich bete trotzdem.', 'I don’t know, and I pray anyway.',
            'Beten ohne Bild ist kein Mangel. Es wendet sich an den, der hört, ohne ihn festzulegen.',
            'Praying without an image is not a lack. It turns to the one who hears, without pinning him down.'),
        ],
      },
    },

    B: {
      s: {
        de: 'Was macht dein Satz mit deinem Anteil an der Welt: Essen, Ehe, Arbeit, Freude?',
        en: 'What does your statement do with your share of the world: food, marriage, work, joy?',
        options: [
          o('ablenkung', 1, 'Ich halte das eher für Ablenkung vom Eigentlichen.', 'I consider it rather a distraction from what really matters.'),
          o('zeichen', 0, 'Er lässt mich das als Zeichen und Gabe sehen, mit Maß.', 'It lets me see it as a sign and a gift, with measure.'),
          o('wertlos', 2, 'Die Welt ist nichts wert. Je weniger ich von ihr habe, desto besser.', 'The world is worth nothing. The less I have of it, the better.'),
        ],
      },
      p: {
        de: 'Wie sieht deine Frömmigkeit im Alltag aus?',
        en: 'What does your devotion look like in everyday life?',
        options: [
          o('nacht', 2, 'Ich bete die Nacht hindurch, faste, wo ich kann, und meide, was Freude macht.', 'I pray through the night, fast wherever I can and avoid what gives joy.'),
          o('mass', 0, 'Ich halte das Maß, wie der Prophet es hielt: beten und schlafen, fasten und essen.', 'I keep the measure the Prophet kept: praying and sleeping, fasting and eating.'),
          o('mehr', 1, 'Ich tue mehr, als verlangt ist, und lasse dafür anderes liegen.', 'I do more than is required and let other things go for it.'),
        ],
      },
      g: {
        to: 'A',
        text: {
          de: 'Wer merkt, dass er Gott und Welt verneint hat, greift leicht nach dem Gegenteil: Dann ist eben alles Gott, und jedes Gefühl der Nähe ist Gott selbst. Der Koran sagt beides: Die Blicke erfassen ihn nicht, er aber erfasst die Blicke (6:103).',
          en: 'Whoever notices having negated God and the world easily grasps at the opposite: then everything is God, and every feeling of nearness is God himself. The Qur’an says both: no vision can encompass him, but he encompasses all vision (6:103).',
        },
        q: { de: 'Was geschieht, wenn du Gott in der Welt wiederfindest?', en: 'What happens when you find God in the world again?' },
        options: [
          k('allesgott', 2, 'Dann ist alles Gott, auch ich. Es gibt nichts als ihn.', 'Then everything is God, including me. There is nothing but him.',
            'Das ist der Kipppunkt nach A: aus dem leeren Gott wird der Gott, der in allem aufgeht. Die Karte führt ihn als Eintrag „Alles ist Gott“. Im Profil zählt diese Antwort für A.',
            'This is the tipping point into A: the empty God turns into a God who dissolves into everything. The map has him as the entry “Everything is God”. In the profile this answer counts for A.'),
          k('zeichen', 0, 'Ich sehe seine Zeichen in allem, ohne die Dinge für ihn zu halten.', 'I see his signs in everything without taking the things for him.',
            'Das ist die Mitte der Karte: Die Welt ist voller Zeichen, und die Zeichen sind nicht er.',
            'This is the middle of the map: the world is full of signs, and the signs are not him.'),
          k('anteil', 0, 'Ich nehme meinen Anteil an der Welt wieder an, dankbar und mit Maß.', 'I accept my share of the world again, gratefully and with measure.',
            'Das ist die Bewegung zurück, die die Karte vorschlägt: „Vergiss nicht deinen Anteil an der Welt“ (28:77).',
            'This is the way back the map suggests: “Do not forget your share of the world” (28:77).'),
        ],
      },
    },

    C: {
      s: {
        de: 'Hat dein Satz dir schon einmal geholfen, etwas nicht zu tun: ein Gebet, das Fasten, eine Wiedergutmachung?',
        en: 'Has your statement ever helped you not to do something: a prayer, the fast, making amends?',
        options: [
          o('formen', 2, 'Ja. Wer die Wahrheit kennt, ist an die äußeren Formen nicht mehr so gebunden.', 'Yes. Whoever knows the truth is no longer so bound by the outward forms.'),
          o('gedanke', 1, 'Der Gedanke kam, aber ich habe es dann doch getan.', 'The thought came, but then I did it anyway.'),
          o('leichter', 0, 'Nein. Er macht mir das eher leichter.', 'No. It rather makes it easier for me.'),
        ],
      },
      p: {
        de: 'Jemand sagt dir, dass du ein Gebot vernachlässigst. Was antwortest du innerlich?',
        en: 'Someone tells you that you are neglecting a commandment. What do you answer inwardly?',
        options: [
          o('erhaben', 1, 'Ich höre zu, fühle mich aber darüber erhaben.', 'I listen, but feel above it.'),
          o('stufe', 2, 'Auf meiner Stufe geht es um das Herz, nicht um die Form.', 'At my stage it is about the heart, not the form.'),
          o('pruefe', 0, 'Ich prüfe es. Die Erkenntnis entbindet nicht vom Dienst.', 'I examine it. Insight does not release me from service.'),
        ],
      },
      g: {
        to: 'D',
        text: {
          de: 'Wer merkt, dass er den Weg überspringen wollte, klammert sich leicht an die Form: Nur die richtigen Worte und die korrekte Haltung zählen. Beim Opfer sagt der Koran: Weder ihr Fleisch noch ihr Blut erreicht Gott, sondern eure Gottesfurcht (22:37).',
          en: 'Whoever notices having wanted to skip the path easily clings to the form: only the right words and the correct posture count. Of the sacrifice the Qur’an says: neither their meat nor their blood reaches God, but your piety reaches him (22:37).',
        },
        q: { de: 'Was tritt an die Stelle der Erkenntnis, die dich vom Weg freisprechen sollte?', en: 'What takes the place of the insight that was to release you from the path?' },
        options: [
          k('form', 2, 'Die genaue Form. Wer sie korrekt erfüllt, ist auf der sicheren Seite.', 'The exact form. Whoever fulfils it correctly is on the safe side.',
            'Das ist der Kipppunkt nach D: die Schale statt des Kerns. Die Karte führt ihn als Eintrag „Die richtigen Worte“. Im Profil zählt diese Antwort für D.',
            'This is the tipping point into D: the shell instead of the kernel. The map has it as the entry “The right words”. In the profile this answer counts for D.'),
          k('dienst', 0, 'Der Dienst, in dem sich zeigt, ob die Erkenntnis trägt.', 'Service, in which it shows whether the insight holds.',
            'Das ist die Rückkehr, von der die Karte spricht: Die höchste Station ist die Dienerschaft.',
            'This is the return the map speaks of: the highest station is servanthood.'),
          k('schwanke', 1, 'Ich schwanke zwischen beidem.', 'I waver between the two.',
            'Das ist ehrlich. Eine Frage hilft im Einzelfall: Erreicht das hier Gott, oder nur die Form? Im Profil zählt diese Antwort als leiser Hinweis auf D.',
            'That is honest. One question helps in each case: does this reach God, or only the form? In the profile this answer counts as a faint hint at D.'),
        ],
      },
    },

    D: {
      s: {
        de: 'Stell dir vor, beim Gebet oder beim Dhikr bliebe jede besondere Erfahrung aus, monatelang. Was dann?',
        en: 'Imagine that every special experience during prayer or dhikr stayed away, for months. What then?',
        options: [
          o('weiter', 0, 'Ich würde weiter beten. Das Gebet gilt Gott, nicht dem Zustand.', 'I would keep praying. Prayer is for God, not for the state.'),
          o('wozu', 2, 'Dann wüsste ich nicht mehr, wozu ich bete.', 'Then I would no longer know what I pray for.'),
          o('zusteht', 1, 'Ich würde weiter beten, aber mit dem Gefühl, dass mir etwas vorenthalten wird.', 'I would keep praying, but with the feeling that something is being withheld from me.'),
        ],
      },
      p: {
        de: 'Wofür betest du am ehesten?',
        en: 'What do you mostly pray for?',
        options: [
          o('richtig', 1, 'Damit ich alles richtig gemacht und nichts versäumt habe.', 'So that I have done everything right and missed nothing.'),
          o('lohn', 2, 'Damit es mir gut geht, oder für den Lohn im Paradies.', 'So that things go well for me, or for the reward in paradise.'),
          o('gott', 0, 'Um Gottes willen, auch wenn ich dabei nichts bekomme.', 'For God’s sake, even if I get nothing from it.'),
        ],
      },
      g: {
        to: 'C',
        text: {
          de: 'Wer merkt, dass er an der Schale hängt, wirft sie leicht ganz weg: Auf das Herz kommt es an, also brauche ich Gebet und Fasten nicht. Doch die Schale schützt den Kern. Der Koran sagt: Diene deinem Herrn, bis die Gewissheit zu dir kommt (15:99). Ibn Kathīr versteht unter der Gewissheit den Tod und weist die Lesart zurück, sie sei eine Erkenntnis, nach der der Dienst ende.',
          en: 'Whoever notices clinging to the shell easily throws it away altogether: it is the heart that matters, so I need neither prayer nor fasting. Yet the shell protects the kernel. The Qur’an says: worship your Lord until certainty comes to you (15:99). Ibn Kathīr takes certainty to mean death and rejects the reading that it is a realisation after which worship ends.',
        },
        q: { de: 'Was machst du mit der Form, an der du gehangen hast?', en: 'What do you do with the form you were clinging to?' },
        options: [
          k('lassen', 2, 'Ich lasse sie. Wer Gott im Herzen hat, braucht die äußeren Formen nicht mehr.', 'I let it go. Whoever has God in the heart no longer needs the outward forms.',
            'Das ist der Kipppunkt nach C: den Weg überspringen. Die Karte führt ihn als Eintrag „Jenseits des Gesetzes“. Im Profil zählt diese Antwort für C.',
            'This is the tipping point into C: skipping the path. The map has it as the entry “Beyond the law”. In the profile this answer counts for C.'),
          k('wem', 0, 'Ich halte sie weiter und frage öfter, wem sie dient.', 'I keep it and ask more often whom it serves.',
            'Das ist die Bewegung, die die Karte vorschlägt: die Schale behalten und nach dem Kern fragen.',
            'This is the movement the map suggests: keeping the shell and asking about the kernel.'),
          k('trocken', 0, 'Ich halte sie auch dann, wenn sie trocken ist.', 'I keep it even when it is dry.',
            'Treue ohne Zustand sucht Gott und nicht das Erleben. Achte nur darauf, dass sie nicht zur Pflichterfüllung um ihrer selbst willen wird.',
            'Faithfulness without states seeks God and not the experience. Just watch that it does not become duty for its own sake.'),
        ],
      },
    },

    E: {
      s: {
        de: 'Wenn du von deinem Satz oder deiner Frömmigkeit erzählst: Was willst du damit?',
        en: 'When you tell others about your statement or your devotion: what do you want from it?',
        options: [
          o('sehen', 2, 'Ehrlich gesagt: Es tut gut, wenn andere sehen, wie ernst ich es meine.', 'Honestly: it feels good when others see how seriously I mean it.'),
          o('weniger', 1, 'Ich erzähle selten davon, merke aber, dass ich andere für weniger weit halte.', 'I rarely talk about it, but notice that I consider others less far along.'),
          o('teilen', 0, 'Etwas teilen oder fragen, nicht etwas zeigen.', 'To share or ask something, not to show something.'),
        ],
      },
      p: {
        de: 'Wie geht es dir, wenn ein anderer frommer, gelehrter oder Gott näher erscheint als du?',
        en: 'How do you feel when someone else seems more devout, more learned or closer to God than you?',
        options: [
          o('gabe', 0, 'Ich freue mich. Es ist Gottes Gabe, nicht seine und nicht meine.', 'I am glad. It is God’s gift, neither his nor mine.'),
          o('echt', 1, 'Ich frage mich, ob das echt ist.', 'I wonder whether it is genuine.'),
          o('stich', 2, 'Es versetzt mir einen Stich.', 'It gives me a sting.'),
        ],
      },
      g: {
        to: 'F',
        text: {
          de: 'Wer bemerkt, dass sich sein Ich in die Frömmigkeit geschlichen hat, fällt leicht ins Gegenteil: Ich bin verloren, Gott wartet nur auf meinen Fehler, ich kann nie genug tun. Auch das kreist um das Ich. Der Koran sagt denen, die gegen sich selbst maßlos waren: Verzweifelt nicht an Gottes Barmherzigkeit; Gott vergibt alle Sünden (39:53).',
          en: 'Whoever notices that the self has crept into their devotion easily falls into the opposite: I am lost, God is only waiting for my mistake, I can never do enough. That too circles around the self. The Qur’an tells those who have transgressed against themselves: do not despair of God’s mercy; God forgives all sins (39:53).',
        },
        q: { de: 'Was geschieht, wenn du die Augendienerei in dir bemerkst?', en: 'What happens when you notice the showing-off in yourself?' },
        options: [
          k('verurteile', 2, 'Ich verurteile mich und glaube kaum noch, dass Gott mich annimmt.', 'I condemn myself and hardly believe any more that God accepts me.',
            'Das ist der Kipppunkt nach F: aus dem frommen Ich wird der strenge Richter-Gott. Die Karte führt ihn als Eintrag „Gott ist nur Richter“. Im Profil zählt diese Antwort für F.',
            'This is the tipping point into F: the pious self turns into the strict judge-God. The map has him as the entry “God is only a judge”. In the profile this answer counts for F.'),
          k('absicht', 0, 'Ich bitte um Vergebung, erneuere die Absicht und mache weiter.', 'I ask forgiveness, renew the intention and carry on.',
            'Das ist die Mitte: die Absicht reinigen, ohne das gute Werk aufzugeben und ohne sich daran zu messen.',
            'This is the middle: purifying the intention without giving up the good deed and without measuring oneself by it.'),
          k('scheich', 0, 'Ich frage meinen Lehrer oder jemanden, der mich kennt, wie er mich erlebt.', 'I ask my teacher or someone who knows me how they experience me.',
            'Das ist die Bewegung, die die Karte vorschlägt: sich prüfen lassen, statt selbst zu urteilen, in beide Richtungen.',
            'This is the movement the map suggests: letting oneself be examined instead of judging oneself, in both directions.'),
        ],
      },
    },

    F: {
      s: {
        de: 'Jemand in deiner Nähe hat schwer gefehlt und schämt sich. Was macht dein Satz in dieser Lage?',
        en: 'Someone close to you has done something seriously wrong and is ashamed. What does your statement do in that situation?',
        options: [
          o('ruhig', 1, 'Er macht mich sicher und ruhig. Ob auch barmherziger, weiß ich nicht.', 'It makes me sure and calm. Whether also more merciful, I don’t know.'),
          o('bleiben', 0, 'Er hält mich bei ihm. Gottes Barmherzigkeit ist größer als sein Fehler.', 'It keeps me with him. God’s mercy is greater than his mistake.'),
          o('urteil', 2, 'Er sagt mir, was das Gesetz dazu sagt, und das sage ich ihm.', 'It tells me what the law says about it, and that is what I tell him.'),
        ],
      },
      p: {
        de: 'Wie denkst du an Gott, wenn du allein bist?',
        en: 'How do you think of God when you are alone?',
        options: [
          o('beides', 0, 'Mit Furcht und Hoffnung zugleich.', 'With fear and hope at the same time.'),
          o('richter', 2, 'Als Richter, der auf meinen Fehler wartet. Ich kann nie genug tun.', 'As a judge waiting for my mistake. I can never do enough.'),
          o('furcht', 1, 'Vor allem mit Furcht. An seine Barmherzigkeit denke ich selten.', 'Above all with fear. I rarely think of his mercy.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer merkt, dass seinem Glauben das Erbarmen fehlt, kippt leicht ins Gegenteil: Gott ist barmherzig, also kommt es auf nichts mehr an. Furcht und Hoffnung sind zwei Flügel, mit einem fliegt man nicht. Der Koran sagt: Ruft ihn an in Furcht und in Hoffnung; Gottes Barmherzigkeit ist denen nahe, die Gutes tun (7:56).',
          en: 'Whoever notices that their faith lacks mercy easily tips into the opposite: God is merciful, so nothing matters any more. Fear and hope are two wings; with one you cannot fly. The Qur’an says: call upon him in fear and in hope; God’s mercy is near to those who do good (7:56).',
        },
        q: { de: 'Wie sieht die Barmherzigkeit aus, die du wiederfindest?', en: 'What does the mercy you find again look like?' },
        options: [
          k('egal', 2, 'Gott vergibt ohnehin alles. Was ich tue, ist nicht so wichtig.', 'God forgives everything anyway. What I do is not so important.',
            'Das ist der Kipppunkt nach G: Hoffnung ohne Furcht ist wieder nur eine Hälfte. Im Profil zählt diese Antwort für G.',
            'This is the tipping point into G: hope without fear is again only one half. In the profile this answer counts for G.'),
          k('hingehen', 0, 'Ich gehe zu dem Menschen hin, ohne über ihn zu urteilen und ohne zu verschweigen, was recht ist.', 'I go to the person without judging them and without concealing what is right.',
            'Das ist die Bewegung, die die Karte vorschlägt: zum Menschen gehen, nicht über ihn urteilen, und dabei die Wahrheit nicht verlieren.',
            'This is the movement the map suggests: going to the person instead of judging them, without losing the truth.'),
          k('fluegel', 0, 'Ich hoffe auf Gottes Barmherzigkeit und bemühe mich trotzdem.', 'I hope for God’s mercy and strive anyway.',
            'Das sind die zwei Flügel: Hoffnung, die nicht träge macht, und Mühe, die nicht verzweifelt.',
            'These are the two wings: hope that does not make one idle, and effort that does not despair.'),
        ],
      },
    },

    G: {
      s: {
        de: 'Was an deinem Glauben hörst du lieber nicht: Gericht oder Barmherzigkeit, Gesetz oder Herz, eigene Mühe oder Gottes Bestimmung?',
        en: 'What about your faith do you prefer not to hear: judgement or mercy, law or heart, one’s own effort or God’s decree?',
        options: [
          o('beides', 0, 'Beide Seiten gehören zusammen, auch wenn mir eine schwerer fällt.', 'Both sides belong together, even if one is harder for me.'),
          o('alles', 2, 'Die andere Seite gehört für mich nicht dazu. Mein Satz sagt alles Nötige.', 'The other side does not belong for me. My statement says everything necessary.'),
          o('ueberspringe', 1, 'Ich merke, dass ich eine Seite gern überspringe.', 'I notice that I like to skip one side.'),
        ],
      },
      p: {
        de: 'Wie bist du zu deinem Satz gekommen?',
        en: 'How did you come to your statement?',
        options: [
          o('ausgesucht', 2, 'Ich habe mir aus verschiedenen Richtungen genommen, was mir guttut, Rumi etwa, ohne mich um den Koran zu kümmern.', 'I have taken from various directions what does me good, Rumi for instance, without bothering about the Qur’an.'),
          o('buch', 1, 'Aus einem Buch oder Vortrag. Wie er im Zusammenhang gemeint ist, weiß ich kaum.', 'From a book or talk. I hardly know how it is meant in context.'),
          o('gespraech', 0, 'Im Gespräch mit Koran, Sunna und Gelehrten, auch da, wo sie mir widersprechen.', 'In conversation with the Qur’an, the Sunna and scholars, also where they contradict me.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer die fehlende Hälfte entdeckt, lässt leicht die andere fallen: Aus „es steht alles geschrieben“ wird „alles hängt an mir“, und umgekehrt. Nach einer Überlieferung fragte ein Mann den Propheten, ob er sein Tier anbinden und auf Gott vertrauen oder es frei lassen und auf Gott vertrauen solle. Die Antwort: Binde es an und vertraue (Tirmidhī 2517).',
          en: 'Whoever discovers the missing half easily drops the other: “it is all written” turns into “everything depends on me”, and the other way round. According to a tradition, a man asked the Prophet whether he should tie his animal and trust in God, or leave it loose and trust in God. The answer: tie it and trust (Tirmidhī 2517).',
        },
        q: { de: 'Was machst du mit der Hälfte, die du bisher allein hattest?', en: 'What do you do with the half you had on its own until now?' },
        options: [
          k('fallen', 2, 'Ich lasse sie fallen und halte mich jetzt an die andere.', 'I drop it and now hold on to the other one.',
            'Das ist dieselbe Klasse als Pendel: wieder eine halbe Wahrheit, nur die andere. In der Karte stehen beide Pole, „Es steht alles geschrieben“ und „Aus eigener Kraft“. Im Profil zählt diese Antwort weiter für G.',
            'This is the same class as a pendulum: again a half truth, only the other one. The map has both poles, “It is all written” and “By my own strength”. In the profile this answer counts for G again.'),
          k('beide', 0, 'Ich behalte sie und nehme die andere dazu, auch wenn es spannungsvoll bleibt.', 'I keep it and add the other, even if the tension remains.',
            'Das ist die Mitte, die fast immer ein Paar ist: anbinden und vertrauen.',
            'This is the middle that is almost always a pair: tying and trusting.'),
          k('begleiter', 0, 'Ich suche jemanden, mit dem ich die Spannung besprechen kann.', 'I look for someone with whom I can talk through the tension.',
            'Gut. Im Dunkeln ertastet jeder einen anderen Teil des Elefanten. Zu zweit fehlt weniger.',
            'Good. In the dark everyone feels a different part of the elephant. Together less is missing.'),
        ],
      },
    },
  },
};
