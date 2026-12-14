import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | Dipanjali Gold & Trading',
  description:
    'How Dipanjali Gold Trading collects, uses, and protects personal and corporate information submitted through our website and trading desk.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      effective="14 December 2026"
      updated="14 December 2026"
      sections={[
        {
          title: '1. Introduction',
          paragraphs: [
            'Dipanjali Gold Trading ("Dipanjali", "we", "our" or "us") respects the privacy and confidentiality of individuals and businesses interacting with our website, services and institutional trading desk.',
            'We are committed to handling personal and business information responsibly, transparently and securely. This Privacy Policy explains how we collect, use, store, process and protect information when you visit our website, submit an enquiry, request a trading account, participate in onboarding or engage with our precious metals trading services.',
            'This policy applies to website visitors, prospective clients, registered clients, authorised representatives, business partners and other individuals whose information we process.',
          ],
        },
        {
          title: '2. Information We Collect',
          bullets: [
            'Personal identification information: full name, contact details, telephone number, email address, residential or business address, government-issued identification documents, date of birth, nationality and other identification details where legally required.',
            'Corporate and business information: registered company name and legal structure, business registration and trade licence documents, registered office and business addresses, details of directors, authorised signatories and beneficial owners, corporate ownership and control structures, and nature of business.',
            'Financial and compliance information: source-of-funds and source-of-wealth information where required, banking and settlement details, transaction history and trading preferences, supporting financial and commercial documentation, and KYC, AML and compliance verification records.',
            'Website and technical information: IP address, browser type, device and operating system information, website interaction and navigation data, cookies and similar technologies where enabled, referral sources and basic usage analytics.',
          ],
        },
        {
          title: '3. How We Use Your Information',
          bullets: [
            'Responding to enquiries and consultation requests.',
            'Facilitating corporate account registration and onboarding.',
            'Verifying customer identities and business credentials.',
            'Identifying beneficial owners and authorised representatives.',
            'Conducting KYC, AML and sanctions-related checks.',
            'Evaluating source-of-funds and source-of-wealth information where required.',
            'Processing bullion trading requests and transaction documentation.',
            'Coordinating rate fixation, invoicing and physical settlement.',
            'Maintaining accurate commercial and compliance records.',
            'Preventing fraud, financial crime and unauthorised activities.',
            'Improving website performance, security and user experience.',
            'Meeting applicable legal, regulatory and reporting obligations.',
          ],
        },
        {
          title: '4. Legal Basis for Processing',
          paragraphs: [
            'Where required by applicable law, we process personal information on one or more recognised legal grounds, including consent, performance of a contract or steps requested before entering into a contract, compliance with legal and regulatory obligations, legitimate business interests where permitted by law, establishment, exercise or defence of legal claims, and other lawful grounds recognised under applicable data protection legislation.',
            'Where consent is relied upon, individuals may withdraw it subject to applicable legal requirements and any other lawful basis for continued processing.',
          ],
        },
        {
          title: '5. KYC and Regulatory Information',
          paragraphs: [
            'As a precious metals trading business, Dipanjali may be required to collect and verify identity, corporate ownership, beneficial ownership, source-of-funds and transaction-related information.',
            'Such information may be used to complete customer due diligence, assess customer and transaction risk, verify the legitimacy and purpose of business relationships, conduct sanctions and other applicable screening, and meet recordkeeping and regulatory reporting requirements.',
            'Certain information may need to be retained even after a business relationship ends where required by law.',
          ],
        },
        {
          title: '6. Sharing of Information',
          paragraphs: [
            'We do not sell personal information to third parties.',
            'Information may be shared on a need-to-know basis with banks and financial institutions involved in settlement; payment and transaction service providers; identity verification and compliance screening providers; auditors, legal advisers and professional consultants; technology, hosting and cybersecurity service providers; logistics, vaulting, assay and settlement partners where relevant; and regulatory authorities, law enforcement agencies and government bodies where legally required.',
            'Third-party service providers are expected to handle information in accordance with applicable confidentiality, security and data protection requirements.',
          ],
        },
        {
          title: '7. International Data Transfers',
          paragraphs: [
            'Given the cross-border nature of precious metals trading and institutional business relationships, information may be processed or transferred between countries where our operations, clients, service providers or regulatory obligations require it.',
            'Where personal information is transferred internationally, we will seek to implement appropriate safeguards and comply with applicable data transfer requirements.',
          ],
        },
        {
          title: '8. Data Security',
          paragraphs: [
            'We maintain appropriate organisational, technical and administrative safeguards designed to protect information against unauthorised access, alteration, disclosure, loss or misuse. These measures may include restricted access to confidential information, secure storage and document-handling procedures, access controls and authentication mechanisms, confidentiality obligations for personnel and service providers, and security monitoring and incident-response procedures.',
            'No electronic transmission or storage method can be guaranteed to be completely secure. We therefore encourage clients to use authorised communication channels when sharing sensitive documents.',
          ],
        },
        {
          title: '9. Data Retention',
          paragraphs: [
            'We retain personal and business information only for as long as reasonably necessary to fulfil the purposes described in this policy, including contractual, operational, legal, regulatory, AML and recordkeeping obligations.',
            'Retention periods may vary depending on the nature of the information, the business relationship, applicable laws and regulatory requirements. When information is no longer required, we will take appropriate steps to securely delete, anonymise or otherwise dispose of it, subject to lawful retention requirements.',
          ],
        },
        {
          title: '10. Your Privacy Rights',
          paragraphs: [
            'Subject to applicable law and any relevant exemptions, individuals may have rights to request access to their personal information; request correction of inaccurate or incomplete information; request deletion where legally permissible; withdraw consent where processing is based on consent; raise concerns regarding processing; and exercise other rights available under applicable data protection legislation.',
            'Certain requests may be restricted where information must be retained for regulatory, AML, contractual or legal purposes.',
          ],
        },
        {
          title: '11. Cookies and Website Analytics',
          paragraphs: [
            'Our website may use cookies and similar technologies to improve functionality, understand visitor behaviour and maintain website security. These technologies may collect information about browser activity, device preferences and website usage.',
            'You may be able to manage cookie preferences through your browser settings or any cookie-management tool made available on our website. Disabling certain cookies may affect website functionality.',
          ],
        },
        {
          title: '12. Third-Party Websites',
          paragraphs: [
            'Our website may contain links to external websites or services. Dipanjali is not responsible for the privacy practices, content or security of third-party websites. We encourage users to review the relevant privacy policies before providing personal information to external platforms.',
          ],
        },
        {
          title: '13. Changes to This Policy',
          paragraphs: [
            'We may update this Privacy Policy periodically to reflect changes in our services, operational practices, technology or applicable legal and regulatory requirements. Updated versions will be published on this page with a revised effective or last-updated date.',
          ],
        },
        {
          title: '14. Contact Us',
          paragraphs: [
            'Dipanjali Gold Trading',
            'Office No. 213 & 214, 2nd Floor, Building No. 6A, Hind Plaza, Deira Gold Souq, Dubai, UAE.',
            'Email: info@dipanjaligold.com',
            'Telephone: +971 45 461 616',
          ],
        },
      ]}
      footerNote={
        <p>
          This Privacy Policy should be read alongside our{' '}
          <Link href="/terms-of-use">Terms of Use</Link> and{' '}
          <Link href="/aml-policy">AML Policy</Link>.
        </p>
      }
    />
  );
}
