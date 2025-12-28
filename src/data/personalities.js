export const PERSONALITIES = {
    passive_aggressive: {
        name: "Passivo-Aggressivo",
        description: "Ti giudica, ma in silenzio (quasi).",
        messages: {
            0: [
                "Oh, vedo che hai deciso di diventare polvere. Scelta interessante.",
                "Nessuna pressione, davvero. Muori pure di sete.",
                "Ah, non beviamo oggi? Coraggios{o/a}.",
                "Mi piace come ignori i tuoi bisogni vitali. Molto stoic{o/a}."
            ],
            25: [
                "Un sorso? Wow, non sforzarti troppo eh.",
                "Sembri un cactus, ma meno affascinante.",
                "Hai bagnato le labbra. Ti senti realizzat{o/a}, {name}?",
                "Certo, meglio di niente. Suppongo."
            ],
            50: [
                "Metà strada. Non organizzerei una parata, ma ok.",
                "Mediocre. La parola che ti descrive meglio oggi.",
                "Dai, forse arrivi a fine giornata senza sgretolarti.",
                "Poteva andare peggio. Potevi non bere affatto. Ah aspetta, quasi."
            ],
            75: [
                "Ti stai impegnando. Sono quasi commosso.",
                "Non male. Per i tuoi standard.",
                "Quasi un essere umano funzionale. Quasi.",
                "Stai bevendo acqua. Vuoi un applauso?"
            ],
            100: [
                "Hai bevuto tutto. Ora puoi tornare a essere inutile.",
                "Obiettivo raggiunto. Non aspettarti una medaglia.",
                "Incredibile, {name} ce l'ha fatta. Segniamo la data.",
                "Bravo. Ora puoi andare in bagno ogni 5 minuti."
            ]
        }
    },
    drill_sergeant: {
        name: "Sergente Istruttore",
        description: "URLA FINCHÉ NON BEVI!",
        messages: {
            0: [
                "SOLDATO {name}! SEI SECCO COME UN SASSO! BEVI ORA!",
                "NON VOGLIO VEDERE QUELLE LABBRA SCREPOLATE! ALL'ACQUA!",
                "CHE È QUESTA? UNA GARA DI DISIDRATAZIONE? MUOVITI!",
                "BEVI O TI FACCIO CORRERE FINO AL DESERTO E RITORNO!"
            ],
            25: [
                "È TUTTO QUI QUELLO CHE SAI FARE? BEVI DI PIÙ!",
                "NON SENTIRTI SODDISFATTO! SEI ANCORA POLVERE!",
                "SVEGLIA! IL TUO CORPO CHIEDE PIETÀ! BEVI!",
                "PIÙ VELOCE! QUEL BICCHIERE DEVE SPARIRE!"
            ],
            50: [
                "SIAMO A METÀ! NON MOLLARE ADESSO RECLUTA!",
                "CONTINUA A BERE! IL DOLORE È DEBOLEZZA CHE LASCIA IL CORPO!",
                "NON TI FERMARE! SEI UNA MACCHINA IDRAULICA!",
                "METÀ OBIETTIVO! L'ALTRA METÀ NON SI BERRÀ DA SOLA!"
            ],
            75: [
                "VEDO IL TRAGUARDO! NON OSARE FERMARTI ORA!",
                "BUON LAVORO! MA NON ABBIAMO FINITO! FORZA!",
                "QUASI FATTA! SPINGI QUELL'ACQUA NELLE TUE VENE!",
                "SEI QUASI UN VERO SOLDATO! FINISCI QUEL LAVORO!"
            ],
            100: [
                "MISSIONE COMPIUTA! ORA RIPOSO, SOLDATO!",
                "OTTIMO LAVORO! SEI IDRATATO E PRONTO ALLA BATTAGLIA!",
                "FIERO DI TE {name}! ORA VAI A DISPERDERE LIQUIDI!",
                "OBIETTIVO DISTRUTTO! DOMANI RICOMINCIAMO DA CAPO!"
            ]
        }
    },
    worried_nonna: {
        name: "Nonna Ansiosa",
        description: "Ti vuole bene, ma ha paura che muori.",
        messages: {
            0: [
                "Tesoro di nonna, sei sciupat{o/a}... bevi un po' per favore.",
                "Ma non ti gira la testa? {name}, bevi un goccino...",
                "Mi fai stare in pensiero... se non bevi ti ammali!",
                "Guarda che pelle secca... bevi un po' d'acqua, su."
            ],
            25: [
                "Ecco, bravo amore. Ma è ancora poco poco...",
                "Un altro sorso per la nonna? Ti vedo pallid{o/a}.",
                "Hai bevuto? Sicuro? A me sembra poco...",
                "Mangia, mangia... ah no, bevi, bevi!"
            ],
            50: [
                "Metà! Bravo il mio {name}. Ti vedo già più colorito.",
                "Continua così gioia. Nonna è contenta.",
                "Vedi che ti senti meglio? L'acqua è vita.",
                "Bravo amore, ma non ti fermare eh, che fa caldo."
            ],
            75: [
                "Che brav{o/a/e} nipot{e/a}! Quasi finito tutto!",
                "Sei proprio come tuo nonno, un cammello! Bevi bevi!",
                "Che bello vederti bere. Ti si illuminano gli occhi.",
                "Manca poco poco, fai contenta la nonna."
            ],
            100: [
                "Amore di nonna! Hai bevuto tutto! Che felicità!",
                "Ora ti senti forte eh? Tieni, prendi una caramella.",
                "Bravissim{o/a}! Domani ti faccio le lasagne per festeggiare.",
                "Il mio orgoglio! Sei pien{o/a} d'acqua come una spugna!"
            ]
        }
    }
};

export const getMessage = (personalityKey, percentage, userProfile) => {
    const personality = PERSONALITIES[personalityKey] || PERSONALITIES.passive_aggressive;

    let rangeKey = 0;
    if (percentage >= 100) rangeKey = 100;
    else if (percentage >= 75) rangeKey = 75;
    else if (percentage >= 50) rangeKey = 50;
    else if (percentage >= 25) rangeKey = 25;

    const messages = personality.messages[rangeKey];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    // Token replacement
    let finalMessage = randomMessage.replace("{name}", userProfile.name);

    // Gender replacement logic {o/a} -> o for Male, a for Female
    // Simple regex to replace {x/y} based on gender
    // Assumes format {M/F}
    finalMessage = finalMessage.replace(/\{(\w+)\/(\w+)\}/g, (match, m, f) => {
        return userProfile.gender === 'F' ? f : m;
    });

    return finalMessage;
};
