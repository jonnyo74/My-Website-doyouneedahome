// The title every technical fold-out panel on the estates guides uses ("How we know",
// level 3 of the editorial brief). One declaration: the five guides import it from
// here, and editorialRules.ts re-exports it for the tests.
//
// Kept in its own import-free module because editorialRules.ts imports the guide
// registry (localGuides/index.ts): a guide importing editorialRules.ts directly would
// form an import cycle and could read the constant before it is initialized.

export const HOW_WE_KNOW = 'How we know'
