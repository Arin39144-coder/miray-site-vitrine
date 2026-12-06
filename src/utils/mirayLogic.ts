export type ScenarioId = 'summary' | 'guidance' | 'extract';

export interface MirayScenario {
  id: ScenarioId;
  label: string;
  url: string;
  pageTitle: string;
  pageExcerpt: string;
  aiPrompt: string;
  spaceInstruction: string;
  latency: string;
  aiResult: string;
}

export const MIRAY_SCENARIOS: Record<ScenarioId, MirayScenario> = {
  summary: {
    id: 'summary',
    label: 'Synthèse d’article',
    url: 'recherche-web.fr/architecture-interface-2026',
    pageTitle: 'Interfaces adaptatives et accessibilité cognitive sur le web',
    pageExcerpt:
      'Étude détaillée de 2 800 mots portant sur la réduction du bruit visuel, la navigation clavier universelle et l’assistance contextuelle embarquée...',
    aiPrompt: 'Page longue détectée (2 800 mots). Appuyez sur Espace pour extraire les 3 points essentiels.',
    spaceInstruction: 'Extraire la synthèse structurée',
    latency: '310 ms',
    aiResult:
      '1. La navigation clavier réduit de 52 % le temps de parcours sur les documents longs.\n2. Les interfaces monochromes à contraste élevé améliorent la lisibilité prolongée.\n3. L’assistance déclenchée à la demande évite toute surcharge visuelle.',
  },
  guidance: {
    id: 'guidance',
    label: 'Guidage interactif',
    url: 'portail-demarches.gouv.fr/dossier-numerique',
    pageTitle: 'Formulaire de déclaration en ligne — Étape 2 sur 4',
    pageExcerpt:
      'Champs détectés : identifiant fiscal, justificatif PDF et validation des pièces jointes avant soumission finale...',
    aiPrompt: '3 champs requis repérés. Appuyez sur Espace pour vérifier et compléter les informations.',
    spaceInstruction: 'Suivre le guidage de l’IA',
    latency: '260 ms',
    aiResult:
      'Vérification effectuée :\n• Champ « Identifiant » conforme au format attendu.\n• Pièce jointe détectée : attestation_2026.pdf (prête).\n• Prochaine action recommandée : valider l’étape 2.',
  },
  extract: {
    id: 'extract',
    label: 'Extraction structurée',
    url: 'comparatif-outils.eu/tarifs-equipes',
    pageTitle: 'Grille comparative des solutions cloud européennes',
    pageExcerpt:
      'Tableau HTML de 24 lignes regroupant régions d’hébergement, conformité RGPD et tarification mensuelle...',
    aiPrompt: 'Tableau structuré de 24 lignes détecté. Appuyez sur Espace pour générer l’export propre.',
    spaceInstruction: 'Exporter le tableau détecté',
    latency: '240 ms',
    aiResult:
      'Fournisseur;Région;Conformité;Tarif\nVelaCloud;Paris;ISO 27001;39 €\nNordStack;Francfort;RGPD Strict;54 €\nAlpinHost;Lyon;SecNumCloud;79 €',
  },
};

export type ShortcutAction = 'TOGGLE_MIRAY' | 'RUN_SPACE_ACTION' | 'NONE';

export interface ShortcutInput {
  key: string;
  code?: string;
  altKey: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  targetTagName?: string;
}

const INTERACTIVE_TEXT_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export function resolveShortcutAction(
  input: ShortcutInput,
  isMirayActive: boolean
): ShortcutAction {
  const tag = input.targetTagName ? input.targetTagName.toUpperCase() : '';
  if (INTERACTIVE_TEXT_TAGS.has(tag)) {
    return 'NONE';
  }

  const isAltOnly = input.altKey && !input.ctrlKey && !input.metaKey;
  const isVKey = input.key.toLowerCase() === 'v' || input.code === 'KeyV';

  if (isAltOnly && isVKey) {
    return 'TOGGLE_MIRAY';
  }

  const isSpaceKey = input.key === ' ' || input.code === 'Space';
  if (isSpaceKey && !input.altKey && !input.ctrlKey && !input.metaKey && isMirayActive) {
    return 'RUN_SPACE_ACTION';
  }

  return 'NONE';
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Veuillez renseigner votre nom (2 caractères minimum).';
  }

  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Votre message doit contenir au moins 10 caractères.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMirayManifest() {
  return {
    manifest_version: 3,
    name: 'MIRAY — Assistant Navigateur IA',
    version: '1.0.0',
    description:
      'Activez MIRAY avec Alt + V et utilisez la touche Espace pour suivre les recommandations contextuelles de l’IA.',
    permissions: ['activeTab', 'sidePanel', 'storage'],
    icons: {
      '128': 'icon-128.png',
    },
    action: {
      default_title: 'Activer MIRAY (Alt + V)',
    },
    commands: {
      _execute_action: {
        suggested_key: {
          default: 'Alt+V',
          mac: 'Alt+V',
        },
        description: 'Activer ou désactiver MIRAY sur l’onglet actif',
      },
    },
  };
}
