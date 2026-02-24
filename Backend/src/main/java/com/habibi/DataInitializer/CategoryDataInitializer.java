package com.habibi.DataInitializer;


import com.habibi.model.prestataire.questionFreq.Category;
import com.habibi.model.prestataire.questionFreq.CategoryService;
import com.habibi.model.prestataire.questionFreq.QuestionDefinition;
import com.habibi.model.prestataire.questionFreq.QuestionType;
import com.habibi.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * Initialise le référentiel des catégories, services et questions au démarrage.
 *
 * - S'exécute UNE SEULE FOIS : le garde "count() > 0" empêche tout rechargement.
 * - Traduit fidèlement le fichier categories.ts Angular en entités JPA.
 * - DOUBLON corrigé : 'soins_esthetique' apparaissait deux fois dans le fichier
 *   source avec des services légèrement différents → fusionné en une seule entrée.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CategoryDataInitializer implements ApplicationRunner {

    private final CategoryRepository categoryRepository;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (categoryRepository.count() > 0) {
            log.info("Référentiel catégories déjà initialisé — initialisation ignorée.");
            return;
        }

        log.info("Initialisation du référentiel des catégories...");
        List<Category> categories = buildAllCategories();
        categoryRepository.saveAll(categories);
        log.info("✅ {} catégories chargées avec succès.", categories.size());
    }

    // =========================================================================
    // Construction de toutes les catégories
    // =========================================================================

    private List<Category> buildAllCategories() {
        List<Category> all = new ArrayList<>();

        // 1. Photographe
        all.add(build("photographe", "Photographe",
                List.of("Photos", "Vidéos", "Teaser", "Reels", "Album", "Photobook",
                        "Drone", "Girafe", "Album digital", "Accompagnement",
                        "Shooting", "Avant le mariage"),
                List.of(
                        q("contactLeadTime",       "Combien de temps à l'avance dois-je vous contacter ?",              QuestionType.TEXT,  0),
                        q("multipleWeddingsPerDay","Couvrez-vous plus d'un mariage par jour ?",                         QuestionType.YESNO, 1),
                        q("canTravel",             "Pouvez-vous vous déplacer ?",                                       QuestionType.TEXT,  2),
                        q("travelFees",            "Facturez-vous les déplacements ?",                                  QuestionType.TEXT,  3),
                        q("deliveryTime",          "Quel est le temps approximatif de livraison du reportage final ?",  QuestionType.TEXT,  4),
                        q("acceptExtraHours",      "Si besoin est, accepteriez-vous de faire des heures supplémentaires ?", QuestionType.YESNO, 5),
                        q("paymentMethod",         "Comment s'effectue le paiement ?",                                 QuestionType.TEXT,  6)
                )
        ));

        // 2. Musique
        all.add(build("musique", "Musique",
                List.of("Band", "Troupe", "Artiste", "DJ", "Soulameya", "Dakhla",
                        "Mezwed", "Dabka", "Orchestre", "Troupe féminine", "Organiste",
                        "Saxophoniste", "Violoniste", "Solo", "Duo", "Hadhra",
                        "Musique orientale", "Jazz", "Rock", "Disco", "Classique", "Tounsi"),
                List.of(
                        q("contactLeadTime",       "Combien de temps à l'avance dois-je vous contacter ?",                  QuestionType.TEXT,  0),
                        q("multipleWeddingsPerDay","Couvrez-vous plus d'un mariage par jour ?",                             QuestionType.YESNO, 1),
                        q("canTravel",             "Pouvez-vous vous déplacer ?",                                           QuestionType.TEXT,  2),
                        q("travelFees",            "Facturez-vous les déplacements ?",                                      QuestionType.TEXT,  3),
                        q("outdoorEvents",         "Acceptez-vous de travailler en plein air ?",                            QuestionType.YESNO, 4),
                        q("extraHours",            "Si besoin est, accepteriez-vous de faire des heures supplémentaires ?", QuestionType.YESNO, 5),
                        q("paymentMethod",         "Comment s'effectue le paiement ?",                                     QuestionType.TEXT,  6)
                )
        ));

        // 3. Voiture
        all.add(build("voiture", "Voiture",
                List.of("Voiture haut de gamme", "Limousine", "Voiture de collection",
                        "Calèche", "Voiture sportive"),
                List.of(
                        q("contactLeadTime",       "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("withDriver",            "La location inclut-elle les services d'un chauffeur ?", QuestionType.YESNO, 1),
                        q("canTravel",             "Acceptez-vous les déplacements ?",                      QuestionType.YESNO, 2),
                        q("minimumRentalDuration", "Y a-t-il une durée minimum de location ?",             QuestionType.YESNO, 3),
                        q("maximumRentalDuration", "Y a-t-il une durée maximum de location ?",             QuestionType.YESNO, 4),
                        q("pricingMethod",         "Facturez-vous par heure ou par événement ?",            QuestionType.TEXT,  5),
                        q("paymentMethod",         "Comment s'effectue le paiement ?",                      QuestionType.TEXT,  6)
                )
        ));

        // 4. Traiteur
        all.add(build("traiteur", "Traiteur",
                List.of("Végétariens", "Sans gluten", "Diabétique", "Hypertension",
                        "Biologique", "Vegan", "Boisson", "Dessert", "Serveurs", "Service",
                        "Location de vaisselle et d'ustensiles", "Buffet",
                        "Tunisien", "Orientale", "Méditerranéen", "International"),
                List.of(
                        q("onSiteCooking",      "Pouvez-vous cuisiner sur place ?",           QuestionType.YESNO, 0),
                        q("customMenus",        "Proposez-vous des menus personnalisés ?",     QuestionType.YESNO, 1),
                        q("multipleEventsPerDay","Célébrez-vous plus d'un événement par jour ?", QuestionType.YESNO, 2),
                        q("paymentMethod",      "Comment s'effectue le paiement ?",            QuestionType.TEXT,  3)
                )
        ));

        // 5. Fleurs & Déco
        all.add(build("fleurs_deco", "Fleurs & Deco",
                List.of("Bouquet", "Décoration pour la cérémonie", "Organisation",
                        "Décoration de voiture", "Broches", "Centres de tables", "Accessoires"),
                List.of(
                        q("contactLeadTime",      "Combien de temps à l'avance dois-je vous contacter ?",  QuestionType.TEXT,  0),
                        q("hasShowroom",          "Disposez-vous d'un Showroom ?",                          QuestionType.YESNO, 1),
                        q("customBridalBouquet",  "Réalisez-vous des bouquets de mariée personnalisés ?",   QuestionType.YESNO, 2),
                        q("canTravel",            "Pouvez-vous vous déplacer ?",                            QuestionType.YESNO, 3),
                        q("decorAssistance",      "Disposez-vous d'un service d'aide à la décoration ?",    QuestionType.YESNO, 4),
                        q("paymentMethod",        "Comment s'effectue le paiement ?",                       QuestionType.TEXT,  5)
                )
        ));

        // 6. Notaire
        all.add(build("notaire", "Notaire",
                List.of("Costume", "Traditionnel", "Cabinet", "Assistant notarial"),
                List.of(
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("canTravel",       "Pouvez-vous vous déplacer ?",                          QuestionType.YESNO, 1),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  2)
                )
        ));

        // 7. Invitation
        all.add(build("invitation", "Invitation",
                List.of("Services d'impression", "Cartes de remerciements",
                        "Designs personnalisés", "Pancartes", "Save the date",
                        "Accessoires de mariage"),
                List.of(
                        q("contactLeadTime",   "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("customInvitations", "Pouvez-vous faire des invitations personnalisées ?",    QuestionType.YESNO, 1),
                        q("minimumOrder",      "Existe-t-il une commande minimum ?",                   QuestionType.YESNO, 2),
                        q("deliveryTime",      "Quels sont les délais de livraison ?",                 QuestionType.TEXT,  3),
                        q("paymentMethod",     "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  4)
                )
        ));

        // 8. Salé
        all.add(build("sale", "Salé",
                List.of("Bouchées chaudes", "Mini feuilletés", "Brochettes",
                        "Bouchées froides", "Apéritives", "Petits fours salés",
                        "Bouchées gourmandes"),
                List.of(
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("customMenus",     "Proposez-vous des menus personnalisés ?",               QuestionType.YESNO, 1),
                        q("canTravel",       "Pouvez-vous vous déplacer ?",                          QuestionType.YESNO, 2),
                        q("deliveryTime",    "Quels sont les délais de livraison ?",                 QuestionType.TEXT,  3),
                        q("minimumOrder",    "Existe-t-il une commande minimum ?",                   QuestionType.TEXT,  4),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  5)
                )
        ));

        // 9. Sucré
        all.add(build("sucre", "Sucré",
                List.of("Gâteaux", "Cupcakes", "Macarons", "Pâtisseries orientales",
                        "Chocolats", "Desserts individuels", "Buffets sucrés"),
                List.of(
                        q("contactLeadTime",  "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("customDesserts",   "Proposez-vous des desserts personnalisés ?",            QuestionType.YESNO, 1),
                        q("canTravel",        "Pouvez-vous vous déplacer ?",                          QuestionType.YESNO, 2),
                        q("deliveryTime",     "Quels sont les délais de livraison ?",                 QuestionType.TEXT,  3),
                        q("minimumOrder",     "Existe-t-il une commande minimum ?",                   QuestionType.TEXT,  4),
                        q("paymentMethod",    "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  5)
                )
        ));

        // 10. Jus
        all.add(build("jus", "Jus",
                List.of("Jus frais", "Cocktails", "Smoothies", "Boissons exotiques"),
                List.of(
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("customMenus",     "Proposez-vous des menus personnalisés ?",               QuestionType.YESNO, 1),
                        q("canTravel",       "Pouvez-vous vous déplacer ?",                          QuestionType.YESNO, 2),
                        q("deliveryTime",    "Quels sont les délais de livraison ?",                 QuestionType.TEXT,  3),
                        q("minimumOrder",    "Existe-t-il une commande minimum ?",                   QuestionType.TEXT,  4),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  5)
                )
        ));

        // 11. Wedding Cake
        all.add(build("wedding_cake", "Wedding Cake",
                List.of("Wedding cake à étages", "Pièce montée",
                        "Buffet de pâtisseries", "Gâteau personnalisé"),
                List.of(
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("homeDelivery",    "Livrez-vous à domicile ?",                             QuestionType.YESNO, 1),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  2)
                )
        ));

        // 12. Robes
        all.add(build("robes", "Robes",
                List.of("Vente de robe de mariée", "Création de robes de mariée",
                        "Location de robe de mariée", "Vente d'accessoires",
                        "Vente robes demoiselles d'honneur",
                        "Location robes demoiselles d'honneur"),
                List.of(
                        q("contactLeadTime",   "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("hasOutlet",         "Avez-vous une section outlet ?",                        QuestionType.YESNO, 1),
                        q("appointmentRequired","Dois-je prendre rendez-vous ?",                        QuestionType.YESNO, 2),
                        q("canCreateDesigns",  "Pourriez-vous proposer des créations ?",                QuestionType.YESNO, 3),
                        q("offersAccessories", "Proposez-vous des accessoires ?",                       QuestionType.YESNO, 4),
                        q("paymentMethod",     "Comment s'effectue le paiement ?",                      QuestionType.TEXT,  5)
                )
        ));

        // 13. Bijoux
        all.add(build("bijoux", "Bijoux",
                List.of("Bague de fiançailles", "Alliances", "Montres",
                        "Parure complète", "Pack (Siégha)"),
                List.of(
                        q("customJewelry", "Est-ce possible de commander un bijou sur-mesure ?", QuestionType.YESNO, 0),
                        q("paymentMethod", "Comment s'effectue le paiement ?",                   QuestionType.TEXT,  1)
                )
        ));

        // 14. Lingerie
        all.add(build("lingerie", "Lingerie",
                List.of("Ensemble", "Nuisette", "Bas et collants"),
                List.of(
                        q("hasOutlet",   "Avez-vous une section outlet ?",      QuestionType.YESNO, 0),
                        q("paymentMethod","Comment s'effectue le paiement ?",   QuestionType.TEXT,  1)
                )
        ));

        // 15. Coiffure & Maquillage
        all.add(build("coiffure_maquillage", "Coiffure & Maquillage",
                List.of("Voilée", "Maquillage", "Coiffure"),
                List.of(
                        q("contactLeadTime",     "Combien de temps à l'avance dois-je vous contacter ?",       QuestionType.TEXT,  0),
                        q("workAtHome",          "Travaillez-vous à domicile ?",                               QuestionType.YESNO, 1),
                        q("maxMakeupPerWedding", "Combien de personnes pouvez-vous maquiller pour un même mariage ?", QuestionType.TEXT, 2),
                        q("maxHairPerWedding",   "Combien de personnes pouvez-vous coiffer pour un même mariage ?",   QuestionType.TEXT, 3),
                        q("paymentMethod",       "Comment s'effectue le paiement ?",                           QuestionType.TEXT,  4)
                )
        ));

        // 16. Soins & Esthétique
        // ⚠️ DOUBLON dans categories.ts (lignes 610 et 678) → fusionné ici
        // La liste de services retenue est la plus complète (ligne 610)
        all.add(build("soins_esthetique", "Soins & Esthétique",
                List.of("Manucure, épilation",
                        "Traitements et soins de beauté",
                        "Hammam, Massage & Spa"),
                List.of(
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("workAtHome",      "Travaillez-vous à domicile ?",                         QuestionType.YESNO, 1),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  2)
                )
        ));

        // 17. Coiffure
        all.add(build("coiffure", "Coiffure",
                List.of("Coiffure", "Produits", "Soins"),
                List.of(
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("workAtHome",      "Travaillez-vous à domicile ?",                         QuestionType.YESNO, 1),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                     QuestionType.TEXT,  2)
                )
        ));

        // 18. Costume
        all.add(build("costume", "Costume",
                List.of("Vente Costumes", "Location Costumes", "Accessoires", "Traditionnel"),
                List.of(
                        q("contactLeadTime",    "Combien de temps à l'avance dois-je vous contacter ?", QuestionType.TEXT,  0),
                        q("hasOutlet",          "Avez-vous une section outlet ?",                        QuestionType.YESNO, 1),
                        q("appointmentRequired","Dois-je prendre rendez-vous ?",                         QuestionType.YESNO, 2),
                        q("canCreateDesigns",   "Pourriez-vous proposer des créations ?",                QuestionType.YESNO, 3),
                        q("offersAccessories",  "Proposez-vous des accessoires ?",                       QuestionType.YESNO, 4),
                        q("paymentMethod",      "Comment s'effectue le paiement ?",                      QuestionType.TEXT,  5)
                )
        ));

        // 19. Lune de miel
        all.add(build("lune_de_miel", "Lune de miel",
                List.of("Europe", "Asie", "Amérique Latine",
                        "Moyen-Orient", "Afrique", "Etats-Unis"),
                List.of(
                        q("customHoneymoon", "Organisez-vous les lunes de miel sur-mesure ?",            QuestionType.YESNO, 0),
                        q("contactLeadTime", "Combien de temps à l'avance dois-je vous contacter ?",     QuestionType.TEXT,  1),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                         QuestionType.TEXT,  2)
                )
        ));

        // 20. Zhez
        all.add(build("zhez", "Zhez",
                List.of("Service principal (à préciser)"),
                List.of(
                        q("customService", "Quels services proposez-vous ?",      QuestionType.TEXT,  0),
                        q("homeDelivery",  "Pourriez-vous livrer à domicile ?",   QuestionType.YESNO, 1),
                        q("hasShowroom",   "Avez-vous un showroom ?",             QuestionType.YESNO, 2),
                        q("paymentMethod", "Comment s'effectue le paiement ?",    QuestionType.TEXT,  3)
                )
        ));

        // 21. Meubles
        all.add(build("meubles", "Meubles",
                List.of("Salon (canapés, fauteuils, tables basses)",
                        "Salle à manger (table, chaises, buffet)",
                        "Chambre à coucher (lit, armoire, commode)",
                        "Meubles de rangement (étagères, bibliothèques)",
                        "Décoration intérieure (miroirs, tapis, luminaires)",
                        "Meubles d'extérieur (salon de jardin, pergola)"),
                List.of(
                        q("homeDelivery",  "Pourriez-vous livrer à domicile ?", QuestionType.YESNO, 0),
                        q("hasShowroom",   "Avez-vous un showroom ?",           QuestionType.YESNO, 1),
                        q("paymentMethod", "Comment s'effectue le paiement ?",  QuestionType.TEXT,  2)
                )
        ));

        // 22. Lieux de mariage
        all.add(build("lieux_mariage", "Lieux de mariage",
                List.of("Parking", "Tapis Rouge", "Climatisation", "Chauffage",
                        "Terrasse", "Jardin", "Piste de danse", "Piscine", "Tente",
                        "Cuisine", "Nourriture", "Décoration", "Table Notaire",
                        "Vidéo Projecteur", "Wifi", "Caméras de surveillance",
                        "Banquet", "Écran", "Musique", "Photographe",
                        "Autres (Salle de réception, traiteur)"),
                List.of(
                        q("multipleEvents",  "Célébrez-vous plus d'un événement par jour ?",                          QuestionType.YESNO, 0),
                        q("privateKitchen",  "Disposez-vous d'un service traiteur ou d'une cuisine privée ?",         QuestionType.YESNO, 1),
                        q("weddingCake",     "Proposez-vous des gâteaux de mariage ?",                                QuestionType.YESNO, 2),
                        q("bringOwnCake",    "Puis-je apporter mon propre gâteau de mariage ? Facturez-vous une majoration ?", QuestionType.TEXT, 3),
                        q("timeLimit",       "Y'a t-il une limite horaire à respecter pour l'événement ?",            QuestionType.TEXT,  4),
                        q("paymentMethod",   "Comment s'effectue le paiement ?",                                      QuestionType.TEXT,  5)
                )
        ));

        return all;
    }

    // =========================================================================
    // Méthodes utilitaires privées
    // =========================================================================

    /**
     * Construit une Category complète avec ses services et questions.
     * Gère les relations bidirectionnelles (category ↔ service, category ↔ question).
     */
    // CategoryDataInitializer.java — méthode build() adaptée
    private Category build(String id, String label,
                           List<String> serviceNames,
                           List<QuestionDefinition> questions) {
        Category category = new Category();
        category.setId(id);
        category.setLabel(label);

        // LinkedHashSet pour préserver l'ordre d'insertion
        Set<CategoryService> services = new LinkedHashSet<>();
        for (int i = 0; i < serviceNames.size(); i++) {
            CategoryService service = new CategoryService();
            service.setName(serviceNames.get(i));
            service.setDisplayOrder(i);
            service.setCategory(category);
            services.add(service);
        }
        category.setServices(services);

        questions.forEach(q -> q.setCategory(category));
        category.setQuestions(new LinkedHashSet<>(questions));

        return category;
    }

    /**
     * Raccourci pour créer une QuestionDefinition lisiblement.
     * Le 'id' correspond exactement aux clés utilisées dans le frontend (categories.ts).
     */
    private QuestionDefinition q(String id, String label,
                                 QuestionType type, int displayOrder) {
        QuestionDefinition def = new QuestionDefinition();
        def.setId(id);
        def.setLabel(label);
        def.setType(type);
        def.setDisplayOrder(displayOrder);
        // category sera défini par build() via questions.forEach(q -> q.setCategory(category))
        return def;
    }
}