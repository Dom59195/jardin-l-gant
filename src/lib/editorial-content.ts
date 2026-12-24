import stockHaies640 from "@/assets/prestation-haies-640.webp.asset.json";
import stockHaies1280 from "@/assets/prestation-haies-1280.webp.asset.json";
import stockHaiesPartage from "@/assets/prestation-haies-partage.webp.asset.json";
import stockDebroussaillage640 from "@/assets/debroussaillage-jardin-640.webp.asset.json";
import stockDebroussaillage1280 from "@/assets/debroussaillage-jardin-1280.webp.asset.json";
import stockDebroussaillagePartage from "@/assets/debroussaillage-jardin-partage.webp.asset.json";
import stockEntretien640 from "@/assets/prestation-entretien-640.webp.asset.json";
import stockEntretien1280 from "@/assets/prestation-entretien-1280.webp.asset.json";
import stockEntretienPartage from "@/assets/prestation-entretien-partage.webp.asset.json";
import stockPlantation640 from "@/assets/prestation-plantation-640.webp.asset.json";
import stockPlantation1280 from "@/assets/prestation-plantation-1280.webp.asset.json";
import stockPlantationPartage from "@/assets/prestation-plantation-partage.webp.asset.json";
import tonte640 from "@/assets/chantier-tonte-640.webp.asset.json";
import tonteLarge from "@/assets/chantier-tonte-1179.webp.asset.json";
import tonteShare from "@/assets/chantier-tonte-partage.webp.asset.json";
import haies640 from "@/assets/chantier-haies-640.webp.asset.json";
import haiesLarge from "@/assets/chantier-haies-1280.webp.asset.json";
import haiesShare from "@/assets/chantier-haies-partage.webp.asset.json";
import deb640 from "@/assets/chantier-debroussaillage-640.webp.asset.json";
import debLarge from "@/assets/chantier-debroussaillage-959.webp.asset.json";
import debShare from "@/assets/chantier-debroussaillage-partage.webp.asset.json";
import massifs640 from "@/assets/chantier-massifs-640.webp.asset.json";
import massifsLarge from "@/assets/chantier-massifs-1280.webp.asset.json";
import massifsShare from "@/assets/chantier-massifs-partage.webp.asset.json";
import laurier640 from "@/assets/conseil-laurier-cerise-640.webp.asset.json";
import laurierLarge from "@/assets/conseil-laurier-cerise-1280.webp.asset.json";
import laurierShare from "@/assets/conseil-laurier-cerise-partage.webp.asset.json";
import scarification640 from "@/assets/conseil-scarification-640.webp.asset.json";
import scarificationLarge from "@/assets/conseil-scarification-1198.webp.asset.json";
import scarificationShare from "@/assets/conseil-scarification-partage.webp.asset.json";
import conseilTonte640 from "@/assets/conseil-tonte-640.webp.asset.json";
import conseilTonteLarge from "@/assets/conseil-tonte-1280.webp.asset.json";
import conseilTonteShare from "@/assets/conseil-tonte-partage.webp.asset.json";

import { correspondPrestation, type ServiceSlug } from "./prestations-projets";
export type { ServiceSlug } from "./prestations-projets";
export type LocalSlug = "valenciennes" | "herin" | "denain";
export type ArticleSlug =
  "quand-tailler-haie-laurier" | "quand-scarifier-pelouse" | "premiere-tonte-annee";
export type EditorialPath =
  | `/prestations/${ServiceSlug}`
  | `/jardinier-${LocalSlug}`
  | `/conseils/${ArticleSlug}`
  | "/prestations"
  | "/conseils";
export type EditorialImage = {
  small: string;
  large: string;
  largeWidth: number;
  width: number;
  height: number;
  share: string;
  alt: string;
  caption: string;
  credit?: {
    label: string;
    url: string;
    licenseLabel: string;
    licenseUrl: string;
  } | undefined;
};
export type Question = { question: string; answer: string };
export type Section = { title: string; text: string };
export const images = {
  tonte: {
    small: tonte640.url,
    large: tonteLarge.url,
    largeWidth: 1179,
    width: 1179,
    height: 1761,
    share: tonteShare.url,
    alt: "Pelouse après une tonte réalisée par Blondel Jardin à Bersée",
    caption: "Tonte de pelouse · Bersée",
  },
  haies: {
    small: haies640.url,
    large: haiesLarge.url,
    largeWidth: 1280,
    width: 4284,
    height: 5712,
    share: haiesShare.url,
    alt: "Haie taillée par Blondel Jardin à Hérin",
    caption: "Taille de haie · Hérin",
  },
  debroussaillage: {
    small: deb640.url,
    large: debLarge.url,
    largeWidth: 959,
    width: 959,
    height: 1640,
    share: debShare.url,
    alt: "Terrain débroussaillé par Blondel Jardin à Valenciennes",
    caption: "Débroussaillage · Valenciennes",
  },
  massifs: {
    small: massifs640.url,
    large: massifsLarge.url,
    largeWidth: 1280,
    width: 4284,
    height: 5712,
    share: massifsShare.url,
    alt: "Aménagement de jardin réalisé par Blondel Jardin à Prouvy",
    caption: "Aménagement de jardin · Prouvy",
  },
  laurierCerise: {
    small: laurier640.url,
    large: laurierLarge.url,
    largeWidth: 1280,
    width: 1920,
    height: 1280,
    share: laurierShare.url,
    alt: "Feuilles de laurier-cerise (Prunus laurocerasus)",
    caption: "Laurier-cerise · photo d’illustration recadrée",
    credit: {
      label: "Chris Light / Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Prunus_laurocerasus_7532.jpg",
      licenseLabel: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  scarification: {
    small: scarification640.url,
    large: scarificationLarge.url,
    largeWidth: 1198,
    width: 1198,
    height: 799,
    share: scarificationShare.url,
    alt: "Scarificateur à dents attelé à un tracteur de pelouse",
    caption: "Scarification du gazon · photo d’illustration recadrée",
    credit: {
      label: "Agri-Fab / Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Dethatcher2.jpg",
      licenseLabel: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  conseilTonte: {
    small: conseilTonte640.url,
    large: conseilTonteLarge.url,
    largeWidth: 1280,
    width: 1920,
    height: 1280,
    share: conseilTonteShare.url,
    alt: "Tonte d’une pelouse dans un jardin arboré",
    caption: "Tonte de pelouse · photo d’illustration recadrée",
    credit: {
      label: "Vaan Photography / Pexels",
      url: "https://www.pexels.com/photo/a-man-mowing-the-green-lawn-12087398/",
      licenseLabel: "Licence Pexels",
      licenseUrl: "https://www.pexels.com/license/",
    },
  },
} satisfies Record<string, EditorialImage>;

export const serviceImages = {
  tonte: images.conseilTonte,
  haies: {
    small: stockHaies640.url,
    large: stockHaies1280.url,
    largeWidth: 1280,
    width: 1280,
    height: 854,
    share: stockHaiesPartage.url,
    alt: "Taille d’une haie avec des cisailles",
    caption: "Taille de haies · photo d’illustration",
    credit: {
      label: "Magda Ehlers / Pexels",
      url: "https://www.pexels.com/photo/gardener-trimming-hedges-with-shears-outdoors-38936334/",
      licenseLabel: "Licence Pexels",
      licenseUrl: "https://www.pexels.com/license/",
    },
  },
  debroussaillage: {
    small: stockDebroussaillage640.url,
    large: stockDebroussaillage1280.url,
    largeWidth: 1280,
    width: 1280,
    height: 853,
    share: stockDebroussaillagePartage.url,
    alt: "Débroussailleuse en action dans l’herbe d’un jardin",
    caption: "Débroussaillage · photo d’illustration",
    credit: {
      label: "Pascal Küffer / Pexels",
      url: "https://www.pexels.com/photo/a-person-in-orange-pants-cutting-grass-with-a-grass-cutter-11400234/",
      licenseLabel: "Licence Pexels",
      licenseUrl: "https://www.pexels.com/license/",
    },
  },
  entretien: {
    small: stockEntretien640.url,
    large: stockEntretien1280.url,
    largeWidth: 1280,
    width: 1280,
    height: 853,
    share: stockEntretienPartage.url,
    alt: "Entretien d’un arbuste au sécateur",
    caption: "Entretien de jardin · photo d’illustration",
    credit: {
      label: "Gustavo Fring / Pexels",
      url: "https://www.pexels.com/photo/a-person-using-shears-4975358/",
      licenseLabel: "Licence Pexels",
      licenseUrl: "https://www.pexels.com/license/",
    },
  },
  plantation: {
    small: stockPlantation640.url,
    large: stockPlantation1280.url,
    largeWidth: 1280,
    width: 1280,
    height: 853,
    share: stockPlantationPartage.url,
    alt: "Mains gantées plantant de jeunes végétaux en pleine terre",
    caption: "Plantation et aménagement · photo d’illustration",
    credit: {
      label: "Helena Lopes / Pexels",
      url: "https://www.pexels.com/photo/woman-planting-flowers-in-a-garden-27176770/",
      licenseLabel: "Licence Pexels",
      licenseUrl: "https://www.pexels.com/license/",
    },
  },
} satisfies Record<string, EditorialImage>;

export type ServiceContent = {
  slug: ServiceSlug;
  label: string;
  title: string;
  description: string;
  intro: string;
  image: EditorialImage;
  sections: Section[];
  tasks: string[];
  benefits: string;
  questions: Question[];
  related: ServiceSlug[];
  article?: ArticleSlug;
};
export const services: Record<ServiceSlug, ServiceContent> = {
  "tonte-pelouse": {
    slug: "tonte-pelouse",
    label: "Tonte de pelouse",
    title: "Tonte de pelouse à Valenciennes et dans ses environs",
    description:
      "Blondel Jardin réalise la tonte de votre pelouse dans le Valenciennois : coupe adaptée, finitions et ramassage selon votre jardin. Devis gratuit.",
    intro:
      "Une pelouse nette, sans y consacrer vos week-ends. Blondel Jardin adapte la coupe à la pousse, à la saison et à l’usage de votre jardin, pour une intervention ponctuelle ou régulière.",
    image: serviceImages.tonte,
    sections: [
      {
        title: "Une coupe adaptée à votre gazon",
        text: "Un gazon d’agrément ne se tond pas comme une herbe haute laissée plusieurs semaines. La hauteur de coupe et le matériel sont choisis après observation du terrain. Si l’herbe est très haute, une remise à niveau progressive évite une coupe trop sévère.",
      },
      {
        title: "Des finitions qui font la différence",
        text: "Les abords des massifs, les bordures et les zones difficiles d’accès font partie de l’évaluation du chantier. Le ramassage ou la gestion des résidus de tonte sont précisés avec vous avant l’intervention, en fonction du volume et de l’état de la pelouse.",
      },
    ],
    tasks: [
      "Tonte ponctuelle ou suivi régulier",
      "Ajustement de la hauteur de coupe",
      "Finitions autour des bordures et des obstacles",
      "Ramassage et gestion des déchets convenus au devis",
    ],
    benefits:
      "Vous retrouvez une pelouse agréable à utiliser et une coupe cohérente avec la saison. Un interlocuteur unique vous évite de gérer le matériel et l’organisation de chaque passage.",
    questions: [
      {
        question: "Quand reprendre la tonte après l’hiver ?",
        answer:
          "Quand le gazon recommence réellement à pousser et que le sol est suffisamment ressuyé. Dans le Nord, une date fixe ne suffit pas : évitez le gel, l’herbe détrempée et les sols où les roues laissent des traces profondes.",
      },
      {
        question: "Comment enlever la mousse dans ma pelouse ?",
        answer:
          "Avant de scarifier, cherchez pourquoi elle s’installe : ombre, humidité, sol compacté ou tonte trop courte. La scarification enlève une partie de la mousse et du feutre, mais ne corrige pas à elle seule un sol durablement humide.",
      },
      {
        question: "Peut-on éliminer définitivement les mauvaises herbes ?",
        answer:
          "Non, les graines peuvent revenir par le vent, les animaux ou le sol. Une tonte adaptée, le regarnissage des zones clairsemées et un désherbage ciblé limitent leur installation, sans garantie de disparition définitive.",
      },
    ],
    related: ["entretien-jardin", "debroussaillage"],
    article: "premiere-tonte-annee",
  },
  "taille-haies": {
    slug: "taille-haies",
    label: "Taille de haies et arbustes",
    title: "Taille de haies et d’arbustes dans le Valenciennois",
    description:
      "Taille de haies et d’arbustes à Hérin, Valenciennes et dans les environs : remise en forme, entretien et évacuation des végétaux. Devis gratuit.",
    intro:
      "Une haie bien dessinée, un jardin qui respire. Blondel Jardin entretient vos haies et arbustes en tenant compte de leur espèce, de leur vigueur et de la forme que vous souhaitez conserver.",
    image: serviceImages.haies,
    sections: [
      {
        title: "Identifier le végétal avant de tailler",
        text: "Laurier, photinia et conifère ne réagissent pas de la même façon à une coupe. La période, la profondeur et la fréquence de taille sont choisies selon l’espèce et son état. Le repos végétatif correspond à un ralentissement de la croissance ; ce n’est pas une autorisation de tailler tous les végétaux très court.",
      },
      {
        title: "Entretenir ou restructurer : deux interventions différentes",
        text: "Une taille d’entretien conserve les lignes et limite le débordement. Une restructuration réduit davantage le volume et nécessite un diagnostic préalable : certains végétaux repartent sur du vieux bois, d’autres très mal. La présence de nids doit aussi être vérifiée avant toute coupe.",
      },
    ],
    tasks: [
      "Taille des côtés et du dessus selon l’accès",
      "Remise en forme des arbustes",
      "Évaluation d’une réduction ou d’un rabattement",
      "Ramassage et évacuation des végétaux coupés",
    ],
    benefits:
      "Des lignes plus nettes, des passages dégagés et un volume mieux maîtrisé, sans imposer la même coupe à toutes les espèces. Les végétaux coupés sont pris en charge pour laisser le chantier propre.",
    questions: [
      {
        question: "Si on coupe très fort, est-ce que la haie va repousser ?",
        answer:
          "Cela dépend de l’espèce, de sa santé et de la présence de bourgeons capables de repartir. Certains lauriers supportent une réduction importante, mais beaucoup de conifères ne repoussent pas bien sur le bois nu. Une coupe forte n’est jamais une garantie de reprise.",
      },
      {
        question: "Comment savoir si un arbuste est mort ?",
        answer:
          "Des branches cassantes ou un feuillage brun ne suffisent pas toujours. Une petite vérification de l’écorce sur plusieurs rameaux peut révéler un tissu encore vert ; vérifiez aussi les bourgeons. Le diagnostic reste lié à l’espèce et à la saison, et un végétal partiellement vivant peut nécessiter un suivi.",
      },
      {
        question: "Quelle période éviter pour tailler une haie ?",
        answer:
          "La LPO recommande de ne pas tailler du 16 mars au 31 août pour préserver la nidification. Hors de cette période, la date doit encore être adaptée à l’espèce, à la floraison et aux risques de gel. Ne dérangez jamais un nid occupé.",
      },
    ],
    related: ["entretien-jardin", "plantation-amenagement"],
    article: "quand-tailler-haie-laurier",
  },
  debroussaillage: {
    slug: "debroussaillage",
    label: "Débroussaillage",
    title: "Débroussaillage de terrain à Valenciennes",
    description:
      "Remise en état de terrains envahis par les herbes hautes et les broussailles à Valenciennes et dans les environs. Blondel Jardin, devis gratuit.",
    intro:
      "Redonner accès à un terrain envahi commence par une remise en état adaptée. Blondel Jardin intervient sur les herbes hautes et les broussailles après avoir évalué le relief, l’accès et les obstacles.",
    image: serviceImages.debroussaillage,
    sections: [
      {
        title: "Retrouver un terrain accessible",
        text: "Un terrain délaissé peut cacher des pierres, des déchets ou des obstacles sous la végétation. Une reconnaissance préalable permet de choisir le matériel et de délimiter les zones à préserver. Le débroussaillage réduit la végétation gênante sans promettre une transformation immédiate en pelouse.",
      },
      {
        title: "Prévoir la suite après la remise en état",
        text: "Ronces et herbes peuvent repartir après une coupe : le suivi est aussi important que le premier passage. Selon votre objectif, une tonte régulière, un entretien ciblé ou un projet de plantation peuvent être envisagés. Le traitement des repousses est discuté sans promesse de résultat définitif.",
      },
    ],
    tasks: [
      "Coupe des herbes hautes et broussailles accessibles",
      "Dégagement des abords et passages",
      "Repérage des obstacles et zones à préserver",
      "Gestion des déchets et suivi à préciser au devis",
    ],
    benefits:
      "Vous récupérez une meilleure visibilité sur votre terrain et une base pour son entretien futur. Le choix du matériel tient compte du terrain plutôt que d’une solution identique pour chaque parcelle.",
    questions: [
      {
        question: "Le débroussaillage empêche-t-il les ronces de revenir ?",
        answer:
          "Non, une coupe n’élimine pas forcément les racines. Des passages de suivi et, lorsque c’est adapté, un retrait ciblé des souches ou racines limitent les repousses. Le calendrier dépend de l’accès et de la végétation présente.",
      },
      {
        question: "Faut-il préparer le terrain avant votre passage ?",
        answer:
          "Signalez les clôtures, câbles, arrosages, pierres et déchets connus. Retirez les objets faciles à déplacer si vous le pouvez, et indiquez comment accéder à la parcelle ; le reste est évalué avant de confirmer l’intervention.",
      },
      {
        question: "Peut-on tondre juste après ?",
        answer:
          "Cela dépend de ce qui reste au sol et du relief. Une tondeuse n’est pas adaptée à toutes les souches ou aux obstacles cachés. Une remise à niveau peut être nécessaire avant de passer à l’entretien courant.",
      },
    ],
    related: ["tonte-pelouse", "entretien-jardin"],
  },
  "entretien-jardin": {
    slug: "entretien-jardin",
    label: "Entretien de jardin",
    title: "Entretien de jardin à Hérin et dans le Valenciennois",
    description:
      "Entretien ponctuel ou régulier de votre jardin : pelouse, arbustes, massifs et travaux saisonniers. Blondel Jardin à Hérin, devis gratuit.",
    intro:
      "Un jardin entretenu au bon moment, sans accumulation de travaux. Blondel Jardin organise les interventions selon les besoins de votre pelouse, de vos haies et de vos massifs, pour les particuliers et les professionnels.",
    image: serviceImages.entretien,
    sections: [
      {
        title: "Un programme qui suit votre jardin",
        text: "Les besoins changent avec la pousse et les saisons. Un passage peut porter sur la tonte et les bordures, un autre sur les feuilles, les massifs ou les arbustes. Le contenu et la fréquence sont définis avec vous, sans ajouter de travaux inutiles.",
      },
      {
        title: "Agir sur les causes, pas seulement sur l’apparence",
        text: "La mousse, les adventices et les végétaux qui dépérissent demandent d’abord une observation. Un sol humide, un manque de lumière ou une taille inadaptée ne se corrigent pas tous de la même manière. L’entretien vise à accompagner le jardin, sans promettre qu’il ne demandera plus jamais de soin.",
      },
    ],
    tasks: [
      "Tonte et entretien des abords",
      "Taille adaptée des haies et arbustes",
      "Désherbage ciblé et entretien des massifs",
      "Ramassage des feuilles et travaux saisonniers",
    ],
    benefits:
      "Vous gardez un jardin praticable au fil de l’année et un interlocuteur qui connaît vos priorités. Les passages sont convenus à l’avance et le devis précise les prestations retenues.",
    questions: [
      {
        question: "Qu’est-ce que le repos végétatif ?",
        answer:
          "C’est une période où la croissance ralentit fortement, souvent en hiver pour de nombreux végétaux de nos jardins. Un arbuste sans feuilles n’est donc pas forcément mort. La taille et l’arrosage restent à adapter à l’espèce et aux conditions.",
      },
      {
        question: "Comment connaître le type de végétal et son entretien ?",
        answer:
          "Des photos des feuilles, des rameaux, des fleurs ou des fruits peuvent aider, mais une seule image ne suffit pas toujours. Avant une taille importante, faites identifier le végétal ; sa floraison, son exposition et son état orientent ensuite les soins.",
      },
      {
        question: "Comment éviter que les mauvaises herbes reviennent ?",
        answer:
          "Un paillage adapté dans les massifs, un sol couvert et des retraits réguliers limitent les levées. Les vivaces à racines persistantes demandent un suivi spécifique. Il n’existe pas de méthode d’entretien garantissant leur disparition définitive.",
      },
    ],
    related: ["tonte-pelouse", "taille-haies", "plantation-amenagement"],
    article: "quand-scarifier-pelouse",
  },
  "plantation-amenagement": {
    slug: "plantation-amenagement",
    label: "Plantation et aménagement paysager",
    title: "Plantation et aménagement paysager à Valenciennes",
    description:
      "Blondel Jardin vous accompagne pour planter arbustes et massifs à Hérin et autour de Valenciennes : choix de l’emplacement, préparation et entretien.",
    intro:
      "Planter au bon endroit compte autant que choisir un beau végétal. Blondel Jardin vous accompagne pour composer ou renouveler vos massifs en tenant compte de l’exposition, du sol et de l’espace disponible.",
    image: serviceImages.plantation,
    sections: [
      {
        title: "Choisir une plante pour son emplacement",
        text: "La taille adulte, la lumière, l’humidité du sol et les contraintes d’entretien orientent le choix des végétaux. Une plante destinée à former une haie ne se choisit pas comme un arbuste isolé. Vos envies sont mises en regard des conditions observées dans le jardin.",
      },
      {
        title: "Soigner la plantation et la reprise",
        text: "La préparation du sol, la mise en place et l’arrosage initial sont adaptés au végétal. Les besoins de suivi sont expliqués : une plante fraîchement installée peut demander de l’eau même quand un massif ancien paraît autonome. Évitez de planter sur un sol gelé ou gorgé d’eau.",
      },
    ],
    tasks: [
      "Choix de l’emplacement et des végétaux avec vous",
      "Préparation de la zone de plantation",
      "Mise en place des arbustes et plantes retenus",
      "Conseils d’arrosage et de suivi après plantation",
    ],
    benefits:
      "Un projet cohérent avec votre jardin et son évolution, plutôt qu’une accumulation de plantes difficiles à entretenir. Les choix et le périmètre des fournitures sont précisés avant les travaux.",
    questions: [
      {
        question: "Quelle est la meilleure période pour planter ?",
        answer:
          "L’automne est souvent favorable aux arbustes grâce à un sol encore doux et des pluies plus régulières. Le printemps est aussi possible selon l’espèce, avec un suivi de l’arrosage. Le type de conditionnement et les risques de gel comptent davantage qu’une date unique.",
      },
      {
        question: "Comment entretenir un arbuste juste après plantation ?",
        answer:
          "Surveillez l’humidité de la motte sans la maintenir détrempée, gardez les abords dégagés et respectez les besoins de l’espèce. Un paillage adapté peut limiter l’évaporation ; évitez les tailles fortes sans raison.",
      },
      {
        question: "Une plante sans feuilles est-elle morte ?",
        answer:
          "Pas forcément : les espèces caduques perdent leurs feuilles au repos. L’état des bourgeons, des rameaux et des racines apporte des indices. Attendez la période normale de reprise et demandez un diagnostic si l’évolution reste anormale.",
      },
    ],
    related: ["entretien-jardin", "taille-haies"],
  },
};

export type LocalContent = {
  slug: LocalSlug;
  name: string;
  title: string;
  description: string;
  intro: string;
  sections: Section[];
  image: EditorialImage;
  priorities: ServiceSlug[];
  questions?: Question[];
};
export const localPages: Record<LocalSlug, LocalContent> = {
  valenciennes: {
    slug: "valenciennes",
    name: "Valenciennes",
    title: "Jardinier paysagiste à Valenciennes",
    description:
      "Tonte, taille de haies, débroussaillage et entretien de jardin à Valenciennes. Blondel Jardin, basée à Hérin : particuliers, professionnels et devis gratuit.",
    intro:
      "Vous cherchez un jardinier pour entretenir votre jardin à Valenciennes ? Blondel Jardin intervient depuis Hérin pour la tonte de pelouse, la taille de haies, le débroussaillage et l’entretien de vos extérieurs. Un passage ponctuel ou un suivi régulier, pour les particuliers comme pour les professionnels, avec un devis gratuit adapté au terrain.",
    image: images.debroussaillage,
    priorities: ["tonte-pelouse", "taille-haies", "debroussaillage", "entretien-jardin"],
    sections: [
      {
        title: "Quel entretien pour votre jardin à Valenciennes ?",
        text: "Pour une pelouse qui pousse régulièrement, la tonte et les finitions des bordures permettent de garder un extérieur net. Une haie qui déborde demande une taille adaptée à son espèce et à son état. Si les herbes hautes ou les broussailles ont envahi le terrain, un débroussaillage prépare la reprise de l’entretien. Blondel Jardin définit avec vous les zones à traiter et les végétaux à préserver.",
      },
      {
        title: "Un devis gratuit, organisé depuis Hérin",
        text: "Blondel Jardin est basée à Hérin, et non dans une agence à Valenciennes. Pour préparer le déplacement, précisez l’adresse du jardin, la surface approximative ou la longueur des haies, l’accès pour le matériel et les travaux souhaités. Le prix dépend aussi de la végétation, des obstacles et du volume de déchets à évacuer. Le contenu du devis et la date d’intervention sont convenus avec vous avant les travaux.",
      },
    ],
    questions: [
      {
        question: "Proposez-vous un entretien régulier à Valenciennes ?",
        answer: "Oui, un suivi peut être convenu pour la tonte, les haies et les massifs. La fréquence dépend de la pousse, des saisons et de vos besoins. Vous pouvez aussi demander une intervention ponctuelle pour remettre le jardin en état.",
      },
      {
        question: "Combien coûte une intervention de jardinage ?",
        answer: "Il n’y a pas de prix unique par jardin : la surface, la hauteur et la longueur des haies, l’état du terrain et les accès influencent le travail. Demandez un devis gratuit en précisant vos besoins. Une éventuelle estimation reste indicative ; le devis confirme les prestations et leur prix.",
      },
      {
        question: "Les travaux donnent-ils droit au crédit d’impôt de 50 % ?",
        answer: "Pour les particuliers, les petits travaux de jardinage éligibles peuvent ouvrir droit à un crédit d’impôt de 50 %, sous conditions et dans les plafonds légaux. Cela ne concerne pas automatiquement tout aménagement paysager ni les interventions pour les professionnels. Le périmètre éligible doit être précisé pour votre demande.",
      },
    ],
  },
  herin: {
    slug: "herin",
    name: "Hérin",
    title: "Jardinier à Hérin",
    description:
      "Basée à Hérin, Blondel Jardin entretient pelouses, haies et arbustes pour les particuliers et les professionnels. Découvrez les réalisations et demandez un devis.",
    intro:
      "Blondel Jardin est basée au 38 rue Auguste Caron à Hérin. La proximité permet de préparer avec vous un entretien ponctuel ou régulier, centré sur les besoins réels de votre jardin.",
    image: images.haies,
    priorities: ["taille-haies", "entretien-jardin", "plantation-amenagement"],
    sections: [
      {
        title: "Des haies et arbustes suivis près de chez vous",
        text: "La galerie présente une taille de haie et un entretien d’arbustes réalisés à Hérin. Selon vos végétaux, Blondel Jardin distingue une simple remise en forme d’une réduction plus importante, en choisissant la coupe et la période adaptées.",
      },
      {
        title: "Une visite pour préciser votre besoin",
        text: "Expliquez ce que vous souhaitez conserver, réduire ou remettre en état. La longueur des haies, leur hauteur, les accès et la gestion des déchets permettent de définir le chantier. L’adresse de l’entreprise ne signifie pas un accueil permanent sans rendez-vous : prenez contact pour convenir d’un échange.",
      },
    ],
  },
  denain: {
    slug: "denain",
    name: "Denain",
    title: "Jardinier à Denain",
    description:
      "Tonte, entretien, taille de haies et débroussaillage à Denain avec Blondel Jardin, basée à Hérin. Intervention sur rendez-vous et devis gratuit.",
    intro:
      "Blondel Jardin propose ses prestations à Denain depuis son établissement de Hérin. Pour un jardin privé ou les extérieurs d’un site professionnel, le contenu de l’intervention est défini avec vous avant les travaux.",
    image: images.tonte,
    priorities: ["tonte-pelouse", "entretien-jardin", "debroussaillage"],
    sections: [
      {
        title: "Définir un entretien ponctuel ou régulier",
        text: "Une remise en état et une tonte de suivi ne demandent pas la même organisation. Indiquez si le terrain a été entretenu récemment, les zones accessibles et votre objectif : dégager un passage, retrouver une pelouse utilisable ou suivre les haies au fil des saisons.",
      },
      {
        title: "Un devis lié au terrain, pas à une promesse générale",
        text: "La fréquence, le matériel, le volume de végétaux à évacuer et les contraintes d’accès sont évalués avant de confirmer le devis. Blondel Jardin ne possède pas d’agence à Denain : les déplacements sont organisés depuis Hérin, sur rendez-vous.",
      },
    ],
  },
};

export type ArticleContent = {
  slug: ArticleSlug;
  title: string;
  description: string;
  intro: string;
  image: EditorialImage;
  sections: Section[];
  checklist: string[];
  service: ServiceSlug;
  sources: { label: string; url: string }[];
};
const lpo = {
  label: "LPO — Taille des haies et nidification",
  url: "https://www.lpo.fr/decouvrir-la-nature/conseils-biodiversite/conseils-biodiversite/accueillir-la-faune-sauvage/les-oiseaux-font-leur-nid-ne-taillez-pas-les-haies-n-elaguez-pas-les-arbres",
};
export const articles: Record<ArticleSlug, ArticleContent> = {
  "quand-tailler-haie-laurier": {
    slug: "quand-tailler-haie-laurier",
    title: "Quand tailler une haie de laurier ?",
    description:
      "Laurier-cerise ou laurier-sauce : identifiez votre haie avant de tailler. Période, nidification, gel et coupe forte : les repères de Blondel Jardin.",
    intro:
      "Pour une taille d’entretien de laurier-cerise, la fin d’été ou le début d’automne peut convenir, après la période de nidification et avant les gels. Mais « laurier » désigne plusieurs plantes : identifiez d’abord l’espèce et distinguez une remise en forme d’un rabattement.",
    image: images.laurierCerise,
    service: "taille-haies",
    sections: [
      {
        title: "Tous les lauriers ne se taillent pas de la même façon",
        text: "Le laurier-cerise (Prunus laurocerasus), le laurier du Portugal et le laurier-sauce ne sont pas interchangeables. Leur vigueur, leur floraison et leur usage diffèrent. Une photo des feuilles et des rameaux, complétée par une observation sur place, aide à choisir la bonne intervention.",
      },
      {
        title: "Respecter les oiseaux et la météo du Nord",
        text: "La LPO recommande de ne pas tailler les haies du 16 mars au 31 août. Cette recommandation de protection des oiseaux ne remplace pas les règles applicables aux espèces protégées ni les éventuelles règles locales. Hors de cette période, vérifiez l’absence de nid occupé et évitez les épisodes de gel ou de forte chaleur.",
      },
      {
        title: "Une taille forte demande un diagnostic",
        text: "Le laurier-cerise peut repartir après une réduction, mais sa reprise dépend de son état, de la période et du suivi. Ne transposez pas ce comportement à un conifère. Dans le Nord, une grosse intervention ne doit pas exposer inutilement des pousses fragiles au gel ; un professionnel peut recommander un calendrier spécifique ou une réduction progressive.",
      },
      {
        title: "Préserver le feuillage et accompagner la reprise",
        text: "Sur les grandes feuilles du laurier-cerise, le sécateur permet une coupe plus propre des rameaux qu’une coupe traversant les feuilles. Après intervention, surveillez la plante plutôt que de multiplier les coupes. Un feuillage abîmé ou une branche sèche ne signifie pas toujours que toute la haie est morte.",
      },
    ],
    checklist: [
      "Identifier le laurier avant de décider",
      "Vérifier les nids et les conditions météo",
      "Distinguer taille d’entretien et réduction importante",
      "Adapter la coupe à la santé de la haie",
    ],
    sources: [
      lpo,
      {
        label: "Rustica — Tailler le laurier-cerise",
        url: "https://www.rustica.fr/arbustes/tailler-laurier-cerise,7144.html",
      },
      {
        label: "Gerbeaud — Laurier-cerise : plantation et entretien",
        url: "https://www.gerbeaud.com/jardin/fiches/laurier-cerise.php",
      },
    ],
  },
  "quand-scarifier-pelouse": {
    slug: "quand-scarifier-pelouse",
    title: "Quand scarifier sa pelouse ?",
    description:
      "Scarifiez lorsque le gazon pousse et peut récupérer, pas sur un sol gelé ou détrempé. Mousse, feutre et suivi : les conseils pour une pelouse dans le Nord.",
    intro:
      "Scarifiez lorsque le gazon est en croissance et que le sol est suffisamment ressuyé. Le début d’automne est souvent favorable ; une intervention légère au printemps peut aussi être envisagée si la pelouse peut récupérer. Le besoin réel compte plus qu’une date sur le calendrier.",
    image: images.scarification,
    service: "entretien-jardin",
    sections: [
      {
        title: "Mousse et feutre : regarder avant de passer la machine",
        text: "La scarification retire une partie du feutre végétal et de la mousse qui encombrent la surface. Elle n’est pas systématique chaque année. Une pelouse très clairsemée, jeune ou fragilisée peut avoir besoin d’une autre approche avant d’être scarifiée.",
      },
      {
        title: "Choisir une fenêtre de récupération",
        text: "Les conditions douces et humides du début d’automne permettent souvent au gazon de se rétablir avant l’hiver. Dans le Nord, attendez que le sol ne soit plus gorgé d’eau. Évitez le gel, la sécheresse et la chaleur : une pelouse qui ne pousse pas récupère mal d’une intervention qui la sollicite.",
      },
      {
        title: "La mousse ne disparaît pas durablement sans traiter les causes",
        text: "L’ombre, l’humidité persistante, le tassement et une coupe trop courte favorisent souvent la mousse. Selon le diagnostic, mieux adapter la tonte, limiter le piétinement ou travailler l’aération du sol peut aider. Un endroit très ombragé n’a pas toujours vocation à devenir une pelouse dense.",
      },
      {
        title: "Après la scarification, accompagner le gazon",
        text: "Ramassez les résidus et observez les zones dégarnies. Un regarnissage et un arrosage adapté peuvent être utiles si les conditions le permettent. La pelouse peut paraître moins belle juste après : la récupération prend du temps et dépend de la météo, de l’état initial et des soins apportés.",
      },
    ],
    checklist: [
      "Confirmer la présence de feutre ou de mousse gênante",
      "Attendre une croissance active et un sol ressuyé",
      "Prévoir la gestion des résidus et des zones dégarnies",
      "Corriger les causes de mousse quand c’est possible",
    ],
    sources: [
      {
        label: "Gerbeaud — Scarifier la pelouse : pourquoi, quand et comment",
        url: "https://www.gerbeaud.com/jardin/fiches/quand-comment-pourquoi-scarifier-la-pelouse,2495.html",
      },
      {
        label: "Jardins de France — Entretenir son gazon",
        url: "https://www.jardinsdefrance.org/entretenir-son-gazon-des-regles-de-bon-sens/",
      },
    ],
  },
  "premiere-tonte-annee": {
    slug: "premiere-tonte-annee",
    title: "Quand effectuer la première tonte de l’année ?",
    description:
      "Dans le Nord, reprenez la tonte lorsque l’herbe pousse sur un sol ressuyé. Hauteur de coupe et précautions pour bien démarrer la saison.",
    intro:
      "La première tonte se fait lorsque la pelouse recommence à pousser, que l’herbe est sèche et que le sol supporte le passage de la tondeuse. Dans le Nord, elle se situe souvent au printemps, mais un hiver doux ou humide peut décaler ce repère.",
    image: images.conseilTonte,
    service: "tonte-pelouse",
    sections: [
      {
        title: "Observer le terrain plutôt que le mois",
        text: "Un gazon encore gelé ou un sol détrempé ne sont pas prêts pour la tonte, même si le calendrier annonce le printemps. Si les roues marquent profondément le sol ou si l’herbe colle au matériel, attendez de meilleures conditions. Une période douce n’est utile que si la pelouse pousse réellement.",
      },
      {
        title: "Reprendre avec une coupe légère",
        text: "Réglez la tondeuse assez haut pour la première coupe. Ne retirez pas plus d’un tiers de la hauteur de l’herbe en un passage ; si elle est très haute, réduisez-la progressivement. Des lames bien affûtées limitent les brins déchirés et les pointes brunies.",
      },
      {
        title: "Préparer le passage sans abîmer la pelouse",
        text: "Retirez les branches et objets visibles, repérez les obstacles et laissez les zones trop humides au repos. Si des bulbes de printemps poussent dans le gazon, attendez que leur feuillage ait nourri le bulbe avant de tondre cette zone. Le reste du jardin peut être traité séparément.",
      },
      {
        title: "Adapter les tontes suivantes à la croissance",
        text: "La fréquence dépend de la pousse, de l’usage et du temps. Une pelouse n’a pas besoin de la même cadence pendant une période fraîche qu’en pleine croissance. En cas de sécheresse ou de stress, relever la coupe et espacer les passages protège mieux le gazon qu’un programme rigide.",
      },
    ],
    checklist: [
      "Attendre une pousse réelle et un sol portant",
      "Choisir une journée sans gel avec une herbe sèche",
      "Commencer haut et couper progressivement",
      "Préserver les zones humides et les bulbes en fin de floraison",
    ],
    sources: [
      {
        label: "Rustica — Quand tondre sa pelouse au printemps",
        url: "https://www.rustica.fr/actu-rustica/faut-il-tondre-sa-pelouse-premiers-beaux-jours,20698.html",
      },
      {
        label: "Jardins de France — La hauteur et la fréquence de tonte",
        url: "https://www.jardinsdefrance.org/une-belle-pelouse-ca-se-soigne/",
      },
      {
        label: "Rustica — Tondre sans retirer plus d’un tiers de l’herbe",
        url: "https://www.rustica.fr/pelouse/tondre-mulcher-pelouse,11527.html",
      },
    ],
  },
};

export function normalized(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
export function matchesService(
  project: { type: string; titre: string; prestations?: string[] | null },
  slug: ServiceSlug,
) {
  return correspondPrestation(project, slug);
}
export function matchesCommune(project: { lieu: string }, slug: LocalSlug) {
  return (
    normalized(project.lieu)
      .replace(/\s*\([^)]*\)\s*/g, "")
      .trim() === normalized(localPages[slug].name)
  );
}
