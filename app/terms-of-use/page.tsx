import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use | Dipanjali Gold & Trading',
  description:
    'Terms governing use of the Dipanjali Gold Trading website and related digital inquiry channels.',
};

export default function TermsOfUsePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      effective="14 December 2026"
      updated="14 December 2026"
      sections={[
        {
          title: '1. Introduction and Acceptance',
          paragraphs: [
            'Welcome to the official website of Dipanjali Gold Trading ("Dipanjali", "we", "our" or "us").',
            'These Terms of Use govern your access to and use of our website, digital platforms, information, trading-related content and enquiry facilities. By accessing or using this website, you acknowledge that you have read and understood these Terms of Use and agree to comply with them. If you do not agree with these terms, please discontinue using the website.',
            'These Terms apply to website visitors, prospective clients, corporate representatives and other users accessing our digital services.',
          ],
        },
        {
          title: '2. About Dipanjali Gold Trading',
          paragraphs: [
            'Dipanjali Gold Trading operates in the institutional precious metals market, facilitating physical bullion-related services and commercial engagement with wholesale traders, jewellery manufacturers, corporate clients and private wealth managers.',
            'The availability and scope of services may depend on client eligibility, regulatory requirements, transaction size and operational capabilities.',
          ],
          bullets: [
            'Wholesale bullion distribution',
            'Investment-grade physical bullion allocation',
            'Live spot rate enquiries and rate fixation',
            'Institutional trading desk access',
            'Bullion assay coordination',
            'Transaction documentation',
            'Physical bullion settlement',
            'Corporate onboarding and KYC verification',
            'Private advisory and institutional consultation',
          ],
        },
        {
          title: '3. Website Information and Accuracy',
          paragraphs: [
            'We endeavour to ensure that information presented on our website is accurate, relevant and current. However, website content is provided for general informational purposes and may be updated, modified or withdrawn without prior notice.',
            'Descriptions of our services, operational capabilities, purity standards, sourcing practices and trading processes should not be interpreted as guarantees concerning a specific transaction unless expressly confirmed in an executed agreement or written trade confirmation.',
          ],
        },
        {
          title: '4. Live Spot Rates and Pricing',
          paragraphs: [
            'Any live bid/ask rates, bullion prices, market indicators or pricing information displayed on the website are provided for informational and indicative purposes.',
            'A final transaction price becomes applicable only when the relevant rate has been confirmed and accepted through the authorised institutional trading desk and documented in the applicable trade confirmation.',
            'Any reference to zero-premium institutional pricing or zero intermediary markup describes the intended pricing approach and does not override a specific written quotation, agreed charges or transaction terms.',
          ],
          bullets: [
            'May fluctuate in response to international precious metals markets',
            'May be subject to market volatility, liquidity and currency movements',
            'May experience delays due to external data sources or technical conditions',
            'Does not constitute a binding offer to buy or sell bullion',
          ],
        },
        {
          title: '5. Bullion Transactions and Trade Confirmation',
          paragraphs: [
            'All bullion transactions are subject to client verification, commercial acceptance, availability and applicable compliance requirements.',
            'A trade shall be treated as confirmed only when the relevant transaction details have been accepted and recorded through an authorised written confirmation or other approved contractual process. Website enquiries, quote requests and consultation bookings do not independently create a binding purchase or sale agreement.',
          ],
          bullets: [
            'Type and category of precious metal',
            'Purity and applicable certification',
            'Quantity and weight',
            'Agreed transaction rate',
            'Rate fixation date and time',
            'Payment and settlement arrangements',
            'Delivery or collection instructions',
            'Applicable documentation and charges',
          ],
        },
        {
          title: '6. Purity, Assay and Certification',
          paragraphs: [
            "Dipanjali's bullion-related services may involve certified precious metals, including 999.9 fine gold, subject to the specifications of the relevant product and transaction.",
            'Where assay or verification is required, the applicable process, certification, testing scope and associated charges will be communicated through the relevant transaction documentation. Any stated purity or certification should be understood in the context of the specific bullion product and its supporting documentation.',
          ],
        },
        {
          title: '7. Physical Settlement and Delivery',
          paragraphs: [
            'Physical bullion settlement is subject to the agreed transaction terms and successful completion of applicable verification and payment requirements.',
            'The parties will establish the relevant settlement method, timelines, documentation and responsibility for associated costs in the transaction confirmation. Title, possession and risk of loss shall transfer in accordance with the applicable transaction agreement and governing law.',
          ],
          bullets: [
            'Secure physical collection',
            'Delivery through an agreed authorised logistics arrangement',
            'Transfer to an allocated vault account, where available',
            'Other mutually agreed settlement arrangements',
          ],
        },
        {
          title: '8. Client Onboarding and KYC Requirements',
          paragraphs: [
            'Dipanjali may require prospective and existing clients to complete onboarding and identity verification before establishing a business relationship or executing a transaction.',
            'We reserve the right to request additional information, delay onboarding or decline a business relationship where verification requirements remain incomplete or concerns arise.',
          ],
          bullets: [
            'Government-issued identification',
            'Corporate registration and trade licence documents',
            'Beneficial ownership information',
            'Authorised signatory details',
            'Source-of-funds documentation',
            'Banking and settlement information',
            'Additional documents required for compliance verification',
          ],
        },
        {
          title: '9. User Responsibilities',
          bullets: [
            'All information provided by you is accurate, complete and not misleading.',
            'You have the legal authority to represent the individual or organisation submitting an enquiry.',
            'You will not use our website for unlawful, fraudulent or prohibited activities.',
            'You will not attempt to compromise the security or functionality of our digital platforms.',
            'You will comply with applicable AML, CFT, sanctions and other regulatory requirements.',
            'You will provide requested documentation where necessary for verification.',
            'You must not use our services to facilitate money laundering, terrorist financing, sanctions evasion, fraud or any other unlawful activity.',
          ],
        },
        {
          title: '10. Prohibited Website Activities',
          bullets: [
            'Attempt unauthorised access to our website, systems or databases.',
            'Introduce malicious software or harmful code.',
            'Copy, reproduce or distribute website content for commercial purposes without permission.',
            'Misrepresent your identity or corporate affiliation.',
            'Interfere with the operation or security of the website.',
            'Use our digital facilities to facilitate illegal transactions.',
            'Scrape or systematically extract information without authorisation.',
          ],
        },
        {
          title: '11. Intellectual Property',
          paragraphs: [
            'All website content, including text, graphics, logos, brand elements, visual designs, layouts, photographs and other materials, is owned by or licensed to Dipanjali Gold Trading unless otherwise indicated.',
            'No part of the website may be reproduced, modified, distributed, published or commercially exploited without prior written permission. The Dipanjali name and logo may not be used in a manner that suggests an unauthorised association, endorsement or representation.',
          ],
        },
        {
          title: '12. Third-Party Services and External Links',
          paragraphs: [
            'Our website may refer to or link to external service providers, market information sources, financial institutions, logistics partners or other third-party platforms.',
            'We do not control all third-party websites, services or information sources and cannot guarantee their accuracy, availability or security. Use of third-party services may be subject to separate terms and conditions.',
          ],
        },
        {
          title: '13. Limitation of Liability',
          paragraphs: [
            'To the extent permitted by applicable law, Dipanjali shall not be responsible for losses arising from reliance on indicative market prices; market movements or changes in bullion valuations; temporary website interruptions or technical errors; delays caused by third-party service providers; unauthorised access arising from circumstances beyond our reasonable control; or indirect, incidental or consequential losses arising from the use of website information.',
            'Nothing in these Terms excludes liability that cannot lawfully be excluded, including liability arising from fraud, wilful misconduct or other non-excludable obligations. Nothing in this section limits any rights or remedies expressly provided under a separately executed transaction agreement.',
          ],
        },
        {
          title: '14. Indemnification',
          paragraphs: [
            'You agree to be responsible for losses, claims or liabilities arising from your unlawful use of the website, material misrepresentation, breach of these Terms or infringement of third-party rights, to the extent permitted by applicable law.',
          ],
        },
        {
          title: '15. Suspension and Termination',
          paragraphs: [
            'We may suspend, restrict or discontinue access to our website or digital services where these Terms have been materially breached; fraudulent or suspicious activity is identified; verification or regulatory requirements remain incomplete; or continued access could create legal, security or operational risks.',
            'Any suspension or termination of website access does not automatically cancel or override obligations under an existing transaction agreement.',
          ],
        },
        {
          title: '16. Governing Law and Jurisdiction',
          paragraphs: [
            'These Terms shall be governed by the laws of [Insert confirmed governing jurisdiction].',
            'Any dispute arising from the use of this website shall be subject to the jurisdiction of [Insert competent courts or agreed dispute resolution forum], subject to mandatory applicable laws.',
            'Specific bullion transactions may be governed by separate written agreements containing their own governing-law and dispute-resolution provisions.',
          ],
        },
        {
          title: '17. Amendments',
          paragraphs: [
            'We reserve the right to modify these Terms of Use at any time to reflect changes in our business operations, digital services or applicable legal and regulatory requirements.',
            'Revised terms will be published on this page. Continued use of the website following publication of updated terms will constitute acceptance to the extent permitted by applicable law.',
          ],
        },
        {
          title: '18. Contact Information',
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
          These Terms of Use apply to the website and do not replace a separate
          written bullion trading, purchase, sale or settlement agreement.
        </p>
      }
    />
  );
}
