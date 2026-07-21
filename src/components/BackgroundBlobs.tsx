/**
 * Slow-drifting colored blobs behind all content. Pure CSS animation,
 * fixed to the viewport, non-interactive.
 */
export function BackgroundBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="blob"
        style={{
          top: "-8%",
          left: "-6%",
          width: "38rem",
          height: "38rem",
          background: "radial-gradient(circle, rgba(46,224,182,0.55), transparent 65%)",
          animation: "blob-drift 22s ease-in-out infinite",
        }}
      />
      <div
        className="blob"
        style={{
          top: "20%",
          right: "-10%",
          width: "34rem",
          height: "34rem",
          background: "radial-gradient(circle, rgba(77,159,255,0.5), transparent 65%)",
          animation: "blob-drift 26s ease-in-out infinite reverse",
        }}
      />
      <div
        className="blob"
        style={{
          bottom: "-12%",
          left: "30%",
          width: "40rem",
          height: "40rem",
          background: "radial-gradient(circle, rgba(181,123,255,0.4), transparent 65%)",
          animation: "blob-drift 30s ease-in-out infinite",
        }}
      />
      <div
        className="blob"
        style={{
          top: "55%",
          left: "-8%",
          width: "26rem",
          height: "26rem",
          background: "radial-gradient(circle, rgba(255,111,174,0.32), transparent 65%)",
          animation: "blob-drift 28s ease-in-out infinite reverse",
        }}
      />
    </div>
  );
}
