import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'AML & CTF Policy | Dipanjali Gold & Trading',
  description:
    'Dipanjali Gold Trading anti-money laundering, counter-terrorist financing, and KYC compliance framework.',
};

export default function AmlPolicyPage() {
  return (
    <LegalPage
      eyebrow="Compliance"
      title="AML & CTF Policy"
      effective="14 December 2026"
      updated="14 December 2026"
      sections={[
        {
          title: '1. Policy Statement',
          paragraphs: [
            'Dipanjali Gold Trading ("Dipanjali", "we", "our" or "us") is committed to maintaining transparency, integrity and accountability across its precious metals trading operations.',
            'We recognise that precious metals, particularly gold, may be exposed to risks associated with money laundering, terrorist financing, proliferation financing, sanctions evasion and other financial crimes.',
            'We therefore maintain a compliance-focused approach designed to identify, assess and mitigate relevant risks throughout the customer onboarding, bullion procurement, trading and physical settlement lifecycle.',
            'This policy outlines our commitment to applicable Anti-Money Laundering (AML), Counter-Terrorist Financing (CTF) and related regulatory requirements.',
          ],
        },
        {
          title: '2. Scope and Applicability',
          paragraphs: [
            'This policy applies to our relevant business operations and interactions with wholesale bullion traders; jewellery manufacturers; corporate and institutional clients; private wealth managers; suppliers and sourcing partners; business representatives and authorised intermediaries; and other counterparties involved in precious metals transactions.',
            'It also applies to employees, representatives and relevant business partners to the extent of their responsibilities within the applicable compliance framework.',
          ],
        },
        {
          title: '3. Regulatory Framework',
          paragraphs: [
            'Dipanjali seeks to conduct its activities in accordance with applicable AML, CTF, sanctions and financial crime prevention requirements in the jurisdictions where it operates.',
            'Depending on the relevant entity, activity and transaction, this may include applicable UAE anti-money laundering and counter-terrorist financing legislation; applicable UAE requirements governing Dealers in Precious Metals and Stones (DPMS), where applicable; relevant financial crime prevention and regulatory reporting obligations; applicable Indian anti-money laundering legislation and regulatory requirements, where applicable; relevant international sanctions and targeted financial sanctions requirements; and applicable responsible sourcing and supply-chain due diligence requirements.',
            'The specific obligations applicable to a transaction will depend on the legal entity undertaking it, the relevant jurisdiction and the nature of the business activity.',
          ],
        },
        {
          title: '4. Risk-Based Approach',
          paragraphs: [
            'We apply a risk-based approach to customer and transaction due diligence. Relevant risk factors may include:',
          ],
          bullets: [
            'Customer identity and business profile.',
            'Corporate ownership and beneficial ownership structures.',
            'Geographic exposure and jurisdictional risk.',
            'Nature and purpose of the business relationship.',
            'Transaction value, volume and frequency.',
            'Source of funds and, where relevant, source of wealth.',
            'Payment methods and settlement arrangements.',
            'Supplier and bullion sourcing information.',
            'Sanctions exposure and adverse information.',
            'Unusual or inconsistent transaction patterns.',
          ],
        },
        {
          title: '5. Know Your Customer (KYC) and Customer Due Diligence (CDD)',
          paragraphs: [
            'Before establishing a business relationship or proceeding with relevant transactions, Dipanjali may conduct customer identification and verification procedures.',
            'For individual customers, information may include full legal name, government-issued identification, date of birth and nationality, residential address, contact information and source-of-funds information where required.',
            'For corporate customers, information may include registered legal entity name, incorporation and trade licence documents, registered business address, nature of business and operating activities, directors and authorised representatives, shareholding and ownership structure, Ultimate Beneficial Owner (UBO) information, corporate banking and settlement details, and source-of-funds and commercial activity documentation.',
            'The extent of verification will depend on applicable legal requirements and the risk profile of the customer.',
          ],
        },
        {
          title: '6. Beneficial Ownership Verification',
          paragraphs: [
            'We recognise the importance of identifying the natural persons who ultimately own or control a corporate customer.',
            'Where ownership structures are complex or involve higher-risk jurisdictions, additional documentation and verification may be requested.',
          ],
          bullets: [
            'Direct and indirect shareholders',
            'Ownership percentages',
            'Persons exercising effective control',
            'Ultimate Beneficial Owners',
            'Authorised representatives and signatories',
          ],
        },
        {
          title: '7. Source of Funds and Source of Wealth',
          paragraphs: [
            'To establish the legitimacy of relevant business relationships and transactions, we may request evidence supporting the origin of funds used in precious metals transactions.',
            'Where necessary, additional information concerning the customer\'s overall source of wealth may also be requested.',
            'We reserve the right to delay, reject or decline transactions where satisfactory verification cannot be completed.',
          ],
          bullets: [
            'Bank statements and banking confirmations',
            'Financial statements',
            'Business revenue documentation',
            'Commercial invoices and contracts',
            'Asset disposal or investment documentation',
            'Other relevant financial or commercial records',
          ],
        },
        {
          title: '8. Enhanced Due Diligence (EDD)',
          paragraphs: [
            'Enhanced Due Diligence may be applied where customers, counterparties or transactions present elevated risk.',
            'Additional verification, senior-level approval or enhanced transaction monitoring may be required before establishing or continuing a business relationship.',
          ],
          bullets: [
            'Politically Exposed Persons (PEPs) and relevant connected persons',
            'High-risk or sanctioned jurisdictions',
            'Unusually complex ownership structures',
            'Transactions involving unexplained third-party funding',
            'Unusual transaction volumes or patterns',
            'Inconsistent commercial activity',
            'Adverse media or credible financial crime concerns',
            'Other circumstances identified through our risk assessment',
          ],
        },
        {
          title: '9. Sanctions Screening',
          paragraphs: [
            'Where applicable, we conduct screening against relevant sanctions lists, targeted financial sanctions designations and other regulatory restrictions.',
            'Where a potential match or sanctions concern is identified, the transaction or relationship may be placed on hold pending appropriate review. Where legally required, relevant authorities will be notified and applicable restrictions will be observed.',
          ],
          bullets: [
            'Customers and beneficial owners',
            'Directors and authorised representatives',
            'Relevant counterparties and suppliers',
            'Transaction-related parties',
            'Other individuals or entities connected to a transaction',
          ],
        },
        {
          title: '10. Transaction Monitoring',
          paragraphs: [
            'We monitor relevant transactions for indicators of elevated risk, including:',
          ],
          bullets: [
            'Transaction size and frequency.',
            'Consistency with the customer\'s stated business profile.',
            'Payment origin and beneficiary details.',
            'Unusual third-party payment arrangements.',
            'Repeated transactions without a clear commercial purpose.',
            'Unexplained changes in transaction behaviour.',
            'Inconsistencies in bullion sourcing or delivery instructions.',
            'Potential links to sanctioned or high-risk parties.',
          ],
        },
        {
          title: '11. Responsible and Conflict-Free Sourcing',
          paragraphs: [
            'Dipanjali recognises the importance of responsible precious metals sourcing and the need to reduce the risk of exposure to illicit supply chains.',
            'Our sourcing approach is intended to support transparency, traceability and appropriate supplier due diligence.',
            'We seek to work with appropriately verified and documented sourcing partners and may decline sourcing arrangements where material concerns cannot be satisfactorily addressed.',
          ],
          bullets: [
            'Supplier identity and business credentials',
            'Refinery and sourcing documentation',
            'Origin and traceability information',
            'Relevant certification and supporting records',
            'Applicable responsible sourcing standards',
            'Potential exposure to conflict-related or unlawful supply chains',
          ],
        },
        {
          title: '12. Reporting and Escalation of Suspicious Activity',
          paragraphs: [
            'Any suspected money laundering, terrorist financing, sanctions evasion or other relevant financial crime concern must be escalated through the appropriate internal compliance channels.',
            'Where reporting is legally required, reports will be submitted to the competent regulatory or financial intelligence authority in accordance with applicable law.',
            'We will maintain appropriate confidentiality around such reviews and reporting activities. No employee or representative should disclose information that could unlawfully prejudice an investigation or constitute prohibited tipping-off.',
          ],
        },
        {
          title: '13. Recordkeeping and Documentation',
          paragraphs: [
            'We seek to maintain appropriate records relating to customer identification, corporate verification, beneficial ownership, due diligence, transactions and relevant compliance reviews.',
            'Records will be retained for the periods required by applicable laws and regulations. Access to compliance documentation will be restricted to authorised personnel and relevant parties with a legitimate legal or operational requirement.',
          ],
        },
        {
          title: '14. Compliance Governance and Responsibilities',
          paragraphs: [
            'Effective AML and CTF controls require appropriate oversight and accountability.',
            'Designated compliance responsibilities and approval authorities will be assigned in accordance with the applicable regulatory framework.',
          ],
          bullets: [
            'Management oversight of relevant compliance risks',
            'Clear internal escalation procedures',
            'Appropriate customer verification processes',
            'Risk-based transaction review',
            'Staff awareness and compliance training',
            'Periodic review of relevant policies and procedures',
            'Cooperation with competent authorities where legally required',
          ],
        },
        {
          title: '15. Refusal, Suspension and Termination of Business Relationships',
          paragraphs: [
            'Dipanjali reserves the right to refuse onboarding, suspend a transaction or discontinue a business relationship where required identification or verification documents are not provided; beneficial ownership cannot be satisfactorily established; source-of-funds concerns remain unresolved; sanctions or regulatory restrictions apply; suspicious or potentially unlawful activity is identified; or the transaction presents unacceptable legal, compliance or reputational risk.',
            'Any such decision will be handled in accordance with applicable legal and regulatory requirements.',
          ],
        },
        {
          title: '16. Policy Review and Updates',
          paragraphs: [
            'This policy may be reviewed and updated periodically to reflect changes in applicable legislation; new regulatory guidance; emerging financial crime risks; changes in precious metals trading practices; developments in responsible sourcing standards; and changes in our business operations and compliance framework.',
            'The latest version will be published on our official website.',
          ],
        },
        {
          title: '17. Contact Information',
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
          This public-facing policy summarises Dipanjali&apos;s compliance
          commitments. It does not replace internal AML procedures,
          customer-specific due diligence requirements or applicable statutory
          obligations.
        </p>
      }
    />
  );
}
