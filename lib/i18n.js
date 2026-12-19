/* Site text in French and Malagasy.
   Each key is the English text exactly as it appears on the page; the value
   is the translation. Text that is missing here stays in English.
   Malagasy and French need a check by a native speaker before relying on them. */

export const LANGS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'mg', label: 'Malagasy', short: 'MG' },
];

const FR = {
  'Species profile': 'Fiche de l’espèce',
  'Opens in a new tab': 'Ouvre un nouvel onglet',
  'Each card opens a New England Primate Conservancy profile in a new tab.': 'Chaque fiche s’ouvre dans un nouvel onglet sur le site de New England Primate Conservancy.',
  "See Drop 01 on Facebook": "Voir la première collection sur Facebook",
  "Program details": "Détails du programme",
  "Selected students will attend free of charge. They’ll study lemurs, frogs, birds and plants and spend time with people who live beside the forest.": "La formation sera gratuite pour les étudiants sélectionnés. Ils étudieront les lémuriens, les grenouilles, les oiseaux et les plantes et rencontreront les habitants des villages voisins de la forêt.",
  "Families will raise seedlings and receive payment for each tree still alive after a year. We plan to label each island and show it on a public map.": "Les familles élèveront les jeunes plants et seront rémunérées pour chaque arbre encore vivant au bout d’un an. Chaque îlot portera une étiquette et figurera sur une carte publique.",
  // menu
  'The tees': 'Les tee-shirts',
  'Lookbook': 'Lookbook',
  'Lemurs': 'Lémuriens',
  'Story': 'Histoire',
  'FAQ': 'FAQ',
  'Contact': 'Contact',
  'Order': 'Commander',

  // hero
  'Drop 01 · Pre-orders on WhatsApp': 'Drop 01 · Précommandes sur WhatsApp',
  "Wear what's found": 'Portez ce qui ne vit',
  'Oversized tees for the lemurs of Madagascar, the only place on Earth where they live in the wild. Real names and real conservation status, printed on a boxy, relaxed cut.':
    "Des tee-shirts oversize pour les lémuriens de Madagascar, le seul endroit au monde où ils vivent à l'état sauvage. Leurs vrais noms et leur vrai statut de conservation, imprimés sur une coupe ample et carrée.",
  'Reserve on WhatsApp': 'Réserver sur WhatsApp',
  'See the tees': 'Voir les tee-shirts',
  'tees': 'tee-shirts',
  'lemurs': 'lémuriens',
  'oversized': 'oversize',
  'The Lemur Drop': 'Le Drop Lémuriens',
  'Oversized boxy fit, dropped shoulders': 'Coupe oversize carrée, épaules tombantes',
  '100% cotton, sizes S to XXL': '100 % coton, du S au XXL',
  'Field label with Red List status on the back': 'Étiquette de terrain avec le statut Liste rouge au dos',
  'View all four': 'Voir les quatre',

  // tees
  'Four lemurs, four tees': 'Quatre lémuriens, quatre tee-shirts',
  'Artwork on the front. A field label on the back, with the scientific name, the range and the Red List status. Tap':
    "Le dessin devant. Au dos, une étiquette de terrain avec le nom scientifique, l'aire de répartition et le statut Liste rouge. Touchez",
  'Back': 'Dos',
  'to see it.': 'pour le voir.',
  'Front': 'Devant',
  'Ring-tailed lemur · Maky': 'Maki catta · Maky',
  'It spends more time on the ground than any other lemur.': "Il passe plus de temps au sol que tous les autres lémuriens.",
  'Oversized · 100% cotton · S–XXL': 'Oversize · 100 % coton · S–XXL',
  'Price on WhatsApp': 'Prix sur WhatsApp',
  'Size guide': 'Guide des tailles',
  'Pick a size': 'Choisir une taille',
  'Order on WhatsApp': 'Commander sur WhatsApp',
  'Aye-aye': 'Aye-aye',
  'It taps on wood and listens for grubs.': 'Il tapote le bois et écoute les larves.',
  "Verreaux's sifaka": 'Propithèque de Verreaux',
  'On open ground it crosses in sideways leaps.': 'À découvert, il avance par bonds de côté.',
  'Black-and-white ruffed lemur': 'Vari noir et blanc',
  'Its loud group calls carry far through the rainforest.': 'Ses cris de groupe portent loin dans la forêt humide.',
  'Pre-orders open soon. Message us on WhatsApp to reserve your size.': 'Les précommandes ouvrent bientôt. Écrivez-nous sur WhatsApp pour réserver votre taille.',
  'Oversized cut: dropped shoulders, wide sleeves, a boxy and longer body. Take': 'Coupe oversize : épaules tombantes, manches larges, corps carré et plus long. Prenez',
  'your usual size': 'votre taille habituelle',
  'for the relaxed look, or': 'pour un style ample, ou',
  'one size down': 'une taille en dessous',
  'for a closer fit.': 'pour un tombé plus près du corps.',
  "Not sure? Send us your height and usual size on WhatsApp and we'll tell you which one to take.":
    'Vous hésitez ? Envoyez-nous votre taille en cm et votre taille habituelle sur WhatsApp, et on vous dit laquelle prendre.',

  // lookbook
  'How it fits': 'Comment il tombe',
  'Every Drop 01 tee has the same oversized cut. These photos show that cut on plain tees, without our prints.':
    'Tous les tee-shirts du Drop 01 ont la même coupe oversize. Ces photos montrent cette coupe sur des tee-shirts unis, sans nos imprimés.',
  'Black, night out': 'Noir, soirée',
  'White, street': 'Blanc, street',
  'Long and loose': 'Long et ample',
  'Cap and tee': 'Casquette et tee-shirt',
  'City white': 'Blanc, en ville',
  'Shoulder': 'Épaules',
  'Dropped, sits below the shoulder bone.': "Tombantes, sous l'os de l'épaule.",
  'Sleeve': 'Manches',
  'Wide, falls to the elbow.': "Larges, jusqu'au coude.",
  'Body': 'Corps',
  'Boxy, and longer than a regular tee.': "Carré, et plus long qu'un tee-shirt classique.",
  'Sizing': 'Taille',
  'Your usual size for the oversized look. One down for a closer fit.': 'Votre taille habituelle pour le style oversize. Une en dessous pour plus près du corps.',

  // what's printed where
  "What's printed where": 'Ce qui est imprimé, et où',
  'Madagascar · South and southwest': 'Madagascar · Sud et sud-ouest',
  'Dry forest, spiny bush, gallery forest': 'Forêt sèche, fourré épineux, forêt-galerie',
  'Only here.': 'Seulement ici.',
  'The artwork. The lemur itself, or one detail like a ringed tail or a pair of eyes. Bold, simple, screen-printed.':
    'Le dessin. Le lémurien lui-même, ou un détail comme une queue annelée ou une paire d’yeux. Fort, simple, sérigraphié.',
  "A status line set like a museum field label, with the lemur's real names and where it lives.":
    'Une ligne de statut composée comme une étiquette de musée, avec les vrais noms du lémurien et là où il vit.',
  'Neck label': 'Étiquette du col',
  'The EN badge, your size, and one fact about the lemur to start a conversation.': 'Le badge EN, votre taille, et un fait sur le lémurien pour lancer la conversation.',

  // lemurs
  'Only in Madagascar.': 'Seulement à Madagascar.',
  'almost all at risk.': 'presque tous menacés.',
  'In 2020 the IUCN found that 103 of the 107 lemur species still living were threatened, and about a third were Critically Endangered.':
    "En 2020, l'UICN a établi que 103 des 107 espèces de lémuriens encore vivantes étaient menacées, et qu'environ un tiers étaient en danger critique.",
  'Ring-tailed lemur': 'Maki catta',
  'The famous striped tail. It lives in the dry forests and spiny bush of the south, and spends more time on the ground than any other lemur.':
    "La célèbre queue rayée. Il vit dans les forêts sèches et le fourré épineux du sud, et passe plus de temps au sol que tous les autres lémuriens.",
  'A white leaper of the southern forests. When it has to cross open ground, it bounds sideways on its back legs.':
    'Un sauteur blanc des forêts du sud. Quand il doit traverser à découvert, il bondit de côté sur ses pattes arrière.',
  "Coquerel's sifaka": 'Propithèque de Coquerel',
  'White coat, chestnut arms. It lives in the dry forests of the northwest and eats leaves, flowers and fruit.':
    'Pelage blanc, bras marron. Il vit dans les forêts sèches du nord-ouest et mange des feuilles, des fleurs et des fruits.',
  'A loud fruit-eater of the eastern rainforests, and an important seed disperser for the trees it lives in.':
    "Un mangeur de fruits bruyant des forêts humides de l'est, qui disperse les graines des arbres où il vit.",
  'The largest living lemur, famous for its haunting song that carries across the eastern rainforest.':
    "Le plus grand lémurien vivant, connu pour son chant envoûtant qui traverse la forêt humide de l'est.",
  "Status chips show each species' IUCN Red List category. We check them again before every print run, because categories change.":
    "Les pastilles indiquent la catégorie Liste rouge de l'UICN de chaque espèce. Nous les vérifions avant chaque impression, car les catégories changent.",

  // video
  'Better together': 'Mieux ensemble',
  'Ring-tailed lemurs live in troops and huddle in tight balls to keep warm. On cool mornings they sit up and face the sun to warm their bellies. Our Maky tee is for them.':
    "Les makis catta vivent en groupes et se serrent en boule pour se tenir chaud. Les matins frais, ils s'assoient face au soleil pour se réchauffer le ventre. Notre tee-shirt Maky est pour eux.",
  'Video:': 'Vidéo :',
  'on Pexels': 'sur Pexels',

  // story
  'Almost everything here': 'Presque tout ce qui vit ici',
  'lives nowhere else.': "ne vit nulle part ailleurs.",
  "Roughly 9 in 10 of Madagascar's species are found only on this island. Yet many of us, even here at home, don't know their names.":
    "Environ 9 espèces sur 10 de Madagascar ne vivent que sur cette île. Pourtant, beaucoup d'entre nous, même ici, ne connaissent pas leurs noms.",
  "ENDEMIK makes clothes that each tell one species' story. We start with the lemurs, because no animal says Madagascar more clearly, and few are in more trouble.":
    "ENDEMIK fait des vêtements qui racontent chacun l'histoire d'une espèce. On commence par les lémuriens, parce qu'aucun animal ne dit mieux Madagascar, et que peu sont plus menacés.",
  'lemur species threatened (IUCN, 2020)': 'espèces de lémuriens menacées (UICN, 2020)',
  'Red List code for Endangered, and the start of our name': 'Le code Liste rouge pour « En danger », et le début de notre nom',

  // terms page
  "Terms and conditions":
    "Conditions générales",
  "Last updated":
    "Dernière mise à jour",
  "10 December 2026":
    "10 décembre 2026",
  "These terms apply when you order from ENDEMIK mg or use this website. By placing an order, you agree to them. If anything here is unclear, ask us before you order.":
    "Ces conditions s’appliquent lorsque vous commandez chez ENDEMIK mg ou utilisez ce site. En passant commande, vous les acceptez. Si quelque chose n’est pas clair, demandez-nous avant de commander.",
  "Who we are":
    "Qui sommes-nous",
  "Ordering":
    "Commander",
  "You order by messaging us on WhatsApp, or through the order form on this site, which opens WhatsApp with your message ready to send.":
    "Vous commandez en nous écrivant sur WhatsApp, ou avec le formulaire de commande de ce site, qui ouvre WhatsApp avec votre message prêt à envoyer.",
  "Your order is confirmed only when we reply to confirm the tee, the size, the quantity, the price and the delivery.":
    "Votre commande n’est confirmée que lorsque nous répondons pour confirmer le t-shirt, la taille, la quantité, le prix et la livraison.",
  "Drop 01 is sold as pre-orders. We print after orders are confirmed, and we tell you the expected date when you order. Quantities can be limited. If we cannot fill your order, we tell you and refund anything you paid.":
    "Le Drop 01 est vendu en précommande. Nous imprimons une fois les commandes confirmées, et nous vous donnons la date prévue au moment de la commande. Les quantités peuvent être limitées. Si nous ne pouvons pas honorer votre commande, nous vous prévenons et vous remboursons ce que vous avez payé.",
  "Prices and payment":
    "Prix et paiement",
  "Prices are in Ariary (Ar). We confirm the price of your order on WhatsApp before you pay.":
    "Les prix sont en ariary (Ar). Nous confirmons le prix de votre commande sur WhatsApp avant que vous payiez.",
  "We also tell you which payment methods we accept and whether a deposit is needed for a pre-order. This website does not take card payments.":
    "Nous vous indiquons aussi les moyens de paiement acceptés et si un acompte est demandé pour une précommande. Ce site ne prend pas de paiement par carte.",
  "Delivery":
    "Livraison",
  "We deliver within Madagascar. The cost and the expected time depend on your city, and we confirm both before you pay. For delivery outside Madagascar, ask us first.":
    "Nous livrons à Madagascar. Le coût et le délai dépendent de votre ville, et nous confirmons les deux avant que vous payiez. Pour une livraison hors de Madagascar, demandez-nous d’abord.",
  "Please check that your address and phone number are correct. If a parcel is delayed or lost by the delivery service, we work with you and the delivery service to sort it out.":
    "Vérifiez que votre adresse et votre numéro de téléphone sont corrects. Si un colis est retardé ou perdu par le livreur, nous cherchons une solution avec vous et le livreur.",
  "Sizes and exchanges":
    "Tailles et échanges",
  "Drop 01 tees have an oversized, boxy cut. Check the size guide on each tee, or ask us before you order.":
    "Les t-shirts du Drop 01 ont une coupe oversize et carrée. Consultez le guide des tailles de chaque t-shirt, ou demandez-nous avant de commander.",
  "If the size is not right, ask us about an exchange. The tee must be unworn, unwashed and in its original condition. Exchanges depend on stock, and you may need to pay the delivery costs.":
    "Si la taille ne convient pas, demandez-nous un échange. Le t-shirt doit être non porté, non lavé et dans son état d’origine. Les échanges dépendent du stock, et les frais de livraison peuvent être à votre charge.",
  "Faulty or wrong items":
    "Article défectueux ou erroné",
  "If your tee arrives with a printing or sewing fault, or is not what you ordered, tell us on WhatsApp as soon as you can after delivery, with a photo, before washing or wearing it. We replace it, or refund you if we can't.":
    "Si votre t-shirt arrive avec un défaut d’impression ou de couture, ou ne correspond pas à votre commande, prévenez-nous sur WhatsApp dès que possible après la livraison, avec une photo, avant de le laver ou de le porter. Nous le remplaçons, ou vous remboursons si ce n’est pas possible.",
  "This does not affect any rights you have under the law of Madagascar.":
    "Cela ne limite pas les droits que vous donne la loi malgache.",
  "Care":
    "Entretien",
  "Wash inside out in cold water, do not iron directly on the print, and do not tumble dry. A print that is washed hot or ironed can crack, and that is not a fault.":
    "Lavez à l’envers à l’eau froide, ne repassez pas directement sur l’impression et n’utilisez pas de sèche-linge. Une impression lavée à chaud ou repassée peut craqueler, et ce n’est pas un défaut.",
  "Species information and conservation":
    "Informations sur les espèces et conservation",
  "Each tee shows a species and its IUCN Red List category. We check the categories again before every print run, but they can change after your tee is printed.":
    "Chaque t-shirt présente une espèce et sa catégorie sur la Liste rouge de l’UICN. Nous vérifions les catégories avant chaque impression, mais elles peuvent changer après l’impression de votre t-shirt.",
  "The EN badge and the species information are there to raise awareness. ENDEMIK is not affiliated with or endorsed by IUCN.":
    "Le badge EN et les informations sur les espèces servent à sensibiliser. ENDEMIK n’est ni affilié à l’UICN ni soutenu par elle.",
  "Buying a tee does not mean that part of the price goes to a conservation project, unless we clearly say so for that product.":
    "Acheter un t-shirt ne signifie pas qu’une partie du prix va à un projet de conservation, sauf si nous le disons clairement pour ce produit.",
  "Reviews":
    "Avis",
  "If you send us a rating or a review, we publish it only with your permission, under the name and city you agree to. Ask us at any time and we remove it.":
    "Si vous nous envoyez une note ou un avis, nous ne le publions qu’avec votre accord, sous le nom et la ville que vous acceptez. Demandez-le à tout moment et nous le retirons.",
  "Your information":
    "Vos informations",
  "When you message us on WhatsApp or by email, we receive your name, your phone number or email address, and what you write. For an order we also need your delivery address.":
    "Quand vous nous écrivez sur WhatsApp ou par e-mail, nous recevons votre nom, votre numéro de téléphone ou votre adresse e-mail, et ce que vous écrivez. Pour une commande, nous avons aussi besoin de votre adresse de livraison.",
  "We use this only to handle your order and to answer you. We do not sell it. We share your name, phone number and address only with the delivery service that brings your parcel.":
    "Nous les utilisons uniquement pour traiter votre commande et vous répondre. Nous ne les vendons pas. Nous partageons votre nom, votre numéro et votre adresse uniquement avec le livreur qui apporte votre colis.",
  "WhatsApp and Gmail are run by other companies under their own privacy terms. This site uses no tracking or advertising cookies. It saves only your language choice in your browser. Photos and the video on the site load from Unsplash and Pexels.":
    "WhatsApp et Gmail sont gérés par d’autres entreprises, selon leurs propres règles de confidentialité. Ce site n’utilise aucun cookie de suivi ou de publicité. Il enregistre seulement votre choix de langue dans votre navigateur. Les photos et la vidéo du site sont chargées depuis Unsplash et Pexels.",
  "Designs, logo and photos":
    "Créations, logo et photos",
  "The tee designs, the ENDEMIK logo and the text on this site belong to ENDEMIK mg. Do not copy them, or sell items that use them, without our written permission. You are welcome to share photos of yourself wearing our tees.":
    "Les dessins des t-shirts, le logo ENDEMIK et les textes de ce site appartiennent à ENDEMIK mg. Ne les copiez pas et ne vendez pas d’articles qui les utilisent sans notre accord écrit. Vous pouvez bien sûr partager des photos de vous portant nos t-shirts.",
  "Some photos and the video on this site belong to their photographers, who are credited at the bottom of each page.":
    "Certaines photos et la vidéo de ce site appartiennent à leurs auteurs, crédités en bas de chaque page.",
  "Changes and law":
    "Modifications et droit applicable",
  "We may update these terms. The version on this page when you place your order applies to that order.":
    "Nous pouvons mettre à jour ces conditions. La version affichée sur cette page au moment de votre commande s’applique à cette commande.",
  "These terms are governed by the laws of Madagascar.":
    "Ces conditions sont régies par le droit malgache.",
  "Questions about these terms or an order:":
    "Une question sur ces conditions ou sur une commande :",
  "Business name":
    "Raison sociale",
  "Address":
    "Adresse",

  // about us
  "About us":
    "À propos",
  "Who we are":
    "Qui sommes-nous",
  "About the name":
    "Pourquoi ce nom",
  "Endemic in English, endémique in French. Malagasy is written without c or q, so we spelled it with a k. It looks familiar to Malagasy readers and is still easy to read for everyone else.":
    "Endemic en anglais, endémique en français. Le malgache s’écrit sans c ni q, alors nous l’avons écrit avec un k. Le nom paraît familier aux Malgaches et reste facile à lire pour tous les autres.",
  "EN is the IUCN Red List code for Endangered. It is red because each tee points to the status of the species on it.":
    "EN est le code de la Liste rouge de l’UICN pour « En danger ». Il est en rouge parce que chaque t-shirt rappelle le statut de l’espèce qu’il présente.",
  "The striped I is the tail of a ring-tailed lemur.":
    "Le I rayé, c’est la queue d’un maki catta.",

  // reviews
  'Reviews': 'Avis',
  'review': 'avis',
  'reviews': 'avis',
  'from customers': 'de clients',
  'Tap a star': 'Touchez une étoile',
  'Your name': 'Votre nom',
  'City': 'Ville',
  'Tee': 'Tee-shirt',
  'Your review': 'Votre avis',
  'Send my rating on WhatsApp': 'Envoyer ma note sur WhatsApp',
  'Your rating opens WhatsApp with your message ready to send. We only show reviews from real customers, with their permission.':
    "Votre note ouvre WhatsApp avec votre message prêt à envoyer. Nous n'affichons que les avis de vrais clients, avec leur accord.",
  'Poor': 'Décevant',
  'Fair': 'Moyen',
  'Good': 'Bien',
  'Great': 'Très bien',
  'Love it': "J'adore",

  // faq
  'Questions': 'Questions',
  'Something else? Ask us on WhatsApp.': 'Autre chose ? Demandez-nous sur WhatsApp.',
  'How do I order a tee?': 'Comment commander un tee-shirt ?',
  "Message us on WhatsApp with the tee and your size, or fill in the short form on the contact page and we'll open WhatsApp with your message ready to send. Pre-orders open soon.":
    'Écrivez-nous sur WhatsApp avec le tee-shirt et votre taille, ou remplissez le petit formulaire de la page contact : WhatsApp s’ouvrira avec votre message prêt à envoyer. Les précommandes ouvrent bientôt.',
  'What does "oversized fit" mean?': 'Que veut dire « coupe oversize » ?',
  'Dropped shoulders, wide sleeves that fall to the elbow, and a boxy body that is longer than a regular tee. Take your usual size for the relaxed look, or one size down for a closer fit.':
    "Épaules tombantes, manches larges jusqu'au coude et un corps carré plus long qu'un tee-shirt classique. Prenez votre taille habituelle pour un style ample, ou une taille en dessous pour plus près du corps.",
  'How much does a tee cost?': 'Combien coûte un tee-shirt ?',
  "We'll share the price when pre-orders open. Message us on WhatsApp to hear first.":
    "Nous annoncerons le prix à l'ouverture des précommandes. Écrivez-nous sur WhatsApp pour le savoir en premier.",
  'What do EN and CR mean?': 'Que veulent dire EN et CR ?',
  "They are IUCN Red List categories: EN is Endangered and CR is Critically Endangered. We check every species' status again before each print run.":
    "Ce sont des catégories de la Liste rouge de l'UICN : EN veut dire « En danger » et CR « En danger critique ». Nous revérifions le statut de chaque espèce avant chaque impression.",
  'Do you deliver to my city?': 'Livrez-vous dans ma ville ?',
  "Ask us on WhatsApp with your city and we'll tell you the delivery options.": 'Demandez-nous sur WhatsApp avec votre ville et nous vous dirons les options de livraison.',

  // join + footer
  'Want one?': 'Vous en voulez un ?',
  'Message us on WhatsApp to reserve your size, or follow EndemiK mg on Facebook for news and new species.':
    'Écrivez-nous sur WhatsApp pour réserver votre taille, ou suivez EndemiK mg sur Facebook pour les nouvelles et les nouvelles espèces.',
  'Message on WhatsApp': 'Écrire sur WhatsApp',
  'All contacts': 'Tous les contacts',
  'Rare by nature. Made in the spirit of Madagascar.': "Rare par nature. Fait dans l'esprit de Madagascar.",
  'Explore': 'Explorer',
  'Photos': 'Photos',
  'Photo': 'Photo',
  'From Unsplash by': 'Sur Unsplash, par',
  'and': 'et',
  'Lookbook photos by': 'Photos du lookbook par',
  'and here': 'et ici',
  'Blank tees for the mockups by': 'Tee-shirts vierges des maquettes par',
  'Models wearing the tees by': 'Mannequins portant les tee-shirts par',
  'Lemur video by': 'Vidéo de lémuriens par',
  'on Pexels.': 'sur Pexels.',
  'Tee artwork by ENDEMIK.': 'Dessins des tee-shirts par ENDEMIK.',
  'The EN badge refers to the Red List category code only. ENDEMIK is not affiliated with or endorsed by IUCN.':
    "Le badge EN renvoie seulement au code de catégorie de la Liste rouge. ENDEMIK n'est ni affilié à l'UICN ni soutenu par elle.",
  'Ruffed lemur by': 'Vari par',
  'on Unsplash.': 'sur Unsplash.',

  // contact page
  'Say hi': 'Dites bonjour',
  'Reserve a tee from the Lemur Drop, ask about sizes, or tell us which species should come next. WhatsApp is the fastest way to reach us.':
    "Réservez un tee-shirt du Drop Lémuriens, posez une question sur les tailles, ou dites-nous quelle espèce devrait suivre. WhatsApp est le moyen le plus rapide de nous joindre.",
  'Fastest reply. Orders and sizes.': 'Réponse la plus rapide. Commandes et tailles.',
  'Chat on WhatsApp →': 'Discuter sur WhatsApp →',
  'News, drops and behind the scenes.': 'Nouvelles, drops et coulisses.',
  'Visit the page →': 'Voir la page →',
  'Coming soon': 'Bientôt',
  'One species per post.': 'Une espèce par publication.',
  'Not live yet': 'Pas encore en ligne',
  'Wholesale, press and partners.': 'Vente en gros, presse et partenaires.',
  'Write to us →': 'Nous écrire →',
  'Reserve a tee': 'Réserver un tee-shirt',
  "Pick a tee and a size. We'll open WhatsApp with your message ready to send.": 'Choisissez un tee-shirt et une taille. WhatsApp s’ouvrira avec votre message prêt à envoyer.',
  'Maky tee (ring-tailed lemur)': 'Tee-shirt Maky (maki catta)',
  'Stay Nosy tee (aye-aye)': 'Tee-shirt Stay Nosy (aye-aye)',
  "Sifaka tee (Verreaux's sifaka)": 'Tee-shirt Sifaka (propithèque de Verreaux)',
  'Ruffed tee (black-and-white ruffed lemur)': 'Tee-shirt Ruffed (vari noir et blanc)',
  'Size': 'Taille',
  'Message (optional)': 'Message (facultatif)',
  'Send on WhatsApp': 'Envoyer sur WhatsApp',

  // placeholders
  'Optional': 'Facultatif',
  'Fit, fabric, print, delivery...': 'Coupe, tissu, impression, livraison...',
  'City, quantity, questions...': 'Ville, quantité, questions...',

  // association identity (December 2026)
  'What we do': 'Ce que nous faisons',
  'Support us': 'Nous soutenir',
  'Conservation association · Madagascar': 'Association de conservation · Madagascar',
  "Protect what's found": 'Protéger ce qui ne vit',
  'ENDEMIK mg is a young Malagasy conservation association. We train students in the field, grow forest back at the edge of the rainforest, and make tees for the species we work for.':
    "ENDEMIK mg est une jeune association malgache de conservation. Nous formons des étudiants sur le terrain, nous faisons repousser la forêt en lisière de la forêt humide, et nous créons des tee-shirts pour les espèces que nous protégeons.",
  'See what we do': 'Voir ce que nous faisons',
  'Field School': 'École de terrain',
  'from 2027': 'dès 2027',
  'Forest islands': 'Îlots forestiers',
  'lemur tees now': 'tee-shirts lémuriens dès maintenant',
  'People, forest,': 'Des personnes, de la forêt,',
  'and the story told on a tee.': "et l'histoire racontée sur un tee-shirt.",
  'ENDEMIK began as a clothing label. It is now growing into a conservation association with two field programs, and the tees are one part of the work.':
    "ENDEMIK a commencé comme une marque de vêtements. Elle devient une association de conservation avec deux programmes de terrain, et les tee-shirts sont une partie du travail.",
  'Endemik Field School': 'École de terrain Endemik',
  'From 2027': 'Dès 2027',
  'Now': 'Maintenant',
  'Ten days in the rainforest for Malagasy university students, taught mostly in Malagasy, then three months of mentoring on a project of their own. Free for the students we select.':
    "Dix jours en forêt humide pour des étudiants malgaches, avec des cours surtout en malgache, puis trois mois d'accompagnement sur leur propre projet. Gratuit pour les étudiants sélectionnés.",
  'Lemurs, frogs, birds and plants, field methods, and time with the people who live next to the forest.':
    'Lémuriens, grenouilles, oiseaux et plantes, méthodes de terrain, et du temps avec les personnes qui vivent près de la forêt.',
  'Nosy Ala, forest islands': 'Nosy Ala, îlots forestiers',
  'Instead of covering whole hillsides, we plant small dense islands of native trees near standing forest. Birds, bats and lemurs visit them and drop seeds, and the forest fills in between.':
    "Au lieu de couvrir des collines entières, nous plantons de petits îlots denses d'arbres indigènes près de la forêt. Les oiseaux, les chauves-souris et les lémuriens les visitent et y laissent des graines, et la forêt repousse entre les îlots.",
  'Village households raise the seedlings and are paid for every tree still alive after a year. Every island gets a field label and a place on a public map.':
    "Des familles du village élèvent les plants et sont payées pour chaque arbre encore vivant après un an. Chaque îlot reçoit une étiquette de terrain et une place sur une carte publique.",
  'Endemik wear': 'Endemik wear',
  'Tees for the species we work for, with their real names and Red List status on the back. Drop 01 is four lemurs.':
    'Des tee-shirts pour les espèces que nous protégeons, avec leurs vrais noms et leur statut sur la Liste rouge au dos. Le Drop 01 compte quatre lémuriens.',
  'The tees take the story to people who would never read a report.': "Les tee-shirts portent l'histoire jusqu'à des personnes qui ne liraient jamais un rapport.",
  'Both field programs start in 2027. We will publish what we do and what we find here, including the numbers that go badly.':
    'Les deux programmes de terrain commencent en 2027. Nous publierons ici ce que nous faisons et ce que nous trouvons, y compris les chiffres qui ne sont pas bons.',
  "ENDEMIK started with clothes that each tell one species' story, beginning with the lemurs, because no animal says Madagascar more clearly, and few are in more trouble. Now we also want to put students in the forest and grow forest back.":
    "ENDEMIK a commencé par des vêtements qui racontent chacun l'histoire d'une espèce, en commençant par les lémuriens, car aucun animal ne dit mieux Madagascar, et peu sont plus menacés. Aujourd'hui, nous voulons aussi emmener des étudiants en forêt et faire repousser la forêt.",
  'The tees were a start. Now we are building ENDEMIK into a conservation association, based in the southeast between Farafangana and Ranomafana, so that we can train the next Malagasy conservationists and restore forest with the people who live beside it.':
    "Les tee-shirts étaient un début. Nous faisons maintenant d'ENDEMIK une association de conservation, basée dans le sud-est entre Farafangana et Ranomafana, pour former la prochaine génération de défenseurs malgaches de la nature et restaurer la forêt avec ceux qui vivent à côté.",
  'Help us start': 'Aidez-nous à bien',
  'well.': 'commencer.',
  'We are setting ENDEMIK mg up as a registered association. Until it has its own bank account, we are not taking donations through this site. Here is how you can help now.':
    "Nous enregistrons ENDEMIK mg comme association. Tant qu'elle n'a pas son propre compte bancaire, nous ne prenons pas de dons sur ce site. Voici comment nous aider dès maintenant.",
  'Partner with us': 'Devenir partenaire',
  'Universities, parks, research stations and villages: we want to plan the Field School and the forest islands with you.':
    "Universités, parcs, stations de recherche et villages : nous voulons préparer l'École de terrain et les îlots forestiers avec vous.",
  'Fund a program': 'Financer un programme',
  'Funders and donors: we can send our concept note, budget and plans for 2027 to 2029.':
    'Bailleurs et donateurs : nous pouvons vous envoyer notre note conceptuelle, notre budget et nos plans pour 2027 à 2029.',
  'Lend equipment or time': 'Prêter du matériel ou du temps',
  'Binoculars, GPS units, field guides, sound recorders, or a few days of teaching in the field.':
    "Jumelles, GPS, guides de terrain, enregistreurs de sons, ou quelques jours d'enseignement sur le terrain.",
  'Wear the story': "Porter l'histoire",
  'Reserve a Drop 01 tee and wear a Malagasy species where people will ask about it.':
    'Réservez un tee-shirt du Drop 01 et portez une espèce malgache là où on vous posera des questions.',
  'Email us': 'Nous écrire',
  'Message on WhatsApp': 'Message sur WhatsApp',
  'Want to be part of it?': "Envie d'en faire partie ?",
  'Message us on WhatsApp to reserve a tee or talk about working together, or follow EndemiK mg on Facebook for news from the field.':
    'Écrivez-nous sur WhatsApp pour réserver un tee-shirt ou parler de travailler ensemble, ou suivez EndemiK mg sur Facebook pour les nouvelles du terrain.',
  'A Malagasy conservation association. Field School, forest islands and lemur tees.':
    'Une association malgache de conservation. École de terrain, îlots forestiers et tee-shirts lémuriens.',
  'Is ENDEMIK a charity?': 'ENDEMIK est-elle une association caritative ?',
  'We are a young conservation association from Madagascar. We are registering ENDEMIK mg as an association in Madagascar, and we will publish our registration details on this site once they are in place.':
    "Nous sommes une jeune association de conservation de Madagascar. Nous enregistrons ENDEMIK mg comme association à Madagascar, et nous publierons nos informations d'enregistrement sur ce site dès qu'elles seront prêtes.",
  'Does buying a tee fund conservation?': "Acheter un tee-shirt finance-t-il la conservation ?",
  'The tees pay for themselves and help us get started. Before we say that part of a tee goes to the Field School or the forest islands, we will publish the exact amount and report the totals every year.':
    "Les tee-shirts couvrent leurs propres coûts et nous aident à démarrer. Avant de dire qu'une partie du prix va à l'École de terrain ou aux îlots forestiers, nous publierons le montant exact et les totaux chaque année.",
  'Can my university or organization work with you?': 'Mon université ou mon organisation peut-elle travailler avec vous ?',
  'Yes. We are looking for university departments, parks, research stations and villages to work with. Write to us by email or on WhatsApp.':
    'Oui. Nous cherchons des départements universitaires, des parcs, des stations de recherche et des villages avec qui travailler. Écrivez-nous par e-mail ou sur WhatsApp.',

  // Home and association profile
  "Conservation in Madagascar": "Conservation à Madagascar",
  "Protect what’s found": "Protégeons ce qui ne vit",
  "nowhere else.": "nulle part ailleurs.",
  "We’re a Malagasy conservation initiative connecting students and forest communities with the species that share our island.": "À Madagascar, nous réunissons étudiants et communautés riveraines des forêts autour de la protection des espèces de notre île.",
  "Explore our work": "Nos actions",
  "Meet the lemurs": "Les lémuriens de Madagascar",
  "ENDEMIK mg is a Malagasy conservation initiative based between Farafangana and Ranomafana in southeastern Madagascar.": "ENDEMIK mg est une initiative malgache de conservation basée entre Farafangana et Ranomafana, dans le sud-est de Madagascar.",
  "We began with a simple idea. A lemur on a T-shirt might catch your eye. Turn the shirt over and you’ll find its name, where it lives and how threatened it is.": "Tout a commencé par une idée simple. Un lémurien dessiné sur un tee-shirt attire le regard. Au dos, on découvre son nom, son habitat et les menaces qui pèsent sur lui.",
  "Our next step is to bring students into the rainforest and work with local families to restore native forest. We’re preparing to launch the Field School and Nosy Ala in 2027.": "Nous voulons maintenant emmener des étudiants en forêt humide et restaurer la forêt avec les familles qui vivent à proximité. Nous préparons le lancement de l’École de terrain et de Nosy Ala pour 2027.",
  "Malagasy university students will spend ten days in the rainforest, learning field methods in Malagasy. Each student will then have three months of mentoring for a research project.": "Des étudiants malgaches passeront dix jours en forêt humide pour apprendre les méthodes de terrain en malgache. Chacun bénéficiera ensuite de trois mois d’accompagnement pour son projet de recherche.",
  "We plan to work with local families to grow small islands of native trees beside existing forest. Birds, bats and lemurs can carry seeds from one island to the next.": "Avec les familles locales, nous prévoyons de planter des îlots d’arbres indigènes en lisière de forêt. Oiseaux, chauves-souris et lémuriens pourront transporter les graines d’un îlot à l’autre.",
  "Our first collection features four lemurs. Each tee pairs an illustration with a field label showing the species’ scientific name, habitat and conservation status.": "Notre première collection met à l’honneur quatre lémuriens. Chaque tee-shirt associe une illustration à une fiche indiquant le nom scientifique, l’habitat et le statut de conservation de l’espèce.",
  "Both field programs are planned for 2027. We’ll share our progress and results here.": "Le lancement des deux programmes de terrain est prévu en 2027. Nous partagerons ici nos avancées et nos résultats.",
  "ENDEMIK mg is a conservation initiative from Madagascar in the process of registering as an association. Among other activities, we make and sell tees about the island's endemic species. These terms cover tee orders.": "ENDEMIK mg est une initiative malgache de conservation en cours d’enregistrement comme association. Nous créons et vendons notamment des tee-shirts sur les espèces endémiques de l’île. Ces conditions concernent les commandes de tee-shirts.",

};

const MG = {
  'Species profile': 'Fantaro bebe kokoa',
  'Opens in a new tab': 'Misokatra amin’ny kiheba vaovao',
  'Each card opens a New England Primate Conservancy profile in a new tab.': 'Tsindrio ny karatra tsirairay raha hamaky ny momba ilay gidro ao amin’ny tranonkalan’ny New England Primate Conservancy. Hisokatra amin’ny kiheba vaovao izany.',
  "See Drop 01 on Facebook": "Jereo ao amin’ny Facebook ny Drop 01",
  "Program details": "Momba ny fandaharanasa",
  "Selected students will attend free of charge. They’ll study lemurs, frogs, birds and plants and spend time with people who live beside the forest.": "Tsy handoa saram-piofanana ireo mpianatra voafantina. Handinika gidro, sahona, vorona ary zavamaniry izy ireo ary hihaona amin’ny mponina manodidina ny ala.",
  "Families will raise seedlings and receive payment for each tree still alive after a year. We plan to label each island and show it on a public map.": "Hikarakara ny zana-kazo ireo fianakaviana ary hahazo tambiny isaky ny hazo mbola velona afaka herintaona. Hasiantsika marika ny nosy ala tsirairay ary haseho amin’ny sarintany azon’ny rehetra jerena.",
  // menu
  'The tees': 'Ireo akanjo',
  'Lookbook': 'Lookbook',
  'Lemurs': 'Gidro',
  'Story': 'Tantara',
  'FAQ': 'Fanontaniana',
  'Contact': 'Fifandraisana',
  'Order': 'Hanafatra',

  // hero
  'Drop 01 · Pre-orders on WhatsApp': 'Drop 01 · Mialoha amin’ny WhatsApp',
  "Wear what's found": 'Anaovy izay tsy hita',
  'Oversized tees for the lemurs of Madagascar, the only place on Earth where they live in the wild. Real names and real conservation status, printed on a boxy, relaxed cut.':
    "Akanjo T-shirt malalaka ho an'ny gidro eto Madagasikara, ilay hany toerana eto an-tany misy azy any an'ala. Ny tena anarany sy ny tena toetry ny fiarovana azy, voapirinty amin'ny akanjo malalaka sy efa-joro.",
  'Reserve on WhatsApp': 'Hamandrika amin’ny WhatsApp',
  'See the tees': 'Jereo ireo akanjo',
  'tees': 'akanjo',
  'lemurs': 'gidro',
  'oversized': 'malalaka',
  'The Lemur Drop': 'Drop Gidro',
  'Oversized boxy fit, dropped shoulders': 'Malalaka sy efa-joro, soroka midina',
  '100% cotton, sizes S to XXL': 'Landihazo 100%, habe S ka hatramin’ny XXL',
  'Field label with Red List status on the back': 'Etiketa misy ny sokajy Lisitra Mena ao aoriana',
  'View all four': 'Jereo izy efatra',

  // tees
  'Four lemurs, four tees': 'Gidro efatra, akanjo efatra',
  'Artwork on the front. A field label on the back, with the scientific name, the range and the Red List status. Tap':
    "Sary eo aloha. Etiketa eo aoriana, misy ny anarana siantifika, ny toerana onenany ary ny sokajy Lisitra Mena. Tsindrio",
  'Back': 'Aoriana',
  'to see it.': 'hijerena azy.',
  'Front': 'Aloha',
  'Ring-tailed lemur · Maky': 'Maky',
  'It spends more time on the ground than any other lemur.': 'Izy no gidro mijanona ela indrindra amin’ny tany.',
  'Oversized · 100% cotton · S–XXL': 'Malalaka · Landihazo 100% · S–XXL',
  'Price on WhatsApp': 'Vidiny amin’ny WhatsApp',
  'Size guide': 'Torolalana habe',
  'Pick a size': 'Fidio ny habe',
  'Order on WhatsApp': 'Hanafatra amin’ny WhatsApp',
  'Aye-aye': 'Aye-aye',
  'It taps on wood and listens for grubs.': 'Mandondona hazo izy ary mihaino olitra.',
  "Verreaux's sifaka": 'Sifaka',
  'On open ground it crosses in sideways leaps.': 'Rehefa amin’ny tany malalaka, mitsambikina mitsivalana izy.',
  'Black-and-white ruffed lemur': 'Varikandana',
  'Its loud group calls carry far through the rainforest.': 'Ren-davitra any anaty ala mando ny feon’ny tariny.',
  'Pre-orders open soon. Message us on WhatsApp to reserve your size.': 'Hisokatra tsy ho ela ny famandrihana. Andefaso hafatra amin’ny WhatsApp izahay hamandrihana ny habenao.',
  'Oversized cut: dropped shoulders, wide sleeves, a boxy and longer body. Take': 'Akanjo malalaka: soroka midina, tanany malalaka, vatana efa-joro sy lava kokoa. Raiso',
  'your usual size': 'ny habe fanaonao',
  'for the relaxed look, or': 'raha tianao malalaka, na',
  'one size down': 'habe iray ambany',
  'for a closer fit.': 'raha tianao mifanentana kokoa amin’ny vatana.',
  "Not sure? Send us your height and usual size on WhatsApp and we'll tell you which one to take.":
    'Misalasala ve ianao? Alefaso amin’ny WhatsApp ny haavonao sy ny habe fanaonao, dia holazainay izay tokony horaisinao.',

  // lookbook
  'How it fits': 'Ahoana ny fiakanjoana azy',
  'Every Drop 01 tee has the same oversized cut. These photos show that cut on plain tees, without our prints.':
    'Mitovy endrika malalaka avokoa ny akanjo Drop 01. Ireto sary ireto dia mampiseho io endrika io amin’ny akanjo tsotra, tsy misy ny sarinay.',
  'Black, night out': 'Mainty, hariva',
  'White, street': 'Fotsy, an-dalambe',
  'Long and loose': 'Lava sy malalaka',
  'Cap and tee': 'Satroka sy akanjo',
  'City white': 'Fotsy, an-tanàna',
  'Shoulder': 'Soroka',
  'Dropped, sits below the shoulder bone.': 'Midina, ambanin’ny taolan-tsoroka.',
  'Sleeve': 'Tanany',
  'Wide, falls to the elbow.': 'Malalaka, hatramin’ny kiho.',
  'Body': 'Vatana',
  'Boxy, and longer than a regular tee.': 'Efa-joro, ary lava kokoa noho ny akanjo mahazatra.',
  'Sizing': 'Habe',
  'Your usual size for the oversized look. One down for a closer fit.': 'Ny habe fanaonao raha tianao malalaka. Iray ambany raha tianao mifanentana kokoa.',

  // what's printed where
  "What's printed where": 'Inona no voapirinty, ary aiza',
  'Madagascar · South and southwest': 'Madagasikara · Atsimo sy atsimo andrefana',
  'Dry forest, spiny bush, gallery forest': 'Ala maina, ala tsilo, ala amoron-drano',
  'Only here.': 'Eto ihany.',
  'The artwork. The lemur itself, or one detail like a ringed tail or a pair of eyes. Bold, simple, screen-printed.':
    'Ny sary. Ilay gidro mihitsy, na antsipiriany iray toy ny rambo misy tsipika na maso roa. Mazava, tsotra, sérigraphie.',
  "A status line set like a museum field label, with the lemur's real names and where it lives.":
    'Andalana toy ny etiketa ao amin’ny tranombakoka, misy ny tena anaran’ilay gidro sy ny toerana onenany.',
  'Neck label': 'Etiketa amin’ny vozona',
  'The EN badge, your size, and one fact about the lemur to start a conversation.': 'Ny marika EN, ny habenao, ary zava-misy iray momba ilay gidro hanombohana resaka.',

  // lemurs
  'Only in Madagascar.': 'Eto Madagasikara ihany.',
  'almost all at risk.': 'saika atahorana avokoa.',
  'In 2020 the IUCN found that 103 of the 107 lemur species still living were threatened, and about a third were Critically Endangered.':
    'Tamin’ny 2020, hitan’ny IUCN fa 103 amin’ireo karazana gidro 107 mbola velona no atahorana, ary ny ampahatelony eo ho eo no tena atahorana ho lany tamingana.',
  'Ring-tailed lemur': 'Maky',
  'The famous striped tail. It lives in the dry forests and spiny bush of the south, and spends more time on the ground than any other lemur.':
    'Ilay rambo misy tsipika malaza. Mipetraka any amin’ny ala maina sy ala tsilo any atsimo izy, ary izy no gidro mijanona ela indrindra amin’ny tany.',
  'A white leaper of the southern forests. When it has to cross open ground, it bounds sideways on its back legs.':
    'Gidro fotsy mpitsambikina any amin’ny alan’ny atsimo. Rehefa miampita tany malalaka izy, mitsambikina mitsivalana amin’ny tongony aoriana.',
  "Coquerel's sifaka": 'Sifaka Coquerel',
  'White coat, chestnut arms. It lives in the dry forests of the northwest and eats leaves, flowers and fruit.':
    'Volo fotsy, sandry volon-tsakay. Mipetraka any amin’ny ala maina any avaratra andrefana izy ary mihinana ravina, voninkazo ary voankazo.',
  'A loud fruit-eater of the eastern rainforests, and an important seed disperser for the trees it lives in.':
    'Mpihinana voankazo mitabataba any amin’ny ala mando atsinanana, ary manaparitaka ny voan’ireo hazo onenany.',
  'The largest living lemur, famous for its haunting song that carries across the eastern rainforest.':
    'Ny gidro lehibe indrindra mbola velona, malaza amin’ny hirany mahasarika ren-davitra any amin’ny ala mando atsinanana.',
  "Status chips show each species' IUCN Red List category. We check them again before every print run, because categories change.":
    'Ireo marika kely dia mampiseho ny sokajin’ny karazana tsirairay ao amin’ny Lisitra Mena IUCN. Hamarininay indray izy ireo isaky ny hanonta, satria miova ny sokajy.',

  // video
  'Better together': 'Tsara kokoa miaraka',
  'Ring-tailed lemurs live in troops and huddle in tight balls to keep warm. On cool mornings they sit up and face the sun to warm their bellies. Our Maky tee is for them.':
    'Miaina an-tarika ny maky ary mifamihina mba tsy ho mangatsiaka. Amin’ny maraina mangatsiaka, mipetraka manatrika ny masoandro izy ireo mba hanafana ny kibony. Ho azy ireo ny akanjo Maky.',
  'Video:': 'Horonantsary:',
  'on Pexels': 'ao amin’ny Pexels',

  // story
  'Almost everything here': 'Saika ny zava-manan’aina rehetra eto',
  'lives nowhere else.': 'tsy hita any an-kafa.',
  "Roughly 9 in 10 of Madagascar's species are found only on this island. Yet many of us, even here at home, don't know their names.":
    'Eo amin’ny 9 amin’ny 10 amin’ireo karazana zava-manan’aina eto Madagasikara no tsy hita afa-tsy eto amin’ity nosy ity. Kanefa maro amintsika, na eto an-tanindrazana aza, no tsy mahalala ny anarany.',
  "ENDEMIK makes clothes that each tell one species' story. We start with the lemurs, because no animal says Madagascar more clearly, and few are in more trouble.":
    'Manao akanjo ENDEMIK, ka samy mitantara ny tantaran’ny karazana iray avy. Manomboka amin’ny gidro izahay, satria tsy misy biby maneho an’i Madagasikara mazava kokoa, ary vitsy no atahorana kokoa noho izy.',
  'lemur species threatened (IUCN, 2020)': 'karazana gidro atahorana (IUCN, 2020)',
  'Red List code for Endangered, and the start of our name': 'Kaody Lisitra Mena hoe « Atahorana », ary fiandohan’ny anaranay',

  // terms page
  "Terms and conditions":
    "Fepetra ankapobeny",
  "Last updated":
    "Nohavaozina farany",
  "10 December 2026":
    "10 Desambra 2026",
  "These terms apply when you order from ENDEMIK mg or use this website. By placing an order, you agree to them. If anything here is unclear, ask us before you order.":
    "Mihatra ireto fepetra ireto rehefa manafatra amin’ny ENDEMIK mg na mampiasa ity tranonkala ity ianao. Raha manafatra ianao dia manaiky azy ireo. Raha misy tsy mazava, anontanio aloha izahay vao manafatra.",
  "Who we are":
    "Iza izahay",
  "Ordering":
    "Fanafarana",
  "You order by messaging us on WhatsApp, or through the order form on this site, which opens WhatsApp with your message ready to send.":
    "Manafatra ianao amin’ny fandefasana hafatra aminay amin’ny WhatsApp, na amin’ny alalan’ny taratasy fanafarana eto amin’ny tranonkala, izay manokatra ny WhatsApp miaraka amin’ny hafatrao efa vonona halefa.",
  "Your order is confirmed only when we reply to confirm the tee, the size, the quantity, the price and the delivery.":
    "Tsy voamarina ny kaomandinao raha tsy efa namaly izahay nanamafy ny akanjo, ny habe, ny isa, ny vidiny ary ny fanaterana.",
  "Drop 01 is sold as pre-orders. We print after orders are confirmed, and we tell you the expected date when you order. Quantities can be limited. If we cannot fill your order, we tell you and refund anything you paid.":
    "Amidy amin’ny famandrihana mialoha ny Drop 01. Manonta izahay rehefa voamarina ny kaomandy, ary lazainay aminao ny daty andrasana rehefa manafatra ianao. Mety ho voafetra ny isa. Raha tsy vitanay ny kaomandinao, lazainay aminao izany ary averinay izay rehetra efa nalefanao.",
  "Prices and payment":
    "Vidiny sy fandoavana",
  "Prices are in Ariary (Ar). We confirm the price of your order on WhatsApp before you pay.":
    "Amin’ny Ariary (Ar) ny vidiny. Hamafisinay amin’ny WhatsApp ny vidin’ny kaomandinao alohan’ny handoavanao.",
  "We also tell you which payment methods we accept and whether a deposit is needed for a pre-order. This website does not take card payments.":
    "Lazainay koa ny fomba fandoavana ekenay, sy raha ilaina ny loa mialoha amin’ny famandrihana. Tsy mandray fandoavana amin’ny karatra ity tranonkala ity.",
  "Delivery":
    "Fanaterana",
  "We deliver within Madagascar. The cost and the expected time depend on your city, and we confirm both before you pay. For delivery outside Madagascar, ask us first.":
    "Manatitra eto Madagasikara izahay. Miankina amin’ny tanànanao ny saran’ny fanaterana sy ny fotoana andrasana, ary hamafisinay ireo roa ireo alohan’ny handoavanao. Raha any ivelan’i Madagasikara, anontanio aloha izahay.",
  "Please check that your address and phone number are correct. If a parcel is delayed or lost by the delivery service, we work with you and the delivery service to sort it out.":
    "Hamarino tsara fa marina ny adiresinao sy ny laharan-telefaoninao. Raha tara na very ny entana noho ny mpitatitra, hiara-hiasa aminao sy ny mpitatitra izahay hamahana izany.",
  "Sizes and exchanges":
    "Habe sy fanakalozana",
  "Drop 01 tees have an oversized, boxy cut. Check the size guide on each tee, or ask us before you order.":
    "Malalaka sy efa-joro ny endriky ny akanjo Drop 01. Jereo ny torolalana habe amin’ny akanjo tsirairay, na anontanio izahay alohan’ny hanafaranao.",
  "If the size is not right, ask us about an exchange. The tee must be unworn, unwashed and in its original condition. Exchanges depend on stock, and you may need to pay the delivery costs.":
    "Raha tsy mety ny habe, anontanio izahay momba ny fanakalozana. Tsy maintsy mbola tsy nanaovana, tsy nosasana ary mbola amin’ny toetrany voalohany ilay akanjo. Miankina amin’ny tahiry ny fanakalozana, ary mety ho anao ny saran’ny fanaterana.",
  "Faulty or wrong items":
    "Entana misy kilema na diso",
  "If your tee arrives with a printing or sewing fault, or is not what you ordered, tell us on WhatsApp as soon as you can after delivery, with a photo, before washing or wearing it. We replace it, or refund you if we can't.":
    "Raha tonga misy kilema amin’ny fanontana na fanjairana ny akanjonao, na tsy izay nafarinao, lazao aminay amin’ny WhatsApp haingana araka izay azo atao aorian’ny fanaterana, miaraka amin’ny sary, alohan’ny hanasanao na hanaovanao azy. Soloinay izy, na averinay ny volanao raha tsy azo soloina.",
  "This does not affect any rights you have under the law of Madagascar.":
    "Tsy manova ny zo omen’ny lalàna malagasy anao izany.",
  "Care":
    "Fikarakarana",
  "Wash inside out in cold water, do not iron directly on the print, and do not tumble dry. A print that is washed hot or ironed can crack, and that is not a fault.":
    "Sasao mivadika amin’ny rano mangatsiaka, aza aotoina mivantana eo amin’ny sary, ary aza atao anaty milina manamaina. Mety hipoaka ny sary raha sasana amin’ny rano mafana na aotoina, ary tsy kilema izany.",
  "Species information and conservation":
    "Momba ny karazana sy ny fiarovana",
  "Each tee shows a species and its IUCN Red List category. We check the categories again before every print run, but they can change after your tee is printed.":
    "Mampiseho karazana iray sy ny sokajiny ao amin’ny Lisitra Mena IUCN ny akanjo tsirairay. Hamarininay indray ny sokajy isaky ny hanonta, saingy mety hiova izy ireo aorian’ny nanontana ny akanjonao.",
  "The EN badge and the species information are there to raise awareness. ENDEMIK is not affiliated with or endorsed by IUCN.":
    "Natao hanentanana ny marika EN sy ny fampahalalana momba ny karazana. Tsy mifandray amin’ny IUCN ary tsy tohanan’ny IUCN ny ENDEMIK.",
  "Buying a tee does not mean that part of the price goes to a conservation project, unless we clearly say so for that product.":
    "Tsy midika ho mankany amin’ny tetikasa fiarovana ny ampahany amin’ny vidiny ny fividianana akanjo, raha tsy lazainay mazava izany ho an’ilay vokatra.",
  "Reviews":
    "Hevitry ny mpanjifa",
  "If you send us a rating or a review, we publish it only with your permission, under the name and city you agree to. Ask us at any time and we remove it.":
    "Raha mandefa naoty na hevitra aminay ianao, tsy avoakanay raha tsy nahazo alalana taminao, miaraka amin’ny anarana sy tanàna eken’ianao. Angataho amin’ny fotoana rehetra dia esorinay.",
  "Your information":
    "Ny mombamomba anao",
  "When you message us on WhatsApp or by email, we receive your name, your phone number or email address, and what you write. For an order we also need your delivery address.":
    "Rehefa mandefa hafatra aminay amin’ny WhatsApp na mailaka ianao, voaray ny anaranao, ny laharan-telefaoninao na ny adiresy mailakao, ary izay soratanao. Ho an’ny kaomandy, ilainay koa ny adiresy hanaterana.",
  "We use this only to handle your order and to answer you. We do not sell it. We share your name, phone number and address only with the delivery service that brings your parcel.":
    "Ampiasainay ireo mba hikarakarana ny kaomandinao sy hamaliana anao ihany. Tsy amidinay. Ny mpitatitra mitondra ny entanao ihany no omenay ny anaranao, ny laharanao ary ny adiresinao.",
  "WhatsApp and Gmail are run by other companies under their own privacy terms. This site uses no tracking or advertising cookies. It saves only your language choice in your browser. Photos and the video on the site load from Unsplash and Pexels.":
    "Orinasa hafa no mitantana ny WhatsApp sy ny Gmail, araka ny fitsipika momba ny tsiambaratelo azy ireo. Tsy mampiasa cookies fanaraha-maso na dokam-barotra ity tranonkala ity. Ny fiteny nofidinao ihany no tehirizina ao amin’ny navigateur-nao. Avy amin’ny Unsplash sy Pexels ny sary sy ny horonantsary eto.",
  "Designs, logo and photos":
    "Sary, logo ary saripika",
  "The tee designs, the ENDEMIK logo and the text on this site belong to ENDEMIK mg. Do not copy them, or sell items that use them, without our written permission. You are welcome to share photos of yourself wearing our tees.":
    "An’ny ENDEMIK mg ny sary eo amin’ny akanjo, ny logo ENDEMIK ary ny lahatsoratra eto amin’ity tranonkala ity. Aza adika, ary aza mivarotra entana mampiasa azy ireo, raha tsy misy alalana an-tsoratra avy aminay. Afaka mizara sarinao manao ny akanjonay kosa ianao.",
  "Some photos and the video on this site belong to their photographers, who are credited at the bottom of each page.":
    "An’ireo mpaka sary azy ny sasany amin’ny sary sy ny horonantsary eto, ary voatonona eo ambanin’ny pejy tsirairay izy ireo.",
  "Changes and law":
    "Fanovana sy lalàna",
  "We may update these terms. The version on this page when you place your order applies to that order.":
    "Mety havaozinay ireto fepetra ireto. Ny dikan-teny eto amin’ity pejy ity tamin’ny fotoana nanafaranao no mihatra amin’io kaomandy io.",
  "These terms are governed by the laws of Madagascar.":
    "Ny lalàna malagasy no mifehy ireto fepetra ireto.",
  "Questions about these terms or an order:":
    "Fanontaniana momba ireto fepetra ireto na kaomandy iray:",
  "Business name":
    "Anaran’ny orinasa",
  "Address":
    "Adiresy",

  // about us
  "About us":
    "Momba anay",
  "Who we are":
    "Iza izahay",
  "About the name":
    "Momba ny anarana",
  "Endemic in English, endémique in French. Malagasy is written without c or q, so we spelled it with a k. It looks familiar to Malagasy readers and is still easy to read for everyone else.":
    "Endemic amin’ny teny anglisy, endémique amin’ny teny frantsay. Tsy misy c na q ny soratra malagasy, ka k no nampiasainay. Mahazatra ny Malagasy ilay anarana, nefa mora vakiana ho an’ny hafa ihany koa.",
  "EN is the IUCN Red List code for Endangered. It is red because each tee points to the status of the species on it.":
    "EN no kaody ao amin’ny Lisitra Mena IUCN ilazana hoe « Atahorana ». Mena izy satria manondro ny sokajin’ny karazana voapirinty eo aminy ny akanjo tsirairay.",
  "The striped I is the tail of a ring-tailed lemur.":
    "Ilay I misy tsipika dia rambon’ny maky.",

  // reviews
  'Reviews': 'Hevitry ny mpanjifa',
  'review': 'hevitra',
  'reviews': 'hevitra',
  'from customers': 'avy amin’ny mpanjifa',
  'Tap a star': 'Tsindrio kintana iray',
  'Your name': 'Anaranao',
  'City': 'Tanàna',
  'Tee': 'Akanjo',
  'Your review': 'Ny hevitrao',
  'Send my rating on WhatsApp': 'Alefaso amin’ny WhatsApp ny naotiko',
  'Your rating opens WhatsApp with your message ready to send. We only show reviews from real customers, with their permission.':
    'Manokatra ny WhatsApp ny naotinao, efa vonona halefa ny hafatrao. Ny hevitry ny tena mpanjifa ihany no asehonay, rehefa nahazo alalana taminy.',
  'Poor': 'Ratsy',
  'Fair': 'Antonony',
  'Good': 'Tsara',
  'Great': 'Tena tsara',
  'Love it': 'Tiako be',

  // faq
  'Questions': 'Fanontaniana',
  'Something else? Ask us on WhatsApp.': 'Zavatra hafa? Anontanio amin’ny WhatsApp izahay.',
  'How do I order a tee?': 'Ahoana no hanafarana akanjo?',
  "Message us on WhatsApp with the tee and your size, or fill in the short form on the contact page and we'll open WhatsApp with your message ready to send. Pre-orders open soon.":
    'Andefaso hafatra amin’ny WhatsApp izahay, lazao ny akanjo sy ny habenao, na fenoy ilay taratasy fohy ao amin’ny pejy fifandraisana dia hisokatra ny WhatsApp miaraka amin’ny hafatrao efa vonona. Hisokatra tsy ho ela ny famandrihana.',
  'What does "oversized fit" mean?': 'Inona no dikan’ny hoe « malalaka »?',
  'Dropped shoulders, wide sleeves that fall to the elbow, and a boxy body that is longer than a regular tee. Take your usual size for the relaxed look, or one size down for a closer fit.':
    'Soroka midina, tanany malalaka hatramin’ny kiho, ary vatana efa-joro lava kokoa noho ny akanjo mahazatra. Raiso ny habe fanaonao raha tianao malalaka, na habe iray ambany raha tianao mifanentana kokoa.',
  'How much does a tee cost?': 'Ohatrinona ny akanjo iray?',
  "We'll share the price when pre-orders open. Message us on WhatsApp to hear first.":
    'Hambaranay ny vidiny rehefa misokatra ny famandrihana. Andefaso hafatra amin’ny WhatsApp izahay raha te ho fantatrao voalohany.',
  'What do EN and CR mean?': 'Inona no dikan’ny EN sy CR?',
  "They are IUCN Red List categories: EN is Endangered and CR is Critically Endangered. We check every species' status again before each print run.":
    'Sokajy ao amin’ny Lisitra Mena IUCN ireo: EN dia « Atahorana » ary CR dia « Tena atahorana ». Hamarininay indray ny sokajin’ny karazana tsirairay isaky ny hanonta.',
  'Do you deliver to my city?': 'Manatitra any amin’ny tanànako ve ianareo?',
  "Ask us on WhatsApp with your city and we'll tell you the delivery options.": 'Anontanio amin’ny WhatsApp izahay, lazao ny tanànanao, dia holazainay ny fomba fanaterana.',

  // join + footer
  'Want one?': 'Mila iray ve ianao?',
  'Message us on WhatsApp to reserve your size, or follow EndemiK mg on Facebook for news and new species.':
    'Andefaso hafatra amin’ny WhatsApp izahay hamandrihana ny habenao, na araho ny EndemiK mg amin’ny Facebook hahalalana ny vaovao sy ireo karazana vaovao.',
  'Message on WhatsApp': 'Hafatra amin’ny WhatsApp',
  'All contacts': 'Fifandraisana rehetra',
  'Rare by nature. Made in the spirit of Madagascar.': 'Tsy fahita noho ny natiorany. Natao araka ny fanahin’i Madagasikara.',
  'Explore': 'Hijery',
  'Photos': 'Sary',
  'Photo': 'Sary',
  'From Unsplash by': 'Avy amin’ny Unsplash, nalain’i',
  'and': 'sy',
  'Lookbook photos by': 'Sarin’ny lookbook nalain’i',
  'and here': 'sy eto',
  'Blank tees for the mockups by': 'Akanjo tsotra ho an’ny maquette nalain’i',
  'Models wearing the tees by': 'Modely manao ireo akanjo, nalain’i',
  'Lemur video by': 'Horonantsarin’ny gidro nalain’i',
  'on Pexels.': 'ao amin’ny Pexels.',
  'Tee artwork by ENDEMIK.': 'Sary amin’ny akanjo nataon’ny ENDEMIK.',
  'The EN badge refers to the Red List category code only. ENDEMIK is not affiliated with or endorsed by IUCN.':
    'Ny marika EN dia manondro ny kaodin’ny sokajy ao amin’ny Lisitra Mena ihany. Tsy mifandray amin’ny IUCN ary tsy tohanan’ny IUCN ny ENDEMIK.',
  'Ruffed lemur by': 'Varikandana nalain’i',
  'on Unsplash.': 'ao amin’ny Unsplash.',

  // contact page
  'Say hi': 'Manaova salama',
  'Reserve a tee from the Lemur Drop, ask about sizes, or tell us which species should come next. WhatsApp is the fastest way to reach us.':
    'Hamandriha akanjo amin’ny Drop Gidro, manontania momba ny habe, na lazao aminay izay karazana manaraka. Ny WhatsApp no fomba haingana indrindra hifandraisana aminay.',
  'Fastest reply. Orders and sizes.': 'Valiny haingana indrindra. Kaomandy sy habe.',
  'Chat on WhatsApp →': 'Hiresaka amin’ny WhatsApp →',
  'News, drops and behind the scenes.': 'Vaovao, drop ary ny ao ambadika.',
  'Visit the page →': 'Hitsidika ny pejy →',
  'Coming soon': 'Ho avy tsy ho ela',
  'One species per post.': 'Karazana iray isaky ny lahatsoratra.',
  'Not live yet': 'Mbola tsy misy',
  'Wholesale, press and partners.': 'Varotra ambongadiny, mpanao gazety ary mpiara-miasa.',
  'Write to us →': 'Manorata aminay →',
  'Reserve a tee': 'Hamandrika akanjo',
  "Pick a tee and a size. We'll open WhatsApp with your message ready to send.": 'Fidio ny akanjo sy ny habe. Hisokatra ny WhatsApp miaraka amin’ny hafatrao efa vonona halefa.',
  'Maky tee (ring-tailed lemur)': 'Akanjo Maky (maky)',
  'Stay Nosy tee (aye-aye)': 'Akanjo Stay Nosy (aye-aye)',
  "Sifaka tee (Verreaux's sifaka)": 'Akanjo Sifaka (sifaka)',
  'Ruffed tee (black-and-white ruffed lemur)': 'Akanjo Ruffed (varikandana)',
  'Size': 'Habe',
  'Message (optional)': 'Hafatra (tsy voatery)',
  'Send on WhatsApp': 'Alefaso amin’ny WhatsApp',

  // placeholders
  'Optional': 'Tsy voatery',
  'Fit, fabric, print, delivery...': 'Endrika, lamba, sary, fanaterana...',
  'City, quantity, questions...': 'Tanàna, isa, fanontaniana...',

  // association identity (December 2026)
  'What we do': 'Ny ataonay',
  'Support us': 'Manohana anay',
  'See what we do': 'Jereo ny ataonay',
  'Email us': 'Mandefasa mailaka',
  'Message on WhatsApp': 'Manorata amin’ny WhatsApp',
  'From 2027': 'Manomboka amin’ny 2027',
  'from 2027': 'manomboka amin’ny 2027',
  'Now': 'Izao',

  // Home and association profile
  "Conservation in Madagascar": "Fiarovana ny natiora eto Madagasikara",
  "Protect what’s found": "Arovy ny zavaboary",
  "nowhere else.": "eto amintsika ihany.",
  "We’re a Malagasy conservation initiative connecting students and forest communities with the species that share our island.": "Ezaka malagasy ny ENDEMIK mg. Mampiray ny mpianatra sy ny mponina manodidina ny ala izahay mba hiaro ny zavaboary eto amin’ny nosintsika.",
  "Explore our work": "Jereo ny ataonay",
  "Meet the lemurs": "Fantaro ny gidro",
  "ENDEMIK mg is a Malagasy conservation initiative based between Farafangana and Ranomafana in southeastern Madagascar.": "Ny ENDEMIK mg dia hetsika malagasy ho fiarovana ny zavaboary, miorina eo anelanelan’i Farafangana sy Ranomafana, any atsimoatsinanan’i Madagasikara.",
  "We began with a simple idea. A lemur on a T-shirt might catch your eye. Turn the shirt over and you’ll find its name, where it lives and how threatened it is.": "Hevitra tsotra no niainganay. Misarika ny maso ny sarin’ny gidro eo anoloan’ny akanjo. Rehefa avadika ilay akanjo dia hita eo ny anarany, ny toerana onenany ary ny loza mananontanona azy.",
  "Our next step is to bring students into the rainforest and work with local families to restore native forest. We’re preparing to launch the Field School and Nosy Ala in 2027.": "Mikasa hitondra mpianatra any anaty ala mando izahay ary hiara-miasa amin’ny fianakaviana eny an-toerana hamerenana ny ala voajanahary. Eo am-panomanana ny fanombohan’ny Sekoly an-kianja sy Nosy Ala amin’ny 2027 izahay.",
  "Malagasy university students will spend ten days in the rainforest, learning field methods in Malagasy. Each student will then have three months of mentoring for a research project.": "Hianatra ny fomba fanaovana fikarohana an-kianja amin’ny teny malagasy mandritra ny folo andro any anaty ala mando ireo mpianatra eny amin’ny oniversite. Hotohanana mandritra ny telo volana izy ireo avy eo amin’ny tetikasam-pikarohany.",
  "We plan to work with local families to grow small islands of native trees beside existing forest. Birds, bats and lemurs can carry seeds from one island to the next.": "Mikasa hiara-hamboly hazo zanatany amin’ny fianakaviana eny an-toerana izahay, ka hamorona nosy ala kely eny amin’ny sisin’ala. Afaka manaparitaka ny voa avy amin’ny nosy iray mankany amin’ny iray hafa ny vorona, ny ramanavy ary ny gidro.",
  "Our first collection features four lemurs. Each tee pairs an illustration with a field label showing the species’ scientific name, habitat and conservation status.": "Gidro efatra no asehon’ny andian’akanjo voalohany. Misy sary sy fanazavana momba ny anarana siantifika, ny toeram-ponenana ary ny sata fiarovana ny karazana tsirairay eo amin’ny akanjo.",
  "Both field programs are planned for 2027. We’ll share our progress and results here.": "Kasaina hatomboka amin’ny 2027 ireo fandaharanasa roa eny an-kianja. Hizara ny fandrosoana sy ny vokatra eto izahay.",
  "ENDEMIK mg is a conservation initiative from Madagascar in the process of registering as an association. Among other activities, we make and sell tees about the island's endemic species. These terms cover tee orders.": "Ny ENDEMIK mg dia hetsika malagasy ho fiarovana ny zavaboary ary eo am-pisoratana anarana ho fikambanana. Mamorona sy mivarotra akanjo momba ireo karazana tsy hita afa-tsy eto Madagasikara izahay. Mihatra amin’ny fanafarana akanjo ireto fepetra ireto.",
  "Endemik Field School": "Sekoly an-kianja Endemik",
  "Endemik wear": "Akanjo Endemik",
  "We are setting ENDEMIK mg up as a registered association. Until it has its own bank account, we are not taking donations through this site. Here is how you can help now.": "Eo am-pisoratana anarana ho fikambanana ny ENDEMIK mg. Mandra-pisian’ny kaonty bankiny manokana dia tsy mandray fanomezana amin’ity tranonkala ity izahay. Ireto no azonao atao hanohanana anay.",
  "Partner with us": "Miaraha miasa aminay",
  "Fund a program": "Mamatsia vola fandaharanasa",
  "Lend equipment or time": "Ampindramo fitaovana na manokàna fotoana",
  "Wear the story": "Anaovy ny akanjo",
  "Universities, parks, research stations and villages: we want to plan the Field School and the forest islands with you.": "Manasa ny oniversite, ny valan-javaboary, ny tobim-pikarohana ary ny tanàna hiara-handrafitra ny Sekoly an-kianja sy Nosy Ala aminay izahay.",
  "Funders and donors: we can send our concept note, budget and plans for 2027 to 2029.": "Azonay alefa amin’ny mpamatsy vola ny famintinana ny tetikasa, ny tetibola ary ny drafitra ho an’ny 2027 hatramin’ny 2029.",
  "Binoculars, GPS units, field guides, sound recorders, or a few days of teaching in the field.": "Mila masolavitra, GPS, boky famantarana karazana, fitaovana fandraisam-peo na olona afaka mampianatra eny an-kianja mandritra ny andro vitsivitsy izahay.",
  "Reserve a Drop 01 tee and wear a Malagasy species where people will ask about it.": "Mamandriha akanjo Drop 01 ary ampahafantaro ny hafa ny zavaboary malagasy hita eo aminy.",
  "A Malagasy conservation association. Field School, forest islands and lemur tees.": "Fikambanana malagasy miaro ny zavaboary. Sekoly an-kianja, Nosy Ala ary akanjo misy sarina gidro.",

};

export const DICT = { fr: FR, mg: MG };
