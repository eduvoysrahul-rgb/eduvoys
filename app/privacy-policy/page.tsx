import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">
        <strong>Last updated:</strong> July 24, 2026
      </p>

      <p className="mb-6">
        EDUVOYS (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates
        the website "https://www.eduvoys.com" (the &quot;Site&quot;). This
        Privacy Policy explains how we collect, use, disclose, and safeguard
        your information when you visit our Site, including information
        collected through advertising services such as Google Ads and Meta
        (Facebook/Instagram) Ads.
      </p>

      <p className="mb-10">
        By using our Site, you agree to the collection and use of information in
        accordance with this policy.
      </p>

      <hr className="my-8" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        1. Information We Collect
      </h2>

      <h3 className="text-lg font-semibold mt-6 mb-2">
        1.1 Information You Provide
      </h3>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          Name, email address, phone number, and other details you submit
          through contact forms, inquiry forms, or newsletter sign-ups.
        </li>
        <li>
          Any information you voluntarily provide when contacting us for
          services.
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-2">
        1.2 Information Collected Automatically
      </h3>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>IP address, browser type, device type, operating system.</li>
        <li>
          Pages visited, time spent on pages, referring URLs, and click
          behavior.
        </li>
        <li>Cookies and similar tracking technologies (see Section 3).</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-2">
        1.3 Information from Advertising Partners
      </h3>
      <p className="mb-4">
        When you interact with our ads or visit our Site after clicking an ad,
        Google and Meta may share aggregated or pseudonymized data with us, such
        as ad performance, audience demographics, and conversion events.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        2. How We Use Your Information
      </h2>
      <p className="mb-2">We use the collected information to:</p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>Operate, maintain, and improve our Site and services.</li>
        <li>Respond to inquiries and provide customer support.</li>
        <li>
          Measure and improve the effectiveness of our advertising campaigns.
        </li>
        <li>
          Create custom and lookalike audiences for advertising on Google and
          Meta platforms.
        </li>
        <li>
          Retarget visitors with relevant ads on other websites, Facebook, and
          Instagram.
        </li>
        <li>Comply with legal obligations.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        3. Cookies and Tracking Technologies
      </h2>
      <p className="mb-2">
        We use cookies, pixels, and similar technologies to:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>Understand how visitors use our Site.</li>
        <li>
          Deliver personalized advertising through <strong>Google Ads</strong>,{" "}
          <strong>Google Analytics</strong>, and the <strong>Meta Pixel</strong>
          .
        </li>
        <li>Remeasure ad campaign performance and conversions.</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-2">3.1 Google Services</h3>
      <p className="mb-4">
        We use Google Ads and Google Analytics, which use cookies to serve ads
        based on your prior visits to our Site or other websites, and to report
        on how your ad impressions, other uses of ad services, and interactions
        with these ad impressions and ad services relate to visits to our Site.
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          You can opt out of personalized Google advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            className="text-blue-600 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </li>
        <li>
          You can opt out of Google Analytics by installing the{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            className="text-blue-600 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Analytics Opt-out Browser Add-on
          </a>
          .
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-2">
        3.2 Meta (Facebook/Instagram) Pixel
      </h3>
      <p className="mb-4">
        We use the Meta Pixel to track conversions from Facebook and Instagram
        ads, build audiences for future advertising, and remarket to visitors
        who have already viewed or purchased from our Site.
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          You can control how Meta uses this data through your{" "}
          <a
            href="https://www.facebook.com/ads/preferences"
            className="text-blue-600 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook Ad Preferences
          </a>
          .
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-2">3.3 Managing Cookies</h3>
      <p className="mb-4">
        You can control or disable cookies through your browser settings.
        Disabling cookies may affect the functionality of our Site.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        4. How We Share Your Information
      </h2>
      <p className="mb-2">
        We do not sell your personal information. We may share information with:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>
          <strong>Advertising partners</strong> (Google, Meta) for ad delivery,
          measurement, and retargeting, subject to their own privacy policies:
          <ul className="list-disc pl-6 mt-1 space-y-1">
            <li>
              <a
                href="https://policies.google.com/privacy"
                className="text-blue-600 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/privacy/policy/"
                className="text-blue-600 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Meta Privacy Policy
              </a>
            </li>
          </ul>
        </li>
        <li>
          <strong>Service providers</strong> who help us operate our Site
          (hosting, analytics, email tools).
        </li>
        <li>
          <strong>Legal authorities</strong>, if required by law or to protect
          our rights.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">5. Data Retention</h2>
      <p className="mb-4">
        We retain personal information only as long as necessary for the
        purposes outlined in this policy, or as required by applicable law.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">6. Your Rights</h2>
      <p className="mb-2">
        Depending on your location, you may have rights under applicable data
        protection laws (such as India&apos;s Digital Personal Data Protection
        Act, the EU/UK GDPR, or the California Consumer Privacy Act), including
        the right to:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>Access the personal data we hold about you.</li>
        <li>Request correction or deletion of your data.</li>
        <li>
          Object to or restrict certain processing, including for advertising
          purposes.
        </li>
        <li>Withdraw consent at any time.</li>
      </ul>
      <p className="mb-4">
        To exercise these rights, contact us at [your contact email].
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        7. Third-Party Links
      </h2>
      <p className="mb-4">
        Our Site may contain links to third-party websites. We are not
        responsible for the privacy practices or content of those sites.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        8. Children&apos;s Privacy
      </h2>
      <p className="mb-4">
        Our Site is not directed at children under 13 (or the relevant age of
        consent in your jurisdiction), and we do not knowingly collect personal
        information from children.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        9. Changes to This Policy
      </h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated &quot;Last updated&quot; date.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">10. Contact Us</h2>
      <p className="mb-1">
        If you have questions about this Privacy Policy, contact us at:
      </p>
      <p className="mb-1 font-semibold">Eduvoys</p>
      <div className="flex items-start space-x-2">
        <Mail className="h-5 w-5 text-blue-400 shrink-0 mt-1" />
        <Link
          href="mailto:support@eduvoys.com"
          className="text-gray-400 hover:text-blue-400 transition-colors"
        >
          support@eduvoys.com
        </Link>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
