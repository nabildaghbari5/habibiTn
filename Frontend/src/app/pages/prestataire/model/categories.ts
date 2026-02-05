import { Category } from "./category";

export const CATEGORIES: Category[] = [
  {
    id: 'photographe',
    label: 'Photographe',
    services: [
      'Photos',
      'Vidéos',
      'Teaser',
      'Reels',
      'Album',
      'Photobook',
      'Drone',
      'Girafe',
      'Album digital',
      'Accompagnement',
      'Shooting',
      'Avant le mariage'],
    questions: [
      {
        id: 'contactLeadTime',
        label: 'Combien de temps à l’avance dois-je vous contacter ?',
        type: 'text'
      },
      {
        id: 'multipleWeddingsPerDay',
        label: "Couvrez-vous plus d'un mariage par jour ?",
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: 'Pouvez-vous vous déplacer ?',
        type: 'text'
      },
      {
        id: 'travelFees',
        label: 'Facturez-vous les déplacements ?',
        type: 'text'
      },
      {
        id: 'deliveryTime',
        label: 'Quel est le temps approximatif de livraison du reportage final ?',
        type: 'text'
      },
      {
        id: 'acceptExtraHours',
        label: 'Si besoin est, accepteriez-vous de faire des heures supplémentaires ?',
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]

  },
  {
    id: 'musique',
    label: 'Musique',
    services: [
      'Band',
      'Troupe',
      'Artiste',
      'DJ',
      'Soulameya',
      'Dakhla',
      'Mezwed',
      'Dabka',
      'Orchestre',
      'Troupe féminine',
      'Organiste',
      'Saxophoniste',
      'Violoniste',
      'Solo',
      'Duo',
      'Hadhra',
      'Musique orientale',
      'Jazz',
      'Rock',
      'Disco',
      'Classique',
      'Tounsi'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'multipleWeddingsPerDay',
        label: "Couvrez-vous plus d'un mariage par jour ?",
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: 'Pouvez-vous vous déplacer ?',
        type: 'text'
      },
      {
        id: 'travelFees',
        label: 'Facturez-vous les déplacements ?',
        type: 'text'
      },
      {
        id: 'outdoorEvents',
        label: 'Acceptez-vous de travailler en plein air ?',
        type: 'yesno'
      },
      {
        id: 'extraHours',
        label: 'Si besoin est, accepteriez-vous de faire des heures supplémentaires ?',
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'voiture',
    label: 'Voiture',
    services: [
      'Voiture haut de gamme',
      'Limousine',
      'Voiture de collection',
      'Calèche',
      'Voiture sportive'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'withDriver',
        label: "La location inclut-elle les services d'un chauffeur ?",
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: 'Acceptez-vous les déplacements ?',
        type: 'yesno'
      },
      {
        id: 'minimumRentalDuration',
        label: 'Y a-t-il une durée minimum de location ?',
        type: 'yesno'
      },
      {
        id: 'maximumRentalDuration',
        label: 'Y a-t-il une durée maximum de location ?',
        type: 'yesno'
      },
      {
        id: 'pricingMethod',
        label: 'Facturez-vous par heure ou par événement ?',
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'traiteur',
    label: 'Traiteur',
    services: [
      'Végétariens',
      'Sans gluten',
      'Diabétique',
      'Hypertension',
      'Biologique',
      'Vegan',
      'Boisson',
      'Dessert',
      'Serveurs',
      'Service',
      'Location de vaisselle et d\'ustensiles',
      'Buffet',
      'Tunisien',
      'Orientale',
      'Méditerranéen',
      'International'
    ],
    questions: [
      {
        id: 'onSiteCooking',
        label: 'Pouvez-vous cuisiner sur place ?',
        type: 'yesno'
      },
      {
        id: 'customMenus',
        label: 'Proposez-vous des menus personnalisés ?',
        type: 'yesno'
      },
      {
        id: 'multipleEventsPerDay',
        label: 'Célébrez-vous plus d\'un événement par jour ?',
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'fleurs_deco',
    label: 'Fleurs & Deco',
    services: [
      'Bouquet',
      'Décoration pour la cérémonie',
      'Organisation',
      'Décoration de voiture',
      'Broches',
      'Centres de tables',
      'Accessoires'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'hasShowroom',
        label: 'Disposez-vous d\'un Showroom ?',
        type: 'yesno'
      },
      {
        id: 'customBridalBouquet',
        label: 'Réalisez-vous des bouquets de mariée personnalisés ?',
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: 'Pouvez-vous vous déplacer ?',
        type: 'yesno'
      },
      {
        id: 'decorAssistance',
        label: 'Disposez-vous d\'un service d\'aide à la décoration ?',
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'notaire',
    label: 'Notaire',
    services: [
      'Costume',
      'Traditionnel',
      'Cabinet',
      'Assistant notarial'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'canTravel',
        label: 'Pouvez-vous vous déplacer ?',
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'invitation',
    label: 'Invitation',
    services: [
      "Services d'impression",
      "Cartes de remerciements",
      "Designs personnalisés",
      "Pancartes",
      "Save the date",
      "Accessoires de mariage"
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'customInvitations',
        label: "Pouvez-vous faire des invitations personnalisées ?",
        type: 'yesno'
      },
      {
        id: 'minimumOrder',
        label: "Existe-t-il une commande minimum ?",
        type: 'yesno'
      },
      {
        id: 'deliveryTime',
        label: "Quels sont les délais de livraison ?",
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'sale',
    label: 'Salé',
    services: [
      'Bouchées chaudes',
      'Mini feuilletés',
      'Brochettes',
      'Bouchées froides',
      'Apéritives',
      'Petits fours salés',
      'Bouchées gourmandes'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'customMenus',
        label: "Proposez-vous des menus personnalisés ?",
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: "Pouvez-vous vous déplacer ?",
        type: 'yesno'
      },
      {
        id: 'deliveryTime',
        label: "Quels sont les délais de livraison ?",
        type: 'text'
      },
      {
        id: 'minimumOrder',
        label: "Existe-t-il une commande minimum ?",
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'sucre',
    label: 'Sucré',
    services: [
      'Gâteaux',
      'Cupcakes',
      'Macarons',
      'Pâtisseries orientales',
      'Chocolats',
      'Desserts individuels',
      'Buffets sucrés'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'customDesserts',
        label: "Proposez-vous des desserts personnalisés ?",
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: "Pouvez-vous vous déplacer ?",
        type: 'yesno'
      },
      {
        id: 'deliveryTime',
        label: "Quels sont les délais de livraison ?",
        type: 'text'
      },
      {
        id: 'minimumOrder',
        label: "Existe-t-il une commande minimum ?",
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  }
  , {
    id: 'jus',
    label: 'Jus',
    services: [
      'Jus frais',
      'Cocktails',
      'Smoothies',
      'Boissons exotiques'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'customMenus',
        label: "Proposez-vous des menus personnalisés ?",
        type: 'yesno'
      },
      {
        id: 'canTravel',
        label: "Pouvez-vous vous déplacer ?",
        type: 'yesno'
      },
      {
        id: 'deliveryTime',
        label: "Quels sont les délais de livraison ?",
        type: 'text'
      },
      {
        id: 'minimumOrder',
        label: "Existe-t-il une commande minimum ?",
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'wedding_cake',
    label: 'Wedding Cake',
    services: [
      'Wedding cake à étages',
      'Pièce montée',
      'Buffet de pâtisseries',
      'Gâteau personnalisé'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'homeDelivery',
        label: "Livrez-vous à domicile ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'robes',
    label: 'Robes',
    services: [
      'Vente de robe de mariée',
      'Création de robes de mariée',
      'Location de robe de mariée',
      'Vente d\'accessoires',
      'Vente robes demoiselles d\'honneur',
      'Location robes demoiselles d\'honneur'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'hasOutlet',
        label: "Avez-vous une section outlet ?",
        type: 'yesno'
      },
      {
        id: 'appointmentRequired',
        label: "Dois-je prendre rendez-vous ?",
        type: 'yesno'
      },
      {
        id: 'canCreateDesigns',
        label: "Pourriez-vous proposer des créations ?",
        type: 'yesno'
      },
      {
        id: 'offersAccessories',
        label: "Proposez-vous des accessoires ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'bijoux',
    label: 'Bijoux',
    services: [
      'Bague de fiançailles',
      'Alliances',
      'Montres',
      'Pack (Siégha)'
    ],
    questions: [
      {
        id: 'customJewelry',
        label: "Est-ce possible de commander un bijou sur-mesure ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'lingerie',
    label: 'Lingerie',
    services: [
      'Ensemble',
      'Nuisette',
      'Bas et collants'
    ],
    questions: [
      {
        id: 'hasOutlet',
        label: "Avez-vous une section outlet ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'coiffure_maquillage',
    label: 'Coiffure & Maquillage',
    services: [
      'Voilée',
      'Maquillage',
      'Coiffure'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'workAtHome',
        label: "Travaillez-vous à domicile ?",
        type: 'yesno'
      },
      {
        id: 'maxMakeupPerWedding',
        label: "Combien de personnes pouvez-vous maquiller pour un même mariage ?",
        type: 'text'
      },
      {
        id: 'maxHairPerWedding',
        label: "Combien de personnes pouvez-vous coiffer pour un même mariage ?",
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'soins_esthetique',
    label: 'Soins & Esthétique',
    services: [
      'Manucure, épilation',
      'Traitements et soins de beauté',
      'Hammam, Massage & Spa'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'workAtHome',
        label: "Travaillez-vous à domicile ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'costume',
    label: 'Costume',
    services: [
      'Vente Costumes',
      'Location Costumes',
      'Accessoires',
      'Traditionnel'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'hasOutlet',
        label: "Avez-vous une section outlet ?",
        type: 'yesno'
      },
      {
        id: 'appointmentRequired',
        label: "Dois-je prendre rendez-vous ?",
        type: 'yesno'
      },
      {
        id: 'canCreateDesigns',
        label: "Pourriez-vous proposer des créations ?",
        type: 'yesno'
      },
      {
        id: 'offersAccessories',
        label: "Proposez-vous des accessoires ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'soins_esthetique',
    label: 'Soins & Esthétique',
    services: [
      'Traitements et soins de beauté',
      'Hammam, Massage & Spa'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'workAtHome',
        label: "Travaillez-vous à domicile ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'coiffure',
    label: 'Coiffure',
    services: [
      'Coiffure',
      'Produits',
      'Soins'
    ],
    questions: [
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'workAtHome',
        label: "Travaillez-vous à domicile ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'lune_de_miel',
    label: 'Lune de miel',
    services: [
      'Europe',
      'Asie',
      'Amérique Latine',
      'Moyen-Orient',
      'Afrique',
      'Etats-Unis'
    ],
    questions: [
      {
        id: 'customHoneymoon',
        label: "Organisez-vous les lunes de miel sur-mesure ?",
        type: 'yesno'
      },
      {
        id: 'contactLeadTime',
        label: "Combien de temps à l'avance dois-je vous contacter ?",
        type: 'text'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
  {
    id: 'zhez',
    label: 'Zhez',
    services: [
      'Service principal (à préciser)' // comme il n'y a qu'un champ texte
    ],
    questions: [
      {
        id: 'customService',
        label: "Quels services proposez-vous ?",
        type: 'text'
      },
      {
        id: 'homeDelivery',
        label: "Pourriez-vous livrer à domicile ?",
        type: 'yesno'
      },
      {
        id: 'hasShowroom',
        label: "Avez-vous un showroom ?",
        type: 'yesno'
      },
      {
        id: 'paymentMethod',
        label: "Comment s'effectue le paiement ?",
        type: 'text'
      }
    ]
  },
{
  id: 'meubles',
  label: 'Meubles',
  services: [
    'Salon (canapés, fauteuils, tables basses)',
    'Salle à manger (table, chaises, buffet)',
    'Chambre à coucher (lit, armoire, commode)',
    'Meubles de rangement (étagères, bibliothèques)',
    'Décoration intérieure (miroirs, tapis, luminaires)',
    'Meubles d’extérieur (salon de jardin, pergola)'
  ],
  questions: [
    {
      id: 'homeDelivery',
      label: "Pourriez-vous livrer à domicile ?",
      type: 'yesno'
    },
    {
      id: 'hasShowroom',
      label: "Avez-vous un showroom ?",
      type: 'yesno'
    },
    {
      id: 'paymentMethod',
      label: "Comment s'effectue le paiement ?",
      type: 'text'
    }
  ]
},
{
  id: 'lieux_mariage',
  label: 'Lieux de mariage',
  services: [
    'Parking',
    'Tapis Rouge',
    'Climatisation',
    'Chauffage',
    'Terrasse',
    'Jardin',
    'Piste de danse',
    'Piscine',
    'Tente',
    'Cuisine',
    'Nourriture',
    'Décoration',
    'Table Notaire',
    'Vidéo Projecteur',
    'Wifi',
    'Caméras de surveillance',
    'Banquet',
    'Écran',
    'Musique',
    'Photographe',
    'Autres (Salle de réception, traiteur)'
  ],
  questions: [
    {
      id: 'multipleEvents',
      label: "Célébrez-vous plus d'un événement par jour ?",
      type: 'yesno'
    },
    {
      id: 'privateKitchen',
      label: "Disposez-vous d'un service traiteur ou d'une cuisine privée ?",
      type: 'yesno'
    },
    {
      id: 'weddingCake',
      label: "Proposez-vous des gâteaux de mariage ?",
      type: 'yesno'
    },
    {
      id: 'bringOwnCake',
      label: "Puis-je apporter mon propre gâteau de mariage ? Facturez-vous une majoration ?",
      type: 'text'
    },
    {
      id: 'timeLimit',
      label: "Y'a t-il une limite horaire à respecter pour l'événement ?",
      type: 'text'
    },
    {
      id: 'paymentMethod',
      label: "Comment s'effectue le paiement ?",
      type: 'text'
    }
  ]
}


















];
