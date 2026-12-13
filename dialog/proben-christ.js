// Hand-written probes for the self-examination with the Christianity map.
// Same structure as proben-buddha.js. Counter-check targets follow the
// map's own entries: A → F ("God is far away"), E → F ("I must first make
// myself worthy"), C → D ("the letter"), D → C, B → G and F → G (comfort
// without the cross, "the feel-good faith"), G → G (the pendulum).
// Sources checked: Bible passages against Einheitsübersetzung 2016 /
// Lutherbibel 2017 (bibleserver.com); Augustine, Confessiones III,6,11.

const o = (id, w, de, en) => ({ id, w, de, en });
const k = (id, kipp, de, en, fbDe, fbEn) => ({ id, kipp, de, en, fb: { de: fbDe, en: fbEn } });

export default {
  map: 'christ',
  classes: {
    A: {
      s: {
        de: 'Jemand, den du achtest, erlebt Gott ganz anders, als dein Satz es sagt. Was denkst du?',
        en: 'Someone you respect experiences God quite differently from what your statement says. What do you think?',
        options: [
          o('groesser', 0, 'Dann zeigt Gott sich ihm anders. Er ist größer als mein Satz.', 'Then God shows himself differently to him. He is greater than my statement.'),
          o('irrt', 2, 'Dann irrt er. Mein Satz sagt, wie Gott ist.', 'Then he is wrong. My statement says what God is like.'),
          o('still', 1, 'Ich höre zu, bin aber im Stillen sicher, dass mein Bild das richtige ist.', 'I listen, but quietly I am sure that my image is the right one.'),
        ],
      },
      p: {
        de: 'Wann hast du zuletzt erlebt, dass Gott anders war, als du ihn dir vorgestellt hattest?',
        en: 'When did you last experience God being different from how you had imagined him?',
        options: [
          o('selten', 1, 'Selten. Und wenn doch, deute ich es schnell so, dass es passt.', 'Rarely. And if it happens, I quickly interpret it so that it fits.'),
          o('nie', 2, 'Eigentlich nie. Seit ich das erkannt habe, weiß ich, woran ich bin.', 'Actually never. Since I recognised this, I know where I stand.'),
          o('immer', 0, 'Das geschieht immer wieder, und es verunsichert mich auf heilsame Weise.', 'It keeps happening, and it unsettles me in a healing way.'),
        ],
      },
      g: {
        to: 'F',
        text: {
          de: 'Wer merkt, dass er Gott in ein Bild gefasst hat, rückt ihn leicht in die Ferne: Dann ist Gott eben der ganz Andere, unerreichbar, und man wagt nicht mehr, ihn anzusprechen. Augustinus hält beides zusammen: Gott ist höher als mein Höchstes und innerlicher als mein Innerstes (Bekenntnisse III,6,11).',
          en: 'Whoever notices having captured God in an image easily pushes him far away: then God is simply the wholly other, unreachable, and one no longer dares to address him. Augustine holds both together: God is higher than my highest and more inward than my innermost (Confessions III,6,11).',
        },
        q: { de: 'Wo ist Gott, wenn du dein Bild von ihm loslässt?', en: 'Where is God when you let go of your image of him?' },
        options: [
          k('fern', 2, 'Weit weg. Ich weiß nichts mehr von ihm und wage kaum, ihn anzusprechen.', 'Far away. I no longer know anything of him and hardly dare to address him.',
            'Das ist der Kipppunkt nach F: aus dem Gott im Griff wird der ferne Gott, vor dem man Angst hat. Die Karte führt ihn als Eintrag „Gott ist weit weg“. Im Profil zählt diese Antwort für F.',
            'This is the tipping point into F: the God in one’s grip becomes the distant God one is afraid of. The map has him as the entry “God is far away”. In the profile this answer counts for F.'),
          k('naeher', 0, 'Näher, als ich es mir vorstellen kann, gerade weil ich ihn nicht habe.', 'Closer than I can imagine, precisely because I do not have him.',
            'Das ist die Spannung, die Augustinus meint: nah, ohne mein Besitz zu sein.',
            'This is the tension Augustine means: close without being my possession.'),
          k('bete', 0, 'Ich weiß es nicht, und ich bete trotzdem.', 'I don’t know, and I pray anyway.',
            'Beten ohne Bild ist kein Mangel. Es ist die Haltung, die das Bild loslässt, ohne Gott loszulassen.',
            'Praying without an image is not a lack. It is the attitude that lets go of the image without letting go of God.'),
        ],
      },
    },

    B: {
      s: {
        de: 'Was macht dein Satz mit deinem Leib: mit Essen, Schlaf, Freude, Zärtlichkeit?',
        en: 'What does your statement do with your body: with eating, sleep, joy, tenderness?',
        options: [
          o('nebensache', 1, 'Ich halte das eher für Nebensache, die vom Eigentlichen ablenkt.', 'I consider it rather a side issue that distracts from what really matters.'),
          o('gabe', 0, 'Er lässt mich das als Gabe sehen, mit Maß.', 'It lets me see it as a gift, with measure.'),
          o('herunter', 2, 'Er sagt mir, dass das alles nichts zählt oder mich herunterzieht. Je weniger, desto besser.', 'It tells me that none of this counts or that it drags me down. The less, the better.'),
        ],
      },
      p: {
        de: 'Wie geht es dir mit deinen Aufgaben in der Welt: Arbeit, Familie, Nachbarschaft?',
        en: 'How do you feel about your tasks in the world: work, family, neighbourhood?',
        options: [
          o('rueckzug', 2, 'Sie halten mich vom Wesentlichen ab. Am liebsten würde ich mich ganz zurückziehen.', 'They keep me from what is essential. I would rather withdraw completely.'),
          o('wozu', 1, 'Ich erledige sie, aber ohne Freude. Wozu eigentlich?', 'I do them, but without joy. What for, really?'),
          o('traegt', 0, 'Dort zeigt sich, ob mein Glaube trägt.', 'That is where it shows whether my faith holds.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer merkt, dass er sich von der Welt abgewandt hat, wirft sich leicht ganz in sie hinein: Dann ist eben alles gut, wie es ist, und vom Kreuz ist nicht mehr die Rede. Jesus bittet nicht, dass Gott die Seinen aus der Welt nimmt, sondern dass er sie vor dem Bösen bewahrt (Joh 17,15). Und Paulus: Gleicht euch nicht dieser Welt an (Röm 12,2).',
          en: 'Whoever notices having turned away from the world easily throws themselves into it completely: then everything is fine as it is, and the cross is no longer mentioned. Jesus does not ask God to take his own out of the world, but to keep them from evil (John 17:15). And Paul: do not be conformed to this world (Rom 12:2).',
        },
        q: { de: 'Was geschieht, wenn du dich der Welt wieder zuwendest?', en: 'What happens when you turn towards the world again?' },
        options: [
          k('geniessen', 2, 'Ich genieße endlich, und von Verzicht oder Kreuz will ich nichts mehr wissen.', 'At last I enjoy, and I want to hear nothing more of renunciation or the cross.',
            'Das ist der Kipppunkt nach G: Aus der halben Wahrheit „nur Verzicht“ wird die andere halbe Wahrheit „nur Trost“. Im Profil zählt diese Antwort für G.',
            'This is the tipping point into G: the half truth “only renunciation” turns into the other half truth “only comfort”. In the profile this answer counts for G.'),
          k('frei', 0, 'Ich nehme sie als gute Gabe an und bleibe doch frei von ihr.', 'I accept it as a good gift and still remain free of it.',
            'Das ist „in der Welt, nicht von der Welt“: zugewandt, ohne sich an sie zu verlieren.',
            'This is “in the world, not of the world”: turned towards it without losing oneself to it.'),
          k('langsam', 0, 'Ich lerne es langsam, mit Rückfällen in beide Richtungen.', 'I am learning it slowly, with relapses in both directions.',
            'Das ist ehrlich. Rückfälle in beide Richtungen zeigen, dass du die Mitte suchst und nicht eine Seite.',
            'That is honest. Relapses in both directions show that you are looking for the middle, not for one side.'),
        ],
      },
    },

    C: {
      s: {
        de: 'Hat dein Satz dir schon einmal geholfen, etwas nicht zu tun: um Verzeihung zu bitten, ein Gebot zu halten, umzukehren?',
        en: 'Has your statement ever helped you not to do something: to ask forgiveness, to keep a commandment, to turn around?',
        options: [
          o('leichter', 0, 'Nein. Er macht mir so etwas eher leichter.', 'No. It rather makes such things easier for me.'),
          o('vergeben', 2, 'Ja. Wenn mir ohnehin vergeben ist, muss ich mich damit nicht mehr plagen.', 'Yes. If I am forgiven anyway, I no longer need to trouble myself with that.'),
          o('gedanke', 1, 'Der Gedanke kam, aber ich habe es dann doch getan.', 'The thought came, but then I did it anyway.'),
        ],
      },
      p: {
        de: 'Jemand weist dich auf ein Unrecht hin, das du getan hast. Was geschieht in dir?',
        en: 'Someone points out a wrong you have done. What happens in you?',
        options: [
          o('gnade', 2, 'Ich verweise darauf, dass ich unter der Gnade stehe und nicht unter dem Gesetz.', 'I point out that I am under grace and not under the law.'),
          o('pruefen', 0, 'Ich prüfe es. Vergebung macht die Wiedergutmachung nicht überflüssig.', 'I examine it. Forgiveness does not make amends unnecessary.'),
          o('laengst', 1, 'Ich höre zu, denke aber: Das ist doch längst vergeben.', 'I listen, but think: that has long been forgiven.'),
        ],
      },
      g: {
        to: 'D',
        text: {
          de: 'Wer merkt, dass er die Gnade als Freibrief benutzt hat, flüchtet leicht ins Gegenteil: Dann halte ich eben alle Regeln, um sicherzugehen. Paulus fragt die Galater: Im Geist habt ihr angefangen, wollt ihr es jetzt im Fleisch vollenden (Gal 3,3)?',
          en: 'Whoever notices having used grace as a licence easily flees into the opposite: then I will just keep all the rules to be on the safe side. Paul asks the Galatians: having begun in the Spirit, are you now going to finish in the flesh (Gal 3:3)?',
        },
        q: { de: 'Was tritt an die Stelle der Gnade, die du benutzt hast?', en: 'What takes the place of the grace you were using?' },
        options: [
          k('regeln', 2, 'Feste Regeln. Wer sie hält, ist auf der sicheren Seite.', 'Fixed rules. Whoever keeps them is on the safe side.',
            'Das ist der Kipppunkt nach D: der Buchstabe statt Gott. Die Karte führt ihn als Eintrag „Der Buchstabe“. Im Profil zählt diese Antwort für D.',
            'This is the tipping point into D: the letter instead of God. The map has it as the entry “The letter”. In the profile this answer counts for D.'),
          k('liebe', 0, 'Die Liebe, die aus der Gnade kommt und etwas tut.', 'The love that comes from grace and does something.',
            'Das ist der Glaube, der in der Liebe wirksam ist (Gal 5,6): weder Freibrief noch Gesetzeswerk.',
            'This is faith working through love (Gal 5:6): neither licence nor works of the law.'),
          k('schwanke', 1, 'Ich schwanke zwischen beidem.', 'I waver between the two.',
            'Das ist ehrlich. Eine Frage hilft im Einzelfall: Dient diese Regel hier der Liebe? Im Profil zählt diese Antwort als leiser Hinweis auf D.',
            'That is honest. One question helps in each case: does this rule serve love here? In the profile this answer counts as a faint hint at D.'),
        ],
      },
    },

    D: {
      s: {
        de: 'Stell dir vor, die Form fiele weg, in der du deinen Glauben lebst: dein Gebet, deine Gemeinde, das Gefühl beim Beten. Was bliebe?',
        en: 'Imagine the form in which you live your faith fell away: your prayer, your community, the feeling when praying. What would remain?',
        options: [
          o('verloren', 1, 'Ich wäre verloren, würde ihn aber wohl woanders suchen.', 'I would be lost, but would probably look for him elsewhere.'),
          o('gott', 0, 'Gott. Die Formen helfen mir, aber sie sind nicht er.', 'God. The forms help me, but they are not him.'),
          o('gefuehl', 2, 'Nicht viel. Ohne dieses Gefühl ist Gott für mich nicht da.', 'Not much. Without that feeling God is not there for me.'),
        ],
      },
      p: {
        de: 'Woran merkst du, dass dein Gebet gut war?',
        en: 'How do you know that your prayer was good?',
        options: [
          o('liebe', 0, 'Daran, dass ich danach ein wenig mehr liebe, auch wenn ich nichts gespürt habe.', 'By loving a little more afterwards, even if I felt nothing.'),
          o('treu', 1, 'Daran, dass ich es treu gehalten habe, wie vorgesehen.', 'By having kept it faithfully, as intended.'),
          o('frieden', 2, 'Am Gefühl von Frieden oder Wärme danach.', 'By the feeling of peace or warmth afterwards.'),
        ],
      },
      g: {
        to: 'C',
        text: {
          de: 'Wer merkt, dass er an der Form hängt, wirft sie leicht ganz weg: Gott ist überall, dazu brauche ich kein Gebet und keine Gemeinde. Jesus schafft den Sabbat nicht ab, er stellt ihn an seinen Ort: Der Sabbat ist für den Menschen da, nicht der Mensch für den Sabbat (Mk 2,27).',
          en: 'Whoever notices clinging to the form easily throws it away altogether: God is everywhere, so I need no prayer and no community. Jesus does not abolish the sabbath; he puts it in its place: the sabbath was made for humankind, not humankind for the sabbath (Mark 2:27).',
        },
        q: { de: 'Was machst du mit der Form, an der du gehangen hast?', en: 'What do you do with the form you were clinging to?' },
        options: [
          k('lassen', 2, 'Ich lasse sie ganz. Wer Gott gefunden hat, braucht keine Formen mehr.', 'I drop it altogether. Whoever has found God needs no more forms.',
            'Das ist der Kipppunkt nach C: das Schon ohne das Noch-nicht. Das Ziel soll schon erreicht sein, also braucht es keinen Weg mehr. Im Profil zählt diese Antwort für C.',
            'This is the tipping point into C: the already without the not-yet. The goal is supposed to be reached already, so no path is needed. In the profile this answer counts for C.'),
          k('wem', 0, 'Ich behalte sie und frage öfter, wem sie dient.', 'I keep it and ask more often whom it serves.',
            'Das ist der Ort, an den Jesus den Sabbat stellt: die Form dient dem Menschen und Gott, nicht umgekehrt.',
            'This is the place where Jesus puts the sabbath: the form serves people and God, not the other way round.'),
          k('trocken', 0, 'Ich halte sie auch dann, wenn sie trocken ist.', 'I keep it even when it is dry.',
            'Treue ohne Trost sucht Gott und nicht das Gefühl. Achte nur darauf, dass sie nicht zur Pflichterfüllung um ihrer selbst willen wird.',
            'Faithfulness without consolation seeks God and not the feeling. Just watch that it does not become duty for its own sake.'),
        ],
      },
    },

    E: {
      s: {
        de: 'Wenn du an Menschen denkst, die nicht oder anders glauben als du: Was empfindest du?',
        en: 'When you think of people who do not believe, or believe differently from you: what do you feel?',
        options: [
          o('neugier', 0, 'Neugier, und die Frage, was Gott in ihnen tut.', 'Curiosity, and the question of what God is doing in them.'),
          o('mitleid', 1, 'Mitleid, und manchmal das Gefühl, dass ich es besser habe.', 'Pity, and sometimes the feeling that I am better off.'),
          o('dank', 2, 'Ehrlich gesagt: Dankbarkeit, dass ich nicht so bin wie sie.', 'Honestly: gratitude that I am not like them.'),
        ],
      },
      p: {
        de: 'Wie geht es dir, wenn ein anderer frömmer, begabter oder näher bei Gott erscheint als du?',
        en: 'How do you feel when someone else seems more devout, more gifted or closer to God than you?',
        options: [
          o('stich', 2, 'Es versetzt mir einen Stich.', 'It gives me a sting.'),
          o('echt', 1, 'Ich frage mich, ob das echt ist.', 'I wonder whether it is genuine.'),
          o('freue', 0, 'Ich freue mich mit ihm.', 'I am glad with him.'),
        ],
      },
      g: {
        to: 'F',
        text: {
          de: 'Wer seinen geistlichen Hochmut bemerkt, fällt leicht ins Gegenteil: Ich bin zu schlecht für Gott, ich muss mich erst würdig machen. Auch das kreist um das Ich. Der Zöllner bittet nur: Gott, sei mir Sünder gnädig (Lk 18,13). Und wenn das Herz uns verurteilt: Gott ist größer als unser Herz (1 Joh 3,20).',
          en: 'Whoever notices their spiritual pride easily falls into the opposite: I am too bad for God, I must first make myself worthy. That too circles around the self. The tax collector only asks: God, be merciful to me, a sinner (Luke 18:13). And if our heart condemns us: God is greater than our heart (1 John 3:20).',
        },
        q: { de: 'Was geschieht, wenn du deinen Hochmut bemerkst?', en: 'What happens when you notice your pride?' },
        options: [
          k('verurteile', 2, 'Ich verurteile mich und wage kaum noch, vor Gott zu treten.', 'I condemn myself and hardly dare to come before God any more.',
            'Das ist der Kipppunkt nach F: aus dem Hochmut wird der ferne Richter, vor dem man sich erst würdig machen muss. Im Profil zählt diese Antwort für F.',
            'This is the tipping point into F: pride turns into the distant judge before whom one must first make oneself worthy. In the profile this answer counts for F.'),
          k('erbarmen', 0, 'Ich bitte um Erbarmen und mache weiter, ohne mich zu messen.', 'I ask for mercy and carry on without measuring myself.',
            'Das ist das Gebet des Zöllners: kein Vergleich, weder nach oben noch nach unten.',
            'This is the tax collector’s prayer: no comparison, neither upwards nor downwards.'),
          k('fragen', 0, 'Ich frage jemanden, der mich kennt, wie er mich erlebt.', 'I ask someone who knows me how they experience me.',
            'Das ist die Bewegung, die die Karte vorschlägt: sich prüfen lassen, statt selbst zu urteilen, in beide Richtungen.',
            'This is the movement the map suggests: letting oneself be examined instead of judging oneself, in both directions.'),
        ],
      },
    },

    F: {
      s: {
        de: 'Jemand neben dir leidet, an Trauer, Krankheit oder Angst. Was macht dein Satz in dieser Lage?',
        en: 'Someone next to you is suffering, from grief, illness or fear. What does your statement do in that situation?',
        options: [
          o('ruhig', 1, 'Er macht mich ruhig. Ob er mich auch näher zu dem anderen bringt, weiß ich nicht.', 'It makes me calm. Whether it also brings me closer to the other, I don’t know.'),
          o('antwort', 2, 'Er gibt mir eine Antwort, die ich dem anderen sage: Gott hat einen Plan, es hat seinen Sinn.', 'It gives me an answer that I tell the other: God has a plan, it has its meaning.'),
          o('bleiben', 0, 'Er hält mich bei dem anderen, auch wenn ich keine Antwort habe.', 'It keeps me with the other, even when I have no answer.'),
        ],
      },
      p: {
        de: 'Was sagen Menschen, die dir nahestehen, über dich, seit dir dieser Satz wichtig ist?',
        en: 'What do people close to you say about you since this statement became important to you?',
        options: [
          o('geduldig', 0, 'Dass ich geduldiger mit ihnen geworden bin.', 'That I have become more patient with them.'),
          o('streng', 2, 'Dass ich strenger oder belehrender geworden bin.', 'That I have become stricter or more lecturing.'),
          o('ruhiger', 1, 'Dass ich ruhiger bin. Ob auch liebevoller, weiß ich nicht.', 'That I am calmer. Whether also more loving, I don’t know.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer merkt, dass seinem Glauben die Liebe fehlt, macht sie leicht zur Nettigkeit: niemandem wehtun, nichts Unbequemes mehr sagen. Doch die Liebe freut sich an der Wahrheit (1 Kor 13,6), und der Epheserbrief will, dass wir, von der Liebe geleitet, die Wahrheit bezeugen (Eph 4,15).',
          en: 'Whoever notices that their faith lacks love easily turns love into niceness: hurting no one, no longer saying anything uncomfortable. Yet love rejoices in the truth (1 Cor 13:6), and Ephesians wants us to speak the truth in love (Eph 4:15).',
        },
        q: { de: 'Wie sieht die Liebe aus, die du wiederfindest?', en: 'What does the love you find again look like?' },
        options: [
          k('nett', 2, 'Ich will vor allem nett sein und keinem mehr widersprechen.', 'Above all I want to be nice and no longer contradict anyone.',
            'Das ist der Kipppunkt nach G: Liebe ohne Wahrheit, die Karte nennt es „Wohlfühl-Glaube“. Im Profil zählt diese Antwort für G.',
            'This is the tipping point into G: love without truth, which the map calls “feel-good faith”. In the profile this answer counts for G.'),
          k('schweres', 0, 'Ich bleibe bei dem anderen, auch wenn ich ihm etwas Schweres sagen muss.', 'I stay with the other, even if I have to tell them something hard.',
            'Das ist Liebe, die die Wahrheit nicht scheut und den anderen dabei nicht verlässt.',
            'This is love that does not shy away from truth and does not leave the other in doing so.'),
          k('suppe', 0, 'Ich bringe erst einmal die Suppe und rede später.', 'First I bring the soup and talk later.',
            'Das ist Eckharts Rat aus der Karte: die Verzückung lassen und dem Kranken die Suppe bringen. Das Reden kommt danach, nicht nie.',
            'This is Eckhart’s advice from the map: leave the rapture and bring the sick person soup. The talking comes afterwards, not never.'),
        ],
      },
    },

    G: {
      s: {
        de: 'Was an deinem Glauben hörst du lieber nicht: Gericht oder Barmherzigkeit, Kreuz oder Freude, eigenes Tun oder Gnade?',
        en: 'What about your faith do you prefer not to hear: judgement or mercy, cross or joy, one’s own doing or grace?',
        options: [
          o('ueberspringe', 1, 'Ich merke, dass ich eine Seite gern überspringe.', 'I notice that I like to skip one side.'),
          o('alles', 2, 'Die andere Seite gehört für mich nicht dazu. Mein Satz sagt alles Nötige.', 'The other side does not belong for me. My statement says everything necessary.'),
          o('beides', 0, 'Beide Seiten gehören zusammen, auch wenn mir eine schwerer fällt.', 'Both sides belong together, even if one is harder for me.'),
        ],
      },
      p: {
        de: 'Wie bist du zu deinem Satz gekommen?',
        en: 'How did you come to your statement?',
        options: [
          o('gespraech', 0, 'Im Gespräch mit Schrift und Tradition, auch da, wo sie mir widersprechen.', 'In conversation with scripture and tradition, also where they contradict me.'),
          o('vortrag', 1, 'Aus einem Buch oder Vortrag. Wie Bibel und Kirche ihn im Zusammenhang sehen, weiß ich kaum.', 'From a book or talk. I hardly know how the Bible and the Church see it in context.'),
          o('ausgesucht', 2, 'Ich habe mir aus verschiedenen Richtungen genommen, was mir guttut.', 'I have taken from various directions what does me good.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer die fehlende Hälfte entdeckt, lässt leicht die andere fallen: Aus „alles aus eigener Kraft“ wird „ich tue nichts mehr“, aus „nur Trost“ wird „nur Kreuz“. Paulus hält beides in einem Satz: Müht euch um euer Heil, denn Gott ist es, der in euch das Wollen und das Vollbringen bewirkt (Phil 2,12–13).',
          en: 'Whoever discovers the missing half easily drops the other: “everything by my own strength” turns into “I do nothing any more”, “only comfort” into “only cross”. Paul holds both in one sentence: work out your salvation, for it is God who works in you both to will and to work (Phil 2:12–13).',
        },
        q: { de: 'Was machst du mit der Hälfte, die du bisher allein hattest?', en: 'What do you do with the half you had on its own until now?' },
        options: [
          k('fallen', 2, 'Ich lasse sie fallen und halte mich jetzt an die andere.', 'I drop it and now hold on to the other one.',
            'Das ist dieselbe Klasse als Pendel: wieder eine halbe Wahrheit, nur die andere. In der Karte stehen beide Pole, „Aus eigener Kraft“ und „Nur noch ruhen“. Im Profil zählt diese Antwort weiter für G.',
            'This is the same class as a pendulum: again a half truth, only the other one. The map has both poles, “By my own strength” and “Only resting”. In the profile this answer counts for G again.'),
          k('beide', 0, 'Ich behalte sie und nehme die andere dazu, auch wenn es spannungsvoll bleibt.', 'I keep it and add the other, even if the tension remains.',
            'Das ist die Mitte, die meist ein Paar ist: unvermischt und ungetrennt.',
            'This is the middle that is usually a pair: unmixed and undivided.'),
          k('begleiter', 0, 'Ich suche jemanden, mit dem ich die Spannung besprechen kann.', 'I look for someone with whom I can talk through the tension.',
            'Gut. Die fehlende Hälfte sieht ein anderer oft eher als man selbst.',
            'Good. Someone else often sees the missing half sooner than oneself.'),
        ],
      },
    },
  },
};
