// Hand-written probes for the self-examination with the Nonduality map.
// Same structure as proben-buddha.js; plain language like the map itself,
// no Pāli and no canon references.

const o = (id, w, de, en) => ({ id, w, de, en });
const k = (id, kipp, de, en, fbDe, fbEn) => ({ id, kipp, de, en, fb: { de: fbDe, en: fbEn } });

export default {
  map: 'nonduality',
  classes: {
    A: {
      s: {
        de: 'Angenommen, das Erlebnis, aus dem dein Satz stammt, käme nie wieder. Stimmt der Satz dann noch?',
        en: 'Suppose the experience your statement comes from never came back. Would the statement still be true?',
        options: [
          o('pruefen', 0, 'Dann müsste ich ihn neu prüfen. Er hängt an dem, was ich erlebt habe.', 'Then I would have to examine it again. It depends on what I experienced.'),
          o('nachlaufen', 1, 'Ich glaube schon. Aber ich würde dem Erlebnis wohl nachlaufen.', 'I think so. But I would probably chase after the experience.'),
          o('unbedingt', 2, 'Ja, unbedingt. Was ich da erkannt habe, bin ich, ob ich es erlebe oder nicht.', 'Yes, absolutely. What I recognised there is what I am, whether I experience it or not.'),
        ],
      },
      p: {
        de: 'Welches Wort benutzt du für das, worauf dein Satz zeigt?',
        en: 'What word do you use for what your statement points to?',
        options: [
          o('artikel', 2, 'Ein großes mit Artikel: das Gewahrsein, das Selbst, das Bewusstsein, das ich bin.', 'A big one with an article: the awareness, the Self, the consciousness that I am.'),
          o('verb', 0, 'Am liebsten keins, oder ein Tätigkeitswort: es zeigt sich, es öffnet sich.', 'Preferably none, or a verb: it shows itself, it opens up.'),
          o('zufest', 1, 'Ein großes, aber ich merke, dass es mir zu fest wird.', 'A big one, but I notice it is getting too solid for me.'),
        ],
      },
      g: {
        to: 'B',
        text: {
          de: 'Wer merkt, dass er ein Ding aus seinem Erlebnis gemacht hat, wischt leicht alles weg: Dann gibt es eben gar nichts, auch mich nicht.',
          en: 'Whoever notices having made a thing of their experience easily wipes everything away: then there is nothing at all, not even me.',
        },
        q: { de: 'Was bleibt, wenn du das Schild „Das bin ich“ abnimmst?', en: 'What remains when you take off the sign “This is me”?' },
        options: [
          k('illusion', 2, 'Nichts. Alles ist Illusion, auch das, was ich gerade fühle.', 'Nothing. Everything is illusion, including what I am feeling right now.',
            'Das ist der Kipppunkt nach B, Alles wegwischen. Aus „ich muss es nicht festhalten“ wird „es ist nichts“. Im Profil zählt diese Antwort für B.',
            'This is the tipping point into B, wiping everything away. “I don’t have to hold on to it” turns into “it is nothing”. In the profile this answer counts for B.'),
          k('kommtgeht', 0, 'Das Erlebte, so wie es kommt und geht, ohne Namen daran.', 'What is experienced, as it comes and goes, without a name on it.',
            'Das ist die Mitte: das Erlebte gelten lassen, ohne es zu verewigen und ohne es wegzuwischen.',
            'This is the middle: letting the experience count without making it eternal and without wiping it away.'),
          k('offen', 0, 'Ich weiß es nicht, und ich lasse das offen.', 'I don’t know, and I leave it open.',
            'Offenlassen ist hier keine Schwäche. Es hält die Tür zu, durch die beide Fehler kommen.',
            'Leaving it open is no weakness here. It keeps shut the door through which both errors come.'),
        ],
      },
    },

    B: {
      s: {
        de: 'Wenn du an deine Pläne, Beziehungen und Aufgaben denkst: Was macht dein Satz mit ihnen?',
        en: 'When you think of your plans, relationships and tasks: what does your statement do with them?',
        options: [
          o('lustlos', 1, 'Er macht mich manchmal lustlos. Ich weiß nicht mehr recht, wofür ich mich anstrengen soll.', 'It sometimes makes me listless. I no longer quite know what to make an effort for.'),
          o('gewicht', 2, 'Er nimmt ihnen das Gewicht. Wenn nichts echt ist, ist auch nichts wichtig.', 'It takes away their weight. If nothing is real, nothing is important.'),
          o('krampf', 0, 'Er nimmt ihnen die Verkrampfung, nicht die Bedeutung.', 'It takes away the cramp, not the meaning.'),
        ],
      },
      p: {
        de: 'Was wäre für dich das Ende des Weges?',
        en: 'What would the end of the path be for you?',
        options: [
          o('leben', 0, 'Dass ich lebe und handle, ohne mich dauernd in der Mitte zu fühlen.', 'That I live and act without constantly feeling myself at the centre.'),
          o('nichtsmehr', 2, 'Dass endlich nichts mehr da ist, auch kein Ich, das etwas will.', 'That at last nothing is left, not even an I that wants something.'),
          o('ruhe', 1, 'Ruhe, egal wovon.', 'Rest, from whatever.'),
        ],
      },
      g: {
        to: 'A',
        text: {
          de: 'Wer merkt, dass er alles weggewischt hat, greift leicht nach etwas Festem: Dann muss es doch ein wahres Ich geben, das hinter allem steht und unberührt bleibt.',
          en: 'Whoever notices having wiped everything away easily grasps at something solid: then there must be a true I after all, standing behind everything and untouched.',
        },
        q: { de: 'Wenn nicht nichts: was dann?', en: 'If not nothing, then what?' },
        options: [
          k('rein', 2, 'Dann bin ich das reine Bewusstsein, das von nichts berührt wird.', 'Then I am pure consciousness, touched by nothing.',
            'Das ist der Kipppunkt nach A, Etwas Festes daraus machen. Die Leere wird durch etwas Ewiges ersetzt. Im Profil zählt diese Antwort für A.',
            'This is the tipping point into A, making something solid of it. The emptiness is replaced by something eternal. In the profile this answer counts for A.'),
          k('wirkt', 0, 'Was ich tue, kommt bei anderen an, auch wenn ich nicht weiß, wer ich bin.', 'What I do reaches others, even if I don’t know who I am.',
            'Das hält die Mitte: Nichts bleibt für immer, aber alles hat Wirkung.',
            'This holds the middle: nothing stays forever, but everything has effects.'),
          k('zuwenden', 0, 'Ich brauche keine Antwort, um mich zuzuwenden.', 'I don’t need an answer in order to turn towards.',
            'Das ist die Bewegung, die die Karte vorschlägt: sich zuwenden statt abwenden. Achte nur darauf, dass aus „keine Antwort brauchen“ nicht still „es ist ja eh egal“ wird.',
            'This is the movement the map suggests: turning towards instead of away. Just watch that “not needing an answer” does not quietly become “it doesn’t matter anyway”.'),
        ],
      },
    },

    C: {
      s: {
        de: 'Hat dein Satz dir schon einmal geholfen, etwas Kleines nicht zu tun: dich zu entschuldigen, eine Abmachung zu halten, ein schwieriges Gespräch zu führen?',
        en: 'Has your statement ever helped you not to do something small: to apologise, to keep an agreement, to have a difficult conversation?',
        options: [
          o('leichter', 0, 'Nein. Mit ihm fallen mir solche Dinge eher leichter.', 'No. With it such things rather come more easily to me.'),
          o('niemand', 2, 'Ja. Wenn es niemanden gibt, der handelt, muss sich auch niemand entschuldigen.', 'Yes. If there is no one who acts, no one needs to apologise either.'),
          o('gedanke', 1, 'Der Gedanke kam, aber ich habe es dann doch getan.', 'The thought came, but then I did it anyway.'),
        ],
      },
      p: {
        de: 'Jemand sagt zu dir: „Du redest von Einheit, aber mit mir gehst du lieblos um.“ Was antwortest du innerlich?',
        en: 'Someone tells you: “You talk about oneness, but you treat me unkindly.” What do you answer inwardly?',
        options: [
          o('erhaben', 1, 'Ich merke, dass ich mich über die Kritik erhaben fühle.', 'I notice that I feel above the criticism.'),
          o('rechthaben', 0, 'Dass er vielleicht recht hat. Genau hier zeigt sich, ob mein Satz stimmt.', 'That he may be right. This is exactly where it shows whether my statement is true.'),
          o('projektion', 2, 'Das ist seine Projektion. Da, wo es wirklich drauf ankommt, gibt es kein Problem.', 'That is his projection. Where it really matters, there is no problem.'),
        ],
      },
      g: {
        to: 'D',
        text: {
          de: 'Wer merkt, dass er sich hinter dem großen Satz versteckt hat, flüchtet leicht ins Gegenteil: nur noch Regeln, Methoden, ein festes Programm, und den großen Satz traut er sich nicht mehr zu sagen.',
          en: 'Whoever notices having hidden behind the big statement easily flees into the opposite: only rules, methods, a fixed programme, and no longer daring to say the big statement.',
        },
        q: { de: 'Was tritt an die Stelle des großen Satzes?', en: 'What takes the place of the big statement?' },
        options: [
          k('plan', 2, 'Ein fester Übungsplan. Der ist wenigstens sicher.', 'A fixed practice plan. At least it is safe.',
            'Das ist der Kipppunkt nach D, Das Werkzeug fürs Ziel halten: Die Methode wird zum Wohnort. Im Profil zählt diese Antwort für D.',
            'This is the tipping point into D, taking the tool for the goal: the method becomes a place to live. In the profile this answer counts for D.'),
          k('umgang', 0, 'Der Umgang mit den Menschen, an dem sich zeigt, ob die Einsicht trägt.', 'The way I treat people, which shows whether the insight holds.',
            'Das ist die Mitte: Die große Sicht zeigt sich im Kleinen, nicht an ihm vorbei. Vorher Geschirr spülen, nachher Geschirr spülen.',
            'This is the middle: the big view shows itself in small things, not by going around them. Before: washing the dishes; after: washing the dishes.'),
          k('pendeln', 1, 'Ich pendle zwischen beidem.', 'I swing between the two.',
            'Das ist ehrlich. Eine Frage hilft im Einzelfall: Macht mich das hier freundlicher und verlässlicher? Im Profil zählt diese Antwort als leiser Hinweis auf D.',
            'That is honest. One question helps in each case: does this make me kinder and more reliable? In the profile this answer counts as a faint hint at D.'),
        ],
      },
    },

    D: {
      s: {
        de: 'Stell dir vor, es gäbe für dich keine Meditation, keine Retreats und keine Lehrer mehr. Was würde dir fehlen?',
        en: 'Imagine there were no more meditation, retreats or teachers for you. What would you miss?',
        options: [
          o('zustand', 2, 'Der Zustand, den ich dort erreiche. Ohne ihn wäre ich wieder ganz der Alte.', 'The state I reach there. Without it I would be my old self again.'),
          o('hilfen', 0, 'Hilfen, ja. Aber worauf es ankommt, müsste sich auch ohne sie zeigen.', 'Helpers, yes. But what matters would have to show itself without them too.'),
          o('struktur', 1, 'Die Struktur und die Leute, die Übung selbst eher weniger.', 'The structure and the people, the practice itself rather less.'),
        ],
      },
      p: {
        de: 'Woran merkst du, dass du weiterkommst?',
        en: 'How do you notice that you are making progress?',
        options: [
          o('menge', 1, 'Daran, wie viel und wie regelmäßig ich übe.', 'By how much and how regularly I practise.'),
          o('erlebnisse', 2, 'An besonderen Erlebnissen und daran, wie lange ich in der Stille bleiben kann.', 'By special experiences and by how long I can stay in the stillness.'),
          o('alltag', 0, 'Daran, dass ich im Alltag weniger festhalte und weniger kämpfe.', 'By holding on less and fighting less in daily life.'),
        ],
      },
      g: {
        to: 'C',
        text: {
          de: 'Wer merkt, dass er am Hilfsmittel hängt, wirft es leicht zu früh weg: „Es gibt nichts zu tun, also brauche ich auch nicht zu üben.“ Das Boot bleibt aber erst am anderen Ufer zurück.',
          en: 'Whoever notices clinging to a helper easily throws it away too early: “There is nothing to do, so I don’t need to practise.” But the boat is only left behind on the far shore.',
        },
        q: { de: 'Was machst du mit dem Hilfsmittel, an dem du gehangen hast?', en: 'What do you do with the helper you were clinging to?' },
        options: [
          k('lassen', 2, 'Ich lasse es ganz. Es gibt ja nichts zu erreichen.', 'I drop it altogether. There is nothing to attain anyway.',
            'Das ist der Kipppunkt nach C, Die große Wahrheit als Ausrede: Ein großer Satz entbindet vom Kleinen, hier vom Üben. Im Profil zählt diese Antwort für C.',
            'This is the tipping point into C, the big truth as an excuse: a big statement releases from the small thing, here from practice. In the profile this answer counts for C.'),
          k('wozu', 0, 'Ich benutze es weiter und frage öfter: Wozu?', 'I keep using it and ask more often: what for?',
            'Das ist der Gebrauch, um den es geht: das Boot nutzen, ohne darin zu wohnen.',
            'This is the use that matters: using the boat without living in it.'),
          k('weissnicht', 0, 'Ich weiß nicht, ob ich es schon nicht mehr brauche.', 'I don’t know whether I no longer need it.',
            'Genau diese Frage schützt vor beiden Fehlern. Solange sie offen ist, spricht viel dafür, das Boot zu behalten.',
            'Exactly this question protects against both errors. As long as it is open, there is much to be said for keeping the boat.'),
        ],
      },
    },

    E: {
      s: {
        de: 'Wenn du anderen von deiner Einsicht erzählst: was willst du damit?',
        en: 'When you tell others about your insight: what do you want from it?',
        options: [
          o('weniger', 1, 'Ich erzähle selten davon, aber ich merke, dass ich andere für weniger weit halte.', 'I rarely talk about it, but I notice that I consider others less far along.'),
          o('teilen', 0, 'Etwas teilen oder fragen, nicht etwas zeigen.', 'To share or ask something, not to show something.'),
          o('merken', 2, 'Ehrlich gesagt: Es tut gut, wenn sie merken, wie weit ich bin.', 'Honestly: it feels good when they notice how far along I am.'),
        ],
      },
      p: {
        de: 'Wie geht es dir, wenn jemand anderes dasselbe schöner sagt oder tiefer zu sehen scheint?',
        en: 'How do you feel when someone else says the same thing more beautifully or seems to see more deeply?',
        options: [
          o('freue', 0, 'Ich freue mich. Es gehört ja niemandem.', 'I am glad. It belongs to no one anyway.'),
          o('stich', 2, 'Es versetzt mir einen kleinen Stich.', 'It gives me a little sting.'),
          o('pruefe', 1, 'Ich prüfe, ob er es wirklich so tief sieht.', 'I check whether he really sees it that deeply.'),
        ],
      },
      g: {
        to: 'E',
        text: {
          de: 'Wer den Stolz auf seine Einsicht bemerkt, macht sich leicht klein: „Ich habe gar nichts verstanden.“ Auch das ist Vergleichen, nur mit umgekehrtem Vorzeichen.',
          en: 'Whoever notices pride in their insight easily makes themselves small: “I haven’t understood anything.” That too is comparing, only with the sign reversed.',
        },
        q: { de: 'Was geschieht, wenn du den Stolz bemerkst?', en: 'What happens when you notice the pride?' },
        options: [
          k('hoffnungslos', 2, 'Ich halte mich für einen hoffnungslosen Fall.', 'I consider myself a hopeless case.',
            'Das ist dieselbe Klasse in neuem Gewand: Auch „ich bin der Schlechteste“ stellt das Ich in die Mitte. Im Profil zählt diese Antwort weiter für E.',
            'This is the same class in new clothes: “I am the worst” also puts the I at the centre. In the profile this answer counts for E again.'),
          k('verstecke', 1, 'Ich verstecke meine Einsicht, damit niemand mich für stolz hält.', 'I hide my insight so that nobody thinks I am proud.',
            'Verstecken kann helfen, aber es kann auch eine Pose werden. Im Profil zählt diese Antwort als leiser Hinweis auf E.',
            'Hiding can help, but it can also become a pose. In the profile this answer counts as a faint hint at E.'),
          k('laecheln', 0, 'Ich sehe den Stolz, lächle darüber und mache weiter, ohne mich daran zu messen.', 'I see the pride, smile at it and carry on without measuring myself by it.',
            'Das ist die Bewegung, die die Karte vorschlägt: nachsehen, wer da etwas haben will, ohne ihn zu bestrafen.',
            'This is the movement the map suggests: looking at who wants to have something, without punishing them.'),
        ],
      },
    },

    F: {
      s: {
        de: 'Wenn dir etwas wehtut, ein Verlust oder eine Kränkung: was macht dein Satz damit?',
        en: 'When something hurts you, a loss or an insult: what does your statement do with it?',
        options: [
          o('drama', 0, 'Es tut weh, und der Satz hilft mir, kein Drama obendrauf zu setzen.', 'It hurts, and the statement helps me not to add drama on top.'),
          o('abstand', 1, 'Er schafft schnell Abstand. Manchmal frage ich mich, ob zu schnell.', 'It quickly creates distance. Sometimes I wonder whether too quickly.'),
          o('kaum', 2, 'Er sagt mir, dass es nicht mich betrifft. Dann spüre ich kaum etwas.', 'It tells me it doesn’t concern me. Then I hardly feel anything.'),
          o('raus', 2, 'Er gibt mir recht, es sofort rauszulassen. Der andere soll ruhig merken, was er angerichtet hat.', 'It proves me right to let it out at once. The other person should notice what they have done.'),
        ],
      },
      p: {
        de: 'Was sagen Menschen, die dich gut kennen, über dich, seit dieser Satz dir wichtig ist?',
        en: 'What do people who know you well say about you since this statement became important to you?',
        options: [
          o('weiter', 2, 'Dass ich weiter weg wirke oder schwerer zu erreichen bin.', 'That I seem further away or harder to reach.'),
          o('abbekommen', 2, 'Dass sie jetzt öfter etwas abbekommen. Ich nenne das ehrlich.', 'That they are on the receiving end more often now. I call that being honest.'),
          o('ruhiger', 1, 'Dass ich ruhiger bin. Ob auch wärmer, weiß ich nicht.', 'That I am calmer. Whether also warmer, I don’t know.'),
          o('waermer', 0, 'Dass ich zugewandter und wärmer geworden bin.', 'That I have become more attentive and warmer.'),
        ],
      },
      g: {
        to: 'F',
        text: {
          de: 'Wer hier korrigiert, landet leicht auf der anderen Seite. Wer seine Kühle bemerkt, wirft sich ins Gefühl und geht darin unter. Wer seine Hitze bemerkt, schluckt alles herunter. Hinfühlen heißt, den Schmerz zu spüren, ohne das Drama obendrauf zu nähren und ohne gleich loszulegen.',
          en: 'Whoever corrects this easily lands on the other side. Whoever notices their coldness throws themselves into feeling and goes under. Whoever notices their heat swallows everything. Feeling into it means feeling the pain without feeding the drama on top and without acting at once.',
        },
        q: { de: 'Was geschieht, wenn du hinfühlst und noch nichts tust?', en: 'What happens when you feel into it and do nothing yet?' },
        options: [
          k('untergehen', 2, 'Ich gehe darin unter und erzähle mir die Geschichte immer wieder.', 'I go under and tell myself the story over and over.',
            'Das ist das Drama obendrauf. Aus kalt wird überflutet, und beides hält auf Abstand, was wirklich da ist. Im Profil zählt diese Antwort weiter für F.',
            'This is the drama on top. Cold turns into flooded, and both keep at a distance what is really there. In the profile this answer counts for F again.'),
          k('schlucken', 2, 'Ich schlucke es herunter. Dann ist wenigstens Ruhe.', 'I swallow it. Then at least there is peace.',
            'So wird aus überhitzt unterkühlt. Der Impuls ist weg, aber das Gefühl auch. Warten heißt, die Wut zu fühlen, nicht, sie loszuwerden. Im Profil zählt diese Antwort weiter für F.',
            'This is how overheated turns into cold. The impulse is gone, but so is the feeling. Waiting means feeling the anger, not getting rid of it. In the profile this answer counts for F again.'),
          k('sagen', 0, 'Ich bin noch wütend, aber ich kann sagen, was mich verletzt hat.', 'I am still angry, but I can say what hurt me.',
            'Das Gefühl kommt zu Wort, ohne dass jemand es abbekommt. Gefühl und Impuls sind hier auseinandergehalten.',
            'The feeling gets its say without anyone having to take the brunt. Feeling and impulse are kept apart here.'),
          k('fliesst', 0, 'Es tut mehr weh als vorher, aber es fließt durch.', 'It hurts more than before, but it flows through.',
            'Mehr Schmerz zu spüren ist hier kein Rückschritt, sondern das Ende des Ausweichens.',
            'Feeling more pain is no setback here but the end of avoiding.'),
          k('hin', 0, 'Ich spüre es, und es zieht mich zu den Menschen hin.', 'I feel it, and it draws me towards people.',
            'Daran unterscheidet sich Gelassenheit von Gleichgültigkeit: Sie wendet sich zu.',
            'This is what distinguishes calm from indifference: it turns towards.'),
        ],
      },
    },

    G: {
      s: {
        de: 'Woher stammt dein Satz, und was gehörte dort dazu, das du nicht mitgenommen hast?',
        en: 'Where does your statement come from, and what belonged with it there that you have not taken along?',
        options: [
          o('alt', 2, 'Aus einer alten Tradition. Ethik, Übung und Lehrer braucht man heute nicht mehr.', 'From an old tradition. Ethics, practice and teachers are not needed today.'),
          o('video', 1, 'Aus einem Buch oder Video. Wie er ursprünglich gemeint war, weiß ich kaum.', 'From a book or video. I hardly know how it was originally meant.'),
          o('mit', 0, 'Ich kenne den Zusammenhang und nehme ihn mit, auch das Unbequeme.', 'I know the context and take it along, the uncomfortable parts too.'),
        ],
      },
      p: {
        de: 'Was nimmst du dir aus deiner Übung am liebsten heraus?',
        en: 'What do you like best to take out of your practice?',
        options: [
          o('alles', 0, 'Klar sehen, anständig leben, regelmäßig üben, auch wenn eins davon gerade unbequem ist.', 'Seeing clearly, living decently, practising regularly, even when one of them is uncomfortable right now.'),
          o('entspannt', 2, 'Das, was mich entspannt. Der Rest gehört nicht zu mir.', 'What relaxes me. The rest is not for me.'),
          o('schoen', 1, 'Die schönen Erlebnisse. Das Anstrengende eher weniger.', 'The beautiful experiences. The strenuous parts rather less.'),
        ],
      },
      g: {
        to: 'G',
        text: {
          de: 'Wer bemerkt, dass ihm etwas fehlt, wirft leicht auch das weg, was er hat: „Dann ist das alles nichts wert.“ Auch das löst ein Stück heraus, nur diesmal das Stück, das trägt.',
          en: 'Whoever notices that something is missing easily throws away what they have as well: “Then it is all worthless.” That too detaches a piece, only this time the piece that carries.',
        },
        q: { de: 'Was machst du mit dem Stück, das du dir herausgenommen hattest?', en: 'What do you do with the piece you had picked out?' },
        options: [
          k('weg', 2, 'Ich werfe es weg. Halb ist es nichts wert.', 'I throw it away. Half of it is worth nothing.',
            'Das ist dieselbe Klasse in umgekehrter Richtung. Im Profil zählt diese Antwort weiter für G.',
            'This is the same class in reverse. In the profile this answer counts for G again.'),
          k('dazu', 0, 'Ich behalte es und nehme dazu, was fehlt.', 'I keep it and add what is missing.',
            'Das ist die Bewegung zurück, die die Karte vorschlägt: fragen, was fehlt, und es wieder dazunehmen.',
            'This is the way back the map suggests: asking what is missing and taking it in again.'),
          k('herausfinden', 0, 'Ich will erst herausfinden, wozu es ursprünglich gehörte.', 'I first want to find out what it originally belonged to.',
            'Gut, solange das Herausfinden nicht zum Aufschieben wird.',
            'Good, as long as finding out does not turn into putting off.'),
        ],
      },
    },
  },
};
