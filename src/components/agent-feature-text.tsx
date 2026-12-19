import Link from "next/link";

export function AgentFeatureText({ text }: { text: string }) {
  const linkedWords = "free audit";
  if (text.endsWith(linkedWords)) {
    return <>{text.slice(0, -linkedWords.length)}<Link className="text-link" href="/tools/reputation-audit">{linkedWords}</Link></>;
  }
  return <>{text}</>;
}
