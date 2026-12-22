# How changes reach the live site

The Healthcare Career Explorer has two AI helpers (Claude for design, ChatGPT for content) and one owner who approves everything. These rules keep one helper's work from erasing the other's.

## The rule

1. **`main` is the live site.** The live address, healthcare-career-explorer.vercel.app, shows what is on `main`.
2. **Start every change from the newest `main`.** Make a new branch from `main` with a name like `content/2027-01-batch` or `design/heartbeat-fade`. Never start from an older content or design branch.
3. **Preview, then approve.** Push the branch. Vercel makes a preview link. Send the owner the link and a short list of what changed. Nothing goes further without the owner's yes.
4. **Merge into `main` through a pull request** once approved. Merging is what puts the change on the live site.
5. **Two branches open at once?** Whoever merges second first updates their branch from the newest `main` (merge `main` into the branch) and checks the preview again.

## Checks

- **Is live up to date?** In Vercel, the live deployment's commit should match the latest commit on `main`.
- **Undo:** in Vercel, open the previous live deployment and choose Promote (or Instant Rollback). Then revert the bad merge on `main` so the two match again.

## Design rules to keep

Design choices live in `preview/assets/css/liquid-glass.css` (sections 1 to 11). Content batches must not remove or rewrite that file. If content needs a new kind of card or box, ask for a design change instead of adding new styles.
