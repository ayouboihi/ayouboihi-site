/* =========================================================
   Ayoub Oihi — portfolio
   👉 Everything you may want to change is in CONFIG and DATA.
   ========================================================= */

const CONFIG = {
  email: "ayouboihi9@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayoub-oihi-0580a5229/",
  cv: { de: "assets/cv/Ayoub_Oihi_Lebenslauf.pdf", en: "assets/cv/Ayoub_Oihi_CV.pdf" },
};

/* ---------- Projects ---------- */
const PROJECTS = [
  {
    id: "lidarflood", tags: ["de"], featured: true, img: "lidarflood", year: "2026",
    repo: "https://github.com/ayouboihi/lidar-flooded-forest",
    demo: "https://ayouboihi.github.io/lidar-flooded-forest/",
    stack: ["LiDAR point clouds", "laspy", "DGM1", "Sentinel-1 SAR", "River gauges", "Leaflet"],
    kpi: [["71 %", "der Flut im Wald gefunden (nur Radar: 17 %)"], ["66 %", "der markierten Waldfläche richtig"], ["176 km²", "Testfläche an der Donau"]],
    de: { place: "Donau, Regensburg bis Deggendorf", title: "Hochwasser unter Bäumen: LiDAR findet, was Radar nicht sieht",
      short: "Radar sieht unter dem Wald kein Wasser. Lässt sich die Lücke mit Laserdaten und amtlichen Pegeln schließen?",
      body: ["Aus Laserpunktwolken und dem amtlichen 1-m-Geländemodell ist die Bodenhöhe unter den Bäumen bekannt, aus acht Donaupegeln der Wasserstand vom 5. Juni 2024. Was tiefer liegt und vom Fluss erreichbar ist, gilt als überflutet; Deiche halten das Wasser zurück.",
             "An zwei Testorten sah das hervorragend aus. Der faire Test entlang der ganzen Donau zeigte aber: Allein mit LiDAR und Pegeln sind nur 38 % der markierten Waldfläche richtig, weil auch trockene Flächen hinter den Deichen volllaufen.",
             "Die Lösung ist die Kombination: Radar auf offenem Land, LiDAR unter Bäumen, und nur dort, wo das Radar in der Nähe Wasser sieht. So werden 71 % der Flut im Wald gefunden, mit Radar allein 17 %. Diese Karte entstand nach dem ersten Test; ihre Einstellungen wurden auf der einen Hälfte des Flusses gewählt und auf der anderen geprüft.",
             "Die Punktwolke zeigt auch, warum Radar scheitert: Schon 1 bis 2 m hohe Pflanzen verdecken den größten Teil des Wassers. Die Vergleichskarte stammt aus einem Sentinel-2-Bild, das selbst nicht unter geschlossene Baumkronen sieht."] },
    en: { place: "Danube, Regensburg to Deggendorf", title: "Flood under the Trees: LiDAR Finds What Radar Cannot See",
      short: "Radar sees no water below a forest. Can laser data and official river gauges close the gap?",
      body: ["Laser point clouds and the official 1 m terrain model give the ground height under the trees, eight Danube gauges the water level of 5 June 2024. Ground below that level counts as flooded if water can reach it from the river; dikes hold it back.",
             "At two test sites this looked excellent. The fair test along the whole Danube showed otherwise: with LiDAR and gauges alone, only 38 % of the marked forest is right, because dry areas behind the dikes fill up too.",
             "The answer is to combine them: radar on open land, LiDAR under trees, and only where radar sees water nearby. This finds 71 % of the flood in the forest, against 17 % with radar alone. The combined map was designed after the first test; its settings were chosen on one half of the river and checked on the other.",
             "The point cloud also shows why radar fails: plants of only 1 to 2 m already hide most of the water. The reference map comes from a Sentinel-2 image, which cannot see below closed tree crowns either."] },
  },
  {
    id: "flood24", tags: ["de", "dl"], featured: true, img: "flood24", year: "2026",
    repo: "https://github.com/ayouboihi/flood-bavaria-2024",
    demo: "https://ayouboihi.github.io/flood-bavaria-2024/",
    stack: ["Sentinel-1 SAR", "Planetary Computer", "PyTorch U-Net", "Sen1Floods11", "Copernicus EMS", "Leaflet"],
    kpi: [["5 / 5", "Tests besser als die einfache Methode"], ["67–69 %", "der Flut auf Äckern und Wiesen gefunden (Regensburg)"], ["11 %", "der Flut im Wald gefunden"]],
    de: { place: "Bayern", title: "Hochwasser Juni 2024: Was sieht Radar aus dem All?",
      short: "Wie gut erkennt das kostenlose Sentinel-1-Radar ein echtes Hochwasser in Bayern, und wo ist es blind?",
      body: ["Das Hochwasser vom Juni 2024 wurde aus Sentinel-1-Bildern kartiert und mit Copernicus-Karten verglichen, die aus anderen Satelliten stammen (TerraSAR-X, PAZ, RADARSAT-2, Sentinel-2).",
             "Ein U-Net, das nie deutsche Daten gesehen hat, ist im Mittel aus fünf Trainingsläufen in allen fünf Tests besser als ein einfacher Vorher-Nachher-Vergleich (Übereinstimmung IoU 0,26 bis 0,71 statt 0,20 bis 0,66). Ein einzelner Lauf gewinnt nur 20 von 25 Vergleichen.",
             "Die erste Version scheiterte: Die Bilder hier rauschen stärker als die Trainingsbilder. Erst künstliches Rauschen im Training löste das Problem. Diese Änderung kam nach dem ersten Test und steht so auch im Bericht.",
             "Die größte Lücke ist der Wald: Zwischen Regensburg und Deggendorf fand das Radar nur 11 % der überfluteten Waldfläche. In Landsberg und Landshut bleibt die Übereinstimmung gering. Die Vergleichskarten sind selbst Satellitenkarten, keine Messung am Boden."] },
    en: { place: "Bavaria, Germany", title: "Flood of June 2024: What Does Radar See from Space?",
      short: "How well does free Sentinel-1 radar see a real flood in Bavaria, and where is it blind?",
      body: ["The flood of June 2024 was mapped from Sentinel-1 images and compared with Copernicus maps made from other satellites (TerraSAR-X, PAZ, RADARSAT-2, Sentinel-2).",
             "A U-Net that never saw German data, averaged over five training runs, beats a simple before/after comparison in all five tests (agreement, IoU, 0.26 to 0.71 instead of 0.20 to 0.66). A single run wins only 20 of 25 comparisons.",
             "The first version failed: the images here are noisier than the training images. Adding noise during training solved it. This change came after the first test, and the report says so.",
             "The largest gap is forest: between Regensburg and Deggendorf the radar found only 11 % of the flooded forest. In Landsberg and Landshut the agreement stays low. The reference maps are satellite maps too, not ground measurements."] },
  },
  {
    id: "gracewells", tags: ["de", "dl"], featured: true, img: "gracewells", year: "2026",
    repo: "https://github.com/ayouboihi/grace-downscaling-germany",
    demo: "https://ayouboihi.github.io/grace-downscaling-germany/",
    stack: ["GRACE / GRACE-FO", "ERA5-Land", "Google Earth Engine", "PyTorch LSTM", "Gradient Boosting", "Kriging", "Leaflet"],
    kpi: [["r 0.80", "an unbekannten Messstellen (GRACE: 0,65)"], ["r 0.95", "für Regionen von rund 270 km"], ["3,150", "Messstellen im Test"]],
    de: { place: "ganz Deutschland", title: "Grundwasser aus dem All, feiner aufgelöst: GRACE-Downscaling",
      short: "GRACE-Satelliten sehen Grundwasser nur sehr grob. Wie lässt sich das Bild schärfen, und stimmt es dann wirklich mit den Messstellen überein?",
      body: ["Das übliche Rezept, GRACE mit Wetterdaten auf rund 10 km zu verfeinern, bringt in Deutschland nichts: Das Ergebnis passt nicht besser zu den Messstellen als das grobe Original.",
             "Was hilft: Das Modell lernt direkt von Grundwassermessstellen, mit Wetter, Aquifer, Boden und GRACE als Eingaben. Ein LSTM erreicht in Regionen und Jahren, die es nie gesehen hat (2013–2022), eine mittlere Korrelation von 0,80 je Messstelle (GRACE: 0,65) und 0,95 für Regionen von rund 270 km (GRACE: 0,84).",
             "Der größte Teil kommt aus Wetter und Standortdaten; Satelliten und ERA5-Land verbessern das LSTM nur wenig. Messstellen, die nicht mehr gemessen werden, lassen sich mit Nachbarmessstellen zehn Jahre weit fortschreiben (Korrelation 0,94).",
             "Die interaktive Karte zeigt jeden Monat von 2003 bis 2022 mit dem gemessenen Fehler. Sie nutzt ein einfacheres Modell plus Messstellen. Hoch- und Tiefphasen werden gut getroffen, die genaue Höhe weniger gut."] },
    en: { place: "all of Germany", title: "Groundwater from Space, in Finer Detail: Downscaling GRACE",
      short: "GRACE satellites see groundwater only very coarsely. How can the picture be sharpened, and does it then really match the wells?",
      body: ["The usual recipe, refining GRACE to about 10 km with weather data, brings nothing in Germany: the result matches the wells no better than the coarse original.",
             "What helps is letting the model learn from groundwater wells directly, with weather, aquifer, soil and GRACE as inputs. In regions and years it never saw (2013–2022), an LSTM reaches a median correlation of 0.80 per well (GRACE: 0.65) and 0.95 for regions of about 270 km (GRACE: 0.84).",
             "Most of the skill comes from weather and site data; satellites and ERA5-Land improve the LSTM only a little. Wells that are no longer measured can be continued for ten years with the help of other wells (correlation 0.94).",
             "The interactive map shows every month from 2003 to 2022 with the measured error. It uses a simpler model plus the wells. High and low phases are captured well, their exact size less well."] },
  },
  {
    id: "crops", tags: ["de", "dl"], featured: true, img: "crops", year: "2026",
    repo: "https://github.com/ayouboihi/crop-types-germany",
    demo: "https://ayouboihi.github.io/crop-types-germany/",
    stack: ["Sentinel-2 L2A", "Planetary Computer", "InVeKoS NRW & Brandenburg", "XGBoost", "PyTorch Transformer", "Leaflet"],
    kpi: [["96 %", "Felder richtig im neuen Jahr (Ende Juli)"], ["85 %", "schon Ende Mai"], ["178,000", "Feldjahre"]],
    de: { place: "NRW und Brandenburg", title: "Welche Kultur wächst hier? Früherkennung mit Sentinel-2",
      short: "Ab welchem Monat erkennt Sentinel-2 die Kultur eines Feldes, wie sicher, und gilt das auch in einem neuen Jahr und einem anderen Bundesland?",
      body: ["Für 178.000 Feldjahre in NRW (2023–2026) und Brandenburg (2026) wurde aus allen Sentinel-2-Aufnahmen von Oktober bis September der Median je Feld berechnet, mit Wolken- und Schattenmaske. Die Kultur stammt aus den Antragsdaten der Landwirte.",
             "Geprüft wird nur auf Feldern, die das Modell nie gesehen hat: unbekannte 10-km-Blöcke, ein unbekanntes Jahr (NRW 2026) und ein unbekanntes Bundesland (Brandenburg). Bis Ende Juli sind in NRW 2026 96 % der Felder richtig (mittlerer F1 0,92), bis Ende Mai 85 %.",
             "Jede Kultur hat ihren Monat: Raps, Grünland und Wintergerste ab Ende März, Winterweizen ab April, Mais ab Mai, Zuckerrüben ab Juni, Kartoffeln ab Juli. Antworten mit mindestens 90 % Sicherheit sind zu 99 % richtig.",
             "In Brandenburg sind es 83 %: Roggen wird oft für Weizen gehalten, und Sonnenblumen, die in NRW fast fehlen, für Kartoffeln. Ein anderes Bundesland braucht eigene Trainingsdaten. Keine neue Methode, sondern ein offener, wiederholbarer Test mit aktuellen Daten."] },
    en: { place: "NRW and Brandenburg, Germany", title: "Which Crop Grows Here? Early Crop Mapping with Sentinel-2",
      short: "From which month can Sentinel-2 tell the crop of a field, how sure is it, and does that hold in a new year and another federal state?",
      body: ["For 178,000 field seasons in North Rhine-Westphalia (2023–2026) and Brandenburg (2026), the median of every Sentinel-2 image from October to September was calculated per field, with clouds and shadows masked. The crop is what each farmer declared.",
             "Testing uses only fields the model never saw: unseen 10 km blocks, an unseen year (NRW 2026) and an unseen state (Brandenburg). By the end of July, 96 % of NRW 2026 fields are right (mean F1 0.92); by the end of May, 85 %.",
             "Each crop has its own month: rapeseed, grassland and winter barley from the end of March, winter wheat from April, maize from May, sugar beet from June, potatoes from July. Answers given with at least 90 % certainty are 99 % right.",
             "In Brandenburg it is 83 %: rye is often taken for wheat, and sunflowers, almost absent in NRW, for potatoes. Another state needs its own training data. Not a new method, but an open, repeatable test on current data."] },
  },
  {
    id: "solarroofs", tags: ["de"], featured: true, img: "solarroofs", year: "2026",
    repo: "https://github.com/ayouboihi/solar-roofs-schwetzingen",
    demo: "https://ayouboihi.github.io/solar-roofs-schwetzingen/",
    stack: ["PostGIS", "CityGML LoD2", "DOM1", "PVGIS", "Marktstammdatenregister", "Python", "Leaflet"],
    kpi: [["131 GWh", "möglicher Ertrag pro Jahr"], ["9 %", "der möglichen Leistung installiert"], ["89 %", "Dachneigung wie im Kataster (±5°)"]],
    de: { place: "Schwetzingen", title: "Solarpotenzial der Dächer von Schwetzingen",
      short: "Wie viel Solarstrom könnten die Dächer einer Stadt liefern? Offene Berechnung mit 3D-Gebäudemodellen und PostGIS, Dach für Dach am amtlichen Kataster geprüft.",
      body: ["Neigung, Ausrichtung und Fläche von 18.000 Dachflächen wurden in PostGIS aus den 3D-Gebäudemodellen (LoD2) des LGL berechnet. Die Verschattung durch Gebäude, Bäume und Gelände stammt aus einem LiDAR-basierten Oberflächenmodell mit 1 m Auflösung.",
             "Prüfung am Solarkataster der LUBW: Bei 89 % der vergleichbaren Schrägdachflächen weicht die Neigung höchstens 5° ab, bei 98 % die Ausrichtung höchstens 10°. Die Einstrahlung stimmt bei wenig Schatten sehr gut überein (r = 0,97), mit Schatten weniger gut (r = 0,88).",
             "Ergebnis: rund 152 MWp und 131 GWh pro Jahr, je nach nutzbarem Flächenanteil 103 bis 153 GWh. Das amtliche Kataster kommt auf 127 MWp und 121 GWh. Installiert sind laut Marktstammdatenregister 13,6 MW.",
             "Grenzen: Die Höhendaten gehen auf eine Befliegung von Januar 2016 zurück; Denkmalschutz und Statik sind nicht berücksichtigt. Die interaktive Karte ist eine Schätzung für die Stadt, keine Beratung für einzelne Häuser."] },
    en: { place: "Schwetzingen, Germany", title: "Solar Potential of the Roofs of Schwetzingen",
      short: "How much solar power could the roofs of a town supply? An open calculation with 3D building models and PostGIS, checked roof by roof against the official register.",
      body: ["Slope, direction and area of 18,000 roof surfaces were calculated in PostGIS from the state's 3D building models (LoD2). Shade from buildings, trees and terrain comes from a LiDAR-based surface model at 1 m resolution.",
             "Check against the official solar register: among comparable pitched surfaces, the slope differs by at most 5° for 89 % and the direction by at most 10° for 98 %. Sunshine agrees very well where there is little shade (r = 0.97) and less well with shade (r = 0.88).",
             "Result: about 152 MWp and 131 GWh per year, or 103 to 153 GWh depending on the usable share of the roofs. The official register comes to 127 MWp and 121 GWh. The national register lists 13.6 MW as installed.",
             "Limits: the height data go back to a survey of January 2016, and building protection and roof strength are not considered. The interactive map is an estimate for the town, not advice for single houses."] },
  },
  {
    id: "groundmotion", tags: ["de", "dl"], featured: true, img: "groundmotion", year: "2026",
    repo: "https://github.com/ayouboihi/ground-motion-rhineland",
    demo: "https://ayouboihi.github.io/ground-motion-rhineland/",
    stack: ["Sentinel-1 InSAR", "SBAS", "LiCSAR", "Bodenbewegungskataster NRW", "XGBoost", "PyTorch LSTM", "Leaflet"],
    kpi: [["80 %", "höchstens 2 mm/Jahr Abweichung"], ["32 mm", "stärkste Senkung pro Jahr (amtlich)"], ["1,135", "Grundwassermessstellen"]],
    de: { place: "Rheinisches Revier", title: "Bodensenkung an den Tagebauen im Rheinland",
      short: "Wie schnell sinkt der Boden rund um Hambach, Garzweiler und Inden? Eigene InSAR-Auswertung mit Sentinel-1, geprüft an amtlichen Daten und verglichen mit dem Grundwasser.",
      body: ["Aus 1.381 Sentinel-1-Interferogrammen (2019–2024) wurde die Bodenbewegung mit einer eigenen SBAS-Auswertung berechnet, inklusive Prüfung auf Phasenfehler und Ausschluss von Ackerflächen, die eine falsche Senkung vortäuschen.",
             "Prüfung am amtlichen Bodenbewegungskataster NRW: Nach dem Ausgleich einer großräumigen Neigung weichen 80 % der Pixel in nicht verwendeten Testgebieten höchstens 2 mm/Jahr ab (r = 0,89). Beide nutzen dieselben Satellitenbahnen; geprüft wird also die Berechnung.",
             "Wo das Grundwasser fällt, sinkt der Boden stärker. Die stärksten Senkungen erklären die öffentlichen Messstellen aber nicht, und eine klare Verzögerung zwischen Wasser und Boden ist nicht erkennbar.",
             "Prognose über 12 Monate: Eine einfache Trendlinie mit Jahresgang ist praktisch so gut wie XGBoost und LSTM. Die interaktive Karte zeigt für jede Fläche den Verlauf und einen Ausblick bis Dezember 2026."] },
    en: { place: "Rhineland, Germany", title: "Sinking Ground around the Rhineland Lignite Mines",
      short: "How fast does the ground sink around Hambach, Garzweiler and Inden? Own InSAR processing of Sentinel-1 data, checked against official data and compared with groundwater.",
      body: ["Ground motion was computed from 1,381 Sentinel-1 interferograms (2019–2024) with an own small-baseline (SBAS) inversion, including a test for phase errors and the removal of farmland, which gives false sinking.",
             "Check against the official ground-motion register of North Rhine-Westphalia: after removing a large-scale tilt, 80 % of pixels in unused test areas differ by at most 2 mm per year (r = 0.89). Both use the same satellite tracks, so this checks the calculation.",
             "The ground sinks faster where groundwater falls. The open wells do not explain the fastest sinking, however, and no clear delay between water and ground was found.",
             "Forecast over 12 months: a simple trend line with a yearly cycle is practically as good as XGBoost and an LSTM. The interactive map shows the history of every square and an outlook to December 2026."] },
  },
  {
    id: "methane", tags: ["dl"], featured: true, img: "methane", year: "2026",
    repo: "https://github.com/ayouboihi/methane-super-emitters",
    demo: "https://ayouboihi.github.io/methane-super-emitters/",
    stack: ["Sentinel-2", "Carbon Mapper", "HITRAN", "PyTorch U-Net", "STAC", "Leaflet"],
    kpi: [["4,743", "Plumes mit Sentinel-2-Szene ≤ 3 h"], ["5 t/h", "Grenze, ruhige Szenen (synthetisch)"], ["1 / 236", "Quellen über der Grenze"]],
    de: { place: "Europa und Mittelmeerraum", title: "Methan-Super-Emitter mit Sentinel-2",
      short: "Wie groß muss eine Methanfahne sein, damit Sentinel-2 sie erkennt? Ein U-Net, geprüft an Carbon-Mapper-Fahnen und angewendet auf 236 Quellen in Europa und im Mittelmeerraum.",
      body: ["4.743 Methanfahnen von Carbon Mapper wurden mit Sentinel-2-Szenen innerhalb von 3 Stunden verknüpft. Training, Validierung und Test sind räumlich getrennt; Europa und der Mittelmeerraum blieben vollständig außerhalb des Trainings.",
             "Das U-Net (PyTorch) lernt aus realen Fahnenformen, die über HITRAN-Absorptionslinien in fahnenfreie Szenen eingesetzt werden. Vergleich mit der klassischen Multi-Band-Multi-Pass-Methode bei 5 % Fehlalarmen.",
             "Hauptergebnis: Die Nachweisgrenze hängt stark vom Untergrund ab. Synthetische Fahnen werden in ruhigen, meist ariden Szenen ab etwa 5 t/h zur Hälfte erkannt, in mittleren ab 17 t/h, in unruhigen bis 80 t/h nicht zuverlässig. Von 28 ausgewerteten realen Fahnen ab 5 t/h wurden 8 erkannt, zu wenige für eine genaue Grenze.",
             "73 % der 236 Quellen liegen in unruhigen Szenen, der Median beträgt etwa 1 t/h. Nur an einer Quelle liegt die größte beobachtete Fahne über der Grenze dieser Methode. Interaktive Karte; Artikel in Vorbereitung."] },
    en: { place: "Europe and the Mediterranean", title: "Methane Super-Emitters with Sentinel-2",
      short: "How large must a methane plume be for Sentinel-2 to see it? A U-Net checked against Carbon Mapper plumes and applied to 236 sources in Europe and the Mediterranean.",
      body: ["4,743 Carbon Mapper methane plumes were matched with Sentinel-2 scenes taken within 3 hours. Training, validation and test are split by region; Europe and the Mediterranean were held out of training completely.",
             "The U-Net (PyTorch) learns from real plume shapes inserted into plume-free scenes using HITRAN absorption lines, and is compared with the classic multi-band multi-pass method at a 5 % false-alarm rate.",
             "Main finding: the detection limit depends strongly on the surface. Half of the synthetic plumes are detected at about 5 t/h in quiet, mostly arid scenes and at 17 t/h in medium ones; in noisy scenes detection is unreliable up to 80 t/h. Of 28 evaluated real plumes of at least 5 t/h, 8 were flagged, too few for a precise limit.",
             "73 % of the 236 sources sit in noisy scenes and the median source emits about 1 t/h. At only one source does the largest observed plume exceed the limit of this method. Interactive map; paper in preparation."] },
  },
  {
    id: "flashdrought", tags: ["de", "dl"], featured: true, img: "flashdrought", year: "2026",
    repo: "https://github.com/ayouboihi/flash-drought-germany",
    demo: "https://ayouboihi.github.io/flash-drought-germany/",
    stack: ["DWD Bodenfeuchte", "HYRAS", "Thünen + Regionalstatistik", "XGBoost + SHAP", "PyTorch", "CMIP6", "Leaflet"],
    kpi: [["1 km", "Ackerland 1991–2025"], ["38 → 51 %", "Saisons mit Flash Drought (Mais)"], ["×2", "Dürreverluste bis 2050"]],
    de: { place: "ganz Deutschland", title: "Flash Droughts und Ernteerträge in Deutschland",
      short: "Schnell einsetzende Dürren (Flash Droughts) auf dem gesamten deutschen Ackerland auf 1 km, 1991–2025, ihr Einfluss auf die Erträge von 396 Kreisen und ein Ausblick bis 2050 mit sechs CMIP6-Modellen.",
      body: ["Flash Droughts aus täglicher DWD-Bodenfeuchte (0–60 cm unter Winterweizen und Mais) auf 345.000 Ackerzellen à 1 km: Absturz vom 40. auf das 20. Perzentil innerhalb von 20 Tagen. Unter Mais stieg der Anteil der betroffenen Saisons von 38 % (1991–2007) auf 51 % (2008–2025), die Zeit in Flash Drought verdoppelte sich (13 → 27 Tage).",
             "XGBoost mit SHAP für Winterweizen, Wintergerste, Raps und Silomais (Thünen und Regionalstatistik, 1991–2025), mit Wetter und Bodenfeuchte je Entwicklungsstadium aus DWD-Phänologie. Mais: R² 0,35 für nie gesehene Jahre, nationale Schwankungen r = 0,87.",
             "Hauptergebnis: Bei gleicher Trockenheit und Hitze in der Blüte bringt ein schneller Dürrebeginn keine zusätzlichen Verluste (gematchter Vergleich, Bootstrap; Ablation ohne Geschwindigkeits-Merkmale). Entscheidend ist, wie trocken es im empfindlichen Stadium wird.",
             "Ausblick: PyTorch-Bodenwasser-Emulator (Test 2021–2025 r = 0,97) mit sechs CMIP6-Modellen. Bis 2050 (SSP2-4.5) verdoppelt sich die schwere Trockenheit im empfindlichen Stadium und damit die Dürreverluste (Silomais 2,1 → 4,6 % pro Jahr). Interaktive Karte aller Kreise; Artikel in Vorbereitung."] },
    en: { place: "all of Germany", title: "Flash Droughts and Crop Yields in Germany",
      short: "Fast-onset droughts (flash droughts) on all German cropland at 1 km, 1991–2025, their effect on yields in 396 districts, and an outlook to 2050 from six CMIP6 models.",
      body: ["Flash droughts from daily DWD root-zone soil moisture (0–60 cm under winter wheat and maize) on 345,000 cropland cells of 1 km: a fall from the 40th to the 20th percentile within 20 days. Under maize the share of affected seasons rose from 38 % (1991–2007) to 51 % (2008–2025), and the time in flash drought doubled (13 → 27 days).",
             "XGBoost with SHAP for winter wheat, winter barley, rapeseed and silage maize (Thünen and Regionalstatistik, 1991–2025), with weather and soil moisture per crop stage from DWD phenology. Maize: R² 0.35 on unseen years, national swings r = 0.87.",
             "Main finding: at equal dryness and heat during flowering, a fast onset adds no extra loss (matched comparison with bootstrap; ablation without onset-speed features). What matters is how dry the sensitive stage gets.",
             "Outlook: a PyTorch soil-water emulator (test 2021–2025 r = 0.97) driven by six CMIP6 models. By 2050 (SSP2-4.5) severe dryness in the sensitive stage doubles, and so do drought losses (silage maize 2.1 → 4.6 % per year). Interactive map of all districts; paper in preparation."] },
  },
  {
    id: "urbanheat", tags: ["de", "dl"], featured: true, img: "urbanheat", year: "2026",
    repo: "https://github.com/ayouboihi/urban-heat-2030",
    demo: "https://ayouboihi.github.io/urban-heat-2030/",
    stack: ["Landsat 8/9", "ESA WorldCover", "GHSL", "Zensus 2022", "XGBoost + SHAP", "PyTorch U-Net", "CMIP6", "Leaflet"],
    kpi: [["78", "Großstädte à 100 m"], ["R² 0.90", "Test an neuen Städten"], ["10.1 M", "Menschen > 5 K"]],
    de: { place: "78 deutsche Großstädte", title: "Urban Heat 2030: Hitzeinseln und Hitzerisiko aller Großstädte",
      short: "Sommerliche Oberflächen-Hitzeinsel und Hitzerisiko auf einem 100-m-Raster für alle 78 Städte über 100.000 Einwohner (26 Mio. Menschen), mit Szenario 2030 aus zehn CMIP6-Modellen.",
      body: ["Hitzeinsel aus 3.813 Landsat-8/9-Szenen (Juni–August 2013–2025), gemessen gegen grünes Ackerland und Grünland im Umland und pro Szene höhenkorrigiert; bevölkerungsgewichtet mit dem Zensus 2022.",
             "XGBoost und U-Net (PyTorch) mit 29 Merkmalen (Landbedeckung, Bebauung, Gelände, Stadtklima), getestet an Städten, die das Modell nie gesehen hat: R² 0,90 für das Ensemble. Abgeglichen mit der DWD-UHI-Karte (Spearman 0,64).",
             "2030: Zehn CMIP6-Modelle (SSP2-4.5 und SSP5-8.5) bringen mehr Hitzetage, die Landbedeckung ändert die Hitzeinsel dagegen kaum (+0,015 K). 10 % mehr Baumkronen im heißesten Fünftel jeder Stadt senken im Szenario 2030 die Zahl der Menschen über 5 K von 10,2 auf 9,1 Mio.",
             "Unsicherheit der Klimamodelle und Sensitivität des Risikoindex offen ausgewiesen; die Städte mit dem höchsten Risiko (Mannheim, Ludwigshafen, Karlsruhe) sind in allen Modellen dieselben. Interaktive Karte aller 78 Städte; Artikel in Vorbereitung."] },
    en: { place: "78 German cities", title: "Urban Heat 2030: Heat Islands and Heat Risk in All Large German Cities",
      short: "Summer surface urban heat island and heat risk on a 100 m grid for all 78 cities above 100,000 inhabitants (26 M people), with a 2030 scenario from ten CMIP6 models.",
      body: ["Heat island from 3,813 Landsat 8/9 scenes (June–August 2013–2025), measured against green cropland and grassland around each city and corrected for elevation scene by scene; population-weighted with the 2022 census.",
             "XGBoost and a U-Net (PyTorch) on 29 features (land cover, built form, terrain, city climate), tested on cities the model never saw: R² 0.90 for the ensemble. Checked against the DWD heat-island map (Spearman 0.64).",
             "2030: ten CMIP6 models (SSP2-4.5 and SSP5-8.5) add hot days, while land-cover change barely moves the heat island (+0.015 K). 10 % more tree canopy in the hottest fifth of each city cuts the residents above 5 K in the 2030 scenario from 10.2 to 9.1 million.",
             "Climate-model uncertainty and index sensitivity reported openly; the highest-risk cities (Mannheim, Ludwigshafen, Karlsruhe) are the same under every model. Interactive map of all 78 cities; paper in preparation."] },
  },
  {
    id: "forestrisk", tags: ["de", "dl"], featured: true, img: "forestrisk", year: "2026",
    repo: "https://github.com/ayouboihi/forest-risk-germany",
    demo: "https://ayouboihi.github.io/forest-risk-germany/",
    stack: ["Hansen GFC", "MODIS", "GRACE", "DWD", "XGBoost + SHAP", "PyTorch ConvLSTM", "Leaflet"],
    kpi: [["700,000", "Waldzellen à 500 m"], ["55 %", "Verlust in Top-10 %"], ["r 0.90", "EFDA-Validierung"]],
    de: { place: "ganz Deutschland", title: "Wo stirbt der Wald nächstes Jahr? Prognose 2026",
      short: "Bundesweite Ein-Jahres-Prognose des Waldverlusts auf einem 500-m-Raster: Ensemble aus XGBoost und ConvLSTM mit Satelliten-, Klima- und Schwerefelddaten.",
      body: ["Zielgröße: Anteil des stehenden Waldes, der im Folgejahr verloren geht (Hansen GFC 2001–2025), für ≈ 700.000 Waldzellen à 500 m in ganz Deutschland.",
             "48 Merkmale, die Ende des Vorjahres bekannt sind: Verlustgeschichte und Nachbarschaft (1,5–7,5 km), DWD-Klimaanomalien, MODIS (NDVI, NBR, LST), GRACE-Wasserspeicher, Gelände und Boden.",
             "Getestet an den Borkenkäferjahren 2019–2025 mit Modellen, die nur bis 2018 trainiert wurden: Das Ensemble schlägt die Persistenz (räumlicher Block-Bootstrap); die 10 % riskantesten Wälder enthalten 55 % des Verlusts im Folgejahr.",
             "Unabhängig validiert mit dem European Forest Disturbance Atlas (r = 0,90). Prognose 2026: höchstes Risiko in Thüringen. Wissenschaftlicher Artikel in Vorbereitung."] },
    en: { place: "all of Germany", title: "Where Will Germany's Forest Die Next Year? Forecast 2026",
      short: "National one-year-ahead forecast of forest loss on a 500 m grid: an XGBoost + ConvLSTM ensemble driven by satellite, climate and gravimetry data.",
      body: ["Target: the share of the standing forest lost in the following year (Hansen GFC 2001–2025), for ≈ 700,000 forest cells of 500 m across Germany.",
             "48 features known at the end of the previous year: loss history and neighbourhood (1.5–7.5 km), DWD climate anomalies, MODIS (NDVI, NBR, LST), GRACE water storage, terrain and soil.",
             "Tested on the bark-beetle years 2019–2025 with models trained only up to 2018: the ensemble beats persistence (spatial block bootstrap); the 10 % of forest at highest risk holds 55 % of next year's loss.",
             "Independently validated against the European Forest Disturbance Atlas (r = 0.90). 2026 forecast: highest risk in Thuringia. Scientific paper in preparation."] },
  },
  {
    id: "forest", tags: ["de", "dl"], featured: true, img: "forest", year: "2026",
    repo: "https://github.com/ayouboihi/forest-dieback-germany",
    demo: "https://ayouboihi.github.io/forest-dieback-germany/",
    stack: ["Sentinel-2", "PyTorch LSTM", "Random Forest", "XGBoost + SHAP", "DWD", "Leaflet"],
    kpi: [["1,411 km²", "Wald analysiert"], ["0.73", "F1 (LSTM)"], ["60 %", "Verlust Harz"]],
    de: { place: "6 Mittelgebirge", title: "Waldsterben 2.0: Waldverlust 2018–2025",
      short: "Jahr des Waldverlusts in 20 m Auflösung aus Sentinel-2-Zeitreihen für sechs Mittelgebirge, mit Deep Learning kartiert und mit SHAP erklärt.",
      body: ["Sommerkomposite aus Sentinel-2 (10 Bänder, 2017–2025) für 1.411 km² Wald; Wolkenmaskierung und Korrektur des Baseline-04.00-Offsets.",
             "Bidirektionales LSTM vs. Random Forest, validiert Region für Region (Leave-one-region-out): LSTM F1 0,73, kartierte Verlustfläche 99 % der Referenz.",
             "Ergebnis: Harz 60 % und Sauerland 41 % Waldverlust; eine zweite Welle 2023–2024 im Thüringer Wald, Schwarzwald und Bayerischen Wald.",
             "Treiber-Analyse (XGBoost + SHAP, AUC 0,74): Ausbreitung aus der Nachbarschaft (Borkenkäfer), dichte Fichtenbestände und Höhenlagen von 250–700 m."] },
    en: { place: "6 German low-mountain regions", title: "Waldsterben 2.0: Forest Loss 2018–2025",
      short: "Year of forest loss at 20 m from Sentinel-2 time series for six German low-mountain regions, mapped with deep learning and explained with SHAP.",
      body: ["Sentinel-2 summer composites (10 bands, 2017–2025) for 1,411 km² of forest; cloud masking and correction of the baseline 04.00 offset.",
             "Bidirectional LSTM vs. Random Forest, validated region by region (leave-one-region-out): LSTM F1 0.73, mapped loss area 99 % of the reference.",
             "Result: Harz lost 60 % and Sauerland 41 % of its forest; a second wave hit the Thuringian, Black and Bavarian Forests in 2023–2024.",
             "Driver analysis (XGBoost + SHAP, AUC 0.74): spread from neighbouring stands (bark beetle), dense spruce stands and elevations of 250–700 m."] },
  },
  {
    id: "gwdrought", tags: ["de", "dl"], featured: true, img: "gwdrought", year: "2026",
    repo: "https://github.com/ayouboihi/groundwater-drought-germany",
    demo: "https://ayouboihi.github.io/groundwater-drought-germany/",
    stack: ["GRACE / GRACE-FO", "PyTorch LSTM", "XGBoost", "Ridge", "Mann-Kendall + FDR", "Leaflet"],
    kpi: [["3,207", "Messstellen"], ["31 %", "signifikant fallend"], ["r 0.85", "Nowcast-Validierung"]],
    de: { place: "ganz Deutschland", title: "Grundwasser-Dürre in Deutschland 1991–2026",
      short: "3.207 Grundwassermessstellen und GRACE-Satellitengravimetrie: Trends, Dürrejahre, Deep Learning und ein Nowcast über das Ende der Messreihen hinaus.",
      body: ["Standardisierter Grundwasserindex (SGI) für 3.207 Messstellen aus allen Bundesländern (GEMS-GER, 1991–2022) und GRACE-Wasserspeicher (GFZ COST-G, 2002–2026).",
             "Trends mit Theil-Sen und Mann-Kendall inkl. FDR-Korrektur: 31 % der Messstellen fallen seit 2002 signifikant, nur 2 % steigen; 2019, 2020 und 2022 sind die trockensten Jahre seit 1991.",
             "Globales LSTM mit und ohne GRACE: Wo die Satelliten messen, verbessert GRACE die Vorhersage (Dürre 2019–2022: NSE 0,48 → 0,51); die Missionslücke 2017/18 wird explizit behandelt.",
             "Nowcast 2023–2026 aus GRACE, validiert an den ungesehenen Dürrejahren (r = 0,85): Erholung 2024, erneut 52 % der Messstellen in Dürre 2026. Erkenntnis: Baum-Modelle extrapolieren nicht."] },
    en: { place: "all of Germany", title: "Groundwater Drought in Germany 1991–2026",
      short: "3,207 monitoring wells and GRACE satellite gravimetry: trends, drought years, deep learning and a nowcast beyond the end of the well records.",
      body: ["Standardized Groundwater Index (SGI) for 3,207 wells in every federal state (GEMS-GER, 1991–2022) and GRACE water storage (GFZ COST-G, 2002–2026).",
             "Theil-Sen and Mann-Kendall trends with FDR correction: 31 % of wells fall significantly since 2002, only 2 % rise; 2019, 2020 and 2022 are the driest years since 1991.",
             "Global LSTM with and without GRACE: where the satellites measured, GRACE improves the prediction (2019–2022 drought: NSE 0.48 → 0.51); the 2017/18 mission gap is handled explicitly.",
             "Nowcast 2023–2026 from GRACE, validated on the unseen drought years (r = 0.85): recovery in 2024, then 52 % of wells in drought again in 2026. Lesson: tree models do not extrapolate."] },
  },
  {
    id: "uhi", tags: ["de"], img: "uhi-map", year: "2025",
    repo: "https://github.com/ayouboihi/urban-heat-island-mannheim",
    stack: ["Landsat 9", "Rasterio", "NumPy"],
    kpi: [["56 °C", "max. LST"], ["−0.57", "r LST–NDVI"], ["15.6 %", "Hitzeinsel"]],
    de: { place: "Mannheim", title: "Städtische Hitzeinseln Mannheim",
      short: "Landoberflächentemperatur aus Landsat 9 (25. Juni 2023), mit NDVI verknüpft und in vier Hitzeklassen eingeteilt.",
      body: ["Thermalband ST_B10 → Landoberflächentemperatur: Mittel 38,3 °C, Maximum 56,3 °C im Industriegebiet.",
             "Starke negative Korrelation mit der Vegetation (r = −0,57): Grün kühlt.",
             "15,6 % der Fläche als Hitzeinsel klassifiziert — Grundlage für Begrünungsplanung."] },
    en: { place: "Mannheim", title: "Urban Heat Islands Mannheim",
      short: "Land surface temperature from Landsat 9 (25 June 2023), linked to NDVI and split into four heat classes.",
      body: ["Thermal band ST_B10 → land surface temperature: mean 38.3 °C, max 56.3 °C in the industrial zone.",
             "Strong negative correlation with vegetation (r = −0.57): green cools.",
             "15.6 % of the area classified as heat island — a basis for greening plans."] },
  },
  {
    id: "ndvi", tags: [], img: "ndvi-change", year: "2025",
    repo: "https://github.com/ayouboihi/ndvi-change-detection",
    stack: ["Sentinel-2", "Change Detection", "GeoPandas"],
    kpi: [["0.394→0.415", "mittl. NDVI"], ["29.1 %", "verbessert"], ["22.5 %", "verschlechtert"]],
    de: { place: "Schweiz", title: "Vegetations-Änderung in der Schweiz 2022→2023",
      short: "Vergleich der August-NDVI 2022 und 2023 nach dem Dürresommer 2022: Wo hat sich die Vegetation erholt, wo nicht?",
      body: ["Differenzbild und Klassifikation in verbessert / stabil / verschlechtert.",
             "29,1 % der Fläche verbessert, 22,5 % verschlechtert."] },
    en: { place: "Switzerland", title: "Vegetation Change in Switzerland 2022→2023",
      short: "August NDVI 2022 vs. 2023 after the 2022 drought summer: where did vegetation recover, and where not?",
      body: ["Difference image and classification into improved / stable / degraded.",
             "29.1 % of the area improved, 22.5 % degraded."] },
  },
  {
    id: "grace", tags: ["ma", "dl"], img: "grace", year: "2023",
    stack: ["GRACE", "Google Earth Engine", "Machine Learning", "LSTM / MLP"],
    kpi: [["8", "Modelle"], ["R² 0.71", "MLP, Test 2013–2021"], ["CRSA", "UM6P"]],
    de: { place: "Oum Er-Rbia, Marokko", title: "Grundwasserspeicher Oum Er-Rbia (Masterarbeit)",
      short: "Vorhersage des Grundwasserspeichers aus GRACE-, Niederschlags-, Schnee- und Klimadaten (2002–2021): acht Modelle von linearer Regression bis LSTM, am CRSA der UM6P.",
      body: ["Daten aus Google Earth Engine, Zeitreihen-Aufbereitung und Vergleich von acht Modellen. Bestes Ergebnis: ein MLP mit R² = 0,71 im Testzeitraum 2013–2021; eine einfache lineare Regression erreicht 0,70.",
             "Grundlage für das Wassermanagement in einem der wichtigsten Einzugsgebiete Marokkos."] },
    en: { place: "Oum Er-Rbia, Morocco", title: "Groundwater Storage Oum Er-Rbia (Master thesis)",
      short: "Predicting groundwater storage from GRACE, rainfall, snow and climate data (2002–2021): eight models from linear regression to LSTM, at CRSA, UM6P.",
      body: ["Data from Google Earth Engine, time-series preparation and a comparison of eight models. Best result: an MLP with R² = 0.71 in the test period 2013–2021; simple linear regression reaches 0.70.",
             "A basis for water management in one of Morocco's key river basins."] },
  },
  {
    id: "landfill", tags: ["ma"], img: "landfill", year: "2024",
    stack: ["ArcGIS", "MCDA", "AHP"],
    kpi: [["MCDA", "Methode"], ["GIS", "Eignungskarte"]],
    de: { place: "Béni Mellal-Khénifra", title: "Standortsuche Deponie (GIS-MCDA)",
      short: "Multikriterielle Eignungsanalyse für einen Deponiestandort: Hangneigung, Gewässer, Siedlungen, Straßen, Geologie.",
      body: ["Gewichtung der Kriterien und Überlagerung in ArcGIS zu einer Eignungskarte."] },
    en: { place: "Béni Mellal-Khénifra", title: "Landfill Site Selection (GIS-MCDA)",
      short: "Multi-criteria suitability analysis for a landfill: slope, water, settlements, roads, geology.",
      body: ["Weighted criteria overlaid in ArcGIS into a suitability map."] },
  },
  {
    id: "aviris", tags: [], img: "aviris", year: "2023",
    stack: ["ENVI", "Python", "Hyperspektral"],
    kpi: [["AVIRIS", "Sensor"], ["224", "Bänder"]],
    de: { place: "Cuprite, Nevada (USA)", title: "Hyperspektrale Mineralkartierung (AVIRIS)",
      short: "Mineralkartierung aus AVIRIS-Hyperspektraldaten mit ENVI und Python (Spektralanalyse, Klassifikation).",
      body: ["Vorverarbeitung, Spektralbibliotheken und Klassifikation der Mineralien."] },
    en: { place: "Cuprite, Nevada (USA)", title: "Hyperspectral Mineral Mapping (AVIRIS)",
      short: "Mineral mapping from AVIRIS hyperspectral data with ENVI and Python (spectral analysis, classification).",
      body: ["Pre-processing, spectral libraries and mineral classification."] },
  },
  {
    id: "watershed", tags: ["ma"], img: "watershed", year: "2023",
    stack: ["ArcGIS", "DEM", "Hydrology"],
    kpi: [["~38,000 km²", "Einzugsgebiet"], ["0–4500 m", "Höhenstufen"]],
    de: { place: "Oum Er-Rbia, Marokko", title: "Charakterisierung Einzugsgebiet Oum Er-Rbia (GIS)",
      short: "Topografische, hydrologische, hypsometrische und morphometrische Analyse des Einzugsgebiets Oum Er-Rbia mit GIS und digitalen Höhenmodellen.",
      body: ["Abgrenzung des Einzugsgebiets, Gewässernetz nach Strahler-Ordnung, Hangneigung, Exposition und Schummerung aus dem DEM.",
             "Hypsometrische Kurve und Flächenanteile nach Höhenstufen (0–4500 m).",
             "Grundlage für Wasserressourcen-Management und Umweltplanung."] },
    en: { place: "Oum Er-Rbia, Morocco", title: "Oum Er-Rbia Watershed Characterization (GIS)",
      short: "Topographic, hydrological, hypsometric and morphometric analysis of the Oum Er-Rbia watershed with GIS and digital elevation models.",
      body: ["Watershed delineation, Strahler stream network, slope, aspect and hillshade from the DEM.",
             "Hypsometric curve and area shares by elevation band (0–4500 m).",
             "A basis for water resource management and environmental planning."] },
  },
  {
    id: "modis", tags: ["ma"], img: "modis", year: "2022",
    stack: ["MODIS", "GEE", "Python", "NDVI"],
    kpi: [["2002–2022", "Zeitreihe"], ["NDVI", "Index"]],
    de: { place: "Tassaout, Marokko", title: "MODIS-Vegetationsmonitoring & Klima",
      short: "Zeitreihenanalyse von MODIS-NDVI (2002–2022) im oberen Tassaout, um die Reaktion der Vegetation auf Klimabedingungen zu verfolgen.",
      body: ["NDVI-Zeitreihen pro Pixel und pro Bild (Mittel, Minimum, Maximum, Standardabweichung).",
             "Saisonale und mehrjährige Trends, Differenzbilder und Streudiagramme zwischen Jahren.",
             "Verknüpfung mit Klimadaten (Temperatur, Niederschlag); Verarbeitung in Google Earth Engine und Python."] },
    en: { place: "Tassaout, Morocco", title: "MODIS Vegetation Monitoring & Climate",
      short: "Time-series analysis of MODIS NDVI (2002–2022) in the upper Tassaout to track how vegetation responds to climate.",
      body: ["NDVI time series per pixel and per image (mean, min, max, standard deviation).",
             "Seasonal and inter-annual trends, difference images and year-to-year scatter plots.",
             "Linked with climate data (temperature, precipitation); processed in Google Earth Engine and Python."] },
  },
];

/* card thumbnails (cropped); the modal shows the full figure */
const THUMBS = { lidarflood: "tiles/lidarflood-thumb", flood24: "tiles/flood24-thumb", gracewells: "tiles/gracewells-thumb", crops: "tiles/crops-thumb", solarroofs: "tiles/solarroofs-thumb", groundmotion: "tiles/groundmotion-thumb", methane: "tiles/methane-thumb", flashdrought: "tiles/flashdrought-thumb", urbanheat: "tiles/urbanheat-thumb", forestrisk: "tiles/forestrisk-thumb", forest: "tiles/forest-thumb", gwdrought: "tiles/gwdrought-thumb", uhi: "tiles/uhi-class", ndvi: "tiles/ndvi-chg" };

/* ---------- Skills (from the original portfolio + GitHub projects) ---------- */
const SKILLS = [
  { ico: "🛰️", de: "Fernerkundung", en: "Remote Sensing", items: ["Satellite Image Processing", "Image Classification", "Change Detection", "Hyperspectral Analysis", "Multispectral Processing", "Time-Series Analysis", "Spectral Indices (NDVI, NBR, NDWI)", "Land Surface Temperature", "SAR (Sentinel-1)", "InSAR Time Series (SBAS)", "Crop Type Mapping", "Cloud Masking", "Automated Data Download"] },
  { ico: "🧠", de: "Data Science & Machine Learning", en: "Data Science & Machine Learning", items: ["Statistics & Mathematics", "Machine Learning", "Deep Learning", "PyTorch", "LSTM / GRU", "Transformer", "U-Net (CNN)", "Random Forest", "XGBoost", "SVR", "Feature Engineering", "Exploratory Data Analysis", "Data Cleaning", "Model Evaluation & Validation", "Data Visualization"] },
  { ico: "🗺️", de: "GIS-Software & Tools", en: "GIS Software & Tools", items: ["ArcGIS Pro", "QGIS", "ENVI", "Agisoft Metashape", "Leica Geosystems", "Jupyter", "VS Code", "Google Colab", "Leaflet", "Geospatial APIs", "Git & GitHub"] },
  { ico: "🐍", de: "Programmierung & Bibliotheken", en: "Programming & Libraries", items: ["Python", "R", "MATLAB", "JavaScript", "SQL / PostgreSQL / PostGIS", "NumPy", "Pandas", "GeoPandas", "Rasterio", "GDAL", "xarray", "Scikit-learn", "PyTorch", "TensorFlow / Keras", "Matplotlib", "Seaborn"] },
  { ico: "🌍", de: "Satellitendaten-Plattformen", en: "Satellite Data Platforms", items: ["Google Earth Engine", "Copernicus Data Space", "USGS Earth Explorer", "NASA Earthdata", "Copernicus Climate Data Store (ERA5)", "Sentinel Hub (EO Browser, API)", "Microsoft Planetary Computer (STAC)", "AWS Open Data Registry", "NOAA CLASS", "NSIDC", "NASA SEDAC", "DWD Open Data", "Field Data Collection"] },
  { ico: "💧", de: "Forschungsthemen", en: "Research Themes", items: ["Hydrological Modelling", "Hydrogeological Analysis", "Groundwater Monitoring (GRACE)", "Land Use / Land Cover Change", "Watershed & River Basin Studies", "Drought & Water Scarcity", "Forest Disturbance", "Ground Motion (InSAR)", "Crop Monitoring", "Methane Detection", "Solar Potential", "Urban Heat Islands"] },
];
function renderSkills() {
  $("#skillGrid").innerHTML = SKILLS.map(g => `<div class="skill-card reveal">
    <div class="skill-head"><span class="skill-ico">${g.ico}</span><h3>${g[lang]}</h3><span class="skill-n">${g.items.length}</span></div>
    <div class="chips">${g.items.map(s => `<span>${s}</span>`).join("")}</div></div>`).join("");
}

/* ---------- Experience & education ---------- */
const EXPERIENCE = [
  { date: "02/2024 – 05/2024", org: "Upwork · Fiverr (Freelance, remote)",
    de: ["Freelance GIS & Geodaten", "Hydrologische Daten über APIs und Fernerkundungsplattformen erfasst und bereinigt; individuelle GIS-Karten mit ArcGIS Pro und ENVI für Kunden erstellt."],
    en: ["Freelance GIS & geodata", "Collected and cleaned hydrological data via APIs and remote sensing platforms; produced custom GIS maps with ArcGIS Pro and ENVI for clients."] },
  { date: "12/2023 – 02/2024", org: "Data4Earth — Université Sultan Moulay Slimane",
    de: ["GIS-Standortanalyse Deponie", "Multikriterielle Eignungsanalyse (MCDA) in der Region Béni Mellal-Khénifra mit ArcGIS und QGIS."],
    en: ["GIS-based landfill site selection", "Multi-criteria suitability analysis (MCDA) in the Béni Mellal-Khénifra region with ArcGIS and QGIS."] },
  { date: "02/2023 – 08/2023", org: "CRSA — Mohammed VI Polytechnic University (UM6P)",
    de: ["Research Assistant – Grundwasservorhersage", "Grundwasser-Vorhersage im Einzugsgebiet Oum Er-Rbia mit GRACE, Google Earth Engine sowie ML- und DL-Modellen."],
    en: ["Research Assistant – Groundwater Forecasting", "Groundwater forecasting in the Oum Er-Rbia basin with GRACE, Google Earth Engine and ML/DL models."] },
  { date: "08/2022 – 10/2022", org: "CRSA — UM6P",
    de: ["Research Assistant – Grundwasservorhersage", "ML-Modelle zur Vorhersage von Grundwasserschwankungen aus hydrologischen und Satellitendaten."],
    en: ["Research Assistant – Groundwater Forecasting", "ML models forecasting groundwater fluctuations from hydrological and satellite data."] },
  { date: "07/2021 – 12/2021", org: "CAPEP Sebou-Bouregreg",
    de: ["Praktikum Topografie", "Vermessung und Bauüberwachung beim Wasserverbund Sebou-Bouregreg."],
    en: ["Topography internship", "Surveying and works monitoring on the Sebou-Bouregreg water interconnection."] },
  { date: "04/2021 – 06/2021", org: "Data4Earth",
    de: ["Praktikum GNSS", "GNSS-Messungen und Datenverarbeitung."],
    en: ["GNSS internship", "GNSS measurements and data processing."] },
];
const EDUCATION = [
  { date: "09/2023 – 06/2025", org: "FST Béni Mellal — Université Sultan Moulay Slimane",
    de: ["Promotionsstudium Fernerkundung & hydrologische Modellierung", "Forschung zu Grundwasserspeicher-Änderungen mit GRACE/GRACE-FO, Machine Learning, Deep Learning und hydrologischen Modellen in einem großen Flusseinzugsgebiet Marokkos."],
    en: ["PhD studies in Remote Sensing & Hydrological Modelling", "Research on groundwater storage change using GRACE/GRACE-FO, machine learning, deep learning and hydrological models in a major Moroccan river basin."] },
  { date: "2021 – 2023", org: "FST Béni Mellal — Université Sultan Moulay Slimane",
    de: ["Master Umweltgeomatik (Environmental Geomatics)", "Von der ZAB als gleichwertig mit einem deutschen Master bewertet. Masterarbeit am CRSA (UM6P)."],
    en: ["Master in Environmental Geomatics", "Rated by the ZAB as equivalent to a German master's degree. Thesis at CRSA (UM6P)."] },
  { date: "2020 – 2021", org: "FST Béni Mellal",
    de: ["Licence (Bachelor) Geomatik & Raumplanung", ""],
    en: ["Bachelor in Geomatics & Territorial Management", ""] },
  { date: "2017 – 2020", org: "FST Béni Mellal",
    de: ["DEUST MIPC (Mathematik, Informatik, Physik, Chemie)", ""],
    en: ["DEUST MIPC (Maths, CS, Physics, Chemistry)", ""] },
  { date: "2016 – 2017", org: "Lycée Annasr, Bradia",
    de: ["Abitur (Baccalauréat) Physik & Chemie", ""],
    en: ["Baccalaureate in Physical & Chemical Sciences", ""] },
];

/* ---------- Languages (level 0–100 for the bar) ---------- */
const LANGS = [
  { de: ["Deutsch", "B2 · C1 in Vorbereitung"], en: ["German", "B2 · C1 in progress"], v: 72, todo: true },
  { de: ["Englisch", "C1 · Oxford Placement Test"], en: ["English", "C1 · Oxford Placement Test"], v: 85 },
  { de: ["Französisch", "fließend"], en: ["French", "fluent"], v: 85, todo: true },
  { de: ["Arabisch", "Muttersprache"], en: ["Arabic", "native"], v: 100 },
];

/* ---------- Certificates (status: "done" | "prog") ---------- */
const CERTS = [
  { ico: "🛰️", status: "done", pdf: "assets/certs/nasa-arset-air-quality.pdf",
    de: ["Fundamentals of Remote Sensing for Air Quality Applications", "NASA ARSET · Dezember 2026"],
    en: ["Fundamentals of Remote Sensing for Air Quality Applications", "NASA ARSET · December 2026"] },
  { ico: "🌍", status: "done", pdf: "assets/certs/esri-imagery-remote-sensing.pdf",
    de: ["Getting Started with Imagery and Remote Sensing", "Esri Training · Dezember 2026"],
    en: ["Getting Started with Imagery and Remote Sensing", "Esri Training · December 2026"] },
  { ico: "🗺️", status: "done", pdf: "assets/certs/esri-spatial-analysis.pdf",
    de: ["Getting Started with Spatial Analysis", "Esri Training · Dezember 2026"],
    en: ["Getting Started with Spatial Analysis", "Esri Training · December 2026"] },
  { ico: "☁️", status: "done", pdf: "assets/certs/aws-cloud-practitioner-essentials.pdf",
    de: ["AWS Cloud Practitioner Essentials", "AWS Training & Certification · Dezember 2026"],
    en: ["AWS Cloud Practitioner Essentials", "AWS Training & Certification · December 2026"] },
  { ico: "📘", status: "done", pdf: "assets/certs/oxford-placement-test.pdf",
    de: ["Oxford Placement Test Englisch — C1", "Oxford University Press · Juni 2026 · Use of English B2"],
    en: ["Oxford Placement Test English — C1", "Oxford University Press · June 2026 · Use of English B2"] },
  { ico: "🌐", status: "done", pdf: "assets/certs/data4earth-earthquake-caravan.pdf",
    de: ["Organisation der Wissenschaftskarawane „Let’s Understand Earthquakes“", "Data4Earth Lab · Université Sultan Moulay Slimane · Okt.–Nov. 2023"],
    en: ["Organising the science caravan “Let’s Understand Earthquakes”", "Data4Earth Lab · Sultan Moulay Slimane University · Oct–Nov 2023"] },
  { ico: "🗣️", status: "prog",
    de: ["Deutsch C1", "Prüfung in Vorbereitung"],
    en: ["German C1", "Exam in preparation"] },
];

/* ---------- Case study: one project step by step. To show another project, replace this object and the two pictures. ---------- */
const CASE = {
  demo: "https://ayouboihi.github.io/ground-motion-rhineland/", repo: "https://github.com/ayouboihi/ground-motion-rhineland",
  imgs: ["assets/img/case-own.jpg", "assets/img/case-official.jpg"],
  legend: ["#ff9a80", "#d9553f", "#93402f", "#4c5362", "#5aa7ff"],
  de: {
    title: "Sinkt der Boden an den Tagebauen, und warum?",
    lead: "Ein Projekt Schritt für Schritt: Bodensenkung rund um Hambach, Garzweiler und Inden, gemessen mit Satellitenradar.",
    caps: ["Eigene Berechnung aus Sentinel-1, 2021–2024", "Amtliche Daten: Bodenbewegungskataster NRW, 2021–2025"],
    legend: ["sinkt mehr als 20 mm pro Jahr", "10 bis 20 mm", "3 bis 10 mm", "stabil (±3 mm)", "steigt mehr als 3 mm"],
    steps: [
      ["Frage", "32 mm", "So viel sinkt der Boden an der schnellsten Stelle pro Jahr. Wo passiert das, und hängt es mit dem Grundwasser zusammen?"],
      ["Daten", "1.381", "Sentinel-1-Interferogramme, dazu 1.135 Grundwassermessstellen und das amtliche Kataster. Alles offen verfügbar."],
      ["Problem", "18 mm", "Über Äckern zeigte das Radar bis zu dieser Senkung pro Jahr, die es nicht gibt. Ursache ist die Vegetation. Lösung: nur Flächen mit stabilem Signal und längere Bildabstände."],
      ["Prüfung", "80 %", "der Pixel in nicht verwendeten Testgebieten weichen höchstens 2 mm pro Jahr von den amtlichen Daten ab. Vor der Korrektur einer großräumigen Neigung waren es 55 %."],
      ["Entscheidung", "3 → 1", "Trendlinie, XGBoost und LSTM lagen bei der 12-Monats-Prognose fast gleichauf (0,68 und je 0,65 mm Fehler gegenüber den geglätteten amtlichen Daten). Ich habe das einfachste Modell genommen."],
      ["Grenzen", "6 von 40", "Nur an so vielen Messstellen mit starker Senkung fällt das Wasser deutlich. Die offenen Daten erklären die stärksten Senkungen also nicht."],
    ] },
  en: {
    title: "Is the ground sinking near the mines, and why?",
    lead: "One project step by step: sinking ground around Hambach, Garzweiler and Inden, measured with satellite radar.",
    caps: ["Own calculation from Sentinel-1, 2021–2024", "Official data: ground-motion register NRW, 2021–2025"],
    legend: ["sinks more than 20 mm per year", "10 to 20 mm", "3 to 10 mm", "stable (±3 mm)", "rises more than 3 mm"],
    steps: [
      ["Question", "32 mm", "This is how much the ground sinks per year at the fastest spot. Where does it happen, and is it linked to groundwater?"],
      ["Data", "1,381", "Sentinel-1 interferograms, plus 1,135 groundwater wells and the official register. All openly available."],
      ["Problem", "18 mm", "Over farmland, the radar showed up to this much sinking per year that is not real. Vegetation causes it. Solution: only areas with a stable signal, and longer gaps between images."],
      ["Check", "80 %", "of pixels in unused test areas differ by at most 2 mm per year from the official data. Before correcting a large-scale tilt it was 55 %."],
      ["Decision", "3 → 1", "A trend line, XGBoost and an LSTM were almost equal in the 12-month forecast (errors of 0.68 mm and 0.65 mm each against the smoothed official data). I took the simplest model."],
      ["Limits", "6 of 40", "Only this many wells with fast sinking show clearly falling water. So the open data do not explain the fastest sinking."],
    ] },
};

/* ---------- Research (status: "study" | "thesis" | "prep") ---------- */
const RESEARCH = [
  { status: "thesis", date: "2023",
    de: ["Groundwater storage prediction using machine learning &amp; deep learning tools: a case study of the Oum Er-Rbia watershed", "Vorhersage des Wasserspeichers aus GRACE-, Niederschlags-, Schnee- und Klimadaten von 2002 bis 2021. Acht Modelle im Vergleich, von linearer Regression bis LSTM. Das neuronale Netz MLP erreichte R² = 0,71 im Testzeitraum 2013–2021, die einfache Regression 0,70. Center for Remote Sensing Applications (CRSA), UM6P."],
    en: ["Groundwater storage prediction using machine learning &amp; deep learning tools: a case study of the Oum Er-Rbia watershed", "Predicting water storage from GRACE, rainfall, snow and climate data, 2002 to 2021. Eight models compared, from linear regression to LSTM. The MLP neural network reached R² = 0.71 in the test period 2013–2021, simple regression 0.70. Center for Remote Sensing Applications (CRSA), UM6P."] },
  { status: "study", date: "2023–2025",
    de: ["Veränderung des Grundwasserspeichers in einem marokkanischen Flusseinzugsgebiet", "GRACE-Satellitendaten, Machine Learning und hydrologische Modelle. Université Sultan Moulay Slimane, Béni Mellal."],
    en: ["Groundwater storage change in a Moroccan river basin", "GRACE satellite data, machine learning and hydrological models. Sultan Moulay Slimane University, Béni Mellal."] },
  { status: "prep", date: "2026", repo: "https://github.com/ayouboihi/urban-heat-2030",
    de: ["Hitze in 78 deutschen Großstädten: Modell mit 100 m Auflösung, geprüft an unbekannten Städten", "Oberflächen-Hitzeinseln heute und Hitzerisiko um 2030."],
    en: ["Heat in 78 large German cities: a 100 m model tested on unseen cities", "Surface heat islands today and heat risk around 2030."] },
  { status: "prep", date: "2026", repo: "https://github.com/ayouboihi/forest-risk-germany",
    de: ["Wo stirbt der Wald nächstes Jahr? Bundesweite Prognose des Waldverlusts", "Ein-Jahres-Prognose auf 500 m, geprüft an den Borkenkäferjahren 2019–2025."],
    en: ["Where will the forest die next year? A national forecast of forest loss", "One-year-ahead forecast at 500 m, tested on the bark-beetle years 2019–2025."] },
  { status: "prep", date: "2026", repo: "https://github.com/ayouboihi/methane-super-emitters",
    de: ["Wie groß muss eine Methanfahne sein, damit Sentinel-2 sie erkennt?", "Nachweisgrenzen eines U-Net und ihre Bedeutung für Europa."],
    en: ["How large must a methane plume be for Sentinel-2 to see it?", "Detection limits of a U-Net and what they mean for Europe."] },
  { status: "prep", date: "2026", repo: "https://github.com/ayouboihi/flash-drought-germany",
    de: ["Flash Droughts auf deutschen Ackerflächen und ihre Wirkung auf Erträge", "Dauer, Geschwindigkeit und Ertragsverluste."],
    en: ["Flash droughts on German cropland and their effect on yields", "Duration, onset speed and yield losses."] },
];

/* ---------- UI strings ---------- */
const I18N = {
  de: {
    "mail.copied": "E-Mail-Adresse kopiert",
    "nav.research": "Forschung", "case.eyebrow": "04 — Fallstudie", "res.eyebrow": "05 — Forschung", "res.title": "Forschung &amp; Publikationen",
    "res.lead": "Die Manuskripte sind in Arbeit und noch nicht begutachtet. Code und Karten sind bereits offen.",
    "rs.study": "Promotionsstudium", "rs.thesis": "Masterarbeit", "rs.prep": "Manuskript in Vorbereitung",
    "vis.eyebrow": "09 — Vision", "vis.title": "Veränderungen sehen, <em>bevor sie zum Problem werden</em>.",
    "vis.lead": "Satelliten zeigen, wie sich Wasser, Wälder und Städte verändern. Ich möchte daraus Karten machen, mit denen Kommunen, Behörden und Unternehmen rechtzeitig handeln können.",
    "vis.1": "Offen", "vis.1d": "Offene Daten nutzen und Code und Methode veröffentlichen, damit andere das Ergebnis nachprüfen können.",
    "vis.2": "Geprüft", "vis.2d": "Karten an Messungen prüfen, wo immer es möglich ist, und klar sagen, wie sicher sie sind.",
    "vis.3": "Nützlich", "vis.3d": "Mit der Entscheidung beginnen, die ansteht, und mit einer Karte enden, die man auch ohne GIS-Kenntnisse versteht.",
    "foot.privacy": "Datenschutz",
    "intro.chip": "Erdbeobachtung · GIS · KI für Wasser",
    "intro.sub": "Geomatics Engineer, der Satellitendaten, GIS und Machine Learning in Antworten für Wasser, Klima und Städte verwandelt.",
    "intro.cta": "Portfolio öffnen", "intro.hint": "Maus bewegen, um den Orbit zu steuern",
    "nav.home": "Start", "nav.about": "Über mich", "nav.skills": "Skills", "skills.eyebrow": "02 — Skills", "skills.title": "Kompetenzen", "nav.projects": "Projekte", "nav.experience": "Erfahrung", "nav.credentials": "Zertifikate", "nav.contact": "Kontakt",
    "hero.tag": "Deutschland", "hero.hello": "Hallo, ich bin", "hero.talk": "Kontakt", "badge": "ab sofort verfügbar · bundesweit mobil · ",
    "hero.chip": "Geomatics Engineer · Fernerkundung · ML",
    "hero.title": "Erdbeobachtung &amp; KI für <em>Wasser &amp; Klima</em>",
    "hero.lead": "Ich mache aus Satellitendaten (Sentinel, Landsat, GRACE), GIS und Machine Learning konkrete Antworten: Wo sinkt das Grundwasser? Welche Stadtteile überhitzen? Wann trifft Dürre Wald und Ernte? Vom Rohdatensatz über das geprüfte Modell bis zur <b>interaktiven Karte</b>.",
    "hero.c1k": "ZAB-Anerkennung", "hero.c1v": "Master Umweltgeomatik — gleichwertig mit einem deutschen Master",
    "hero.c2k": "Ab sofort verfügbar", "hero.c2v": "Für Stellen in Fernerkundung, GIS und Geodaten — deutschlandweit oder remote",
    "map.eyebrow": "Projektkarte", "map.title": "Wo meine Projekte liegen", "map.all": "Übersicht", "map.out": "außerhalb der Karte",
    "map.note": "Mit der Maus auf eine Nummer zeigen: Das untersuchte Gebiet leuchtet auf. Klicken öffnet das Projekt. <span class=\"pm-key\"><i></i>Ort oder kleines Gebiet</span><span class=\"pm-key wide\"><i></i>großes Gebiet</span> Grenzen: Natural Earth.",
    "hero.cta1": "Projekte auf der Karte", "hero.cv": "Lebenslauf ansehen", "cv.pick": "Sprache wählen",
    "stat.1": "Open-Source-Projekte", "stat.2": "deutsche Großstädte",
    "stat.3": "Grundwasser\u00admessstellen", "stat.4": "Methanfahnen weltweit",
    "stat.1d": "Code, Methode und Ergebnisse auf GitHub", "stat.2d": "Hitzekarten mit 100 m Auflösung und Ausblick bis 2030", "stat.3d": "in ganz Deutschland auf Trends und Dürre ausgewertet", "stat.4d": "mit Sentinel-2 abgeglichen, um ein U-Net zu prüfen", "about.p3": "Heute lebe ich in Deutschland und übertrage diese Arbeitsweise auf hiesige Fragen: Waldsterben, sinkendes Grundwasser, Bodensenkung, Hitze in Städten, Dürre und Kulturarten auf Ackerland, Solarpotenzial von Dächern. Ich baue die ganze Kette selbst: Daten über APIs laden (Copernicus, DWD, ERA5), aufbereiten, modellieren, an unabhängigen Daten prüfen und als Karte veröffentlichen. Zu einem Ergebnis gehören für mich auch seine Grenzen.", "about.p4": "Ich suche eine Stelle in Fernerkundung, GIS oder Geodaten, in Forschung, Behörde oder Unternehmen. Mein Deutsch bringe ich gerade auf C1.", "path.1": "Master Umweltgeomatik", "path.1d": "Masterarbeit am CRSA, UM6P", "path.2": "Promotionsstudium", "path.2d": "Fernerkundung & hydrologische Modellierung", "path.3": "Projekte über Deutschland", "path.3d": "Wald, Wasser, Hitze, Landwirtschaft", "path.now": "Heute",
    "about.eyebrow": "01 — Über mich", "about.title": "Vom Pixel zur Entscheidung.",
    "about.p1": "Ich bin Geomatiker mit Schwerpunkt Fernerkundung und Wasser. Nach dem Master in Umweltgeomatik, von der ZAB als gleichwertig mit einem deutschen Master bewertet, folgte in Marokko ein Promotionsstudium in Fernerkundung und hydrologischer Modellierung (2023–2025, Université Sultan Moulay Slimane).",
    "about.p2": "Meine Forschungsfrage: Wie verändert sich der Grundwasserspeicher in einem großen Flusseinzugsgebiet Marokkos? Dafür habe ich GRACE-Satellitendaten mit Machine Learning, Deep Learning und hydrologischen Modellen verbunden. Zuvor habe ich am Center for Remote Sensing Applications (CRSA) der UM6P als Research Assistant gearbeitet und dort meine Masterarbeit zum selben Thema geschrieben.",
    "skills.rs": "Fernerkundung", "skills.eng": "Daten &amp; Engineering",
    "proj.eyebrow": "03 — Projekte", "proj.title": "Ausgewählte Arbeiten",
    "f.all": "Alle", "f.de": "Deutschland", "f.ma": "Marokko", "f.dl": "Deep Learning",
    "exp.eyebrow": "06 — Erfahrung", "exp.title": "Berufserfahrung", "edu.eyebrow": "07 — Ausbildung", "edu.title": "Ausbildung",
    "cred.eyebrow": "08 — Anerkennung, Sprachen &amp; Zertifikate", "cred.title": "Nachweise",
    "zab.k": "Zeugnisbewertung der ZAB (KMK)",
    "zab.t": "Master „Environmental Geomatics“ — gleichwertig mit einem deutschen Masterabschluss",
    "zab.p": "Zeugnisbewertung vom 04.08.2026: Master Sciences et Techniques „Géomatique Environnementale“ (Université Sultan Moulay Slimane) entspricht einem deutschen Hochschulabschluss auf Master-Ebene und berechtigt zur Promotion. Digital verifizierbar über die ZAB, Bescheid auf Anfrage.",
    "lang.title": "Sprachen", "cert.title": "Zertifikate &amp; Weiterbildung",
    "contact.eyebrow": "10 — Kontakt", "contact.title": "Lassen Sie uns über <em>Ihre Geodaten</em> sprechen.",
    "contact.lead": "Offen für Festanstellung, wissenschaftliche Mitarbeit und Trainee-Programme — in ganz Deutschland oder remote.",
    "contact.mail": "E-Mail schreiben", "foot.top": "Nach oben ↑",
    "m.code": "Code auf GitHub", "m.demo": "Interaktive Karte", "m.open": "Details", "st.done": "erhalten", "st.prog": "läuft",
    "cv.subject": "Anfrage Lebenslauf — Ayoub Oihi",
  },
  en: {
    "mail.copied": "Email address copied",
    "nav.research": "Research", "case.eyebrow": "04 — Case study", "res.eyebrow": "05 — Research", "res.title": "Research &amp; publications",
    "res.lead": "The manuscripts are in progress and not yet peer-reviewed. Code and maps are already open.",
    "rs.study": "PhD studies", "rs.thesis": "Master's thesis", "rs.prep": "Manuscript in preparation",
    "vis.eyebrow": "09 — Vision", "vis.title": "See change <em>before it becomes a problem</em>.",
    "vis.lead": "Satellites show how water, forests and cities are changing. I want to turn that into maps that help municipalities, public authorities and companies act in time.",
    "vis.1": "Open", "vis.1d": "Use open data and publish code and method, so that others can check the result.",
    "vis.2": "Checked", "vis.2d": "Test maps against measurements wherever possible, and say clearly how certain they are.",
    "vis.3": "Useful", "vis.3d": "Start with the decision to be made, and end with a map that people can read without GIS skills.",
    "foot.privacy": "Privacy",
    "intro.chip": "Earth observation · GIS · AI for water",
    "intro.sub": "Geomatics engineer turning satellite data, GIS and machine learning into answers for water, climate and cities.",
    "intro.cta": "Enter the portfolio", "intro.hint": "Move the mouse to steer the orbit",
    "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills", "skills.eyebrow": "02 — Skills", "skills.title": "Skills &amp; tools", "nav.projects": "Projects", "nav.experience": "Experience", "nav.credentials": "Credentials", "nav.contact": "Contact",
    "hero.tag": "Germany", "hero.hello": "Hi, I am", "hero.talk": "Let's talk", "badge": "available now · open to relocate · ",
    "hero.chip": "Geomatics engineer · Remote sensing · ML",
    "hero.title": "Earth Observation &amp; AI for <em>Water &amp; Climate</em>",
    "hero.lead": "I turn satellite data (Sentinel, Landsat, GRACE), GIS and machine learning into concrete answers: Where is groundwater falling? Which districts overheat? When does drought hit forests and harvests? From raw data to a tested model to an <b>interactive map</b>.",
    "hero.c1k": "ZAB recognition", "hero.c1v": "Master in Environmental Geomatics — equivalent to a German master's",
    "hero.c2k": "Available now", "hero.c2v": "For roles in remote sensing, GIS and geodata — anywhere in Germany or remote",
    "map.eyebrow": "Project map", "map.title": "Where my projects are", "map.all": "Overview", "map.out": "outside the map",
    "map.note": "Point at a number and the study area lights up. Click to open the project. <span class=\"pm-key\"><i></i>place or small area</span><span class=\"pm-key wide\"><i></i>large area</span> Borders: Natural Earth.",
    "hero.cta1": "Projects on the map", "hero.cv": "View CV", "cv.pick": "Choose a language",
    "stat.1": "open-source projects", "stat.2": "large German cities",
    "stat.3": "groundwater wells", "stat.4": "methane plumes worldwide",
    "stat.1d": "code, method and results on GitHub", "stat.2d": "heat maps at 100 m resolution with an outlook to 2030", "stat.3d": "across Germany, analysed for trends and drought", "stat.4d": "matched with Sentinel-2 to test a U-Net", "about.p3": "Today I live in Germany and apply the same approach to questions here: forest dieback, falling groundwater, sinking ground, urban heat, drought and crop types on farmland, solar potential of roofs. I build the whole chain myself: pull data via APIs (Copernicus, DWD, ERA5), clean it, model it, test it on independent data and publish it as a map. For me, a result also includes its limits.", "about.p4": "I'm looking for a role in remote sensing, GIS or geodata, in research, the public sector or industry. I'm currently taking my German to C1.", "path.1": "Master in Environmental Geomatics", "path.1d": "Thesis at CRSA, UM6P", "path.2": "PhD studies", "path.2d": "Remote sensing & hydrological modelling", "path.3": "Projects about Germany", "path.3d": "Forests, water, heat, agriculture", "path.now": "Today",
    "about.eyebrow": "01 — About", "about.title": "From pixel to decision.",
    "about.p1": "I'm a geomatics engineer focused on remote sensing and water. After my Master in Environmental Geomatics, rated by the ZAB as equivalent to a German master's degree, I went on to PhD studies in remote sensing and hydrological modelling in Morocco (2023–2025, Sultan Moulay Slimane University).",
    "about.p2": "My research question: how does groundwater storage change across a large Moroccan river basin? I combined GRACE satellite data with machine learning, deep learning and hydrological models. Before that, I worked as a research assistant at the Center for Remote Sensing Applications (CRSA), UM6P, and wrote my master's thesis there on the same topic.",
    "skills.rs": "Remote sensing", "skills.eng": "Data &amp; engineering",
    "proj.eyebrow": "03 — Projects", "proj.title": "Selected work",
    "f.all": "All", "f.de": "Germany", "f.ma": "Morocco", "f.dl": "Deep learning",
    "exp.eyebrow": "06 — Experience", "exp.title": "Work experience", "edu.eyebrow": "07 — Education", "edu.title": "Education",
    "cred.eyebrow": "08 — Recognition, languages &amp; certificates", "cred.title": "Credentials",
    "zab.k": "ZAB statement of comparability (KMK)",
    "zab.t": "Master “Environmental Geomatics” — equivalent to a German master's degree",
    "zab.p": "Statement of 04.08.2026: Master Sciences et Techniques “Géomatique Environnementale” (Université Sultan Moulay Slimane) corresponds to a German university degree at master level and qualifies for doctoral studies. Digitally verifiable via the ZAB, document on request.",
    "lang.title": "Languages", "cert.title": "Certificates &amp; training",
    "contact.eyebrow": "10 — Contact", "contact.title": "Let's talk about <em>your geodata</em>.",
    "contact.lead": "Open to permanent roles, research positions and trainee programmes — anywhere in Germany or remote.",
    "contact.mail": "Send an e-mail", "foot.top": "Back to top ↑",
    "m.code": "Code on GitHub", "m.demo": "Interactive map", "m.open": "Details", "st.done": "earned", "st.prog": "in progress",
    "cv.subject": "CV request — Ayoub Oihi",
  },
};
const KPI_EN = { "der Flut im Wald gefunden (nur Radar: 17 %)": "of the flood in the forest found (radar alone: 17 %)", "der markierten Waldfläche richtig": "of the marked forest is right", "Testfläche an der Donau": "test area on the Danube", "Tests besser als die einfache Methode": "tests better than the simple method", "der Flut auf Äckern und Wiesen gefunden (Regensburg)": "of the flood on fields and grassland found (Regensburg)", "der Flut im Wald gefunden": "of the flood in forest found", "an unbekannten Messstellen (GRACE: 0,65)": "at unseen wells (GRACE: 0.65)", "für Regionen von rund 270 km": "for regions of about 270 km", "Messstellen im Test": "wells in the test", "Felder richtig im neuen Jahr (Ende Juli)": "fields right in a new year (end of July)", "schon Ende Mai": "already by the end of May", "Feldjahre": "field seasons", "Plumes mit Sentinel-2-Szene ≤ 3 h": "plumes with a Sentinel-2 scene ≤ 3 h", "Grenze, ruhige Szenen (synthetisch)": "limit, quiet scenes (synthetic)", "Quellen über der Grenze": "sources above the limit", "Ackerland 1991–2025": "cropland 1991–2025", "Saisons mit Flash Drought (Mais)": "seasons with flash drought (maize)", "Dürreverluste bis 2050": "drought losses by 2050", "MLP, Test 2013–2021": "MLP, test 2013–2021", "möglicher Ertrag pro Jahr": "possible yield per year", "der möglichen Leistung installiert": "of the possible power installed", "Dachneigung wie im Kataster (±5°)": "roof slope as in the register (±5°)", "höchstens 2 mm/Jahr Abweichung": "within 2 mm per year", "stärkste Senkung pro Jahr (amtlich)": "fastest sinking per year (official)", "Grundwassermessstellen": "groundwater wells", "Großstädte à 100 m": "large cities at 100 m", "Test an neuen Städten": "test on unseen cities", "Menschen > 5 K": "people > 5 K", "Waldzellen à 500 m": "forest cells of 500 m", "Verlust in Top-10 %": "of loss in top-10 % risk", "EFDA-Validierung": "EFDA validation", "Messstellen": "monitoring wells", "signifikant fallend": "significantly falling", "Nowcast-Validierung": "nowcast validation", "Wald analysiert": "forest analysed", "Verlust Harz": "loss in Harz", "Modelle": "models", "max. LST": "max LST", "Hitzeinsel": "heat island", "Datenquellen": "data sources",
  "SAR-Segmentierung": "SAR segmentation", "täglich": "daily", "Monitoring": "monitoring", "Aufnahmen 2023": "scenes 2023",
  "Klassen": "classes", "2 Schichten": "2 layers", "Fläche": "area", "extremes Risiko": "extreme risk", "Indizes": "indices",
  "mittl. NDVI": "mean NDVI", "verbessert": "improved", "verschlechtert": "degraded", "Satellit": "satellite",
  "Modelltypen": "model types", "Methode": "method", "Eignungskarte": "suitability map", "Bänder": "bands", "Einzugsgebiet": "watershed", "Höhenstufen": "elevation range", "Zeitreihe": "time series" };

/* =========================================================
   Logic
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = localStorage.getItem("lang") || ((navigator.language || "de").startsWith("de") ? "de" : "en");
const t = k => I18N[lang][k] ?? k;
const kl = s => (lang === "en" ? (KPI_EN[s] || s) : s);
/* KPI values are written the English way (1,135 · 0.90 · 10.1 M); German shows 1.135 · 0,90 · 10,1 Mio. */
const kv = v => (lang === "en" ? v : v.replace(/[.,]/g, c => (c === "." ? "," : ".")).replace(/ M$/, " Mio."));

/* ---- theme ---- */
const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") || "dark";
$("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("theme", root.dataset.theme); };

/* ---- links from CONFIG ---- */
function wireLinks() {
  $$(".js-linkedin").forEach(a => { if (CONFIG.linkedin) a.href = CONFIG.linkedin; else a.style.display = "none"; });
  $$(".js-mail").forEach(a => { if (CONFIG.email) { a.href = "mailto:" + CONFIG.email; a.title = CONFIG.email; } else a.style.display = "none"; });
  $(".js-cv-de").href = CONFIG.cv.de;
  $(".js-cv-en").href = CONFIG.cv.en;
}

/* ---- CV button: pick German or English, then open that PDF ---- */
(function cvPicker() {
  const btn = $(".js-cv"), menu = $("#cvMenu");
  const open = on => {
    menu.hidden = !on; btn.setAttribute("aria-expanded", on); btn.classList.toggle("open", on);
    if (on) $("a", menu).focus();
  };
  btn.addEventListener("click", e => { e.stopPropagation(); open(menu.hidden); });
  $$("a", menu).forEach(a => a.addEventListener("click", () => open(false)));
  document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target)) open(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { open(false); btn.focus(); } });
})();

/* ---- e-mail button: copy the address and show a toast ---- */
(function copyMail() {
  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let hideTimer;
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    return Promise.resolve();
  }
  document.addEventListener("click", e => {
    const a = e.target.closest(".js-mail");
    if (!a || !CONFIG.email) return;
    e.preventDefault();
    copyText(CONFIG.email).then(() => {
      toast.innerHTML = `<b>✓ ${t("mail.copied")}</b><span>${CONFIG.email}</span>`;
      toast.classList.add("show");
      clearTimeout(hideTimer); hideTimer = setTimeout(() => toast.classList.remove("show"), 3200);
    });
  });
})();

/* ---- typing effect (like the original portfolio) ---- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ROLES = {
  de: ["Geomatics Engineer", "Fernerkundung & GIS", "Machine Learning für Geodaten", "Wasser · Klima · Städte"],
  en: ["Geomatics Engineer", "Remote Sensing & GIS", "Machine Learning for geodata", "Water · Climate · Cities"],
};
let typeTimer;
function startTyping() {
  clearTimeout(typeTimer);
  const el = $("#typed"), list = ROLES[lang];
  if (reduce) { el.textContent = list[0]; return; }
  let i = 0, j = 0, del = false;
  (function tick() {
    const w = list[i];
    el.textContent = w.slice(0, j);
    if (!del && j < w.length) { j++; typeTimer = setTimeout(tick, 70); }
    else if (!del) { del = true; typeTimer = setTimeout(tick, 1600); }
    else if (j > 0) { j--; typeTimer = setTimeout(tick, 35); }
    else { del = false; i = (i + 1) % list.length; typeTimer = setTimeout(tick, 300); }
  })();
}

/* ---- star field ---- */
(function stars() {
  const c = $("#stars"), x = c.getContext("2d");
  let pts = [];
  function size() {
    c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio;
    const n = Math.round(innerWidth * innerHeight / 9000);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height,
      r: (Math.random() * 1.2 + .3) * devicePixelRatio, s: Math.random() * .25 + .05, a: Math.random() * Math.PI * 2 }));
  }
  size(); addEventListener("resize", size);
  (function draw() {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of pts) {
      if (!reduce) { p.y -= p.s * devicePixelRatio; p.a += .02; if (p.y < 0) p.y = c.height; }
      x.globalAlpha = .35 + .35 * Math.sin(p.a);
      x.fillStyle = "#c4b5fd"; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  })();
})();

/* ---- nav: active section ---- */
const secs = ["home", "map", "about", "skills", "projects", "case", "research", "experience", "credentials", "contact"].map(id => document.getElementById(id));
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(s => navIO.observe(s));
$("#burger").onclick = () => { const o = $("#navLinks").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
$$(".nav-links a").forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

/* ---- renderers ---- */
function renderProjects() {
  $("#projGrid").innerHTML = PROJECTS.map(p => {
    const L = p[lang];
    const img = p.img ? `<div class="proj-img"><img src="assets/img/${THUMBS[p.id] || p.img}.jpg" alt="${L.title}" loading="lazy"></div>` : "";
    return `<article class="proj reveal ${p.featured ? "featured" : ""}" data-tags="${p.tags.join(" ")}" data-id="${p.id}" tabindex="0">
      ${img}
      <div class="proj-body">
        <div class="proj-meta"><span>${L.place}</span><span>${p.year}</span></div>
        <h3>${L.title}</h3>
        <p>${L.short}</p>
        <div class="tags">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
        <div class="kpi">${p.kpi.map(([v, k]) => `<div><b>${kv(v)}</b><small>${kl(k)}</small></div>`).join("")}</div>
      </div></article>`;
  }).join("");
  $$(".proj").forEach(card => {
    card.onclick = () => openModal(card.dataset.id);
    card.onkeydown = e => { if (e.key === "Enter") openModal(card.dataset.id); };
    if (!reduce && matchMedia("(hover:hover)").matches) {
      card.onpointermove = e => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      };
      card.onpointerleave = () => card.style.transform = "";
    }
  });
  applyFilter(currentFilter);
}
let currentFilter = "all";
function applyFilter(f) {
  currentFilter = f;
  $$("[data-filter]").forEach(b => b.classList.toggle("on", b.dataset.filter === f));
  $$(".proj").forEach(c => c.classList.toggle("hide", f !== "all" && !c.dataset.tags.split(" ").includes(f)));
}
$$("[data-filter]").forEach(b => b.onclick = () => applyFilter(b.dataset.filter));

function renderCase() {
  const L = CASE[lang];
  $("#caseBox").innerHTML = `<h2 class="h2 reveal">${L.title}</h2><p class="sec-lead reveal">${L.lead}</p>
    <div class="case-figs reveal">${CASE.imgs.map((src, i) => `<figure><img src="${src}" alt="${L.caps[i]}" width="900" height="640" loading="lazy"><figcaption>${L.caps[i]}</figcaption></figure>`).join("")}</div>
    <ul class="case-key reveal">${L.legend.map((x, i) => `<li><i style="background:${CASE.legend[i]}"></i>${x}</li>`).join("")}</ul>
    <ol class="case-steps">${L.steps.map(([k, n, d], i) => `<li class="reveal"><span class="mono">${i + 1} · ${k}</span><b>${n}</b><p>${d}</p></li>`).join("")}</ol>
    <div class="cta-row reveal"><a class="btn btn-amber" href="${CASE.demo}" target="_blank" rel="noopener">${t("m.demo")} →</a><a class="btn btn-ghost" href="${CASE.repo}" target="_blank" rel="noopener">${t("m.code")} →</a></div>`;
}
function renderResearch() {
  $("#resList").innerHTML = RESEARCH.map(x => `<li class="reveal"><span class="mono">${x.date}</span><div><h3>${x[lang][0]}</h3><p>${x[lang][1]}</p>${x.repo ? `<a class="link-cta" href="${x.repo}" target="_blank" rel="noopener">${t("m.code")} →</a>` : ""}</div><span class="st ${x.status === "prep" ? "prog" : "done"}">${t("rs." + x.status)}</span></li>`).join("");
}
function renderTimeline(id, list) {
  $(id).innerHTML = list.map(x => `<li class="reveal"><span class="t-date">${x.date}</span>
    <h3 class="t-role">${x[lang][0]}</h3><div class="t-org">${x.org}</div>
    ${x[lang][1] ? `<p class="t-desc">${x[lang][1]}</p>` : ""}</li>`).join("");
}
function renderLangs() {
  $("#langList").innerHTML = LANGS.map(l => `<li${l.todo ? ' class="todo-l"' : ""}><div class="lang-top"><b>${l[lang][0]}</b><span>${l[lang][1]}</span></div>
    <div class="bar"><i data-v="${l.v}"></i></div></li>`).join("");
}
function renderCerts() {
  $("#certList").innerHTML = CERTS.map(c => `<li class="cert${c.todo ? " todo" : ""}">${c.pdf ? `<a href="${c.pdf}" target="_blank" rel="noopener" style="display:contents">` : ""}<span class="cert-ico">${c.ico}</span>
    <div><b>${c[lang][0]}</b><small>${c[lang][1]}</small></div><span class="st ${c.status}">${t("st." + c.status)}</span>${c.pdf ? "</a>" : ""}</li>`).join("");
}

/* ---- modal ---- */
const modal = $("#modal");
function openModal(id) {
  const p = PROJECTS.find(x => x.id === id), L = p[lang];
  const img = p.img ? `<div class="m-img"><img src="assets/img/${p.img}.jpg" alt="${L.title}"></div>` : "";
  $("#modalBody").innerHTML = `${img}<div class="m-body">
    <div class="proj-meta"><span>${L.place}</span><span>${p.year}</span></div>
    <h3>${L.title}</h3><p>${L.short}</p>
    <ul>${L.body.map(b => `<li>${b}</li>`).join("")}</ul>
    ${L.note ? `<div class="note">${L.note}</div>` : ""}
    <div class="tags">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
    ${p.repo || p.demo ? `<div class="cta-row">${p.demo ? `<a class="btn btn-amber" href="${p.demo}" target="_blank" rel="noopener">${t("m.demo")} →</a>` : ""}${p.repo ? `<a class="btn ${p.demo ? "btn-ghost" : "btn-amber"}" href="${p.repo}" target="_blank" rel="noopener">${t("m.code")} →</a>` : ""}</div>` : ""}
  </div>`;
  modal.showModal();
}
$("#modalClose").onclick = () => modal.close();
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---- project map: own SVG, no external tiles ---- */
const PM_NAMES = {
  lidarflood: ["Flut unter Bäumen", "Flood under trees"], flood24: ["Hochwasser 2024", "Flood 2024"], gracewells: ["GRACE feiner", "Finer GRACE"], crops: ["Kulturarten", "Crop types"], solarroofs: ["Solardächer", "Solar roofs"], groundmotion: ["Bodensenkung", "Sinking ground"], methane: ["Methan-Quellen", "Methane sources"], flashdrought: ["Flash Droughts", "Flash droughts"],
  urbanheat: ["Hitze in Großstädten", "Heat in large cities"], forestrisk: ["Waldrisiko 2026", "Forest risk 2026"], forest: ["Waldverlust", "Forest loss"], gwdrought: ["Grundwasser-Dürre", "Groundwater drought"],
  gw: ["Grundwasser-Vorhersage", "Groundwater prediction"], uhi: ["Hitzeinseln", "Heat islands"], flood: ["Hochwasserrisiko", "Flood risk"],
  ndvi: ["Vegetation", "Vegetation"], grace: ["Grundwasserspeicher", "Groundwater storage"], landfill: ["Deponie-Standort", "Landfill site"], aviris: ["Mineralien", "Minerals"], watershed: ["Einzugsgebiet", "Watershed"], modis: ["MODIS-Vegetation", "MODIS vegetation"] };
let renderMapList = () => {};
(function projectMap() {
  const box = $("#pmMap"), list = $("#pmList"), NS = "http://www.w3.org/2000/svg";
  const VIEWS = { all: [-60, 90, 2960, 2790], de: [1640, 170, 860, 960], ma: [10, 2170, 1090, 660] };   // x, y, w, h in km that must stay visible
  const area = a => ({ DE: MAP.de }[a] || MAP.areas[a] || a);
  const ids = PROJECTS.map(p => p.id).filter(id => MAP.at[id]);
  box.innerHTML = `<svg aria-hidden="true"><path class="pm-land" d="${MAP.land}"/><path class="pm-home" d="${MAP.de}"/><path class="pm-home" d="${MAP.ma}"/><path class="pm-states" d="${MAP.states}"/>
    <g>${ids.map(id => { const m = MAP.at[id]; return `<g class="pm-area" data-a="${id}">${m.a ? `<path d="${area(m.a)}"/>` : ""}${m.d ? `<path class="pm-dots" d="${m.d.map(([x, y]) => `M${x} ${y}h0`).join("")}"/>` : ""}</g>`; }).join("")}</g><g class="pm-lines"></g></svg><div class="pm-tip" hidden></div>`;
  const svg = $("svg", box), lines = $(".pm-lines", box), tip = $(".pm-tip", box);
  const marks = ids.map(id => {
    const b = document.createElement("button"); b.type = "button"; b.className = "pm-mark" + (MAP.at[id].ring ? " wide" : ""); b.textContent = PROJECTS.findIndex(p => p.id === id) + 1; b.dataset.id = id;
    const l = document.createElementNS(NS, "line"); lines.append(l); box.append(b); return { id, b, l, p: MAP.at[id].p, dx: 0, dy: 0 };
  });
  let view = "all", cur, raf;
  const fit = v => { const [x, y, w, h] = VIEWS[v], W = box.clientWidth, H = box.clientHeight, s = Math.min(W / w, H / h); return { x: x + w / 2 - W / s / 2, y: y + h / 2 - H / s / 2, s }; };
  function spread(c) {                                       // push numbers apart so that none covers another
    const D = box.clientWidth < 520 ? 24 : 27, q = marks.map((m, i) => ({ x: (m.p[0] - c.x) * c.s + i * .01, y: (m.p[1] - c.y) * c.s }));
    for (let n = 0; n < 300; n++) { let hit = false;
      for (let i = 0; i < q.length; i++) for (let j = 0; j < i; j++) {
        const dx = q[i].x - q[j].x, dy = q[i].y - q[j].y, r = Math.hypot(dx, dy) || .01; if (r >= D) continue;
        const k = (D - r) / 2 + .1; hit = true; q[i].x += dx / r * k; q[i].y += dy / r * k; q[j].x -= dx / r * k; q[j].y -= dy / r * k; }
      if (!hit) break; }
    return marks.map((m, i) => [q[i].x - (m.p[0] - c.x) * c.s, q[i].y - (m.p[1] - c.y) * c.s]);
  }
  function draw(c) {
    cur = c; const W = box.clientWidth, H = box.clientHeight; svg.setAttribute("viewBox", `${c.x} ${c.y} ${W / c.s} ${H / c.s}`);
    for (const m of marks) {
      const x = (m.p[0] - c.x) * c.s, y = (m.p[1] - c.y) * c.s, X = x + m.dx, Y = y + m.dy, out = X < 8 || Y < 8 || X > W - 8 || Y > H - 8;
      m.b.style.transform = `translate(${X}px,${Y}px) translate(-50%,-50%)`; m.b.classList.toggle("out", out);
      const far = !MAP.at[m.id].ring && Math.hypot(m.dx, m.dy) > 12 && !out; m.l.style.display = far ? "" : "none";
      if (far) { m.l.setAttribute("x1", m.p[0]); m.l.setAttribute("y1", m.p[1]); m.l.setAttribute("x2", m.p[0] + m.dx / c.s); m.l.setAttribute("y2", m.p[1] + m.dy / c.s); }
    }
  }
  function go(v, still) {
    view = v; cancelAnimationFrame(raf); box.dataset.view = v; $$("#pmViews .filter").forEach(b => { b.classList.toggle("on", b.dataset.view === v); b.setAttribute("aria-pressed", b.dataset.view === v); });
    const a = cur, b = fit(v), o = marks.map(m => [m.dx, m.dy]), n = spread(b), t0 = performance.now();
    const set = k => marks.forEach((m, i) => { m.dx = o[i][0] + (n[i][0] - o[i][0]) * k; m.dy = o[i][1] + (n[i][1] - o[i][1]) * k; });
    if (still || reduce || !a) { set(1); return draw(b); }
    const W = box.clientWidth, H = box.clientHeight, ax = a.x + W / a.s / 2, ay = a.y + H / a.s / 2, bx = b.x + W / b.s / 2, by = b.y + H / b.s / 2;
    (function step(now) {
      const t = Math.min(1, Math.max(0, now - t0) / 900), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, s = a.s * (b.s / a.s) ** k, f = Math.abs(b.s - a.s) < 1e-6 ? k : (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s);
      set(k); draw({ s, x: ax + (bx - ax) * f - W / s / 2, y: ay + (by - ay) * f - H / s / 2 }); if (t < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  function light(id) {
    box.classList.toggle("lit", !!id); $$(".pm-area", box).forEach(e => e.classList.toggle("on", e.dataset.a === id)); marks.forEach(m => m.b.classList.toggle("on", m.id === id)); $$("button", list).forEach(b => b.classList.toggle("on", b.dataset.id === id));
    const m = marks.find(q => q.id === id); if (!m || m.b.classList.contains("out")) { tip.hidden = true; return; }
    const p = PROJECTS.find(q => q.id === id), L = p[lang]; tip.innerHTML = `<b>${L.title}</b><span>${L.place} · ${p.year}</span>`; tip.hidden = false;
    const x = (m.p[0] - cur.x) * cur.s + m.dx, y = (m.p[1] - cur.y) * cur.s + m.dy, w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(box.clientWidth - w - 8, x - w / 2)) + "px"; tip.style.top = (y - h - 22 > 8 ? y - h - 22 : y + 22) + "px";
  }
  const wire = b => { b.onclick = () => openModal(b.dataset.id); b.onpointerenter = b.onfocus = () => light(b.dataset.id); b.onpointerleave = b.onblur = () => light(); };
  marks.forEach(m => wire(m.b)); $$("#pmViews .filter").forEach(b => b.onclick = () => go(b.dataset.view));
  renderMapList = () => {
    list.innerHTML = PROJECTS.map((p, i) => `<li><button type="button" data-id="${p.id}"><i class="${MAP.at[p.id] ? (MAP.at[p.id].ring ? "wide" : "") : "none"}">${i + 1}</i><b>${PM_NAMES[p.id][lang === "de" ? 0 : 1]}</b><span>${p[lang].place}${MAP.at[p.id] ? "" : " · " + t("map.out")}</span></button></li>`).join("");
    $$("button", list).forEach(wire); marks.forEach(m => m.b.setAttribute("aria-label", PROJECTS.find(p => p.id === m.id)[lang].title));
  };
  new ResizeObserver(() => { if (box.clientWidth) go(view, true); }).observe(box);
})();

/* ---- reveal + counters + bars ---- */
const revIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$(".bar i", e.target).forEach(i => i.style.width = i.dataset.v + "%");
  $$("[data-count]", e.target).forEach(countUp);
  revIO.unobserve(e.target);
}), { threshold: .15 });
function observeReveals() { $$(".reveal:not(.in), .panel").forEach(el => revIO.observe(el)); }
function countUp(el) {
  const end = +el.dataset.count, fmt = n => n.toLocaleString(lang === "de" ? "de-DE" : "en-US");
  if (reduce) { el.textContent = fmt(end); return; }
  const t0 = performance.now(), dur = 1400;
  (function step(now) {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(Math.round(end * e));
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

/* ---- language ---- */
function applyLang() {
  root.lang = lang;
  $("#langBtn").textContent = lang === "de" ? "EN" : "DE";
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n).replace(/&amp;/g, "&"));
  $$("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  $$(".stats.in [data-count]").forEach(countUp);   // redo numbers in the new language's format
  startTyping();
  renderMapList(); renderSkills(); renderProjects(); renderCase(); renderResearch(); renderTimeline("#expList", EXPERIENCE); renderTimeline("#eduList", EDUCATION); renderLangs(); renderCerts();
  wireLinks(); observeReveals();
  // re-fill bars for panels already visible
  $$(".panel.in .bar i").forEach(i => i.style.width = i.dataset.v + "%");
}
$("#langBtn").onclick = () => { lang = lang === "de" ? "en" : "de"; localStorage.setItem("lang", lang); applyLang(); };

$("#year").textContent = new Date().getFullYear();
applyLang();
