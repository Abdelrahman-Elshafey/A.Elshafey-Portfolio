// The "How I build with AI" page: links to where each part of the process can be seen.
// Labels are translated in src/locales/*/content.json (aiWorkflow.sources.<key>).
// HarmonySmiles links point to `dev`, where its current code and docs live.
const github = 'https://github.com/Abdelrahman-Elshafey';

export const aiWorkflowSources = [
  { key: 'freuReview', href: `${github}/FreuTransfer/blob/main/review.md` },
  { key: 'freuAdr', href: `${github}/FreuTransfer/tree/main/docs/adr` },
  { key: 'freuProgress', href: `${github}/FreuTransfer/blob/main/docs/progress.md` },
  { key: 'urcPlan', href: `${github}/UrConnection/blob/main/docs/MASTER_PLAN.md` },
  { key: 'urcAudit', href: `${github}/UrConnection/blob/main/docs/CODE_AUDIT.md` },
  { key: 'hsGuide', href: `${github}/HarmonySmiles/tree/dev/docs/build-guide` },
];
