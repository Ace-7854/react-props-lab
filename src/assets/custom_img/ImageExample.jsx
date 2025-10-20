export default function ImageExample({ src, className, width="10px", height="10px" }) {
  return (
    <img src={src} className={className} width={width} height={height} />
  );
}