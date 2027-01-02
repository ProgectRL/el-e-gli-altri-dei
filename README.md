# El e gli altri dèi

El, Elohim, Elyon e YHWH nei testi antichi: Bibbia ebraica, Qumran, apocrifi, iscrizioni, testi egiziani, tavolette cuneiformi, testi indiani, Omero e la storia fenicia di Sancuniatone.

**Ideato e realizzato da Lodovico Rossetti con la collaborazione di Claude Opus 5.6 e Fable 5.2.**

Le traduzioni letterali, le note e i confronti sono realizzati con l’intelligenza artificiale, non da uno studioso.

## Com'è fatto

Una pagina statica, `index.html`, con i dati in file `.json` accanto. Non servono installazioni né compilazione. La costellazione dei concetti è in `costellazione/`, le schede e la carta di famiglia e territori (sezione 9) in `famiglia/`. `sw.js` conserva i file per l'uso senza rete: la sua versione cambia a ogni generazione del sito. `versione.json` dice il numero e la data dell'ultima versione pubblicata: l'app lo confronta con il proprio. Si installa come app da Chrome, Edge e Safari. Per provarla in locale: `python3 -m http.server`, poi `http://localhost:8000`.

## Fonti e licenze dei dati

| Dati | Fonte | Licenza |
|---|---|---|
| Bibbia ebraica (`versetti.json`, `genesi.json`, `esodo.json`, `levitico.json`, `numeri.json`, `deuteronomio.json`, `ezechiele.json`) | [Open Scriptures Hebrew Bible](https://github.com/openscriptures/morphhb), Westminster Leningrad Codex | CC BY 4.0, testo di pubblico dominio |
| Traduzione Riveduta, 1924 | [open-bibles](https://github.com/seven1m/open-bibles) | pubblico dominio |
| Rotoli (`qumran.json`, `copie.json`) | [ETCBC/dss](https://github.com/ETCBC/dss), trascrizioni di Martin Abegg | CC BY-NC 4.0 |
| Settanta (in `apocrifi.json` e, tradotta, in `index.html`, appendice D) | [CenterBLC/LXX](https://github.com/CenterBLC/LXX), Rahlfs 1935 | CC BY-NC 4.0 |
| Pseudepigrafi (in `apocrifi.json`) | [Online Critical Pseudepigrapha](https://pseudepigrapha.org/) | CC BY 4.0 |
| Siracide ebraico (`siracide.json`) | [bensira-xml](https://github.com/metz-theolab/bensira-xml), Rey e Reymond 2024 | CC BY-SA 4.0 |
| Luca 1,32 e Atti 28,11 (in `parentele.json`) | [SBLGNT](https://github.com/LogosBible/SBLGNT) | CC BY 4.0 |
| Tavolette di Ugarit (in `parentele.json`, `sancuniatone.json` e `index.html`) | [Copenhagen Ugaritic Corpus](https://github.com/DT-UCPH/cuc) | CC BY-NC 4.0 |
| Pentateuco samaritano (in `index.html`, appendice D), differenze tradotte | [DT-UCPH/sp](https://doi.org/10.5281/zenodo.7734632), Højgaard, Naaijer, Schorch, versione 7.5.1 | CC BY-NC 4.0 |
| Testi egiziani (in `creazione.json`) | [Ancient Egyptian Sentences](https://github.com/simondschweitzer/aes), dal Thesaurus Linguae Aegyptiae | CC BY-SA 4.0 |
| Enuma Elish (in `creazione.json`) | [electronic Babylonian Library](https://www.ebl.lmu.de/corpus/L/1/2) | CC BY-NC-SA 4.0 |
| Eusebio, Praeparatio evangelica (in `sancuniatone.json` e `parentele.json`) | [First1KGreek](https://github.com/OpenGreekAndLatin/First1KGreek), ed. Dindorf 1867, con correzioni | CC BY-SA 4.0 |
| Famiglia e territori, sezione 9 (`famiglia/`), oltre alle fonti qui sopra | Settanta di Swete, [LXX-Swete-1930](https://github.com/eliranwong/LXX-Swete-1930) | testo di pubblico dominio |
| Stele di Mesha (in `famiglia/`) | [Inscriptions](https://doi.org/10.5281/zenodo.24815985), M. Naaijer | CC BY-NC 4.0 |
| Giuseppe Flavio, Luciano, Esiodo e Apollodoro (in `famiglia/`) | Perseus Digital Library | CC BY-SA 4.0 |
| Testi ittiti di Kumarbi e Ullikummi (in `famiglia/`) | [TLHdig 0.4](https://zenodo.org/records/24373727) | CC BY 4.0 |
| Nuovo Testamento (in `famiglia/`) | [SBLGNT](https://github.com/LogosBible/SBLGNT) | CC BY 4.0 |
| Coste e fiumi della carta (in `famiglia/`) | Natural Earth | pubblico dominio |
| Livio, Plutarco e Dionigi (in `index.html`, sezione 22) | Perseus Digital Library | CC BY-SA 4.0 |
| Tavole di Gubbio e tavola di Agnone (in `index.html`, sezione 22) | C. D. Buck, A Grammar of Oscan and Umbrian, 1904 | pubblico dominio |
| Testi greci e latini (in `index.html`, sezioni 15, 17, 18 e 21, appendici G e H) | Perseus Digital Library e [First1KGreek](https://github.com/OpenGreekAndLatin/First1KGreek) | CC BY-SA 4.0 |
| Dèi della Mesopotamia (in `index.html`, sezione 15), brevi citazioni in traslitterazione | sumerico: ETCSL, Oxford (CC BY-NC-SA 3.0); assiro: ORACC, State Archives of Assyria Online (CC BY-SA 3.0) e Ludlul (ORACC); Hammurabi: CDLI; Atrahasis: SEAL, Gerusalemme (CC BY-NC-ND). Dei testi letti nella Electronic Babylonian Library c'è solo la traduzione | come indicato |
| Racconti del diluvio (in `index.html`, appendice I), brevi citazioni in traslitterazione | sumerico: ETCSL, Oxford; Atrahasis: SEAL, Gerusalemme; Beroso: C. Müller, FHG II (DFHG); sanscrito: GRETIL; greco e latino: Perseus. Di Gilgamesh XI, della tavoletta dell'arca e di Ugarit c'è solo la traduzione | diritti degli autori |
| Avesta e iscrizioni in persiano antico (in `index.html`, sezione 18), brevi citazioni in traslitterazione | [avesta.org](https://www.avesta.org/), J. H. Peterson, dal testo di K. F. Geldner; R. G. Kent, Old Persian, 1953 | diritti degli autori |
| Testi di Ebla (in `index.html`, sezione 16), brevi citazioni in traslitterazione | A. Archi, 2005, 2015 e 2019; W. Sallaberger, 2018; il collegamento è in ogni scheda | diritti degli autori |
| Testi egizi (in `index.html`, sezione 17, appendici G e H) | [Ancient Egyptian Sentences](https://github.com/simondschweitzer/aes) | CC BY-SA 4.0 |
| Clemente di Alessandria, Procopio e altri testi greci (in `index.html`, appendice E) | Perseus Digital Library e [First1KGreek](https://github.com/OpenGreekAndLatin/First1KGreek) | CC BY-SA 4.0 |
| Autori latini cristiani (in `index.html`, appendice E) | [CSEL](https://github.com/OpenGreekAndLatin/csel-dev), Open Greek and Latin | CC BY-SA 4.0 |
| Nuovo Testamento (in `index.html`, appendice E) | [SBLGNT](https://github.com/LogosBible/SBLGNT) | CC BY 4.0 |
| Sapienti alati di Nimrud (`bors-nimrud-*.jpg`, `bors-d-nimrud.jpg`) | A. H. Layard, The Monuments of Nineveh, 1849 | pubblico dominio |
| Monumento 19 di La Venta (`bors-la-venta-*.jpg`, `bors-d-la-venta.jpg`) | Smithsonian, Bureau of American Ethnology, Bulletin 170, 1959 | senza copyright |
| Affresco di Teotihuacan (`bors-teotihuacan.jpg`, `bors-d-teotihuacan.jpg`) | [Cleveland Museum of Art, 1963.252](https://clevelandart.org/art/1963.252) | CC0 |
| Pilastro 43 di Göbekli Tepe (`bors-gobekli.jpg`, `bors-d-gobekli.jpg`) | foto K. Schmidt e N. Becker, DAI, in Notroff e altri, 2017, ritagliata | [CC BY 4.0 secondo Zenodo](https://zenodo.org/records/581724); il PDF riporta «All rights reserved» |
| Jiroft (`bors-jiroft.svg`) | disegno fatto per questo progetto | |
| Ankh, tyet, djed, was e rilievi di Nimrud (`simb-*.jpg`, tranne quelle qui sotto) e armi degli dèi (`armi-*.jpg`) | [The Metropolitan Museum of Art](https://www.metmuseum.org/), New York, Open Access; numeri d'inventario sotto ogni foto | pubblico dominio |
| Dèi dell'Egitto (`egitto-*.jpg`), ritagliate | [The Metropolitan Museum of Art](https://www.metmuseum.org/), New York, Open Access; numero dell'opera sotto ogni foto | pubblico dominio |
| Dèi della Mesopotamia (`meso-*.jpg`), ritagliate | [The Metropolitan Museum of Art](https://www.metmuseum.org/), New York, Open Access; numero dell'opera sotto ogni foto | pubblico dominio |
| Dèi della Persia (`persia-*.jpg`) | [The Metropolitan Museum of Art](https://www.metmuseum.org/), New York, Open Access; numero dell'opera sotto ogni foto | pubblico dominio |
| Dèi dei Greci (`greci-*.jpg`), ritagliate | [The Metropolitan Museum of Art](https://www.metmuseum.org/), New York, Open Access; numero dell'opera sotto ogni foto | pubblico dominio |
| «Regina della notte» (`simb-asta-regina.jpg`) | BabelStone, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:British_Museum_Queen_of_the_Night.jpg) | CC0 |
| Stele di Hammurabi (`simb-asta-hammurabi.jpg`), ritagliata | Mbzt, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:P1050763_Louvre_code_Hammurabi_face_rwk.JPG) | CC BY 3.0 |
| Tavoletta di Shamash (`simb-asta-shamash.jpg`) | Prioryman, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tablet_of_Shamash_relief.jpg) | CC BY-SA 4.0 |
| Moneta di Saturno (`armi-saturno.jpg`) | E. Babelon, Monnaies de la République romaine, II, 1886 | pubblico dominio |
| Sigillo di Marduk (`armi-marduk-sigillo.jpg`) | F. H. Weissbach, Babylonische Miscellen, 1903 | pubblico dominio |
| Kudurru BM 90841 (`armi-kudurru.jpg`) | L. W. King, Babylonian Boundary-Stones, 1912 | pubblico dominio |
| Martello di Thor (`armi-thor.jpg`) | O. Montelius, The Civilisation of Sweden in Heathen Times, 1888 | pubblico dominio |
| Papiro di Kha (`simb-kha.jpg`, `simb-d-tyet.jpg`, `simb-d-djed.jpg`) | [Museo Egizio, Torino, S. 8438](https://collezioni.museoegizio.it/it-IT/material/S_8438) | CC0 |
| Geroglifici, parte di Noto Sans Egyptian Hieroglyphs (in `index.html`) | Google Fonts, tramite Fontsource | SIL Open Font License 1.1 |
| Caratteri Assistant e Frank Ruhl Libre (`font/`) | Google Fonts, tramite Fontsource | SIL Open Font License 1.1 |

I dati sono stati scelti, riordinati, classificati e in parte tradotti per questo progetto. I dati BY-NC compaiono anche in altri file, quindi il sito nel suo insieme va usato **senza scopo di lucro**.
