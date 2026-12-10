/* =====================================================================
   DONNÉES DU PORTFOLIO
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour remplir le portfolio.
   - Un champ laissé vide ("" ou []) s'affiche automatiquement
     avec la mention « À compléter ».
   - Pour relier un projet, un stage, une mission ou un tuto à une
     compétence, ajoutez son code (ex. "B1.2") dans son tableau
     `competences`. La page de la compétence et le tableau de synthèse
     se mettent à jour tout seuls.
   ===================================================================== */

const PORTFOLIO = {

  /* ---------- Profil ---------- */
  profil: {
    nom: "Alexis Tournaire",
    formation: "BTS SIO – option SISR (Solutions d'Infrastructure, Systèmes et Réseaux)",
    annee: "2e année",
    session: "session 2027",
    etablissement: "Lycée de la CCI, Nîmes",
    presentation: "Étudiant en BTS SIO option SISR au Lycée de la CCI de Nîmes, après un Bac pro Systèmes Numériques et une certification de spécialisation Services Numériques aux Organisations. Mes stages, de l'École des Mines d'Alès à ArcelorMittal Fos-sur-Mer, m'ont fait travailler sur la préparation de postes, le dépannage, l'inventaire et la configuration d'équipements réseau. Dynamique, motivé et organisé, j'aime le travail en équipe.",
    projetPro: "Après mon BTS, je souhaite poursuivre mes études dans l'informatique, sans avoir encore choisi la formation exacte. Je regarde plusieurs pistes, comme une licence professionnelle ou un bachelor en systèmes et réseaux, éventuellement en alternance. Mes stages et mes projets de 2e année m'aideront à choisir la spécialité qui me plaît le plus.",           // Votre projet professionnel après le BTS
    email: "alexistournaire4@gmail.com",
    linkedin: "",
    github: "https://github.com/Alexistnr",
    cv: "assets/CV-Alexis-Tournaire.pdf",
    photo: "assets/photo.jpg"
  },

  /* ---------- Compétences du BTS SIO ----------
     explication : ce que recouvre la compétence, avec VOS mots.
     Les textes ci-dessous sont un premier jet à reformuler. */
  blocs: [
    {
      id: "b1",
      titre: "Bloc 1 – Support et mise à disposition de services informatiques",
      competences: [
        {
          code: "B1.1",
          titre: "Gérer le patrimoine informatique",
          explication: "Gérer le patrimoine, c'est savoir à tout moment ce que l'organisation possède, où c'est, dans quel état, et qui y a accès. Le patrimoine informatique, ce n'est pas seulement le matériel (PC, serveurs, switchs, imprimantes), c'est aussi les logiciels et leurs licences, les comptes utilisateurs et les données. Sans inventaire à jour, on achète en double, on oublie des licences qui expirent et on laisse traîner des postes jamais mis à jour, qui deviennent des portes d'entrée pour les pirates.\nConcrètement, cette compétence regroupe plusieurs tâches : recenser les équipements dans un outil comme GLPI, suivre leur cycle de vie (achat, installation, réparation, remplacement), donner à chaque utilisateur uniquement les droits dont il a besoin, appliquer les mêmes règles de configuration à tous les postes, faire et tester des sauvegardes, et vérifier que le service peut continuer même en cas de panne.\nChez ArcelorMittal, j'ai fait l'inventaire du stock réseau : commutateurs, câbles RJ45 classés par longueur, jarretières fibre. Le but était de repérer ce qui allait manquer avant d'en avoir besoin en intervention.\nDans mes AP, c'est GLPI qui tient ce registre : son agent remonte tout seul le matériel et les logiciels de chaque poste. Gérer le parc, c'est aussi le garder à jour et sous contrôle. J'ai mis à jour le firmware du switch, créé un compte par administrateur et un compte invité limité, et appliqué les standards du service, comme les réglages BIOS et la fiche de contrôle.",
          sousCompetences: [
            "Recenser et identifier les ressources numériques",
            "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique",
            "Mettre en place et vérifier les niveaux d'habilitation associés à un service",
            "Vérifier les conditions de la continuité d'un service informatique",
            "Gérer des sauvegardes",
            "Vérifier le respect des règles d'utilisation des ressources numériques"
          ]
        },
        {
          code: "B1.2",
          titre: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
          explication: "Cette compétence, c'est le support aux utilisateurs. Un incident, c'est quelque chose qui ne marche plus comme avant : un PC qui ne démarre pas, une imprimante hors ligne, pas d'accès à Internet. Une demande, c'est un besoin nouveau : installer un logiciel, créer un compte, ajouter un poste. Dans les deux cas, l'utilisateur attend une réponse rapide, parce que tant que le problème dure, il ne peut pas travailler.\nPour bien répondre, il faut d'abord enregistrer la demande (souvent sous forme de ticket, dans GLPI par exemple), l'évaluer et lui donner une priorité selon son urgence et le nombre de personnes touchées. Ensuite on la traite soi-même ou on la transmet à la bonne personne, on garde une trace de la solution et on clôture seulement quand l'utilisateur confirme que tout fonctionne.\nFace à un incident, je ne touche à rien avant d'avoir compris ce qui se passe. Je pars du plus simple (câble, alimentation) vers le plus technique (configuration, réseau), puis je vérifie avec l'utilisateur que tout refonctionne. En stage, je suis intervenu en dépannage dans plusieurs bâtiments du site et j'ai remplacé des composants sur des PC.\nPour les pannes réseau, il faut voir ce qui circule vraiment. Avec Wireshark, j'ai suivi les quatre échanges du DHCP : quand un poste n'a pas d'adresse, je sais à quelle étape ça bloque.",
          sousCompetences: [
            "Collecter, suivre et orienter des demandes",
            "Traiter des demandes concernant les services réseau et système",
            "Traiter des demandes concernant les applications"
          ]
        },
        {
          code: "B1.3",
          titre: "Développer la présence en ligne de l'organisation",
          explication: "Une organisation doit être facile à trouver et bien présentée en ligne : un site clair, à jour, lisible sur mobile, et qui respecte la loi, avec des mentions légales et le RGPD dès qu'il collecte des données personnelles. C'est aussi mesurer qui visite le site, pour savoir si ça marche.\nAujourd'hui, la plupart des clients cherchent d'abord sur Internet avant de contacter une entreprise ou une association. Si le site est vieux, lent ou introuvable sur Google, ils vont voir ailleurs. Cette compétence demande donc de soigner l'image de l'organisation sur le site et les réseaux sociaux, de bien la référencer pour qu'elle apparaisse dans les moteurs de recherche, de suivre les statistiques de visite, et de faire évoluer le site quand les besoins changent, par exemple en ajoutant un formulaire ou une réservation en ligne.\nPendant ma certification Services Numériques aux Organisations, j'ai créé et mis en ligne le site de l'association Montpel' A Vélo avec WordPress. Il est trilingue, propose la réservation en ligne et renvoie vers les réseaux sociaux de l'association. En AP 2, j'ai aussi installé un site WordPress hébergé sur le serveur de l'organisation.",
          sousCompetences: [
            "Participer à la valorisation de l'image de l'organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques",
            "Référencer les services en ligne de l'organisation et mesurer leur visibilité",
            "Participer à l'évolution d'un site Web exploitant les données de l'organisation"
          ]
        },
        {
          code: "B1.4",
          titre: "Travailler en mode projet",
          explication: "Travailler en mode projet, c'est transformer un gros objectif en tâches claires, savoir qui fait quoi et voir tout de suite si on prend du retard. En informatique, beaucoup de travaux sont des projets : installer un nouveau réseau, migrer les postes vers un nouveau système, déployer un logiciel. Ils ont un objectif précis, une date de fin, un budget et souvent plusieurs personnes qui travaillent ensemble.\nUn projet se déroule en étapes. On commence par analyser le besoin et fixer les objectifs. Ensuite on planifie : on découpe le travail en tâches, on les répartit et on estime le temps de chacune. Pendant la réalisation, on suit l'avancement avec des indicateurs (tâches terminées, temps passé) et on compare avec ce qui était prévu pour corriger rapidement les écarts. À la fin, on fait un bilan de ce qui a bien marché ou non.\nDans l'AP 3, nous sommes cinq sur toute l'année. Chaque séance commence par un point rapide où l'on se répartit le travail, et l'avancement de chaque tâche est suivi dans un tableau partagé.\nOn tourne aussi sur les différentes parties, pour que chacun comprenne l'ensemble de l'infrastructure, et pas seulement son morceau.",
          sousCompetences: [
            "Analyser les objectifs et les modalités d'organisation d'un projet",
            "Planifier les activités",
            "Évaluer les indicateurs de suivi d'un projet et analyser les écarts"
          ]
        },
        {
          code: "B1.5",
          titre: "Mettre à disposition des utilisateurs un service informatique",
          explication: "Pour moi, un service n'est pas terminé quand il démarre sur le serveur, mais quand l'utilisateur peut s'en servir sans aide. Un service informatique, c'est tout ce que l'informatique fournit aux utilisateurs : un poste de travail prêt à l'emploi, un accès Wi-Fi, une messagerie, un logiciel métier, un site intranet.\nMettre un service à disposition se fait en trois temps. D'abord on le déploie : on installe et on configure le matériel ou le logiciel. Ensuite on le teste, d'un point de vue technique (est-ce que ça fonctionne avec le reste du réseau ?) puis du point de vue de l'utilisateur (est-ce que ça répond à son besoin ?). Enfin on accompagne les utilisateurs, avec une documentation, une courte formation ou un tuto, pour qu'ils sachent s'en servir seuls.\nChez ArcelorMittal, j'ai configuré un commutateur téléphonique Alcatel et préparé un serveur ainsi que des PC portables pour de nouveaux employés, en cochant chaque étape sur la fiche de contrôle.\nEn AP, j'ai mis en service le routeur, le pare-feu OPNsense, le DHCP, GLPI, les VLAN et la borne Wi-Fi, et je les ai testés depuis un poste client, comme le ferait un utilisateur. Mes tutos servent ensuite à transmettre la marche à suivre.",
          sousCompetences: [
            "Réaliser les tests d'intégration et d'acceptation d'un service",
            "Déployer un service",
            "Accompagner les utilisateurs dans la mise en place d'un service"
          ]
        },
        {
          code: "B1.6",
          titre: "Organiser son développement professionnel",
          explication: "L'informatique change très vite : un logiciel ou une technique que l'on apprend aujourd'hui peut être dépassé dans deux ou trois ans, et de nouvelles menaces apparaissent tout le temps. Organiser son développement professionnel, c'est donc continuer à apprendre par soi-même tout au long de sa carrière, et pas seulement pendant ses études.\nCette compétence repose sur quatre choses : se créer un environnement pour apprendre (machines virtuelles, labos, documentation, tutos), faire une veille technologique pour suivre l'actualité de son domaine, soigner son identité professionnelle (CV, portfolio, profil LinkedIn) et construire son projet professionnel en sachant vers quel métier on veut aller.\nJ'apprends surtout en manipulant : je monte le service, je casse, je recommence. Quand ça marche, j'écris un tuto, ce qui m'oblige à comprendre chaque commande au lieu de la recopier. Ce portfolio rassemble ces tutos.\nPour rester à jour, je fais une veille en cybersécurité sur le hameçonnage (phishing), la première menace en France.",
          sousCompetences: [
            "Mettre en place son environnement d'apprentissage personnel",
            "Mettre en œuvre des outils et stratégies de veille informationnelle",
            "Gérer son identité professionnelle",
            "Développer son projet professionnel"
          ]
        }
      ]
    },
    {
      id: "b2",
      afficher: false,       // passer à true pour afficher ce bloc
      titre: "Bloc 2 – Administration des systèmes et des réseaux (option SISR)",
      competences: [
        {
          code: "B2.1",
          titre: "Concevoir une solution d'infrastructure réseau",
          explication: "À partir d'un besoin, imaginer l'architecture réseau et système adaptée (plan d'adressage, VLAN, serveurs, services), la justifier et la documenter avant de la mettre en place.",
          sousCompetences: []
        },
        {
          code: "B2.2",
          titre: "Installer, tester et déployer une solution d'infrastructure réseau",
          explication: "Mettre en œuvre concrètement l'infrastructure : installer et configurer les équipements et serveurs (switchs, routeurs, Windows Server, Linux, services réseau), vérifier qu'ils fonctionnent puis les mettre en production.",
          sousCompetences: []
        },
        {
          code: "B2.3",
          titre: "Exploiter, dépanner et superviser une solution d'infrastructure réseau",
          explication: "Faire vivre l'infrastructure au quotidien : surveiller son état (supervision), diagnostiquer et corriger les pannes, appliquer les mises à jour et automatiser les tâches répétitives.",
          sousCompetences: []
        }
      ]
    },
    {
      id: "b3",
      afficher: false,       // passer à true pour afficher ce bloc
      titre: "Bloc 3 – Cybersécurité des services informatiques",
      competences: [
        {
          code: "B3.1",
          titre: "Protéger les données à caractère personnel",
          explication: "Identifier les données personnelles traitées par l'organisation et appliquer les règles du RGPD pour les protéger (accès limités, durée de conservation, information des personnes).",
          sousCompetences: []
        },
        {
          code: "B3.2",
          titre: "Préserver l'identité numérique de l'organisation",
          explication: "Protéger ce qui représente l'organisation en ligne (noms de domaine, comptes, certificats, réputation) contre l'usurpation et les atteintes à son image.",
          sousCompetences: []
        },
        {
          code: "B3.3",
          titre: "Sécuriser les équipements et les usages des utilisateurs",
          explication: "Protéger les postes et terminaux (mises à jour, antivirus, chiffrement, mots de passe) et sensibiliser les utilisateurs aux bons réflexes (phishing, charte informatique).",
          sousCompetences: []
        },
        {
          code: "B3.4",
          titre: "Garantir la disponibilité, l'intégrité et la confidentialité des services informatiques et des données",
          explication: "Faire en sorte que les services restent accessibles, que les données ne soient ni altérées ni divulguées, même en cas d'attaque : sauvegardes, redondance, journalisation, plan de reprise.",
          sousCompetences: []
        },
        {
          code: "B3.5",
          titre: "Assurer la cybersécurité d'une infrastructure réseau, d'un système, d'un service",
          explication: "Durcir l'infrastructure (pare-feu, segmentation, VPN, accès distants sécurisés, configuration minimale) et détecter les tentatives d'intrusion.",
          sousCompetences: []
        }
      ]
    }
  ],

  /* ---------- Réalisations (AP – Ateliers de professionnalisation) ----------
     Dupliquez un objet pour ajouter un projet. L'id doit être unique. */
  projets: [
    {
      "id": "ap1",
      "titre": "Site vitrine de l'association Montpel' A Vélo",
      "periode": "certification Services Numériques aux Organisations · Lycée Cévenol, Alès · seul, avec un professeur référent · en ligne",
      "contexte": "Montpel' A Vélo est une association qui propose des balades guidées en vélo électrique à Montpellier et dans ses environs : cœur de ville, bord de mer, Petite Camargue, balades nature ou de nuit. Elle avait besoin d'un site pour présenter ses huit balades, ses tarifs et ses dates, et pour permettre aux visiteurs de réserver. J'ai réalisé ce site pendant ma certification Services Numériques aux Organisations, sous la supervision de mon professeur d'exploitation d'un site Internet. Il est en ligne à l'adresse www.montpelavelo.fr.",
      "objectifs": [
        "Créer un site vitrine de plusieurs pages qui présente l'association et ses balades",
        "Respecter un guide de qualité : ergonomie, lisibilité, accessibilité, affichage sur mobile",
        "Permettre de réserver une balade et de contacter l'association",
        "Rendre le site conforme à la loi : mentions légales et données personnelles (RGPD)",
        "Mettre le site en ligne chez un hébergeur et le rendre facile à trouver"
      ],
      "realisations": [
        "Installé WordPress chez l'hébergeur o2switch et choisi le thème Twenty Seventeen",
        "Construit les pages avec Elementor : accueil, une page par balade (8 balades), galerie, contact et événements",
        "Créé un menu principal avec un sous-menu « Les Balades », et gardé le même en-tête sur toutes les pages",
        "Rédigé la page d'accueil : présentation, liste des balades, tarifs (adulte, étudiant, adhérent, enfant, groupe) et infos de la semaine",
        "Rendu le site trilingue (français, anglais, espagnol) avec l'extension Polylang",
        "Relié le bouton « Réserver » au service de réservation en ligne Bookeo",
        "Ajouté une galerie de photos des balades et les liens vers Facebook, Instagram et YouTube",
        "Rédigé les mentions légales (éditeur, hébergeur, directeur de publication) avec un renvoi vers la charte de protection des données (RGPD)",
        "Ajouté le suivi des visites avec Google Analytics, pour mesurer la fréquentation du site"
      ],
      "outils": [
        "WordPress",
        "Thème Twenty Seventeen",
        "Elementor",
        "Polylang",
        "Bookeo",
        "Hébergeur o2switch",
        "Google Analytics",
        "Retouche d'images"
      ],
      "competences": [
        "B1.3",
        "B1.5"
      ],
      "preuves": {
        "B1.3": "Création et mise en ligne du site de l'association : 8 pages de balades, trois langues, réseaux sociaux, mentions légales et RGPD, mesure de l'audience.",
        "B1.5": "Site hébergé chez o2switch et réservation en ligne avec Bookeo, mis à la disposition des visiteurs."
      },
      "livrables": [
        {
          "label": "Voir le site www.montpelavelo.fr",
          "url": "https://www.montpelavelo.fr/"
        },
        {
          "label": "Les mentions légales du site",
          "url": "https://www.montpelavelo.fr/mentions-legales/"
        }
      ],
      "captures": [{"src": "assets/realisations/ap1/accueil.webp", "alt": "Page d'accueil du site Montpel' A Vélo : grande photo de la place de la Comédie à Montpellier, titre et slogan de l'association, menu Les Balades, Réserver, Contact, Galerie et choix de la langue", "legende": "La page d'accueil du site"}]
    },
    {
      "id": "ap2",
      "titre": "Infrastructure virtuelle avec GLPI et WordPress",
      "periode": "1re année · seul · 2025",
      "contexte": "Un environnement entièrement virtuel sous VMware : un routeur OPNsense et un switch virtuel relient, dans un réseau privé, des machines clientes, un serveur GLPI et un serveur WordPress.",
      "objectifs": [
        "Monter un réseau privé virtuel complet",
        "Mettre en service un outil de gestion de parc (GLPI) et un site web (WordPress)",
        "Inventorier automatiquement les machines clientes"
      ],
      "realisations": [
        "Créé les machines virtuelles et le réseau privé sous VMware",
        "Installé OPNsense comme routeur et pare-feu : affectation des cartes réseau, adressage, règles de filtrage",
        "Installé le socle LAMP (Apache, PHP 8.4-FPM, MariaDB) sur les serveurs",
        "Installé et sécurisé GLPI 11 : base de données dédiée, dossiers de configuration et de données hors de la racine web",
        "Déployé l'agent GLPI sur les clients pour l'inventaire automatique",
        "Installé WordPress avec sa base de données et son utilisateur dédiés"
      ],
      "outils": [
        "VMware",
        "OPNsense",
        "Switch virtuel",
        "Linux",
        "Apache",
        "PHP 8.4",
        "MariaDB",
        "GLPI 11",
        "Agent GLPI",
        "WordPress"
      ],
      "competences": [
        "B1.1",
        "B1.3",
        "B1.5"
      ],
      "preuves": {"B1.1": "Inventaire automatique des machines clientes dans GLPI.", "B1.3": "Mise en ligne d'un site WordPress sur le réseau de l'organisation.", "B1.5": "Mise en service et test des serveurs GLPI et WordPress pour les utilisateurs du réseau."},
      "livrables": [
        {
          "label": "Tuto : installer et configurer OPNsense",
          "url": "tuto.html?id=opnsense"
        },
        {
          "label": "Tuto : installer un serveur GLPI 11 (avec le socle LAMP)",
          "url": "tuto.html?id=serveur-glpi"
        },
        {
          "label": "Tuto : installer l'agent GLPI",
          "url": "tuto.html?id=agent-glpi"
        }
      ],
      "schema": {
        "alt": "Schéma du réseau : le routeur OPNsense, relié à un switch virtuel qui dessert deux clients, le serveur GLPI et le serveur WordPress dans un réseau privé",
        "texte": "     [ Routeur OPNsense ]\n               |\n       [ Switch virtuel ]    réseau privé\n               |\n   +--------+--------+-------------+\n   |        |        |             |\n[Client] [Client] [GLPI]     [WordPress]"
      }
    },
    {
      "id": "ap3",
      "titre": "Infrastructure physique redondante",
      "periode": "2e année · en équipe de 5 · depuis septembre 2026 · en cours",
      "contexte": "Projet de classe sur toute la 2e année : monter une vraie infrastructure physique, raccordée au réseau du lycée. Un routeur Cisco relie le lycée au pare-feu OPNsense, hébergé avec tous les serveurs sur un hôte VMware ESXi. OPNsense sépare deux zones : le LAN (192.168.1.0/24) avec l'Active Directory, le DNS et le DHCP, et la DMZ (192.168.2.0/24) avec le serveur web Nginx et GLPI. Un switch Cisco et deux bornes Wi-Fi raccordent les postes clients.",
      "objectifs": [
        "Installer et câbler le matériel : serveur ESXi, routeur, switch, bornes Wi-Fi",
        "Héberger les services en VM : Active Directory, DHCP Kea, DNS Bind9, pare-feu OPNsense, Nginx, GLPI",
        "Rendre l'Active Directory et le DHCP redondants",
        "Organiser le travail à 5 sur toute l'année"
      ],
      "realisations": [
        "Configuré le routeur Cisco RV260W : assistant de mise en service, adresse 10.0.0.254, réservation DHCP pour le pare-feu OPNsense, comptes administrateurs de l'équipe et sauvegarde de la configuration",
        "Mis à jour le firmware du switch Cisco SX500 (de la version 1.3.7.18 à la 1.4.11.5)",
        "Créé des VLAN sur le switch Cisco en SSH et affecté des ports en mode accès",
        "Réinitialisé et configuré une borne Wi-Fi Cisco : SSID, chiffrement WPA2 (AES), activation des deux radios, test de connexion",
        "Installé et configuré le pare-feu OPNsense : affectation des cartes WAN, LAN, DMZ et PUB, DNS, règles qui isolent le réseau public du LAN et de la DMZ",
        "Installé un serveur DHCP Kea : étendue 192.168.1.0/24, options DNS et passerelle, réservation d'adresse",
        "Installé un serveur GLPI 11 (Apache, PHP 8.4-FPM, MariaDB) et déployé l'agent GLPI sur des postes Linux et Windows",
        "Rédigé un tuto pour chacune de ces parties"
      ],
      "outils": [
        "VMware ESXi",
        "Routeur Cisco",
        "Switch Cisco",
        "Borne Wi-Fi Cisco",
        "OPNsense",
        "Active Directory",
        "Kea DHCP",
        "Bind9",
        "Ubuntu Server",
        "Nginx",
        "GLPI"
      ],
      "competences": [
        "B1.1",
        "B1.4",
        "B1.5"
      ],
      "preuves": {"B1.1": "Inventaire du parc avec GLPI et son agent, firmware du switch Cisco mis à jour, un compte par administrateur sur le routeur.", "B1.4": "Projet à 5 sur toute l'année : tâches réparties en début de séance et avancement suivi dans un tableau partagé.", "B1.5": "Mise en service du routeur, du pare-feu, du DHCP, de GLPI, des VLAN et de la borne Wi-Fi, testés depuis les postes clients."},
      "livrables": [
        {
          "label": "Tuto : installer un serveur DHCP avec Kea",
          "url": "tuto.html?id=dhcp-kea"
        },
        {
          "label": "Tuto : installer un serveur GLPI 11",
          "url": "tuto.html?id=serveur-glpi"
        },
        {
          "label": "Tuto : installer l'agent GLPI",
          "url": "tuto.html?id=agent-glpi"
        },
        {
          "label": "Tuto : créer des VLAN sur un switch Cisco",
          "url": "tuto.html?id=vlan-cisco"
        },
        {
          "label": "Tuto : configurer une borne Wi-Fi Cisco",
          "url": "tuto.html?id=borne-wifi-cisco"
        },
        {
          "label": "Tuto : installer et configurer OPNsense",
          "url": "tuto.html?id=opnsense"
        },
        {
          "label": "Tuto : configurer le routeur Cisco RV260W",
          "url": "tuto.html?id=routeur-cisco"
        },
        {
          "label": "Tuto : mettre à jour le switch Cisco",
          "url": "tuto.html?id=maj-switch-cisco"
        }
      ],
      "schema": {"src": "assets/realisations/ap3/schema-reseau.png", "alt": "Schéma du réseau : réseau du lycée, routeur Cisco, OPNsense sur ESXi avec un switch virtuel LAN (deux AD, DNS, deux DHCP Kea) et un switch virtuel DMZ (Nginx, GLPI), puis switch Cisco, bornes Wi-Fi et postes clients", "legende": "Le schéma du réseau, réalisé par l'équipe"}
    }
  ],

  /* ---------- Stages ---------- */
  stages: [
    {
      id: "stage1",
      titre: "Stage de 1re année",
      periode: "Du 25 mai au 26 juin 2026",
      duree: "5 semaines",
      entreprise: {
        nom: "ArcelorMittal",
        secteur: "Industrie de l'acier (sidérurgie)",
        localisation: "Zone industrielle, Fos-sur-Mer (13)",
        taille: "Environ 2 500 salariés et plus de 1 000 sous-traitants",
        presentation: "ArcelorMittal est une entreprise majeure de la sidérurgie, spécialisée dans la production et la transformation de l'acier. Sur le site de Fos-sur-Mer, ses principaux services sont la production d'aciers plats et longs, la recherche et développement, les solutions industrielles spécifiques, l'informatique, la maintenance, la logistique et la sécurité.\nJ'ai choisi cette entreprise pour son importance industrielle et la diversité de ses métiers.",
        site: ""
      },
      serviceInfo: {
        organisation: "Le service informatique du site de Fos-sur-Mer assure le bon fonctionnement des systèmes informatiques, gère le réseau de l'entreprise, maintient les équipements (ordinateurs, serveurs…) et assiste les utilisateurs en cas de problème technique. Il permet aux autres services (production, logistique, développement) de travailler efficacement.",
        equipe: "Tuteur de stage : Mohamed Belkahla",
        infrastructure: "Téléphonie d'entreprise avec commutateurs Alcatel, serveurs rackables déployés par masterisation réseau (PXE), postes de travail masterisés pour les nouveaux employés, réseau en câble RJ45 et en fibre optique.",
        outils: ["HyperTerminal", "FTP", "BIOS", "Démarrage réseau PXE", "Masterisation", "Fiches de contrôle et de suivi du service"]
      },
      missions: [
        {
          titre: "Configuration d'un commutateur téléphonique Alcatel",
          description: "Le commutateur, utilisé dans l'infrastructure de téléphonie de l'entreprise, devait être configuré avec les paramètres définis par le service informatique avant sa mise en service. N'étant pas encore accessible par le réseau, il a fallu le configurer en local par le port console, en respectant la procédure appliquée à tous les équipements du même type.",
          realisations: [
            "Connexion au commutateur par le port console avec HyperTerminal",
            "Configuration de l'adresse IP d'administration sur le VLAN 1 et activation des services nécessaires au transfert",
            "Configuration de l'adresse IP du PC sur le même réseau, puis test de connectivité avec ping",
            "Transfert en FTP du fichier de configuration standard vcboot.cfg dans les répertoires certified et working",
            "Redémarrage, définition d'un mot de passe administrateur sécurisé et sauvegarde en mémoire permanente",
            "Vérification après redémarrage : configuration chargée, accès administrateur testé"
          ],
          outils: ["Commutateur Alcatel", "HyperTerminal", "Adaptateur VDI vers Ethernet", "FTP", "ping"],
          competences: ["B1.1", "B1.5"],
          preuves: {"B1.1": "Configuration conforme à la procédure standard du service et mot de passe administrateur sécurisé.", "B1.5": "Commutateur prêt pour sa mise en service, configuration vérifiée après redémarrage."}
        },
        {
          titre: "Préparation et masterisation d'un serveur",
          description: "Un serveur livré non configuré devait être préparé pour recevoir automatiquement une image système standardisée par le réseau, en respectant strictement les procédures internes et les standards BIOS de l'entreprise.",
          realisations: [
            "Déballage et installation du serveur rackable : alimentation, périphériques et connexions réseau",
            "Configuration du BIOS : désactivation de l'Hyper-Threading selon les standards du service",
            "Activation du démarrage réseau PXE pour recevoir l'image système",
            "Vérification de chaque étape avec la fiche de contrôle du service",
            "Contrôle de la détection du serveur par l'infrastructure de déploiement"
          ],
          outils: ["Serveur rackable", "BIOS", "PXE", "Infrastructure de masterisation", "Fiche de contrôle"],
          competences: ["B1.1", "B1.5"],
          preuves: {"B1.1": "Respect des standards BIOS et de la fiche de contrôle du service.", "B1.5": "Serveur prêt à recevoir son image système par le réseau (PXE)."}
        },
        {
          titre: "Inventaire du matériel réseau",
          description: "Recenser le matériel réseau du stock informatique pour connaître précisément les équipements disponibles, préparer les interventions, anticiper les approvisionnements et éviter les ruptures de stock.",
          realisations: [
            "Identification des catégories de matériel : commutateurs, câbles RJ45, cordons de brassage, connecteurs et adaptateurs fibre, jarretières optiques multimodes ST/SC",
            "Comptage de chaque équipement en vérifiant les références",
            "Classement des câbles RJ45 par longueur et des éléments fibre par type",
            "Mise à jour des quantités dans l'inventaire",
            "Repérage du matériel en faible quantité et des équipements plus utilisés"
          ],
          outils: ["Fiches de suivi du service", "Ordinateur pour l'inventaire"],
          competences: ["B1.1"],
          preuves: {"B1.1": "Inventaire du stock réseau pour anticiper les approvisionnements et éviter les ruptures."}
        },
        {
          titre: "Préparation de postes et interventions sur site",
          description: "En parallèle des activités principales, j'ai participé au quotidien du service informatique sur le site.",
          realisations: [
            "Préparation de plusieurs ordinateurs portables pour les nouveaux employés (masterisation)",
            "Changement de divers composants sur des PC",
            "Test de modems",
            "Dépannage informatique dans divers bâtiments du site"
          ],
          outils: [],
          competences: ["B1.2", "B1.5"],
          preuves: {"B1.2": "Dépannages dans les bâtiments du site et remplacement de composants sur des PC.", "B1.5": "Préparation de PC portables pour les nouveaux employés."}
        }
      ],
      bilan: "Ce stage m'a fait découvrir la configuration d'équipements professionnels dans un environnement industriel. J'ai renforcé mes compétences en administration réseau, en ligne de commande, en adressage IP, en FTP, en configuration du BIOS et en déploiement automatisé de systèmes avec PXE.\nJ'ai compris l'importance de respecter des procédures techniques précises et de bien gérer le stock de matériel pour intervenir rapidement. J'ai aussi gagné en autonomie grâce à l'accompagnement de mon tuteur et de l'équipe.",
      rapport: "assets/Rapport-stage-1re-annee-ArcelorMittal.pdf"
    },
    {
      id: "stage2",
      titre: "Stage de 2e année",
      periode: "",
      duree: "",
      entreprise: { nom: "", secteur: "", localisation: "", taille: "", presentation: "", site: "" },
      serviceInfo: { organisation: "", equipe: "", infrastructure: "", outils: [] },
      missions: [
        { titre: "", description: "", realisations: [], outils: [], competences: [] }
      ],
      bilan: "",
      rapport: ""            // lien vers le rapport de stage PDF, ex. "assets/rapport-stage1.pdf"
    }
  ],

  /* ---------- Tutos (productions personnelles) ---------- */
  tutos: [
    {
      "id": "vlan-cisco",
      "titre": "Créer des VLAN sur un switch Cisco",
      "date": "",
      "niveau": "Débutant",
      "objectif": "Créer un VLAN sur un switch Cisco en ligne de commande, puis y affecter un port en mode accès.",
      "prerequis": [
        "Un switch Cisco administrable en SSH",
        "PuTTY installé sur le poste",
        "Un compte administrateur sur le switch"
      ],
      "environnement": "Switch Cisco, connexion SSH (port 22) depuis PuTTY",
      "etapes": [
        {
          "titre": "Se connecter au switch",
          "contenu": "Ouvrir PuTTY, choisir le protocole SSH, saisir l'adresse IP du switch (192.168.x.x) et le port 22, puis s'authentifier.",
          "commande": ""
        },
        {
          "titre": "Passer en mode privilégié",
          "contenu": "",
          "commande": "enable"
        },
        {
          "titre": "Passer en mode configuration",
          "contenu": "",
          "commande": "configure terminal"
        },
        {
          "titre": "Créer le VLAN",
          "contenu": "Exemple : le VLAN 30, nommé « malak ».",
          "commande": "vlan 30\nname malak\nexit"
        },
        {
          "titre": "Vérifier que le VLAN est créé",
          "contenu": "Le VLAN doit apparaître dans la liste avec son nom.",
          "commande": "show vlan",
          "images": [
            {
              "src": "assets/tutos/vlan-cisco/01.png",
              "alt": "Résultat de show vlan : les VLAN créés apparaissent dans la liste"
            }
          ]
        },
        {
          "titre": "Mettre un port dans ce VLAN",
          "contenu": "Exemple : le port gigabitethernet1/1/9 passe en mode accès dans le VLAN 30.",
          "commande": "interface gigabitethernet1/1/9\nswitchport mode access\nswitchport access vlan 30\nexit",
          "images": [
            {
              "src": "assets/tutos/vlan-cisco/02.png",
              "alt": "Affectation des ports au VLAN dans la console"
            },
            {
              "src": "assets/tutos/vlan-cisco/03.png",
              "alt": "Vérification : le port apparaît dans le VLAN"
            }
          ]
        }
      ],
      "verification": "La commande show vlan affiche le VLAN 30 avec son nom et le port gigabitethernet1/1/9 dans sa liste de ports.",
      "competences": [
        "B1.5"
      ],
      "preuves": {"B1.5": "Configurer le switch pour séparer les postes en réseaux distincts."},
      "fichier": ""
    },
    {
      "id": "routeur-cisco",
      "titre": "Configurer un routeur Cisco RV260W",
      "date": "",
      "niveau": "Débutant",
      "objectif": "Mettre en service un routeur Cisco RV260W avec l'assistant, changer son adresse, réserver une adresse en DHCP, gérer les comptes et sauvegarder la configuration.",
      "prerequis": [
        "Un routeur Cisco RV260W",
        "Un PC relié au routeur par câble Ethernet",
        "Une arrivée Internet (modem ou box)"
      ],
      "environnement": "Interface web du routeur, accessible à l'adresse 192.168.1.1",
      "etapes": [
        {
          "titre": "Accéder à l'interface",
          "contenu": "Relier le PC au routeur par câble Ethernet, ouvrir un navigateur sur 192.168.1.1 et se connecter avec le compte administrateur.",
          "commande": ""
        },
        {
          "titre": "Lancer l'assistant de configuration",
          "contenu": "Welcome : cliquer sur Next, après avoir vérifié que le routeur est relié à Internet. Check Connection : le routeur teste la connexion automatiquement.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/01.png",
              "alt": "Assistant de configuration initiale : écran Welcome"
            }
          ]
        },
        {
          "titre": "Configurer le routeur",
          "contenu": "Type de connexion : Dynamic IP Address (DHCP). Date et heure : choisir le fuseau horaire (UTC+01:00 Paris). Adresse MAC : garder Use Default Address (Recommended). Vérifier le résumé : connexion en DHCP et adresse MAC correcte.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/02.png",
              "alt": "Choix du type de connexion"
            },
            {
              "src": "assets/tutos/routeur-cisco/03.png",
              "alt": "Réglage de la date et de l'heure"
            },
            {
              "src": "assets/tutos/routeur-cisco/04.png",
              "alt": "Choix de l'adresse MAC"
            },
            {
              "src": "assets/tutos/routeur-cisco/05.png",
              "alt": "Résumé de la configuration"
            }
          ]
        },
        {
          "titre": "Sécuriser le Wi-Fi",
          "contenu": "SSID : Projet-03. Sécurité : WPA2-Personal (AES). Choisir une clé Wi-Fi robuste, puis cliquer sur Save. (La clé utilisée dans le projet n'est pas publiée ici.)",
          "commande": ""
        },
        {
          "titre": "Changer l'adresse IP du routeur",
          "contenu": "Dans LAN > VLAN Settings, remplacer l'adresse du routeur par 10.0.0.254 et appliquer. Mettre ensuite le PC en DHCP, ou lui donner une adresse fixe (ex. 10.0.0.10), pour se reconnecter.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/07.png",
              "alt": "LAN > VLAN Settings : nouvelle adresse 10.0.0.254/24"
            }
          ]
        },
        {
          "titre": "Réserver une adresse en DHCP statique",
          "contenu": "Dans LAN > Static DHCP, ajouter une entrée pour le pare-feu OPNsense : nom opnsense, son adresse MAC, adresse IP 10.0.0.1. Cliquer sur Apply.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/08.png",
              "alt": "LAN > Static DHCP : réservation pour OPNsense"
            }
          ]
        },
        {
          "titre": "Sauvegarder la configuration",
          "contenu": "Dans Administration > Configuration Management, copier la Running Configuration vers la Startup Configuration. Cela évite de tout refaire après un redémarrage.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/09.png",
              "alt": "Copie de la configuration courante vers la configuration de démarrage"
            }
          ]
        },
        {
          "titre": "Gérer les utilisateurs",
          "contenu": "Dans System Configuration > User Accounts, créer un compte administrateur par membre de l'équipe et un compte invité (guest). Cliquer sur Apply.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/10.png",
              "alt": "Comptes administrateurs de l'équipe et compte invité"
            }
          ]
        },
        {
          "titre": "Désactiver le Wi-Fi (optionnel)",
          "contenu": "Dans Wireless > Basic Settings, décocher Enable puis cliquer sur Apply.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/routeur-cisco/11.png",
              "alt": "Wireless > Basic Settings"
            }
          ]
        }
      ],
      "verification": "On se reconnecte à l'interface sur 10.0.0.254, le pare-feu reçoit bien l'adresse 10.0.0.1, et la configuration est conservée après un redémarrage.",
      "competences": [
      "B1.1",
      "B1.5"
    ],
      "preuves": {"B1.1": "Un compte par administrateur et un compte invité, configuration sauvegardée.", "B1.5": "Mettre en service le routeur qui relie le réseau du projet à celui du lycée."},
      "fichier": ""
    },
    {
      "id": "maj-switch-cisco",
      "titre": "Mettre à jour le firmware d'un switch Cisco",
      "date": "",
      "niveau": "Débutant",
      "objectif": "Passer le firmware d'un switch Cisco SX500 de la version 1.3.7.18 à la version 1.4.11.5 depuis son interface web.",
      "prerequis": [
        "Le dossier ZIP « sx500 » contenant les images de mise à jour",
        "Les identifiants d'administration du switch"
      ],
      "environnement": "Switch Cisco SX500, interface d'administration web",
      "etapes": [
        {
          "titre": "Se connecter à l'interface web",
          "contenu": "Se connecter à l'interface d'administration du switch avec ses identifiants.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/maj-switch-cisco/01.png",
              "alt": "Page de connexion du switch"
            }
          ]
        },
        {
          "titre": "Relever la version actuelle",
          "contenu": "Dans Status and Statistics, noter la version du firmware. Ici, la 1.3.7.18.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/maj-switch-cisco/02.png",
              "alt": "Status and Statistics : version 1.3.7.18"
            }
          ]
        },
        {
          "titre": "Ouvrir le menu de mise à jour",
          "contenu": "Aller dans Administration > Upgrade/Backup Firmware.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/maj-switch-cisco/03.png",
              "alt": "Administration > Upgrade/Backup Firmware"
            }
          ]
        },
        {
          "titre": "Importer la nouvelle image",
          "contenu": "Importer le fichier de la version cible (1.4.11.5) et lancer la mise à niveau. À la fin, un message indique que la nouvelle image devra être activée après redémarrage.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/maj-switch-cisco/04.png",
              "alt": "Message de fin de transfert de l'image"
            }
          ]
        },
        {
          "titre": "Activer la nouvelle image",
          "contenu": "Dans Administration > Active Image, choisir la version 1.4.11.5 puis cliquer sur Apply.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/maj-switch-cisco/05.png",
              "alt": "Administration > Active Image"
            }
          ]
        },
        {
          "titre": "Redémarrer le switch",
          "contenu": "Dans Administration > Reboot, cliquer sur Reboot pour appliquer la nouvelle version.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/maj-switch-cisco/06.png",
              "alt": "Administration > Reboot"
            }
          ]
        }
      ],
      "verification": "Après quelques minutes, se reconnecter et retourner dans Status and Statistics : la version affichée doit être 1.4.11.5.",
      "competences": [
        "B1.1"
      ],
      "preuves": {"B1.1": "Garder un équipement à jour en suivant une procédure et en vérifiant la version."},
      "fichier": ""
    },
    {
      "id": "serveur-glpi",
      "titre": "Installer un serveur GLPI 11",
      "date": "",
      "niveau": "Intermédiaire",
      "objectif": "Installer GLPI 11 sur un socle Apache, PHP 8.4-FPM et MariaDB, avec les dossiers de configuration, de données et de journaux placés hors de la racine web.",
      "prerequis": [
        "Un serveur Linux à jour avec un accès sudo",
        "Un accès Internet pour télécharger GLPI"
      ],
      "environnement": "Linux, Apache 2, PHP 8.4-FPM, MariaDB, GLPI 11.0.4",
      "etapes": [
        {
          "titre": "Préparer le serveur",
          "contenu": "",
          "commande": "sudo apt-get update && sudo apt-get upgrade -y"
        },
        {
          "titre": "Installer le socle LAMP et les extensions PHP",
          "contenu": "",
          "commande": "sudo apt-get install apache2 php8.4-fpm mariadb-server\nsudo apt install php8.4-{curl,gd,intl,mysql,zip,bcmath,mbstring,xml,bz2}\nsudo apt install php8.4-ldap"
        },
        {
          "titre": "Sécuriser MariaDB",
          "contenu": "Lancer le script de sécurisation et répondre aux questions.",
          "commande": "sudo mariadb-secure-installation",
          "images": [
            {
              "src": "assets/tutos/serveur-glpi/01.png",
              "alt": "Script mariadb-secure-installation"
            },
            {
              "src": "assets/tutos/serveur-glpi/02.png",
              "alt": "Fin du script de sécurisation"
            }
          ]
        },
        {
          "titre": "Créer la base de données et son utilisateur",
          "contenu": "Remplacer MotDePasseRobuste par un vrai mot de passe.",
          "commande": "sudo mysql -u root\nCREATE DATABASE db26_glpi;\nGRANT ALL PRIVILEGES ON db26_glpi.* TO glpi_adm@localhost IDENTIFIED BY \"MotDePasseRobuste\";\nFLUSH PRIVILEGES;\nEXIT"
        },
        {
          "titre": "Télécharger GLPI",
          "contenu": "",
          "commande": "cd /tmp\nwget https://github.com/glpi-project/glpi/releases/download/11.0.4/glpi-11.0.4.tgz\nsudo tar -xzvf glpi-11.0.4.tgz -C /var/www/"
        },
        {
          "titre": "Déplacer la configuration, les données et les journaux",
          "contenu": "Les dossiers sensibles sortent de la racine web et appartiennent à www-data.",
          "commande": "sudo chown www-data /var/www/glpi/ -R\nsudo mkdir /etc/glpi\nsudo chown www-data /etc/glpi/\nsudo mv /var/www/glpi/config /etc/glpi\nsudo mkdir /var/lib/glpi\nsudo chown www-data /var/lib/glpi/\nsudo mv /var/www/glpi/files /var/lib/glpi\nsudo mkdir /var/log/glpi\nsudo chown www-data /var/log/glpi"
        },
        {
          "titre": "Indiquer les nouveaux chemins à GLPI",
          "contenu": "Créer /var/www/glpi/inc/downstream.php, puis /etc/glpi/local_define.php.",
          "commande": "<?php\ndefine('GLPI_CONFIG_DIR', '/etc/glpi/');\nif (file_exists(GLPI_CONFIG_DIR . '/local_define.php')) {\n    require_once GLPI_CONFIG_DIR . '/local_define.php';\n}\n\n<?php\ndefine('GLPI_VAR_DIR', '/var/lib/glpi/files');\ndefine('GLPI_LOG_DIR', '/var/log/glpi');"
        },
        {
          "titre": "Configurer Apache",
          "contenu": "Créer le site /etc/apache2/sites-available/Projet3.fr.conf, l'activer, désactiver le site par défaut et activer la réécriture d'URL.",
          "commande": "sudo a2ensite Projet3.fr.conf\nsudo a2dissite 000-default.conf\nsudo a2enmod rewrite\nsudo systemctl restart apache2",
          "images": [
            {
              "src": "assets/tutos/serveur-glpi/03.png",
              "alt": "Le fichier de site Apache Projet3.fr.conf"
            }
          ]
        },
        {
          "titre": "Utiliser PHP 8.4-FPM",
          "contenu": "Activer PHP-FPM dans Apache, mettre session.cookie_samesite = Lax dans /etc/php/8.4/fpm/php.ini, puis ajouter le gestionnaire PHP dans le fichier de site.",
          "commande": "sudo a2enmod proxy_fcgi setenvif\nsudo a2enconf php8.4-fpm\nsudo systemctl reload apache2\nsudo systemctl restart php8.4-fpm.service\n\n<FilesMatch \\.php$>\n    SetHandler \"proxy:unix:/run/php/php8.4-fpm.sock|fcgi://localhost/\"\n</FilesMatch>",
          "images": [
            {
              "src": "assets/tutos/serveur-glpi/04.png",
              "alt": "Le gestionnaire PHP-FPM dans le fichier de site"
            },
            {
              "src": "assets/tutos/serveur-glpi/05.png",
              "alt": "Réglage de session.cookie_samesite"
            }
          ]
        },
        {
          "titre": "Terminer l'installation dans le navigateur",
          "contenu": "Ouvrir le site, choisir la langue, vérifier les prérequis, saisir la connexion à la base (localhost, glpi_adm), choisir la base db26_glpi et laisser l'assistant l'initialiser.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/serveur-glpi/06.png",
              "alt": "Début de l'installation"
            },
            {
              "src": "assets/tutos/serveur-glpi/07.png",
              "alt": "Choix de la langue"
            },
            {
              "src": "assets/tutos/serveur-glpi/08.png",
              "alt": "Vérification des prérequis"
            },
            {
              "src": "assets/tutos/serveur-glpi/09.png",
              "alt": "Connexion à la base de données"
            },
            {
              "src": "assets/tutos/serveur-glpi/10.png",
              "alt": "Choix de la base db26_glpi"
            },
            {
              "src": "assets/tutos/serveur-glpi/11.png",
              "alt": "Initialisation de la base"
            },
            {
              "src": "assets/tutos/serveur-glpi/12.png",
              "alt": "Fin de l'initialisation"
            },
            {
              "src": "assets/tutos/serveur-glpi/13.png",
              "alt": "Statistiques d'usage"
            },
            {
              "src": "assets/tutos/serveur-glpi/14.png",
              "alt": "Installation terminée"
            },
            {
              "src": "assets/tutos/serveur-glpi/15.png",
              "alt": "Tableau de bord de GLPI après la première connexion"
            }
          ]
        }
      ],
      "verification": "La page de connexion de GLPI s'affiche, on se connecte et on arrive sur le tableau de bord. Penser ensuite à changer les mots de passe des comptes par défaut.",
      "competences": [
        "B1.1",
        "B1.5"
      ],
      "preuves": {"B1.1": "Mettre en place l'outil qui inventorie le parc.", "B1.5": "Installer GLPI et le tester avant de le laisser aux utilisateurs."},
      "fichier": ""
    },
    {
      "id": "agent-glpi",
      "titre": "Installer l'agent GLPI sous Linux et Windows",
      "date": "",
      "niveau": "Débutant",
      "objectif": "Installer l'agent GLPI sur un poste client pour qu'il remonte automatiquement son inventaire au serveur GLPI.",
      "prerequis": [
        "Un serveur GLPI en service et joignable",
        "Un accès administrateur au poste client"
      ],
      "environnement": "Agent GLPI 1.19 (Linux, AppImage) et 1.17 (Windows), serveur GLPI de l'AP3",
      "etapes": [
        {
          "titre": "Linux : préparer le système",
          "contenu": "Mettre à jour le système et installer les dépendances.",
          "commande": "sudo apt update && sudo apt install -y wget perl dmidecode"
        },
        {
          "titre": "Linux : télécharger l'agent",
          "contenu": "Télécharger la version 1.19 de l'agent depuis GitHub et la rendre exécutable.",
          "commande": "wget https://github.com/glpi-project/glpi-agent/releases/download/1.19/glpi-agent-1.19-x86_64.AppImage\nchmod +x glpi-agent-1.19-x86_64.AppImage"
        },
        {
          "titre": "Linux : installer l'agent",
          "contenu": "Lancer l'installation en indiquant l'adresse du serveur GLPI, puis forcer un premier inventaire.",
          "commande": "sudo ./glpi-agent-1.19-x86_64.AppImage --install --server http://192.168.2.251\nsudo glpi-agent --force"
        },
        {
          "titre": "Windows : télécharger l'agent",
          "contenu": "Télécharger l'installeur Windows de l'agent depuis la page GitHub du projet (version 1.17).",
          "commande": "https://github.com/glpi-project/glpi-agent/releases/tag/1.17",
          "images": [
            {
              "src": "assets/tutos/agent-glpi/01.png",
              "alt": "Page de téléchargement de l'agent GLPI 1.17"
            }
          ]
        },
        {
          "titre": "Windows : installer l'agent",
          "contenu": "Choisir l'installation complète, puis saisir l'adresse du serveur GLPI (192.168.2.3/glpi) comme cible.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/agent-glpi/02.png",
              "alt": "Choix de la cible : adresse du serveur GLPI"
            }
          ]
        },
        {
          "titre": "Windows : vérifier et relancer le service",
          "contenu": "Vérifier que l'agent apparaît dans les applications installées, puis relancer le service Agent GLPI.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/agent-glpi/03.png",
              "alt": "L'agent GLPI dans les applications installées"
            },
            {
              "src": "assets/tutos/agent-glpi/04.png",
              "alt": "Redémarrage du service de l'agent GLPI"
            }
          ]
        },
        {
          "titre": "Activer l'inventaire dans GLPI",
          "contenu": "Sur l'interface web de GLPI, activer l'inventaire.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/agent-glpi/05.png",
              "alt": "Activation de l'inventaire dans GLPI"
            }
          ]
        },
        {
          "titre": "Forcer l'inventaire",
          "contenu": "Ouvrir 127.0.0.1:62354 sur le poste client et forcer l'inventaire.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/agent-glpi/06.png",
              "alt": "Page locale de l'agent sur le port 62354"
            }
          ]
        }
      ],
      "verification": "Le poste client apparaît dans la liste des ordinateurs de GLPI avec son matériel et ses logiciels.",
      "competences": [
        "B1.1"
      ],
      "preuves": {"B1.1": "Recenser automatiquement le matériel et les logiciels de chaque poste."},
      "fichier": ""
    },
    {
      "id": "borne-wifi-cisco",
      "titre": "Configurer une borne Wi-Fi Cisco",
      "date": "",
      "niveau": "Intermédiaire",
      "objectif": "Réinitialiser une borne Wi-Fi Cisco, lui donner une adresse IP, puis publier un réseau Wi-Fi protégé en WPA2 sur les deux fréquences.",
      "prerequis": [
        "Une borne Wi-Fi Cisco",
        "Un câble console et un câble RJ45",
        "PuTTY installé sur le PC"
      ],
      "environnement": "Borne Cisco Aironet, console série puis interface web",
      "etapes": [
        {
          "titre": "Brancher la borne",
          "contenu": "Relier la borne au switch par câble RJ45 et au PC par le câble console. Dans le Gestionnaire de périphériques, repérer le port COM utilisé (ici COM6), puis ouvrir PuTTY en mode Serial sur ce port.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/01.png",
              "alt": "Le port console de la borne"
            },
            {
              "src": "assets/tutos/borne-wifi-cisco/02.png",
              "alt": "Le port COM dans le Gestionnaire de périphériques"
            }
          ]
        },
        {
          "titre": "Réinitialiser la borne",
          "contenu": "Maintenir le bouton noir environ 20 secondes, jusqu'à ce que la LED devienne orange. La console affiche alors la réinitialisation.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/03.png",
              "alt": "La réinitialisation vue dans la console"
            }
          ]
        },
        {
          "titre": "Donner une adresse IP à la borne",
          "contenu": "Dans le projet, le serveur DHCP a donné une adresse à la borne automatiquement. Sinon, la fixer à la main (mot de passe par défaut : Cisco).",
          "commande": "en\nsh ip int brief\nconfigure terminal\ninterface bvi 1\nip address <adresse> <masque>\nno shutdown\nexit\nexit\nsh ip int brief"
        },
        {
          "titre": "Configurer le réseau",
          "contenu": "Se connecter à l'interface web avec l'adresse de la borne. Dans Network configuration : choisir un nom d'hôte, un SSID, cocher « Broadcast SSID in Beacon », passer l'admin mode en disable et appliquer.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/04.png",
              "alt": "Network configuration : nom d'hôte et SSID"
            }
          ]
        },
        {
          "titre": "Activer le chiffrement",
          "contenu": "Dans Security > Encryption Manager, cocher Cipher et choisir AES CCMP + TKIP, puis Apply-All.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/05.png",
              "alt": "Encryption Manager : AES CCMP + TKIP"
            }
          ]
        },
        {
          "titre": "Protéger le Wi-Fi par un mot de passe",
          "contenu": "Dans Security > SSID Manager, sélectionner le SSID et cocher les deux radios. Plus bas : Key Management en Mandatory, cocher Enable WPA, choisir WPAv2 et saisir la clé dans WPA Pre-shared Key. Appliquer.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/06.png",
              "alt": "SSID Manager : SSID sur les deux radios"
            },
            {
              "src": "assets/tutos/borne-wifi-cisco/07.png",
              "alt": "Key Management : WPAv2 et clé partagée"
            }
          ]
        },
        {
          "titre": "Activer les radios",
          "contenu": "Dans HOME, ouvrir Radio0-802.11N 2.4 GHz > SETTINGS, passer Enable Radio à Enable et appliquer. Faire de même pour la radio 5 GHz, puis sauvegarder la configuration (en haut à droite).",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/08.png",
              "alt": "Résumé de la borne et ses deux radios"
            },
            {
              "src": "assets/tutos/borne-wifi-cisco/09.png",
              "alt": "Activation de la radio"
            }
          ]
        },
        {
          "titre": "Tester la connexion",
          "contenu": "Depuis un poste, rejoindre le réseau WIFI-TUTO avec la clé.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/borne-wifi-cisco/10.png",
              "alt": "Connexion au réseau WIFI-TUTO"
            },
            {
              "src": "assets/tutos/borne-wifi-cisco/11.png",
              "alt": "Le poste est connecté, réseau sécurisé"
            }
          ]
        }
      ],
      "verification": "Le réseau Wi-Fi apparaît sur un poste, on s'y connecte avec la clé et la connexion est indiquée comme sécurisée.",
      "competences": [
        "B1.5"
      ],
      "preuves": {"B1.5": "Mettre en service un Wi-Fi chiffré et vérifier qu'un poste s'y connecte."},
      "fichier": ""
    },
    {
      "id": "dhcp-kea",
      "titre": "Installer un serveur DHCP avec Kea",
      "date": "",
      "niveau": "Intermédiaire",
      "objectif": "Installer Kea DHCPv4 sur un serveur Linux, définir une étendue avec ses options et réserver une adresse à une machine.",
      "prerequis": [
        "Un serveur Linux (Debian ou Ubuntu) avec une adresse IP fixe",
        "Un accès sudo"
      ],
      "environnement": "Linux, kea-dhcp4-server, réseau 192.168.1.0/24",
      "etapes": [
        {
          "titre": "Préparer le serveur et installer Kea",
          "contenu": "",
          "commande": "sudo apt update && sudo apt upgrade -y\nsudo apt-get install kea-dhcp4-server -y"
        },
        {
          "titre": "Identifier la carte réseau",
          "contenu": "Relever le nom de la carte réseau et son adresse IP.",
          "commande": "ip a",
          "images": [
            {
              "src": "assets/tutos/dhcp-kea/01.png",
              "alt": "Résultat de ip a : nom de la carte et adresse"
            }
          ]
        },
        {
          "titre": "Repartir d'un fichier vierge",
          "contenu": "Sauvegarder le fichier par défaut, très chargé, puis en créer un nouveau.",
          "commande": "sudo mv /etc/kea/kea-dhcp4.conf /etc/kea/kea-dhcp4.conf.bkp\nsudo nano /etc/kea/kea-dhcp4.conf"
        },
        {
          "titre": "Écrire la configuration générale",
          "contenu": "Interface d'écoute, durée des baux, serveur faisant autorité et base des baux. valid-lifetime : durée du bail en secondes (ici 8 jours). renew-timer : moment où le client commence à renouveler. rebind-timer : moment où le client s'adresse à n'importe quel serveur DHCP, soit 87,5 % du bail. authoritative : le serveur refuse le renouvellement d'une adresse qui n'appartient pas au réseau. lease-database : baux gardés en mémoire mais enregistrés dans un fichier.",
          "commande": "{\n  \"Dhcp4\": {\n    \"interfaces-config\": { \"interfaces\": [ \"ens33\" ] },\n    \"valid-lifetime\": 691200,\n    \"renew-timer\": 345600,\n    \"rebind-timer\": 604800,\n    \"authoritative\": true,\n    \"lease-database\": {\n      \"type\": \"memfile\",\n      \"persist\": true,\n      \"name\": \"/var/lib/kea/kea-leases4.csv\",\n      \"lfc-interval\": 3600\n    },\n    // l'étendue (subnet4) se place ici\n  }\n}"
        },
        {
          "titre": "Créer l'étendue",
          "contenu": "À la suite, dans Dhcp4 : le réseau avec son masque (subnet), la plage d'adresses distribuées (pools) et les options (option-data) : DNS, domaine de recherche et passerelle.",
          "commande": "\"subnet4\": [\n  {\n    \"subnet\": \"192.168.1.0/24\",\n    \"pools\": [ { \"pool\": \"192.168.1.100 - 192.168.1.120\" } ],\n    \"option-data\": [\n      { \"name\": \"domain-name-servers\", \"data\": \"192.168.1.201\" },\n      { \"name\": \"domain-search\", \"data\": \"projet.local\" },\n      { \"name\": \"routers\", \"data\": \"192.168.1.2\" }\n    ]\n  }\n]"
        },
        {
          "titre": "Redémarrer et lire les journaux",
          "contenu": "Si la configuration contient une erreur, le service ne redémarre pas : les journaux indiquent où elle se trouve.",
          "commande": "sudo systemctl restart kea-dhcp4-server.service\nsudo journalctl -xe | grep -e kea"
        },
        {
          "titre": "Réserver une adresse",
          "contenu": "Dans subnet4, après option-data, ajouter une réservation : adresse MAC de la machine, adresse IP voulue et nom d'hôte. Redémarrer ensuite le service.",
          "commande": "\"reservations\": [\n  {\n    \"hw-address\": \"00:0c:29:0a:6f:c3\",\n    \"ip-address\": \"192.168.1.100\",\n    \"hostname\": \"Ubuntu2404\"\n  }\n]"
        }
      ],
      "verification": "Un poste client en DHCP reçoit une adresse entre 192.168.1.100 et 192.168.1.120, avec le DNS 192.168.1.201 et la passerelle 192.168.1.2. La machine réservée reçoit toujours la même adresse.",
      "competences": [
        "B1.5"
      ],
      "preuves": {"B1.5": "Mettre en service le DHCP du réseau et le vérifier depuis un poste client."},
      "fichier": ""
    },
    {
      "id": "dhcp-wireshark",
      "titre": "Observer le fonctionnement du DHCP avec Wireshark",
      "date": "",
      "niveau": "Débutant",
      "objectif": "Capturer les quatre échanges DHCP (Discover, Offer, Request, ACK) et comprendre comment un poste obtient son adresse IP.",
      "prerequis": [
        "Wireshark installé",
        "Un poste Windows connecté à un réseau avec un serveur DHCP"
      ],
      "environnement": "Windows, Wireshark, interface Wi-Fi",
      "etapes": [
        {
          "titre": "Lancer la capture",
          "contenu": "Ouvrir Wireshark, choisir l'interface Wi-Fi et démarrer la capture.",
          "commande": "",
          "images": [
            {
              "src": "assets/tutos/dhcp-wireshark/01.png",
              "alt": "Choix de l'interface dans Wireshark"
            }
          ]
        },
        {
          "titre": "Filtrer sur DHCP",
          "contenu": "Saisir dhcp dans la barre de filtre.",
          "commande": "dhcp",
          "images": [
            {
              "src": "assets/tutos/dhcp-wireshark/02.png",
              "alt": "Filtre dhcp appliqué"
            }
          ]
        },
        {
          "titre": "Provoquer une demande d'adresse",
          "contenu": "Dans PowerShell, libérer puis redemander l'adresse IP. Les quatre trames apparaissent dans Wireshark.",
          "commande": "ipconfig /release\nipconfig /renew",
          "images": [
            {
              "src": "assets/tutos/dhcp-wireshark/03.png",
              "alt": "Les quatre trames DHCP capturées"
            }
          ]
        },
        {
          "titre": "Lire les quatre trames",
          "contenu": "Discover : le poste n'a pas d'adresse et cherche un serveur DHCP en broadcast. Offer : le serveur 192.168.1.254 propose une adresse. Request : le poste demande officiellement l'adresse proposée. ACK : le serveur confirme l'attribution (ici 192.168.1.106). C'est dans l'ACK qu'on trouve le masque, la passerelle, le nom de domaine et la durée du bail.",
          "commande": ""
        }
      ],
      "verification": "Les quatre trames sont visibles dans l'ordre, et ipconfig affiche ensuite l'adresse donnée dans l'ACK.",
      "competences": [
      "B1.2"
    ],
      "preuves": {"B1.2": "Comprendre les échanges DHCP pour diagnostiquer un poste qui n'obtient pas d'adresse."},
      "fichier": ""
    },
    {
      "id": "opnsense",
      "titre": "Installer et configurer le pare-feu OPNsense",
      "date": "",
      "niveau": "Intermédiaire",
      "objectif": "Installer OPNsense en machine virtuelle, affecter ses cartes réseau (WAN, LAN, DMZ, PUB) et écrire les règles qui isolent le réseau public du LAN et de la DMZ.",
      "prerequis": [
        "L'ISO d'OPNsense",
        "Une VM avec une carte réseau par zone"
      ],
      "environnement": "OPNsense en VM, zones WAN, LAN, DMZ et PUB",
      "etapes": [
        {
          "titre": "Installer OPNsense",
          "contenu": "Démarrer sur l'ISO, se connecter avec le compte installer, puis choisir Install (ZFS) > Stripe – No Redundancy > disque da0 > Yes. Définir un mot de passe root robuste et terminer l'installation. Éteindre, retirer l'ISO et redémarrer.",
          "commande": ""
        },
        {
          "titre": "Affecter les cartes réseau",
          "contenu": "Noter la fin de l'adresse MAC de chaque carte dans les paramètres de la VM, avec sa zone (WAN, LAN, PUB…). Dans la console : 1) Assign interfaces, répondre No aux deux questions, désigner la carte WAN, puis le LAN et les autres.",
          "commande": ""
        },
        {
          "titre": "Donner une adresse à chaque carte",
          "contenu": "Dans la console : 2) Set interfaces, refuser le DHCP, saisir l'adresse de la carte en /24. Pour le WAN, indiquer aussi la passerelle (adresse du routeur).",
          "commande": ""
        },
        {
          "titre": "Mettre à jour",
          "contenu": "Dans la console : 12) Update. Ou dans l'interface web : System > Firmware > Status > Check for updates.",
          "commande": ""
        },
        {
          "titre": "Renommer les cartes",
          "contenu": "Dans Interfaces, renommer chaque carte avec une description claire : DMZ, Public…",
          "commande": ""
        },
        {
          "titre": "Régler le DNS",
          "contenu": "Dans System > Settings > General, remplacer l'adresse du routeur dans DNS Servers par 8.8.8.8, puis 1.1.1.1. Enregistrer. Dans Services > Unbound DNS > General, régler Enable selon le besoin, puis Apply.",
          "commande": ""
        },
        {
          "titre": "Règle du LAN",
          "contenu": "Dans Firewall > Rules > LAN : Action pass, Direction in, Protocol any, Source LAN network, Destination any. Description : « LAN – Accès total ».",
          "commande": ""
        },
        {
          "titre": "Règles du réseau public",
          "contenu": "Dans Firewall > Rules > PUB, créer trois règles IPv4 en entrée, dans cet ordre : 1. Block, source PUB network vers LAN network. 2. Block, source PUB network vers DMZ network. 3. Pass, source PUB network vers any (accès à Internet). L'ordre compte : les blocages passent avant l'autorisation.",
          "commande": ""
        },
        {
          "titre": "Règles de la DMZ",
          "contenu": "Faire l'équivalent pour la DMZ. Ports utiles : 443 (HTTPS), 80 (HTTP), 53 (DNS), 22 (SSH).",
          "commande": ""
        }
      ],
      "verification": "Depuis un poste du réseau public, Internet répond mais le LAN et la DMZ restent injoignables. Depuis le LAN, tout est accessible.",
      "competences": [
        "B1.5"
      ],
      "preuves": {"B1.5": "Installer le pare-feu et filtrer les flux entre les zones du réseau."},
      "fichier": ""
    }
  ],

  /* ---------- Veille technologique ---------- */
  veille: {
    "titre": "Veille technologique : cybersécurité et hameçonnage (phishing)",
    "sujet": "Cybersécurité : le hameçonnage (phishing), première menace en France",
    "simple": "Le hameçonnage, c'est un faux message (e-mail, SMS, WhatsApp) qui se fait passer pour une banque, un opérateur ou un proche, pour vous faire cliquer sur un lien et donner vos mots de passe ou votre carte bancaire. C'est l'attaque la plus simple et la plus répandue : en 2025, c'est la menace numéro 1 en France, avec 108 000 demandes d'aide sur Cybermalveillance.gouv.fr, 70 % de plus qu'en 2024. Pour s'en protéger : ne jamais cliquer dans la précipitation, vérifier l'expéditeur, activer la double authentification et ne jamais donner un code reçu par SMS.",
    "pourquoi": [
      "Le sujet est simple à comprendre : tout le monde a déjà reçu un faux SMS de livraison ou un faux e-mail de sa banque.",
      "C'est la première porte d'entrée des pirates dans une entreprise : un seul clic d'un salarié peut suffire.",
      "Il touche directement un technicien SISR : filtrage des e-mails, double authentification, sensibilisation des utilisateurs et réaction en cas d'incident."
    ],
    "outils": [
      {
        "nom": "Google Alertes",
        "usage": "Un e-mail dès qu'un article parle de « hameçonnage », « phishing » ou « fuite de données »."
      },
      {
        "nom": "Cybermalveillance.gouv.fr",
        "usage": "Le site officiel d'aide aux victimes : alertes sur les arnaques du moment, conseils et rapport annuel avec les chiffres."
      },
      {
        "nom": "Flux RSS (Feedly)",
        "usage": "Les alertes du CERT-FR, IT-Connect, Le Monde Informatique et UnderNews regroupés au même endroit."
      },
      {
        "nom": "Intelligence artificielle",
        "usage": "Pour résumer un rapport long ou expliquer un terme technique. Je vérifie toujours ensuite dans la source d'origine."
      }
    ],
    "competences": [
      "B1.6"
    ],
    "preuves": {
      "B1.6": "Mise en place d'outils et d'une méthode de veille sur le hameçonnage, avec une frise chronologique des articles sur deux ans et une synthèse."
    },
    "methode": [
      {
        "titre": "Collecter",
        "texte": "Environ 15 minutes chaque jour pour lire mes alertes et mes flux RSS."
      },
      {
        "titre": "Trier",
        "texte": "Je garde un article seulement s'il apporte un fait nouveau : un chiffre, une nouvelle arnaque, une fuite de données. Les doublons partent tout de suite."
      },
      {
        "titre": "Vérifier",
        "texte": "Je privilégie les sources officielles (Cybermalveillance.gouv.fr, ANSSI). Pour un chiffre trouvé dans la presse, je remonte au rapport d'origine."
      },
      {
        "titre": "Synthétiser",
        "texte": "J'ajoute chaque article retenu à la frise chronologique avec un résumé de deux lignes, puis je mets à jour la synthèse."
      }
    ],
    "decouvertes": [
      {
        "iso": "2024-12-17",
        "date": "17 décembre 2024",
        "titre": "Lancement du 17Cyber pour aider les victimes",
        "source": "Cybermalveillance.gouv.fr : communiqué de presse",
        "url": "https://www.cybermalveillance.gouv.fr/medias/2024/12/20241216_CP17Cyber.pdf",
        "resume": "Le ministère de l'Intérieur et Cybermalveillance.gouv.fr lancent le 17Cyber, l'équivalent numérique du 17. Ce service gratuit, ouvert 24 h/24, aide les particuliers, les entreprises et les collectivités victimes d'une arnaque ou d'une attaque en ligne."
      },
      {
        "iso": "2025-03-27",
        "date": "27 mars 2025",
        "titre": "En 2024, le hameçonnage reste la menace principale",
        "source": "Cybermalveillance.gouv.fr : rapport d'activité 2024",
        "url": "https://www.cybermalveillance.gouv.fr/medias/2025/03/CP_RA_VF.pdf",
        "resume": "Le rapport annuel classe le hameçonnage comme la menace la plus fréquente, tous publics confondus, avec 64 000 demandes d'assistance. Au total, la plateforme a reçu plus de 420 000 demandes d'aide en 2024."
      },
      {
        "iso": "2025-08-07",
        "date": "7 août 2025",
        "titre": "Fuite de données chez Bouygues Telecom : 6,4 millions d'abonnés",
        "source": "Tom's Guide",
        "url": "https://www.tomsguide.fr/fuite-massive-de-donnees-chez-bouygues-telecom-64-millions-dabonnes-concernes/",
        "resume": "Des pirates ont volé les noms, adresses, dates de naissance et IBAN de 6,4 millions de clients. Ces données servent ensuite à écrire de faux messages très crédibles, au nom de l'opérateur ou d'une banque : c'est le lien entre fuite de données et hameçonnage."
      },
      {
        "iso": "2026-03-27",
        "date": "27 mars 2026",
        "titre": "Le hameçonnage bondit de 70 % en 2025",
        "source": "IT for Business",
        "url": "https://www.itforbusiness.fr/cybermalveillance-gouv-fr-plus-de-504-000-demandes-dassistance-en-2025-101931",
        "resume": "Selon le rapport 2025 de Cybermalveillance.gouv.fr, le hameçonnage reste la menace numéro 1 avec 108 000 demandes d'assistance, soit 70 % de plus qu'en 2024. Le piratage de comptes, souvent sa conséquence, devient la première menace pour les professionnels."
      },
      {
        "iso": "2026-10-27",
        "date": "27 octobre 2026",
        "titre": "Faux votes pour des concours sur WhatsApp",
        "source": "Cybermalveillance.gouv.fr",
        "url": "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/vigilance-faux-vote-whatsapp",
        "resume": "Un message qui semble venir d'un proche demande de voter pour un concours. Le lien mène à une fausse page qui réclame le numéro de téléphone et un code : le pirate ajoute alors son propre appareil au compte WhatsApp de la victime. Règle d'or : ne jamais donner un code, même à un proche."
      },
      {
        "iso": "2026-11-09",
        "date": "9 novembre 2026",
        "titre": "Black Friday : 7 conseils contre les cyber-arnaques",
        "source": "Cybermalveillance.gouv.fr",
        "url": "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/7-conseils-pour-eviter-les-cyberescroqueries",
        "resume": "Les périodes de promotions attirent les faux sites marchands, les faux transporteurs et le hameçonnage. Les conseils : se méfier des offres trop belles, ne pas se précipiter, vérifier le site du vendeur et utiliser un mot de passe unique et solide."
      },
      {
        "iso": "2026-11-12",
        "date": "12 novembre 2026",
        "titre": "Le hameçonnage progresse trois fois plus vite en Europe",
        "source": "UnderNews (étude Proofpoint)",
        "url": "https://www.undernews.fr/reseau-securite/phishing-hoax/les-menaces-par-hameconnage-progressent-trois-fois-plus-vite-en-europe-que-dans-le-reste-du-monde.html",
        "resume": "En un an, les tentatives de hameçonnage détectées en Europe ont été multipliées par 4,5, contre 1,5 dans le monde. Les Européens cliquent aussi davantage : 8,3 clics pour 100 messages piégés reçus, contre 2 dans le monde."
      }
    ],
    "synthese": "En deux ans, le hameçonnage n'a pas cessé d'augmenter et reste la première cybermenace en France. Les fuites de données, comme celle de Bouygues Telecom, le rendent plus crédible, et les arnaques changent de forme (SMS, WhatsApp, faux sites). Pour une entreprise, la protection repose sur trois choses simples : la technique (filtrage des e-mails et double authentification), la sensibilisation des utilisateurs (apprendre à reconnaître un faux message), et un réflexe en cas de problème (prévenir le service informatique et utiliser le 17Cyber)."
  }

};
