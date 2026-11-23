/* ==========================================================================
   reservations.js — Fichier de correspondance "voyageur du jour", utilise par
   home.html (et tv.html) pour afficher "Bienvenue {Nom} !" quand la date du
   jour tombe dans le sejour d'un voyageur pour le logement affiche (Google TV
   notamment, qui n'a pas de code reservation dans son URL — juste
   ?logement=...&lang=...).

   Comment ajouter une reservation : ajoute une ligne dans le tableau ci-dessous
   (n'oublie pas la virgule a la fin de la ligne precedente). Aucune donnee
   sensible ici (juste prenom/nom + dates + code reservation), ce fichier est
   public comme les autres (logements.js, pois.js, evenements.js).

   Champs :
   - annonce : texte libre identifiant le logement (ex: "Bell'Étoile (Moustiers)",
     "Maison Bell'O 6P", "Maison Bell'O 8P"). Rapproche automatiquement par
     mots-cles (moustiers/etoile, salles/lac/bell'o + 6/8 personnes si precise).
     Pour un rapprochement garanti, on peut aussi ecrire directement l'id exact :
     "moustiers", "salles6" ou "salles8".
   - nom : prenom (+ nom si tu veux) du voyageur, affiche tel quel dans "Bienvenue".
   - voyageurs : nombre de voyageurs (informatif uniquement, n'est pas utilise pour
     le rapprochement du logement — c'est le texte de "annonce", ex "6P"/"8P", qui
     fait la difference entre les deux maisons des Salles-sur-Verdon).
   - arrivee / depart : au format "AAAA-MM-JJ" (recommande) ou "JJ/MM/AAAA".
     Bornes incluses (le jour du depart affiche encore le message de bienvenue).
   - heure_depart : heure de départ au format "HH:MM" (ex: "10:00"), affichée sur
     depart.html (instructions de départ du QR code). Optionnel : si absente,
     depart-content.js utilise DEFAULT_CHECKOUT_TIME.
   - langue : "FR"/"EN"/"DE"/"NL" -- langue du voyageur, utilisee directement (pas
     besoin d'attendre que redirect.js existe pour ce code). Optionnel : si absente,
     on retombe sur l'ancien comportement (langue lue dans les liens de redirect.js
     via le "code", puis "FR" par defaut).
   - code : le code de reservation de cette meme reservation dans redirect.js
     (cle de l'objet "reservations", ex "HMKZPX4TMA"). Sert a tv.html pour
     retrouver automatiquement les liens (carte, evenements, programme...) et,
     a defaut de "langue" ci-dessus, la langue de cette reservation. Si absent ou
     si le code n'existe pas (encore) dans redirect.js, on retombe simplement sur
     les liens/langue par defaut.

   Si aucune reservation ne correspond a la date du jour + au logement, home.html
   et tv.html n'affichent RIEN de special : le comportement par defaut reste
   inchange.
   ========================================================================== */

window.RESERVATIONS = [
  { annonce: "Maison Bell'O 8P", nom: "Thierry", voyageurs: 5, arrivee: "14/05/2027", depart: "17/05/2027", heure_depart: "10:00", langue: "FR", code: "HMJ2AN2JPW" },
  { annonce: "Maison Bell'O 6P", nom: "Camille", voyageurs: 3, arrivee: "26/12/2026", depart: "30/12/2026", heure_depart: "10:00", langue: "FR", code: "HMXSPWTFTY" },
  { annonce: "Maison Bell'O 6P", nom: "Christine", voyageurs: 6, arrivee: "19/04/2027", depart: "23/04/2027", heure_depart: "10:00", langue: "FR", code: "HMWQW2FYQS" },
  { annonce: "Maison Bell'O 6P", nom: "Vincent", voyageurs: 4, arrivee: "06/05/2027", depart: "10/05/2027", heure_depart: "10:00", langue: "FR", code: "HMXQKKYT5M" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Steven", voyageurs: 2, arrivee: "16/06/2027", depart: "20/06/2027", heure_depart: "10:00", langue: "EN", code: "HMHN3MJA5J" },
  { annonce: "Maison Bell'O 6P", nom: "Kerstin", voyageurs: 4, arrivee: "23/09/2027", depart: "01/10/2027", heure_depart: "10:00", langue: "DE", code: "HMEEZYXRSP" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Sandrine",   voyageurs: 3, arrivee: "01/11/2026", depart: "05/11/2026", heure_depart: "10:00", langue: "DE", code: "BELLO" },
  { annonce: "Maison Bell'O 6P", nom: "Johan",   voyageurs: 3, arrivee: "26/10/2026", depart: "30/10/2026", heure_depart: "10:00", langue: "FR", code: "HMDXKBJ5Q3" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Elodie",   voyageurs: 4, arrivee: "26/10/2026", depart: "29/10/2026", heure_depart: "10:00", langue: "FR", code: "HM5KXQP3H3" },
  { annonce: "Maison Bell'O 6P", nom: "Sandrine",   voyageurs: 4, arrivee: "29/08/2026", depart: "01/09/2026", heure_depart: "10:00", langue: "EN", code: "BELLO" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Freia",   voyageurs: 4, arrivee: "21/10/2026", depart: "25/10/2026", heure_depart: "10:00", langue: "DE", code: "HM3Q3PQHNW" },
  { annonce: "Maison Bell'O 8P", nom: "Estelle",   voyageurs: 4, arrivee: "21/10/2026", depart: "25/10/2026", heure_depart: "10:00", langue: "NL", code: "HM9XYMWPBZ" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Chelsea",   voyageurs: 2, arrivee: "26/09/2026", depart: "29/09/2026", heure_depart: "10:00", langue: "EN", code: "HMRWX4HKS9" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Thomas",   voyageurs: 3, arrivee: "16/10/2026", depart: "19/10/2026", heure_depart: "10:00", langue: "EN", code: "HMFFSNS4BJ" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Michelle",      voyageurs: 4, arrivee: "01/10/2026", depart: "04/10/2026", heure_depart: "10:00", langue: "FR", code: "HMAZKZK5XA" },
  { annonce: "Maison Bell'O 6P",        nom: "Julie",      voyageurs: 6, arrivee: "25/09/2026", depart: "27/09/2026", heure_depart: "10:00", langue: "FR", code: "HMDXYHZQZN" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Franziska",  voyageurs: 2, arrivee: "10/09/2026", depart: "13/09/2026", heure_depart: "10:00", langue: "DE", code: "HM9FT3XCJQ" },
  { annonce: "Maison Bell'O 6P",        nom: "Marylène",     voyageurs: 3, arrivee: "08/09/2026", depart: "14/09/2026", heure_depart: "10:00", langue: "FR", code: "HMMBAKWMFD" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Anais",     voyageurs: 2, arrivee: "31/08/2026", depart: "05/09/2026", heure_depart: "10:00", langue: "FR", code: "HMYRZQWQNF" },
  { annonce: "Bell'Etoile (Moustiers)", nom: "Nathalie",   voyageurs: 4, arrivee: "25/08/2026", depart: "28/08/2026", heure_depart: "10:00", langue: "FR", code: "HMB2JRYYN5" },
  { annonce: "Maison Bell'O 8P",        nom: "Sylvia",   voyageurs: 4, arrivee: "22/08/2026", depart: "29/08/2026", heure_depart: "10:00", langue: "DE", code: "HMKZPX4TMA" }
];
