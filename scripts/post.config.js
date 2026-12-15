/*
  Per-post configuration for the publish scripts.

  The workflow these support: the post is drafted and edited as a note in the
  Obsidian vault, and that note stays the record of the post. The scripts derive
  the published .mdx and the Facebook plaintext from it, so the prose is never
  hand-transcribed and can't drift between the three copies.

  For the next post, change POST below — the scripts themselves shouldn't need
  editing unless the post uses a table shape none of the existing parsers cover.
*/

// Override with VAULT_DIR=... if the vault ever moves or you're on another machine.
export const VAULT =
	process.env.VAULT_DIR ?? 'C:/Users/wizar/OneDrive/Documents/Obsidian Vault/Ajaycent Angles';

export const SITE = 'https://ajaycent.com';

export const POST = {
	note: `${VAULT}/12-14-26 The Body and Consciousness.md`,
	slug: 'the-body-and-consciousness',

	// Inline markers in the note, swapped for components in the .mdx. The note
	// keeps a human-readable marker so the draft still reads straight through.
	charts: [
		{ marker: 'Chart 1', component: 'NeuronDistributionChart' },
		{ marker: 'Chart 2', component: 'ExerciseDepressionChart' },
	],

	/*
	  Markdown tables in the note that render as styled components on the site.
	  These exist twice — as markdown here, as a data array in the component — so
	  each one is verified row-by-row before the swap and the build fails loudly
	  on any mismatch. `parse` maps one markdown row's cells onto the shape the
	  component's array uses; only the fields `parse` returns are compared, so a
	  component may carry extra presentation-only fields.
	*/
	tables: [],
};
