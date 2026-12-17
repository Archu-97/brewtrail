import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />

        <script
          src="https://cdn.digitalanumati.com/uat/v1/anumati-dpdp-consent-v1.js"
          data-site-key="APP_brewtrail_1797493110134"
          application-id="c9901bf8-fdbb-4a99-bbba-57f4178b95c7"
        ></script>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
