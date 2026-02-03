portadorDoAnel={nome: 'Frodo', xp: 0};
reiDeGondor={nome: 'Aragorn', xp: 5000};
oCinzento={nome: 'Gandalf', xp: 8000};

function fichaDoPersonagem(ficha) {
    console.log(`Nome: ${ficha.nome}`);
    console.log(`XP: ${ficha.xp}`);
    console.log(`Ranking: ${calcularRankingDoHeroi(ficha.xp)}`);
    console.log("-----------------------");
}

function calcularRankingDoHeroi(xp) {
    let ranking;

    if (xp <= 1000) {
        ranking = 'Hobbit';
    } else if (xp <= 2000) {
        ranking = 'Anão';
    } else if (xp <= 5000) {
        ranking = 'Homem';
    } else if (xp <= 7000) {
        ranking = 'Elfo';
    } else if (xp <= 8000) {
        ranking = 'Mago';
    } else if (xp <= 9000) {
        ranking = 'Maia';
    } else if (xp <= 10000) {
        ranking = 'Vala';
    } else {
        ranking = 'Ainur';
    }
    
    return ranking;
}

fichaDoPersonagem(portadorDoAnel);
fichaDoPersonagem(reiDeGondor);
fichaDoPersonagem(oCinzento);