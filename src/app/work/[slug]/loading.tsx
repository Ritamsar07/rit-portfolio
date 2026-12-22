export default function LoadingProject() {
  return (
    <div className="wrap min-h-svh pt-[calc(var(--nav-h)+80px)]" role="status">
      <p className="eyebrow">Opening project</p>
      <div className="mt-8 h-20 w-2/3 bg-ink-2 motion-safe:animate-pulse" />
      <div className="mt-12 aspect-video bg-ink-2" />
    </div>
  );
}
