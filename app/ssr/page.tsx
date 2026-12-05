import RenderResult from "../render-result";

export const dynamic = "force-dynamic";

export default function SsrPage() {
  return <RenderResult mode="SSR" generatedAt={new Date().toISOString()} generationId={crypto.randomUUID()} />;
}
