'use client';
import Script from 'next/script';

const FEATURABLE_ID = '11d7c25d-739f-458b-9780-a218b7839925';

export default function GoogleReviews() {
  return (
    <div className="w-full overflow-x-hidden">
      <div id={`featurable-${FEATURABLE_ID}`} data-featurable-async />
      <Script
        src="https://cdn.featurable.com/widget/v2/embed.js"
        strategy="afterInteractive"
        charSet="UTF-8"
      />
    </div>
  );
}
