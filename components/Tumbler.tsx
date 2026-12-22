// A steel tumbler standing in its davara, the way filter coffee is served in Chennai.
export const TUMBLER_PATH =
  "M7.5 2h9v1.8h-.6l-.5 5.9H8.6l-.5-5.9h-.6zM3.5 11.2h17V13h-.8c-.4 4.8-2.6 8.6-5.2 8.6h-5c-2.6 0-4.8-3.8-5.2-8.6h-.8z";

export default function Tumbler({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={TUMBLER_PATH} />
    </svg>
  );
}
