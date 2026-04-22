import { useEffect } from "react";
import SiteLayout from "@/components/SiteLayout";

// ─── Section component ────────────────────────────────────────────────────────
function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <h2 className="text-xl font-semibold text-white mb-4">
        {number}. {title}
      </h2>
      <div className="text-gray-300 space-y-3 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function TermsAndConditions() {
  useEffect(() => {
    document.title = "Terms of Service | JCP – Jio Commerce Platform";
  }, []);

  return (
    <SiteLayout>
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        {/* Header */}
        <div className="border-b border-white/10 bg-[#0f0f0f]">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-green-400 bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">
                Legal
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-gray-400 text-sm">Last updated on 30th January 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Intro */}
          <div className="mb-12 text-gray-300 space-y-4 text-sm leading-relaxed">
            <p>
              The website <strong className="text-white">jiocommerce.io</strong> ("Website") including the related
              mobile site "JCP" (collectively called "<strong className="text-white">JCP Platform</strong>") are owned
              and operated by Shopsense Retail Technologies Limited ("JCP", "we", "us", "our" or "Company"), a company
              incorporated under the Companies Act, 1956.
            </p>
            <p>
              The terms and conditions as set out hereinbelow ("Terms") constitute a legally binding agreement between
              the Company and any natural or legal person, including any individual, entity, or organization, and their
              respective representatives, employees, agents, contractors, administrators, legal heirs, successors or
              permitted assigns, who directly or indirectly accesses, browses, registers on, interacts with, integrates
              with or otherwise uses the JCP Platform in any manner, including through an Account, APIs, tools,
              integrations, or any current or future products, services, features, functionalities, offers, or
              Service(s) made available on or through the JCP Platform (collectively referred to as "you", "your",
              "Seller", or "User"), as amended from time to time.
            </p>
            <p>
              JCP Platform provides a suite of omnichannel retail technology solutions, software products, tools,
              infrastructure, APIs, integrations, analytics, operational support services, and related offerings to
              brands, merchants, sellers, clients, and other business users, including any current or future services,
              features, functionalities, enhancements, or offerings made available by the Company from time to time
              through the JCP Platform or otherwise (collectively, the "Service(s)").
            </p>
            <p>
              By accessing or using the JCP Platform, you agree to be bound by these Terms, together with all
              applicable policies published on the JCP Platform from time to time, including the Privacy Policy,
              Acceptable Use Policy, and any other guidelines or policies (collectively, the "Platform Policies").
            </p>
            <p>
              These Terms, along with any applicable schedules, addenda, annexures, statements of work (SOWs),
              standard operating procedures (SOPs), order forms, or other written agreements executed or agreed between
              you and the Company from time to time, collectively constitute a legally binding agreement between you
              and the Company (the "Agreement").
            </p>
            <p>
              If you do not agree with any of these Terms or Platform Policies, you must not access or use JCP
              Platform. If you have any questions regarding these Terms, you may contact us at{" "}
              <a href="mailto:support@jiocommerce.io" className="text-blue-400 hover:underline">
                support@jiocommerce.io
              </a>
              . These Terms govern your access and use of JCP Platform, and apply to all transactions, services,
              and/or dealings between you and the Company in connection with the JCP Platform.
            </p>
            <p>
              Certain services or products offered by the Company or its affiliates or partners, through other
              platforms may be subject to separate terms and conditions ("Additional Terms"). In the event of any
              inconsistency, the applicable Additional Terms shall prevail solely with respect to such services or
              products.
            </p>
            <p>
              This document is an electronic record in accordance with the Information Technology Act, 2000 and the
              rules made thereunder, as amended from time to time. It is generated by a computer system and does not
              require any physical or digital signatures.
            </p>
            <p>
              This document is published in compliance with Rule 3(1) of the Information Technology (Intermediary
              Guidelines) Rules, 2011.
            </p>
            <p>Company and You are hereinafter individually referred to as "Party" and collectively as "Parties".</p>
          </div>

          {/* Sections */}
          <Section number="1" title="GENERAL">
            <p>
              These Terms govern your access to and use of the JCP Platform, which enables Sellers to build, host, and
              manage digital storefronts or sales channels and to list, promote, sell, or offer products, goods,
              consumables, and services ("Products"), together with related content and information, through the JCP
              Platform.
            </p>
            <p>
              By accepting this Agreement, you represent and warrant that you are 18 (Eighteen) years of age or above
              and have the legal capacity to enter and comply with this Agreement. If you are accessing or using the
              JCP Platform under the age of 18 (eighteen) years, you may do so only under the supervision of a parent
              or legal guardian who has reviewed and agreed to these Terms on your behalf. JCP reserves the right to
              suspend or deactivate any Account used by a person under eighteen (18) years of age without appropriate
              supervision. Further, if you are using the Service(s) on behalf of a company or organisation, you
              represent and warrant that you have authority to act and bind such entity, and that such entity agrees to
              be bound by these Terms.
            </p>
            <p>
              Subject to these Terms and the Acceptable Use Policy, JCP grants you a limited, non-exclusive, revocable
              right to access and use the JCP Platform solely for availing the Service(s).
            </p>
          </Section>

          <Section number="2" title="MODIFICATION">
            <p>
              Every time you wish to use JCP Platform, please check these Terms to ensure you understand the terms and
              conditions that apply at that time. Further, please note that we reserve the right to either change the
              format and/or the content of JCP Platform or temporarily suspend the operation(s) of JCP Platform for
              support or maintenance work, at any time. We may be required to make changes that materially adversely
              affect your use of the Service(s) or your rights under these Terms at any time and with immediate effect
              (i) for legal, regulatory, fraud and abuse prevention, or security reasons; or (ii) to restrict Products
              or activities that we deem unsafe, inappropriate, or offensive.
            </p>
            <p>
              JCP may update these Terms from time to time. Where any change materially and adversely affects the
              Seller's rights or use of paid Services, JCP will provide reasonable prior notice through the Platform or
              via email. Any such changes shall apply prospectively and shall not materially impact the Seller's
              then-current subscription term unless required to comply with applicable law, regulatory requirements,
              security considerations, or to prevent fraud or abuse. Continued use of the Services after the effective
              date of the updated Terms shall constitute acceptance of the revised Terms.
            </p>
            <p>
              JCP may suspend access to the Services immediately where required due to (a) legal or regulatory
              requirements, (b) security threats, fraud, or abuse, or (c) non-payment of undisputed Fees. For all
              other material breaches, JCP shall provide written notice describing the breach and allow the Seller a
              cure period of fifteen (15) days before suspending or terminating the Services.
            </p>
          </Section>

          <Section number="3" title="ACCOUNT REGISTRATION AND USE">
            <p>
              You agree that your access to and use of the JCP Platform, including registration and creation of an
              Account, is solely for purpose of availing the Service(s) made available on JCP Platform. You shall not
              use the JCP Platform for any other purpose other than as permitted under these Terms or, the Acceptable
              Use Policy, the Agreement and applicable law.
            </p>
            <p>
              Registration on the JCP Platform is a one-time process and is currently provided free of charge. To
              create an account and access the Service(s), you may be required to provide certain information,
              including your name, contact details, a valid email address, and any other information as may be
              requested from time to time. Upon successful submission, login credentials will be created or provided to
              you ("Account").
            </p>
            <p>An Account may be created through one of the following methods:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-white">Direct Sign-up:</strong> By registering directly on the JCP Platform
                using the information requested, following which an Account with unique login credentials will be
                created; or
              </li>
              <li>
                <strong className="text-white">Third Party Login:</strong> By using the login credentials of a
                third-party account (e.g., Google), in which case you shall also be subject to the applicable
                third-party terms and conditions. JCP shall not be responsible for any unauthorised access, fraud, or
                misuse arising from such third party login.
              </li>
            </ul>
            <p>
              JCP reserves the right to accept or reject any Account registration request, or to suspend or deactivate
              an existing Account, in accordance with these Terms, subject to prior notice wherever deems possible.
            </p>
            <p>
              You are solely responsible for maintaining the confidentiality of your Account credentials, including
              any staff or sub-accounts ("Staff Accounts"), and for restricting access to your devices to prevent
              unauthorised use. You shall be fully responsible for all activities carried out through your Account and
              Staff Accounts.
            </p>
            <p>
              You shall not reproduce, duplicate, copy, sell, resell or commercially exploit any portion of the
              Service(s), use of the Service(s), or access to the Service(s) without JCP's consent.
            </p>
          </Section>

          <Section number="4" title="ACCOUNT ACTIVATION">
            <p>
              Upon successful registration, the Account shall be activated and the User shall be authorised to access
              and use the Account in connection with the Service(s). User is responsible for ensuring that the name of
              the User, including the legal name of the entity owning the Sales Channel (where applicable), is
              accurately and correctly displayed on the relevant Sales Channel.
            </p>
            <p>
              For the purpose of these Terms, "Sales Channel" means any online store, website, e-commerce platform,
              storefront, or physical retail location associated with the Account, whether hosted on the JCP Platform,
              a third party platform, or built using JCP's development kit, tools, APIs or related documentation.
            </p>
          </Section>

          <Section number="5" title="COMMUNICATION AND UNSUBSCRIPTION">
            <p>
              By accessing or using the JCP Platform and upon creating an Account, you consent to receive
              communications from JCP and its authorised representatives via email, SMS, calls or other electronic or
              digital means. Such communications may include service-related updates, product information,
              announcements, and promotional or campaign-related messages.
            </p>
            <p>
              You can opt-out from receiving promotional communications at any time by following the unsubscribe
              instructions included in such communications or by contacting JCP at{" "}
              <a href="mailto:support@jiocommerce.io" className="text-blue-400 hover:underline">
                support@jiocommerce.io
              </a>
              . Service-related or transactional communications may continue as permitted under applicable law.
            </p>
          </Section>

          <Section number="6" title="USER OBLIGATIONS">
            <p>
              You shall provide true, current and complete information at the time of registration and whenever
              requested while using the JCP Platform, including any information or documentation required for
              verification or compliance purposes.
            </p>
            <p>
              You shall use the JCP Platform in compliance with all applicable laws, regulations, and industry
              standards, including those relating to consumer protection, data protection, taxation, trade,
              advertising, intellectual property, and export controls.
            </p>
            <p>
              You acknowledge that any sale or transaction conducted through your Sales Channel is solely between you
              and the end customer, and you remain the seller of record for all products or services offered through
              the Service(s). You are fully responsible for the creation, operation, and content of your Sales
              Channel, including pricing, descriptions, customer communications, payments, refunds, returns, customer
              service, and compliance with all applicable laws and regulations.
            </p>
            <p>You shall not:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use the JCP Platform for any unlawful, fraudulent, or unauthorised purpose;</li>
              <li>
                Engage in activities that may harm, disrupt, or impair the JCP Platform or JCP's business, reputation,
                or goodwill;
              </li>
              <li>Manipulate pricing, engage in unfair trade practices, or misrepresent offerings;</li>
              <li>
                Upload malware, bypass security measures, probe vulnerabilities, or otherwise interfere with platform
                operations.
              </li>
            </ul>
          </Section>

          <Section number="7" title="FEES, SUBSCRIPTION & PAYMENTS">
            <p>
              JCP may, at its discretion, offer limited, free of cost access to certain Service(s) with restricted
              features for a trial period ("Trial"). Continued or full access to the Service(s) requires subscription
              to an applicable subscription plan and payment of the corresponding fees ("Fees").
            </p>
            <p>
              Unless otherwise agreed, all invoices are payable within 7 (seven) days from the invoice date. JCP
              reserves the right to suspend access to the Service(s) for non-payment, which may be restored upon
              receipt of all outstanding dues, including applicable interest or collection costs (if any).
            </p>
            <p>
              All Fees paid are non-cancellable and non-refundable, except where expressly required under applicable
              law or agreed in writing by JCP.
            </p>
            <p>
              All Fees are exclusive of applicable taxes, levies, fees or governmental charges. Users are responsible
              for payment of all applicable taxes arising from their use of the Service(s), except taxes expressly
              charged and collected by JCP.
            </p>
          </Section>

          <Section number="8" title="TAX COMPLIANCES">
            <p>
              In case of GST applicability, registration in accordance with the applicable statute will be done and
              ensuring required compliance under the statute. When requested, the registration number, GST certificate
              or other unique ID/number and GST registered address will be shared with JCP, in order to ensure
              compliance.
            </p>
            <p>
              The Seller shall be solely responsible for charging, collecting, and remitting applicable GST to the
              relevant tax authorities in respect of invoices issued to end-customers.
            </p>
            <p>
              Export Transactions/Sales: Where the Service(s) are availed outside India, such Service(s) shall be
              treated as zero-rated services in accordance with applicable GST laws.
            </p>
          </Section>

          <Section number="9" title="PAYMENTS SOP">
            <p>
              <strong className="text-white">Offline (COD) Payment Collection:</strong> Where the Seller opts for cash
              or offline payment collection services, JCP may facilitate the engagement of a third-party service
              provider to collect cash-on-delivery ("COD") payments from end customers on behalf of the Seller.
              Settlement of COD amounts collected shall be completed within T+10 days, where "T" is the date of
              successful delivery of the order.
            </p>
            <p>
              <strong className="text-white">Prepaid Payment:</strong> Collection, settlement, and refund of prepaid
              payments shall be governed by the terms and conditions of the applicable third-party payment partner.
            </p>
          </Section>

          <Section number="10" title="TERM">
            <p>
              The Term of this Agreement shall commence on the earlier of (i) the date of completion of Account
              registration on the JCP Platform, or (ii) the effective date of Order Form or any other written document
              executed between both Parties, and shall continue in effect unless terminated in accordance with
              applicable termination provisions of this Agreement.
            </p>
          </Section>

          <Section number="11" title="BREACH AND TERMINATION">
            <p>
              Either Party may terminate this Agreement for convenience by providing thirty (30) days' prior written
              notice to the other Party. Where a subscription for a fixed-term subscription plan is availed, such
              termination shall take effect only upon expiry of the then-current subscription term.
            </p>
            <p>
              Without limiting any other remedies, Parties may, at their sole discretion, suspend, restrict or
              terminate access to the JCP Platform or the Service(s), in whole or in part, upon occurrence of any of
              the following events:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>A material breach of these Terms which remains uncured for 15 (fifteen) days after written notice;</li>
              <li>Misuse of the Account or Staff Account;</li>
              <li>Failure to make payment of Fees;</li>
              <li>Inability to verify or authenticate information, including KYC details;</li>
              <li>Suspected or confirmed fraudulent, unlawful, or criminal activity;</li>
              <li>Bankruptcy, insolvency, or inability to pay debts; or</li>
              <li>Where required by law, regulatory authority, or law enforcement request.</li>
            </ul>
          </Section>

          <Section number="12" title="REPRESENTATIONS & COVENANTS">
            <p>Seller represents and warrants that:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                It is solely responsible for its Products and all liabilities arising from the sale or offering of such
                Products, including timely fulfilment, delivery, and customer obligations.
              </li>
              <li>
                It owns, or holds all necessary rights, licences, and authorisations to sell or offer the Products
                through the JCP Platform.
              </li>
              <li>
                All Products offered are genuine, non-counterfeit, merchantable, and compliant with applicable laws,
                quality standards, and regulatory requirements.
              </li>
              <li>
                All Product-related information, including descriptions, images, specifications, and certifications, is
                accurate, complete, not misleading, and corresponds to the actual Products offered to end customers.
              </li>
            </ul>
          </Section>

          <Section number="13" title="DISCLAIMER OF WARRANTIES, INACCURACIES & ERRORS">
            <p>
              JCP endeavours to ensure that all information made available on the JCP Platform is accurate at the time
              of publication. However, JCP does not warrant or guarantee the accuracy, completeness, or reliability of
              such information.
            </p>
            <p>
              The JCP Platform and Service(s) are provided on an "as is" and "as available" basis. To the maximum
              extent permitted by law, JCP disclaims all warranties, whether express, implied, statutory, or
              otherwise, including warranties of merchantability, fitness for a particular purpose, accuracy,
              reliability, non-infringement, or availability.
            </p>
            <p>
              While JCP does not guarantee uninterrupted or error-free operation of the Service(s), it will use
              commercially reasonable efforts to maintain availability, security, and performance and to provide
              advance notice of scheduled maintenance where practicable.
            </p>
          </Section>

          <Section number="14" title="INTELLECTUAL PROPERTY RIGHTS">
            <p>
              Each Party retains all right, title, and interest in and to its respective intellectual property.
              Nothing in this Agreement transfers or assigns ownership of any intellectual property rights between the
              Parties.
            </p>
            <p>
              All Intellectual Property rights in the JCP Platform, and related software solution(s), tools, APIs,
              documentations, interfaces, codes, updates and other materials made available by JCP (collectively, "JCP
              Proprietary Rights"), shall remain the exclusive property of JCP in perpetuity.
            </p>
            <p>
              Subject to these Terms, JCP grants you a limited, non-exclusive, non-transferable, non-sublicensable,
              and revocable licence to use the JCP Proprietary Rights solely during the Term and solely for accessing
              and using the Service(s) as permitted under this Agreement.
            </p>
            <p>
              You shall not copy, modify, reproduce, distribute, publish, disclose, reverse engineer, decompile,
              disassemble, or create derivative works from any part of the JCP Proprietary Rights, except as expressly
              permitted in writing by JCP.
            </p>
          </Section>

          <Section number="15" title="CONFIDENTIALITY">
            <p>
              During the Term of this Agreement, a Party ("Receiving Party") may receive or have access to certain
              Confidential Information belonging to the other Party ("Disclosing Party"). The Receiving Party shall
              keep Confidential Information of the Disclosing Party in confidence and shall use commercially reasonable
              measures to maintain its confidentiality and secrecy from public disclosure.
            </p>
            <p>
              The Receiving Party shall not, without the Disclosing Party's prior written consent, divulge any
              Confidential Information to any third-party other than the Receiving Party's officers, employees,
              agents, affiliates or representatives who have a need to know for the purposes of these Terms.
            </p>
            <p>
              The confidentiality obligations shall survive for the term of this Agreement and thereafter for a period
              of three (3) years.
            </p>
          </Section>

          <Section number="16" title="DATA PROTECTION">
            <p>
              Each Party shall comply with all applicable data protection and privacy laws and implement reasonable
              technical and organizational measures to protect personal data processed in connection with the
              Agreement.
            </p>
            <p>
              You represent and warrant that you have obtained all necessary consents and permissions required under
              applicable law to collect, use, store, share, display, or otherwise process any data, including personal
              data of end customers or third parties ("Customer Data"), in connection with the Service(s).
            </p>
            <p>
              In the event of a confirmed security incident affecting Customer Data under the Company's control, JCP
              shall notify the Seller without undue delay and cooperate in good faith to investigate, mitigate, and
              remediate the incident in accordance with applicable law.
            </p>
          </Section>

          <Section number="17" title="THIRD PARTY INTERACTION & LINKS TO THIRD PARTY WEBSITES">
            <p>
              In using the JCP Platform or Service(s), you may interact or transact with end-customers, advertisers,
              sponsors, Third-Party Service Providers, or access third party websites or services. Unless expressly
              stated otherwise, any such interactions, transactions, promotions, purchases, deliveries, payments, or
              related terms are solely between you and the applicable third party. JCP does not endorse, control, or
              assume any responsibility or liability for such third-party interactions, content, or services.
            </p>
          </Section>

          <Section number="18" title="AVAILABILITY, ACCESSIBILITY & PLATFORM INTEGRITY">
            <p>
              JCP operates and controls the JCP Platform from India. JCP makes no representation that the Platform,
              content, or Service(s) are appropriate, available, or compliant for use outside India.
            </p>
            <p>
              JCP maintains monitoring, notice, and takedown mechanisms to address misuse, fraud, or unlawful activity
              on the Platform. Where such activity is identified, JCP may suspend or terminate Accounts, remove
              content, restrict access, and take appropriate legal action in accordance with applicable law.
            </p>
          </Section>

          <Section number="19" title="COPYRIGHTS IN CONTENT">
            <p>
              All content available on the JCP Platform, including text, graphics, images, audio, video, trademarks,
              and other materials ("Content"), is owned by JCP or its licensors and is protected by applicable
              intellectual property laws.
            </p>
            <p>
              Subject to these Terms, JCP grants you a limited, revocable, non-exclusive, non-transferable licence to
              access, view, and use the Content solely for your internal business purposes in connection with the
              Service(s).
            </p>
            <p>
              If you believe that your intellectual property rights have been infringed through the JCP Platform,
              please notify us at{" "}
              <a href="mailto:support@jiocommerce.io" className="text-blue-400 hover:underline">
                support@jiocommerce.io
              </a>
              .
            </p>
          </Section>

          <Section number="20" title="LICENSE AND USE OF YOUR CONTENT">
            <p>
              You grant JCP a royalty-free, revocable, non-exclusive licence to use, host, store, reproduce, and
              display any material, data, or content provided or posted by you on the JCP Platform ("User Content")
              solely for the purpose of providing, operating, and maintaining the Service(s) during the Term.
              Ownership of the User Content shall at all times remain with you.
            </p>
            <p>
              JCP does not pre-screen User Content. However, JCP reserves the right, in its reasonable discretion, to
              review, remove, disable access to, or restrict any User Content if it believes that such User Content
              violates these Terms, the Acceptable Use Policy, applicable law, or the rights of any third party.
            </p>
          </Section>

          <Section number="21" title="BRAND & PROMOTIONAL USAGE">
            <p>
              Neither Party shall use the other Party's name, logo, or trademarks for any marketing and promotional
              materials, subject to prior consent from the other Party and in accordance with brand usage restrictions
              notified by the other Party. Either Party may revoke such permission upon reasonable written notice.
            </p>
          </Section>

          <Section number="22" title="INDEMNIFICATION AND LIMITATION OF LIABILITY">
            <p>
              Each Party agrees to indemnify, defend and hold harmless the other, its officers, directors, employees,
              and representatives from and against any and all claims, losses, fines, penalties, liabilities, damages,
              and/or costs (including reasonable attorney fees and costs) arising from (a) access to or use of JCP
              Platform or the Content or the Service(s) in violation of any applicable laws or third party rights; (b)
              violation or breach of these Terms; (c) any acts of fraud, negligence or intentional misconduct; or (d)
              infringement of any Proprietary Rights or any third-party intellectual property or other rights.
            </p>
            <p>
              To the maximum extent permitted under applicable law, either Party's aggregate liability arising out of
              or in connection with this Agreement shall not exceed the total Fees actually paid to JCP during the
              twelve (12) months immediately preceding the event giving rise to the claim.
            </p>
          </Section>

          <Section number="23" title="APPLICABLE LAW AND JURISDICTION">
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India, without regard to
              its conflict of law principles. Subject to the dispute resolution provisions set out herein, the courts
              of Mumbai, India shall have exclusive jurisdiction over all disputes arising out of or in connection with
              these Terms.
            </p>
          </Section>

          <Section number="24" title="DISPUTE RESOLUTION">
            <p>
              The Parties shall use reasonable efforts to resolve any dispute, controversy, or claim arising out of or
              in connection with these Terms ("Dispute") through good-faith discussions within fifteen (15) days from
              the date such Dispute arises. If the Dispute is not resolved within such period, it shall be referred to
              and finally resolved by arbitration conducted by a sole arbitrator jointly appointed by the Parties.
            </p>
            <p>
              The arbitration shall be governed by the Arbitration and Conciliation Act, 1996. The seat and venue of
              arbitration shall be Mumbai, India, and the arbitration proceedings shall be conducted in the English
              language. The arbitral award shall be final and binding on the Parties.
            </p>
          </Section>

          <Section number="25" title="BETA SERVICES">
            <p>
              From time to time, JCP may, at its discretion, invite you to access and use pre-release or beta features
              that are under development and not generally available ("Beta Services"). Beta Services are provided on a
              trial basis, are not part of the standard Service(s), and may be subject to additional terms provided
              prior to use.
            </p>
            <p>
              All Beta Services, and any related discussions, feedback, or materials, shall be treated as Confidential
              Information. You shall not disclose your participation in Beta Services or make any public statements
              regarding such participation without JCP's prior written consent.
            </p>
          </Section>

          <Section number="26" title="ANTI BRIBERY AND ANTI CORRUPTION POLICY">
            <p>
              Both Parties shall conduct their dealings ethically and in compliance with all applicable anti-bribery
              and anti-corruption laws. Neither Party shall offer, give, solicit, or accept any improper payment, gift,
              or advantage in connection with this Agreement. Any violation may result in immediate termination of this
              Agreement.
            </p>
          </Section>

          <Section number="27" title="ANTI MONEY LAUNDERING (AML)">
            <p>
              Both Parties shall at all times ensure compliance of law and complete all KYC/AML requirements for the
              performance of their obligations under this Agreement. Both Parties shall provide all possible assistance
              to the other Party in order to investigate any possible instances of anti-money laundering.
            </p>
          </Section>

          <Section number="28" title="FORCE MAJEURE">
            <p>
              Force Majeure event refers to circumstances beyond the reasonable control of the Parties that prevent or
              delay a Party from fulfilling its obligations under this Agreement. Such circumstances include, but are
              not limited to: acts of God, natural disasters, acts of war, terrorism, riots, epidemics, pandemics,
              strikes, or acts or omissions of public authorities.
            </p>
            <p>
              Neither Party shall be liable for any delay or failure to perform its obligations pursuant to these
              Terms if such delay is due to a Force Majeure event. If a delay or failure due to Force Majeure exceeds
              sixty (60) days, either Party may terminate the Agreement by giving fifteen (15) days' notice to the
              other Party.
            </p>
          </Section>

          <Section number="29" title="WAIVER">
            <p>
              No delay or omission to exercise any right, power, or remedy accruing to any Party upon any breach or
              default under these Terms shall be deemed as waiver of any other breach or default occurring thereafter.
              Any waivers granted hereunder are effective only if recorded in writing signed by the Party granting
              such waiver.
            </p>
          </Section>

          <Section number="30" title="SEVERABILITY">
            <p>
              If any provision of these Terms is held by a court of competent jurisdiction to be unenforceable under
              applicable law, then such provision will be excluded from these Terms and the remainder of these Terms
              will be interpreted as if such provision were so excluded and will be enforceable in accordance with its
              terms.
            </p>
          </Section>

          <Section number="31" title="MISCELLANEOUS">
            <p>
              These Terms supersede all previous oral and written terms and conditions (if any) communicated to you by
              us, for the use of JCP Platform, and the rights and liabilities with respect to any Service(s) to be
              provided by us shall be limited to the scope of these Terms.
            </p>
            <p>
              In the event of any conflict or inconsistency between these Terms, signed Order Form/SOW, and/or
              Platform Policies, the order of precedence shall be as follows: (1) the signed Order Form/SOW (if
              applicable); (2) these Terms; (3) Platform Policies; (4) any other documents or communications exchanged
              between the Parties.
            </p>
          </Section>

          {/* Customer Care */}
          <div className="mt-12 pt-10 border-t border-white/10">
            <h2 className="text-xl font-semibold text-white mb-6">Customer Care Support</h2>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-sm text-gray-300 space-y-2">
              <p className="font-medium text-white">Shopsense Retail Technologies Limited</p>
              <p>1st Floor, Wework Vijay Diamond, Opp. SBI Branch, Cross Road B,</p>
              <p>Ajit Nagar, Kondivita, Andheri East, Mumbai 400093</p>
              <p>
                Email:{" "}
                <a href="mailto:support@jiocommerce.io" className="text-blue-400 hover:underline">
                  support@jiocommerce.io
                </a>
              </p>
            </div>
          </div>

          {/* Grievance Officer */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-white mb-6">Grievance Officer</h2>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-sm text-gray-300 space-y-2">
              <p>
                In accordance with the applicable law, any grievances which you may have with respect to the
                information shared by you with us hereunder and its treatment or any grievance related to Service(s)
                being availed hereunder, may be directed to our Grievance Officer.
              </p>
              <p className="mt-4">
                Email:{" "}
                <a href="mailto:grievance@jiocommerce.io" className="text-blue-400 hover:underline">
                  grievance@jiocommerce.io
                </a>
              </p>
              <p>
                Registered Office: Shopsense Retail Technologies Limited, 1st Floor, Wework Vijay Diamond, Opp. SBI
                Branch, Cross Road B, Ajit Nagar, Kondivita, Andheri East, Mumbai 400093
              </p>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <a href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
              ← Back to JioCommerce
            </a>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
