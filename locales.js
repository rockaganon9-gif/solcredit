export const languages = [
  { code: "fr", locale: "fr-FR", label: "Français" },
  { code: "el", locale: "el-GR", label: "Ελληνικά" },
  { code: "ro", locale: "ro-RO", label: "Română" },
  { code: "de", locale: "de-DE", label: "Deutsch" },
  { code: "sk", locale: "sk-SK", label: "Slovenčina" },
  { code: "es", locale: "es-ES", label: "Español" },
  { code: "it", locale: "it-IT", label: "Italiano" },
  { code: "bg", locale: "bg-BG", label: "Български" },
  { code: "en", locale: "en-GB", label: "English" }
];

export const translations = {
  fr: {
    languageLabel: "Langue du site", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu",
    navOffers: "Nos offres", navLogin: "Espace client", navRegister: "Créer un compte", navContact: "Contact", navSimulate: "Simuler mon prêt",
    heroEyebrow: "UN FINANCEMENT QUI VOUS RESSEMBLE", heroTitle: "Vos projets méritent", heroHighlight: "un nouveau départ.", heroIntro: "Estimez votre prêt en quelques instants et prenez le temps de choisir ce qui vous convient.", heroCta: "Découvrir ma mensualité", heroTrust: "Une simulation simple, sans engagement", heroCaption: "Des solutions à étudier selon votre projet et votre situation.",
    offersEyebrow: "DES SOLUTIONS POUR VOS PROJETS", offersTitle: "Quel que soit votre projet, commencez par une simulation.", offersIntro: "Les exemples ci-dessous sont informatifs et ne constituent ni une offre ni une promesse d’acceptation.", discover: "Découvrir",
    offers: [
      ["PROJET PERSONNEL", "Prêt personnel", "Pour les dépenses personnelles et les projets du quotidien."],
      ["MOBILITÉ", "Prêt auto", "Pour étudier le financement d’un véhicule neuf ou d’occasion."],
      ["LOGEMENT", "Prêt immobilier", "Pour préparer un projet immobilier, sous réserve d’étude."],
      ["HABITAT", "Prêt travaux", "Pour estimer un budget de rénovation ou d’aménagement."],
      ["ACTIVITÉ", "Prêt professionnel", "Pour les besoins d’une activité, selon les conditions du prêteur."]
    ],
    testimonialsEyebrow: "EXEMPLES DE PRÉSENTATION", testimonialsTitle: "Des retours venus de toute l’Europe.", testimonialsDisclosure: "Ces huit témoignages et portraits sont fictifs et servent uniquement à illustrer le défilement.", photoCredit: "Portraits illustratifs :", previous: "Précédent", next: "Suivant",
    simEyebrow: "FAITES LE PREMIER PAS", simTitle: "Votre simulation,", simHighlight: "en toute clarté.", simIntro: "Ajustez le montant et la durée pour obtenir une estimation indicative de vos mensualités.", amountLabel: "Montant souhaité", durationLabel: "Durée de remboursement", year: "an", years: "ans", amountMin: "2 000 €", amountMax: "550 000 €", durationMin: "1 an", durationMax: "10 ans", simNote: "Exemple indicatif calculé avec un taux annuel fixe de 2 %. Le taux et l’éligibilité doivent être confirmés par un prêteur habilité.", resultLabel: "VOTRE MENSUALITÉ ESTIMÉE", during: "pendant", totalLabel: "MONTANT TOTAL ESTIMÉ", clientCta: "Accéder à mon espace client",
    contactEyebrow: "UNE QUESTION ?", contactTitle: "Contactez-nous", contactHighlight: "par e-mail ou messagerie.", contactIntro: "Pour toute question générale, contactez-nous par e-mail, WhatsApp ou Viber. N’envoyez pas de documents personnels par ces canaux.", email: "E-mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Retour en haut", hello: "Bonjour", logout: "Déconnexion", accountTitle: "Espace client", loginTitle: "Se connecter", registerTitle: "Créer un compte", accountNotice: "Votre simulation a été réalisée. Aucun prêt n’est approuvé par cette démonstration.", name: "Nom", emailLabel: "Adresse e-mail", password: "Mot de passe", loginSubmit: "Se connecter", registerSubmit: "Créer mon compte", haveAccount: "J’ai déjà un compte", needAccount: "Créer un compte", close: "Fermer", authError: "Impossible de continuer. Vérifiez vos informations et réessayez."
  },
  el: {
    languageLabel: "Γλώσσα ιστοτόπου", openMenu: "Άνοιγμα μενού", closeMenu: "Κλείσιμο μενού",
    navOffers: "Οι λύσεις μας", navLogin: "Λογαριασμός πελάτη", navRegister: "Δημιουργία λογαριασμού", navContact: "Επικοινωνία", navSimulate: "Υπολογισμός δανείου",
    heroEyebrow: "ΧΡΗΜΑΤΟΔΟΤΗΣΗ ΣΤΑ ΜΕΤΡΑ ΣΑΣ", heroTitle: "Τα σχέδιά σας αξίζουν", heroHighlight: "μια νέα αρχή.", heroIntro: "Υπολογίστε ενδεικτικά τη δόση σας και επιλέξτε με τον χρόνο σας.", heroCta: "Δείτε την εκτιμώμενη δόση", heroTrust: "Απλός υπολογισμός, χωρίς δέσμευση", heroCaption: "Λύσεις προς εξέταση ανάλογα με το σχέδιο και την περίπτωσή σας.",
    offersEyebrow: "ΛΥΣΕΙΣ ΓΙΑ ΤΑ ΣΧΕΔΙΑ ΣΑΣ", offersTitle: "Όποιο κι αν είναι το σχέδιό σας, ξεκινήστε με έναν υπολογισμό.", offersIntro: "Τα παραδείγματα είναι ενδεικτικά και δεν αποτελούν προσφορά ή υπόσχεση έγκρισης.", discover: "Μάθετε περισσότερα",
    offers: [
      ["ΠΡΟΣΩΠΙΚΟ ΣΧΕΔΙΟ", "Προσωπικό δάνειο", "Για προσωπικά έξοδα και καθημερινά σχέδια."],
      ["ΜΕΤΑΚΙΝΗΣΗ", "Δάνειο αυτοκινήτου", "Για τη διερεύνηση χρηματοδότησης νέου ή μεταχειρισμένου οχήματος."],
      ["ΚΑΤΟΙΚΙΑ", "Στεγαστικό δάνειο", "Για τον σχεδιασμό αγοράς κατοικίας, κατόπιν αξιολόγησης."],
      ["ΣΠΙΤΙ", "Δάνειο ανακαίνισης", "Για εκτίμηση προϋπολογισμού ανακαίνισης ή διαμόρφωσης."],
      ["ΕΠΙΧΕΙΡΗΣΗ", "Επαγγελματικό δάνειο", "Για ανάγκες επιχείρησης, σύμφωνα με τους όρους του δανειστή."]
    ],
    testimonialsEyebrow: "ΕΝΔΕΙΚΤΙΚΑ ΠΑΡΑΔΕΙΓΜΑΤΑ", testimonialsTitle: "Σχόλια από όλη την Ευρώπη.", testimonialsDisclosure: "Οι οκτώ μαρτυρίες και τα πορτρέτα είναι φανταστικά και χρησιμοποιούνται μόνο για την παρουσίαση της κύλισης.", photoCredit: "Ενδεικτικά πορτρέτα:", previous: "Προηγούμενο", next: "Επόμενο",
    simEyebrow: "ΚΑΝΤΕ ΤΟ ΠΡΩΤΟ ΒΗΜΑ", simTitle: "Ο υπολογισμός σας,", simHighlight: "με σαφήνεια.", simIntro: "Ρυθμίστε το ποσό και τη διάρκεια για μια ενδεικτική εκτίμηση των δόσεων.", amountLabel: "Επιθυμητό ποσό", durationLabel: "Διάρκεια αποπληρωμής", year: "έτος", years: "έτη", amountMin: "2.000 €", amountMax: "550.000 €", durationMin: "1 έτος", durationMax: "10 έτη", simNote: "Ενδεικτικό παράδειγμα με σταθερό ετήσιο επιτόκιο 2%. Το επιτόκιο και η επιλεξιμότητα πρέπει να επιβεβαιωθούν από αδειοδοτημένο δανειστή.", resultLabel: "ΕΚΤΙΜΩΜΕΝΗ ΜΗΝΙΑΙΑ ΔΟΣΗ", during: "για", totalLabel: "ΕΚΤΙΜΩΜΕΝΟ ΣΥΝΟΛΙΚΟ ΠΟΣΟ", clientCta: "Μετάβαση στον λογαριασμό",
    contactEyebrow: "ΕΧΕΤΕ ΕΡΩΤΗΣΗ;", contactTitle: "Επικοινωνήστε μαζί μας", contactHighlight: "με e-mail ή μήνυμα.", contactIntro: "Για γενικές ερωτήσεις, επικοινωνήστε μαζί μας με e-mail, WhatsApp ή Viber. Μην στέλνετε προσωπικά έγγραφα μέσω αυτών των καναλιών.", email: "E-mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Επιστροφή στην κορυφή", hello: "Γεια σας", logout: "Αποσύνδεση", accountTitle: "Λογαριασμός πελάτη", loginTitle: "Σύνδεση", registerTitle: "Δημιουργία λογαριασμού", accountNotice: "Ο υπολογισμός ολοκληρώθηκε. Αυτή η επίδειξη δεν εγκρίνει δάνειο.", name: "Όνομα", emailLabel: "Διεύθυνση e-mail", password: "Κωδικός πρόσβασης", loginSubmit: "Σύνδεση", registerSubmit: "Δημιουργία λογαριασμού", haveAccount: "Έχω ήδη λογαριασμό", needAccount: "Δημιουργία λογαριασμού", close: "Κλείσιμο", authError: "Δεν ήταν δυνατή η συνέχεια. Ελέγξτε τα στοιχεία σας και δοκιμάστε ξανά."
  },
  ro: {
    languageLabel: "Limba site-ului", openMenu: "Deschide meniul", closeMenu: "Închide meniul",
    navOffers: "Ofertele noastre", navLogin: "Cont client", navRegister: "Creează un cont", navContact: "Contact", navSimulate: "Simulează un împrumut",
    heroEyebrow: "FINANȚARE POTRIVITĂ PENTRU TINE", heroTitle: "Proiectele tale merită", heroHighlight: "un nou început.", heroIntro: "Estimează rata în câteva momente și alege în ritmul tău.", heroCta: "Vezi rata estimată", heroTrust: "Simulare simplă, fără obligații", heroCaption: "Soluții de analizat în funcție de proiectul și situația ta.",
    offersEyebrow: "SOLUȚII PENTRU PROIECTELE TALE", offersTitle: "Indiferent de proiect, începe cu o simulare.", offersIntro: "Exemplele sunt informative și nu reprezintă o ofertă sau o promisiune de aprobare.", discover: "Descoperă",
    offers: [
      ["PROIECT PERSONAL", "Credit personal", "Pentru cheltuieli personale și proiecte de zi cu zi."],
      ["MOBILITATE", "Credit auto", "Pentru analizarea finanțării unui vehicul nou sau second-hand."],
      ["LOCUINȚĂ", "Credit imobiliar", "Pentru planificarea unui proiect imobiliar, în urma evaluării."],
      ["CASĂ", "Credit pentru renovare", "Pentru estimarea unui buget de renovare sau amenajare."],
      ["AFACERI", "Credit profesional", "Pentru nevoile unei activități, conform condițiilor creditorului."]
    ],
    testimonialsEyebrow: "EXEMPLE DE PREZENTARE", testimonialsTitle: "Păreri din toată Europa.", testimonialsDisclosure: "Cele opt mărturii și portrete sunt fictive și ilustrează doar derularea.", photoCredit: "Portrete ilustrative:", previous: "Anterior", next: "Următor",
    simEyebrow: "FĂ PRIMUL PAS", simTitle: "Simularea ta,", simHighlight: "cu claritate.", simIntro: "Ajustează suma și durata pentru o estimare orientativă a ratelor.", amountLabel: "Suma dorită", durationLabel: "Durata rambursării", year: "an", years: "ani", amountMin: "2.000 €", amountMax: "550.000 €", durationMin: "1 an", durationMax: "10 ani", simNote: "Exemplu orientativ calculat cu o dobândă anuală fixă de 2%. Dobânda și eligibilitatea trebuie confirmate de un creditor autorizat.", resultLabel: "RATA LUNARĂ ESTIMATĂ", during: "timp de", totalLabel: "TOTAL ESTIMAT", clientCta: "Accesează contul client",
    contactEyebrow: "AI O ÎNTREBARE?", contactTitle: "Contactează-ne", contactHighlight: "prin e-mail sau mesagerie.", contactIntro: "Pentru întrebări generale, scrie-ne prin e-mail, WhatsApp sau Viber. Nu trimite documente personale prin aceste canale.", email: "E-mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Înapoi sus", hello: "Bună", logout: "Deconectare", accountTitle: "Cont client", loginTitle: "Autentificare", registerTitle: "Creează un cont", accountNotice: "Simularea a fost realizată. Această demonstrație nu aprobă împrumuturi.", name: "Nume", emailLabel: "Adresă de e-mail", password: "Parolă", loginSubmit: "Autentificare", registerSubmit: "Creează contul", haveAccount: "Am deja un cont", needAccount: "Creează un cont", close: "Închide", authError: "Nu se poate continua. Verifică datele și încearcă din nou."
  },
  de: {
    languageLabel: "Seitensprache", openMenu: "Menü öffnen", closeMenu: "Menü schließen",
    navOffers: "Unsere Angebote", navLogin: "Kundenbereich", navRegister: "Konto erstellen", navContact: "Kontakt", navSimulate: "Kredit berechnen",
    heroEyebrow: "FINANZIERUNG, DIE ZU IHNEN PASST", heroTitle: "Ihre Vorhaben verdienen", heroHighlight: "einen Neuanfang.", heroIntro: "Schätzen Sie Ihre Rate in wenigen Augenblicken und entscheiden Sie in Ruhe.", heroCta: "Geschätzte Rate ansehen", heroTrust: "Einfache, unverbindliche Berechnung", heroCaption: "Möglichkeiten, die je nach Vorhaben und persönlicher Situation geprüft werden können.",
    offersEyebrow: "LÖSUNGEN FÜR IHRE VORHABEN", offersTitle: "Was auch immer Sie planen: Beginnen Sie mit einer Berechnung.", offersIntro: "Die Beispiele dienen nur zur Information und sind weder ein Angebot noch eine Zusage.", discover: "Mehr erfahren",
    offers: [
      ["PERSÖNLICHES VORHABEN", "Privatkredit", "Für persönliche Ausgaben und Vorhaben im Alltag."],
      ["MOBILITÄT", "Autokredit", "Zur Prüfung der Finanzierung eines Neu- oder Gebrauchtwagens."],
      ["WOHNEN", "Immobilienkredit", "Zur Vorbereitung eines Immobilienvorhabens, vorbehaltlich einer Prüfung."],
      ["WOHNRAUM", "Renovierungskredit", "Zur Einschätzung eines Renovierungs- oder Umbau-Budgets."],
      ["GESCHÄFT", "Unternehmenskredit", "Für geschäftliche Bedürfnisse gemäß den Bedingungen des Kreditgebers."]
    ],
    testimonialsEyebrow: "BEISPIELE", testimonialsTitle: "Rückmeldungen aus ganz Europa.", testimonialsDisclosure: "Diese acht Erfahrungsberichte und Porträts sind frei erfunden und dienen nur der Illustration des Laufbands.", photoCredit: "Beispielporträts:", previous: "Zurück", next: "Weiter",
    simEyebrow: "MACHEN SIE DEN ERSTEN SCHRITT", simTitle: "Ihre Berechnung,", simHighlight: "klar und transparent.", simIntro: "Passen Sie Betrag und Laufzeit an, um eine unverbindliche Ratenschätzung zu erhalten.", amountLabel: "Gewünschter Betrag", durationLabel: "Rückzahlungsdauer", year: "Jahr", years: "Jahre", amountMin: "2.000 €", amountMax: "550.000 €", durationMin: "1 Jahr", durationMax: "10 Jahre", simNote: "Beispielrechnung mit einem festen Jahreszins von 2 %. Zinssatz und Berechtigung müssen von einem zugelassenen Kreditgeber bestätigt werden.", resultLabel: "GESCHÄTZTE MONATSRATE", during: "für", totalLabel: "GESCHÄTZTER GESAMTBETRAG", clientCta: "Zum Kundenbereich",
    contactEyebrow: "NOCH EINE FRAGE?", contactTitle: "Kontaktieren Sie uns", contactHighlight: "per E-Mail oder Messenger.", contactIntro: "Bei allgemeinen Fragen erreichen Sie uns per E-Mail, WhatsApp oder Viber. Bitte senden Sie über diese Kanäle keine persönlichen Dokumente.", email: "E-Mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Nach oben", hello: "Hallo", logout: "Abmelden", accountTitle: "Kundenbereich", loginTitle: "Anmelden", registerTitle: "Konto erstellen", accountNotice: "Die Berechnung ist abgeschlossen. Diese Demo genehmigt keine Kredite.", name: "Name", emailLabel: "E-Mail-Adresse", password: "Passwort", loginSubmit: "Anmelden", registerSubmit: "Konto erstellen", haveAccount: "Ich habe bereits ein Konto", needAccount: "Konto erstellen", close: "Schließen", authError: "Vorgang nicht möglich. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut."
  },
  sk: {
    languageLabel: "Jazyk stránky", openMenu: "Otvoriť ponuku", closeMenu: "Zavrieť ponuku",
    navOffers: "Naše ponuky", navLogin: "Klientska zóna", navRegister: "Vytvoriť účet", navContact: "Kontakt", navSimulate: "Vypočítať úver",
    heroEyebrow: "FINANCOVANIE, KTORÉ VÁM VYHOVUJE", heroTitle: "Vaše plány si zaslúžia", heroHighlight: "nový začiatok.", heroIntro: "Vypočítajte si orientačnú splátku a rozhodujte sa vlastným tempom.", heroCta: "Zobraziť odhad splátky", heroTrust: "Jednoduchá simulácia bez záväzkov", heroCaption: "Možnosti na posúdenie podľa vášho plánu a situácie.",
    offersEyebrow: "RIEŠENIA PRE VAŠE PLÁNY", offersTitle: "Nech už plánujete čokoľvek, začnite simuláciou.", offersIntro: "Príklady sú informatívne a nepredstavujú ponuku ani prísľub schválenia.", discover: "Zistiť viac",
    offers: [
      ["OSOBNÝ PLÁN", "Osobný úver", "Na osobné výdavky a každodenné plány."],
      ["MOBILITA", "Úver na auto", "Na posúdenie financovania nového alebo ojazdeného vozidla."],
      ["BÝVANIE", "Hypotekárny úver", "Na prípravu projektu bývania po individuálnom posúdení."],
      ["DOMOV", "Úver na rekonštrukciu", "Na odhad rozpočtu rekonštrukcie alebo úprav."],
      ["PODNIKANIE", "Podnikateľský úver", "Na potreby podnikania podľa podmienok veriteľa."]
    ],
    testimonialsEyebrow: "ILUSTRAČNÉ PRÍKLADY", testimonialsTitle: "Ohlasy z celej Európy.", testimonialsDisclosure: "Týchto osem referencií a portrétov je vymyslených a slúži iba na ilustráciu posúvania.", photoCredit: "Ilustračné portréty:", previous: "Predchádzajúci", next: "Ďalší",
    simEyebrow: "UROBTE PRVÝ KROK", simTitle: "Vaša simulácia,", simHighlight: "prehľadne.", simIntro: "Upravte sumu a dobu splácania a získajte orientačný odhad splátok.", amountLabel: "Požadovaná suma", durationLabel: "Doba splácania", year: "rok", years: "rokov", amountMin: "2 000 €", amountMax: "550 000 €", durationMin: "1 rok", durationMax: "10 rokov", simNote: "Orientačný príklad s pevnou ročnou úrokovou sadzbou 2 %. Sadzbu a oprávnenosť musí potvrdiť oprávnený veriteľ.", resultLabel: "ODHADOVANÁ MESAČNÁ SPLÁTKA", during: "počas", totalLabel: "ODHADOVANÁ CELKOVÁ SUMA", clientCta: "Prejsť do klientskej zóny",
    contactEyebrow: "MÁTE OTÁZKU?", contactTitle: "Kontaktujte nás", contactHighlight: "e-mailom alebo správou.", contactIntro: "Všeobecné otázky nám pošlite e-mailom, cez WhatsApp alebo Viber. Cez tieto kanály neposielajte osobné dokumenty.", email: "E-mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Späť na začiatok", hello: "Dobrý deň", logout: "Odhlásiť sa", accountTitle: "Klientska zóna", loginTitle: "Prihlásiť sa", registerTitle: "Vytvoriť účet", accountNotice: "Simulácia je hotová. Táto ukážka neschvaľuje úvery.", name: "Meno", emailLabel: "E-mailová adresa", password: "Heslo", loginSubmit: "Prihlásiť sa", registerSubmit: "Vytvoriť účet", haveAccount: "Už mám účet", needAccount: "Vytvoriť účet", close: "Zavrieť", authError: "Nedá sa pokračovať. Skontrolujte údaje a skúste to znova."
  },
  es: {
    languageLabel: "Idioma del sitio", openMenu: "Abrir el menú", closeMenu: "Cerrar el menú",
    navOffers: "Nuestras opciones", navLogin: "Área de clientes", navRegister: "Crear una cuenta", navContact: "Contacto", navSimulate: "Simular mi préstamo",
    heroEyebrow: "UNA FINANCIACIÓN A TU MEDIDA", heroTitle: "Tus proyectos merecen", heroHighlight: "un nuevo comienzo.", heroIntro: "Calcula una cuota estimada en unos instantes y decide con calma.", heroCta: "Ver mi cuota estimada", heroTrust: "Simulación sencilla y sin compromiso", heroCaption: "Opciones que se estudiarán según tu proyecto y situación.",
    offersEyebrow: "SOLUCIONES PARA TUS PROYECTOS", offersTitle: "Sea cual sea tu proyecto, empieza con una simulación.", offersIntro: "Estos ejemplos son informativos y no constituyen una oferta ni una promesa de aprobación.", discover: "Descubrir",
    offers: [
      ["PROYECTO PERSONAL", "Préstamo personal", "Para gastos personales y proyectos cotidianos."],
      ["MOVILIDAD", "Préstamo para coche", "Para estudiar la financiación de un vehículo nuevo o usado."],
      ["VIVIENDA", "Préstamo inmobiliario", "Para preparar un proyecto inmobiliario, sujeto a evaluación."],
      ["HOGAR", "Préstamo para reformas", "Para estimar un presupuesto de reforma o acondicionamiento."],
      ["ACTIVIDAD", "Préstamo profesional", "Para necesidades empresariales según las condiciones del prestamista."]
    ],
    testimonialsEyebrow: "EJEMPLOS ILUSTRATIVOS", testimonialsTitle: "Opiniones de toda Europa.", testimonialsDisclosure: "Estos ocho testimonios y retratos son ficticios y solo sirven para ilustrar el desplazamiento.", photoCredit: "Retratos ilustrativos:", previous: "Anterior", next: "Siguiente",
    simEyebrow: "DA EL PRIMER PASO", simTitle: "Tu simulación,", simHighlight: "con claridad.", simIntro: "Ajusta el importe y el plazo para obtener una estimación orientativa de las cuotas.", amountLabel: "Importe deseado", durationLabel: "Plazo de devolución", year: "año", years: "años", amountMin: "2.000 €", amountMax: "550.000 €", durationMin: "1 año", durationMax: "10 años", simNote: "Ejemplo orientativo calculado con un tipo anual fijo del 2 %. Un prestamista autorizado debe confirmar el tipo y la elegibilidad.", resultLabel: "CUOTA MENSUAL ESTIMADA", during: "durante", totalLabel: "IMPORTE TOTAL ESTIMADO", clientCta: "Acceder a mi área de cliente",
    contactEyebrow: "¿ALGUNA PREGUNTA?", contactTitle: "Contacta con nosotros", contactHighlight: "por correo o mensajería.", contactIntro: "Para consultas generales, escríbenos por correo electrónico, WhatsApp o Viber. No envíes documentos personales por estos canales.", email: "Correo electrónico", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Volver arriba", hello: "Hola", logout: "Cerrar sesión", accountTitle: "Área de clientes", loginTitle: "Iniciar sesión", registerTitle: "Crear una cuenta", accountNotice: "La simulación está lista. Esta demostración no aprueba préstamos.", name: "Nombre", emailLabel: "Correo electrónico", password: "Contraseña", loginSubmit: "Iniciar sesión", registerSubmit: "Crear cuenta", haveAccount: "Ya tengo una cuenta", needAccount: "Crear una cuenta", close: "Cerrar", authError: "No se puede continuar. Comprueba tus datos e inténtalo de nuevo."
  },
  it: {
    languageLabel: "Lingua del sito", openMenu: "Apri il menu", closeMenu: "Chiudi il menu",
    navOffers: "Le nostre soluzioni", navLogin: "Area clienti", navRegister: "Crea un account", navContact: "Contatti", navSimulate: "Simula il prestito",
    heroEyebrow: "UN FINANZIAMENTO SU MISURA", heroTitle: "I tuoi progetti meritano", heroHighlight: "un nuovo inizio.", heroIntro: "Calcola una rata indicativa in pochi istanti e scegli con calma.", heroCta: "Scopri la rata stimata", heroTrust: "Simulazione semplice e senza impegno", heroCaption: "Soluzioni da valutare in base al progetto e alla situazione personale.",
    offersEyebrow: "SOLUZIONI PER I TUOI PROGETTI", offersTitle: "Qualunque sia il tuo progetto, inizia con una simulazione.", offersIntro: "Gli esempi sono informativi e non costituiscono un’offerta né una promessa di approvazione.", discover: "Scopri",
    offers: [
      ["PROGETTO PERSONALE", "Prestito personale", "Per spese personali e progetti di ogni giorno."],
      ["MOBILITÀ", "Prestito auto", "Per valutare il finanziamento di un veicolo nuovo o usato."],
      ["CASA", "Prestito immobiliare", "Per preparare un progetto immobiliare, previa valutazione."],
      ["ABITAZIONE", "Prestito ristrutturazione", "Per stimare un budget di ristrutturazione o ammodernamento."],
      ["ATTIVITÀ", "Prestito professionale", "Per esigenze aziendali secondo le condizioni del finanziatore."]
    ],
    testimonialsEyebrow: "ESEMPI ILLUSTRATIVI", testimonialsTitle: "Opinioni da tutta Europa.", testimonialsDisclosure: "Queste otto testimonianze e i relativi ritratti sono inventati e servono solo a illustrare lo scorrimento.", photoCredit: "Ritratti illustrativi:", previous: "Precedente", next: "Successivo",
    simEyebrow: "FAI IL PRIMO PASSO", simTitle: "La tua simulazione,", simHighlight: "con chiarezza.", simIntro: "Regola importo e durata per ottenere una stima indicativa delle rate.", amountLabel: "Importo desiderato", durationLabel: "Durata del rimborso", year: "anno", years: "anni", amountMin: "2.000 €", amountMax: "550.000 €", durationMin: "1 anno", durationMax: "10 anni", simNote: "Esempio indicativo calcolato con un tasso annuo fisso del 2%. Tasso e idoneità devono essere confermati da un finanziatore autorizzato.", resultLabel: "RATA MENSILE STIMATA", during: "per", totalLabel: "IMPORTO TOTALE STIMATO", clientCta: "Accedi alla tua area clienti",
    contactEyebrow: "HAI UNA DOMANDA?", contactTitle: "Contattaci", contactHighlight: "via e-mail o messaggio.", contactIntro: "Per domande generali, contattaci via e-mail, WhatsApp o Viber. Non inviare documenti personali tramite questi canali.", email: "E-mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Torna su", hello: "Ciao", logout: "Esci", accountTitle: "Area clienti", loginTitle: "Accedi", registerTitle: "Crea un account", accountNotice: "La simulazione è pronta. Questa dimostrazione non approva prestiti.", name: "Nome", emailLabel: "Indirizzo e-mail", password: "Password", loginSubmit: "Accedi", registerSubmit: "Crea account", haveAccount: "Ho già un account", needAccount: "Crea un account", close: "Chiudi", authError: "Impossibile continuare. Controlla i dati e riprova."
  },
  bg: {
    languageLabel: "Език на сайта", openMenu: "Отвори менюто", closeMenu: "Затвори менюто",
    navOffers: "Нашите решения", navLogin: "Клиентски профил", navRegister: "Създай профил", navContact: "Контакт", navSimulate: "Изчисли кредит",
    heroEyebrow: "ФИНАНСИРАНЕ СПОРЕД ВАШИТЕ НУЖДИ", heroTitle: "Вашите планове заслужават", heroHighlight: "ново начало.", heroIntro: "Изчислете ориентировъчна вноска за няколко секунди и решете спокойно.", heroCta: "Вижте ориентировъчната вноска", heroTrust: "Лесна симулация без ангажимент", heroCaption: "Възможности за разглеждане според проекта и ситуацията ви.",
    offersEyebrow: "РЕШЕНИЯ ЗА ВАШИТЕ ПРОЕКТИ", offersTitle: "Какъвто и да е проектът ви, започнете със симулация.", offersIntro: "Примерите са информативни и не представляват оферта или обещание за одобрение.", discover: "Научете повече",
    offers: [
      ["ЛИЧЕН ПРОЕКТ", "Потребителски кредит", "За лични разходи и ежедневни проекти."],
      ["МОБИЛНОСТ", "Автомобилен кредит", "За разглеждане на финансиране на нов или употребяван автомобил."],
      ["ЖИЛИЩЕ", "Ипотечен кредит", "За планиране на имотен проект след индивидуална оценка."],
      ["ДОМ", "Кредит за ремонт", "За ориентировъчен бюджет за ремонт или обзавеждане."],
      ["БИЗНЕС", "Професионален кредит", "За нуждите на дейността според условията на кредитора."]
    ],
    testimonialsEyebrow: "ИЛЮСТРАТИВНИ ПРИМЕРИ", testimonialsTitle: "Отзиви от цяла Европа.", testimonialsDisclosure: "Тези осем отзива и портрета са измислени и служат само за илюстрация на превъртането.", photoCredit: "Илюстративни портрети:", previous: "Предишен", next: "Следващ",
    simEyebrow: "НАПРАВЕТЕ ПЪРВАТА СТЪПКА", simTitle: "Вашата симулация,", simHighlight: "ясно и прозрачно.", simIntro: "Настройте сумата и срока за ориентировъчна оценка на вноските.", amountLabel: "Желана сума", durationLabel: "Срок за погасяване", year: "година", years: "години", amountMin: "2 000 €", amountMax: "550 000 €", durationMin: "1 година", durationMax: "10 години", simNote: "Ориентировъчен пример с фиксирана годишна лихва 2%. Лихвата и допустимостта трябва да бъдат потвърдени от лицензиран кредитор.", resultLabel: "ОРИЕНТИРОВЪЧНА МЕСЕЧНА ВНОСКА", during: "за", totalLabel: "ОРИЕНТИРОВЪЧНА ОБЩА СУМА", clientCta: "Към клиентския профил",
    contactEyebrow: "ИМАТЕ ВЪПРОС?", contactTitle: "Свържете се с нас", contactHighlight: "по e-mail или съобщение.", contactIntro: "За общи въпроси ни пишете по e-mail, WhatsApp или Viber. Не изпращайте лични документи по тези канали.", email: "E-mail", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Към началото", hello: "Здравейте", logout: "Изход", accountTitle: "Клиентски профил", loginTitle: "Вход", registerTitle: "Създай профил", accountNotice: "Симулацията е готова. Тази демонстрация не одобрява кредити.", name: "Име", emailLabel: "E-mail адрес", password: "Парола", loginSubmit: "Вход", registerSubmit: "Създай профил", haveAccount: "Вече имам профил", needAccount: "Създай профил", close: "Затвори", authError: "Неуспешно действие. Проверете данните и опитайте отново."
  },
  en: {
    languageLabel: "Site language", openMenu: "Open menu", closeMenu: "Close menu",
    navOffers: "Our options", navLogin: "Client area", navRegister: "Create an account", navContact: "Contact", navSimulate: "Estimate my loan",
    heroEyebrow: "FINANCING THAT FITS YOUR PLANS", heroTitle: "Your plans deserve", heroHighlight: "a fresh start.", heroIntro: "Get an indicative estimate in moments and take your time choosing what suits you.", heroCta: "See my estimated payment", heroTrust: "A simple estimate, with no commitment", heroCaption: "Options to consider based on your plans and circumstances.",
    offersEyebrow: "OPTIONS FOR YOUR PLANS", offersTitle: "Whatever you have in mind, start with an estimate.", offersIntro: "These examples are for information only and are not an offer or a promise of approval.", discover: "Explore",
    offers: [
      ["PERSONAL PLANS", "Personal loan", "For personal expenses and everyday plans."],
      ["MOBILITY", "Car loan", "To explore financing for a new or used vehicle."],
      ["HOME", "Home loan", "To plan a property project, subject to assessment."],
      ["HOME IMPROVEMENT", "Renovation loan", "To estimate a renovation or improvement budget."],
      ["BUSINESS", "Business loan", "For business needs, subject to the lender’s terms."]
    ],
    testimonialsEyebrow: "ILLUSTRATIVE EXAMPLES", testimonialsTitle: "Voices from across Europe.", testimonialsDisclosure: "These eight testimonials and portraits are fictional and are shown for scrolling illustration only.", photoCredit: "Illustrative portraits:", previous: "Previous", next: "Next",
    simEyebrow: "TAKE THE FIRST STEP", simTitle: "Your estimate,", simHighlight: "made clear.", simIntro: "Adjust the amount and term to see an indicative payment estimate.", amountLabel: "Amount requested", durationLabel: "Repayment term", year: "year", years: "years", amountMin: "€2,000", amountMax: "€550,000", durationMin: "1 year", durationMax: "10 years", simNote: "Illustration calculated at a fixed annual rate of 2%. The rate and eligibility must be confirmed by an authorised lender.", resultLabel: "ESTIMATED MONTHLY PAYMENT", during: "for", totalLabel: "ESTIMATED TOTAL", clientCta: "Go to my client area",
    contactEyebrow: "HAVE A QUESTION?", contactTitle: "Get in touch", contactHighlight: "by email or messenger.", contactIntro: "For general enquiries, contact us by email, WhatsApp or Viber. Do not send personal documents through these channels.", email: "Email", whatsapp: "WhatsApp", viber: "Viber",
    backToTop: "Back to top", hello: "Hello", logout: "Log out", accountTitle: "Client area", loginTitle: "Sign in", registerTitle: "Create an account", accountNotice: "Your estimate is ready. This demonstration does not approve loans.", name: "Name", emailLabel: "Email address", password: "Password", loginSubmit: "Sign in", registerSubmit: "Create account", haveAccount: "I already have an account", needAccount: "Create an account", close: "Close", authError: "Unable to continue. Check your details and try again."
  }
};

export const testimonialQuotes = {
  fr: [
    "La simulation m’aide à comparer les durées avant de contacter un prêteur.",
    "Les étapes sont claires et faciles à suivre.",
    "J’apprécie que le résultat soit présenté comme une estimation, pas une promesse.",
    "Je peux ajuster le montant et voir l’effet sur la mensualité.",
    "Les informations m’aident à préparer mon budget.",
    "L’exemple est simple à comprendre et sans engagement.",
    "La simulation m’aide à préparer mes questions.",
    "Les limites de l’estimation sont expliquées clairement."
  ],
  el: [
    "Η προσομοίωση με βοηθά να συγκρίνω διάρκειες πριν επικοινωνήσω με δανειστή.",
    "Τα βήματα είναι σαφή και εύκολα στην παρακολούθηση.",
    "Εκτιμώ ότι το αποτέλεσμα παρουσιάζεται ως εκτίμηση, όχι ως υπόσχεση.",
    "Μπορώ να αλλάξω το ποσό και να δω την επίδραση στη δόση.",
    "Οι πληροφορίες με βοηθούν να προετοιμάσω τον προϋπολογισμό μου.",
    "Το παράδειγμα είναι απλό και χωρίς δέσμευση.",
    "Η προσομοίωση με βοηθά να προετοιμάσω τις ερωτήσεις μου.",
    "Τα όρια της εκτίμησης εξηγούνται με σαφήνεια."
  ],
  ro: [
    "Simularea mă ajută să compar perioadele înainte să contactez un creditor.",
    "Pașii sunt clari și ușor de urmat.",
    "Apreciez că rezultatul este o estimare, nu o promisiune.",
    "Pot ajusta suma și pot vedea efectul asupra ratei lunare.",
    "Informațiile mă ajută să-mi planific bugetul.",
    "Exemplul este ușor de înțeles și fără obligații.",
    "Simularea mă ajută să-mi pregătesc întrebările.",
    "Limitele estimării sunt explicate clar."
  ],
  de: [
    "Die Berechnung hilft mir, Laufzeiten zu vergleichen, bevor ich einen Kreditgeber kontaktiere.",
    "Die Schritte sind klar und leicht nachzuvollziehen.",
    "Gut finde ich, dass das Ergebnis eine Schätzung und kein Versprechen ist.",
    "Ich kann den Betrag anpassen und die Auswirkung auf die Monatsrate sehen.",
    "Die Informationen helfen mir bei der Budgetplanung.",
    "Das Beispiel ist verständlich und unverbindlich.",
    "Die Berechnung hilft mir, meine Fragen vorzubereiten.",
    "Die Grenzen der Schätzung werden klar erklärt."
  ],
  sk: [
    "Simulácia mi pomáha porovnať splatnosť pred kontaktovaním veriteľa.",
    "Jednotlivé kroky sú jasné a ľahko sa sledujú.",
    "Oceňujem, že výsledok je odhad, nie prísľub.",
    "Môžem upraviť sumu a hneď vidieť vplyv na mesačnú splátku.",
    "Informácie mi pomáhajú pripraviť si rozpočet.",
    "Príklad je zrozumiteľný a nezáväzný.",
    "Simulácia mi pomáha pripraviť si otázky.",
    "Limity odhadu sú vysvetlené zrozumiteľne."
  ],
  es: [
    "La simulación me ayuda a comparar plazos antes de contactar con un prestamista.",
    "Los pasos son claros y fáciles de seguir.",
    "Me gusta que el resultado se presente como una estimación, no como una promesa.",
    "Puedo ajustar el importe y ver el efecto en la cuota mensual.",
    "La información me ayuda a preparar mi presupuesto.",
    "El ejemplo es fácil de entender y no implica compromiso.",
    "La simulación me ayuda a preparar mis preguntas.",
    "Los límites de la estimación se explican con claridad."
  ],
  it: [
    "La simulazione mi aiuta a confrontare le durate prima di contattare un finanziatore.",
    "I passaggi sono chiari e facili da seguire.",
    "Apprezzo che il risultato sia presentato come stima, non come promessa.",
    "Posso modificare l’importo e vedere l’effetto sulla rata mensile.",
    "Le informazioni mi aiutano a pianificare il budget.",
    "L’esempio è semplice da capire e senza impegno.",
    "La simulazione mi aiuta a preparare le mie domande.",
    "I limiti della stima sono spiegati chiaramente."
  ],
  bg: [
    "Симулацията ми помага да сравня сроковете, преди да се свържа с кредитор.",
    "Стъпките са ясни и лесни за следване.",
    "Харесва ми, че резултатът е оценка, а не обещание.",
    "Мога да променя сумата и да видя ефекта върху месечната вноска.",
    "Информацията ми помага да планирам бюджета си.",
    "Примерът е лесен за разбиране и без ангажимент.",
    "Симулацията ми помага да подготвя въпросите си.",
    "Ограниченията на оценката са обяснени ясно."
  ],
  en: [
    "The estimate helps me compare terms before contacting a lender.",
    "The steps are clear and easy to follow.",
    "I like that the result is an estimate, not a promise.",
    "I can adjust the amount and see the effect on the monthly payment.",
    "The information helps me plan my budget.",
    "The example is easy to understand and carries no commitment.",
    "The estimate helps me prepare my questions.",
    "The limits of the estimate are explained clearly."
  ]
};
