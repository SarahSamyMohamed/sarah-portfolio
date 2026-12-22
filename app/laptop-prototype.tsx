export default function LaptopPrototype({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  return (
    <div className="laptop-wrap">
      <div className="laptop-lid">
        <div className="laptop-cam" aria-hidden="true" />
        <div className="laptop-screen">
          <iframe
            src={src}
            title={title}
            allowFullScreen
            loading="lazy"
            sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      </div>
      <div className="laptop-base" aria-hidden="true">
        <div className="laptop-notch" />
      </div>
      <div className="laptop-shadow" aria-hidden="true" />
    </div>
  );
}
