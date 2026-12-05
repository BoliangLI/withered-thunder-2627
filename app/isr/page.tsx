import RenderResult from "../render-result";

export const revalidate = 30;

export default function IsrPage() {
  return <RenderResult mode="ISR" generatedAt={new Date().toISOString()} generationId={crypto.randomUUID()} />;
}
