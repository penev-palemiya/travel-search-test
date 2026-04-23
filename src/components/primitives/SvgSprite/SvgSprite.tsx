export function SvgSprite() {
  return (
    <svg
      aria-hidden="true"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
    >
      <symbol id="icon-arrow" viewBox="0 0 24 24">
        <path d="M13.293 5.293 20 12l-6.707 6.707-1.414-1.414L16.172 13H4v-2h12.172l-4.293-4.293 1.414-1.414Z" />
      </symbol>
      <symbol id="icon-city" viewBox="0 0 24 24">
        <path d="M4 21V7h6v14H4Zm2-2h2V9H6v10Zm6 2V3h8v18h-8Zm2-2h4V5h-4v14Zm1-10h2v2h-2V9Zm0 4h2v2h-2v-2Z" />
      </symbol>
      <symbol id="icon-country" viewBox="0 0 24 24">
        <path d="M5 22V3h12.5l.5 3H21v10h-7.5l-.5-3H7v9H5Zm2-11h7.7l.5 3H19V8h-2.7l-.5-3H7v6Z" />
      </symbol>
      <symbol id="icon-hotel" viewBox="0 0 24 24">
        <path d="M3 21V5h8v6h10v10h-2v-3H5v3H3Zm2-5h14v-3H5v3Zm2-7h2V7H7v2Zm6 2h2V9h-2v2Zm4 0h2V9h-2v2Z" />
      </symbol>
    </svg>
  );
}
