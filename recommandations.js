/* ==========================================================================
   recommandations.js — Itinéraires de visites par défaut (highlights.html).

   Utilisé par highlights.html pour showpois=true (jour par jour à partir du 2e
   jour du séjour) et showpois=today (un POI par jour de l'année, en boucle).
   Ce fichier est généré par la page recommandations.html (bouton « Enregistrer »),
   mais il peut aussi être édité à la main.

   Structure :
   - winterMonths : mois (1 = janvier … 12 = décembre) considérés comme « hiver » ;
     la saison est choisie d'après la date d'arrivée du séjour (edatestart).
     Le paramètre d'URL season=winter|summer force l'une ou l'autre.
   - summer / winter : par famille de logement ("moustiers" ou "salles"), une liste de
     jours ; chaque jour est une liste d'id de POI (voir pois.js). Le premier jour de la
     liste correspond au 2e jour du séjour (le jour d'arrivée n'a jamais de visite).
   ========================================================================== */

window.RECOMMENDATIONS = {
  "winterMonths": [11, 12, 1, 2, 3],
  "summer": {
    "moustiers": [
      ["rando-moustiers"],
      ["plage-galetas"],
      ["aiguines-table-orientation"],
      ["topo-lac-basses-gorges-mrkl4060"],
      ["plage-salles"],
      ["plage-chabassole"]
    ],
    "salles": [
      ["plage-salles"],
      ["plage-galetas"],
      ["aiguines-table-orientation"],
      ["rando-moustiers"],
      ["topo-lac-basses-gorges-mrkl4060"],
      ["plage-margaridon"]
    ]
  },
  "winter": {
    "moustiers": [
      ["rando-moustiers","etoile"],
      ["rando_sentiertreguier","visite-faience"],
      ["aiguines","aiguines-table-orientation"],
      ["galetas-pont","gorges-saintmaurin"],
      ["esparron-de-verdon-village","point-sublime-rougon"],
      ["salles-panorama","rando-salles"]
    ],
    "salles": [
      ["salles-panorama","rando-salles"],
      ["etoile","rando-moustiers"],
      ["aiguines","aiguines-table-orientation"],
      ["point-sublime-rougon","visite-faience"],
      ["visite-quinson","rando_sentiertreguier"]
    ]
  }
};
