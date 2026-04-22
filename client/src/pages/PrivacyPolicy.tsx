import SiteLayout from "@/components/SiteLayout";
import { Shield, Mail, Lock, Eye, Cookie, UserCheck, AlertTriangle, FileText } from "lucide-react";

const SECTION_STYLE = "mb-10";
const H2_STYLE = "text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3";
const H3_STYLE = "text-xl font-semibold text-gray-800 mb-3 mt-6";
const P_STYLE = "text-gray-600 leading-relaxed mb-4";
const UL_STYLE = "list-disc pl-6 text-gray-600 leading-relaxed space-y-2 mb-4";
const ICON_STYLE = "w-6 h-6 text-[#0057FF] flex-shrink-0";

export default function PrivacyPolicy() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "linear-gradient(135deg, #f8f9ff 0%, #eef0fb 50%, #f0f4ff 100%)" }}>
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Legal
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Privacy Policy &amp; <span style={{ color: "#0057FF" }}>Acceptable Use</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Your privacy matters to us. This page outlines how JCP collects, uses, and protects your information, along with our acceptable use guidelines.
          </p>
          <p className="text-sm text-gray-400 mt-4">Last updated: April 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl mx-auto px-6">

          {/* ═══════════════════════════════════════════════════════════════
              PART 1: PRIVACY POLICY
              ═══════════════════════════════════════════════════════════════ */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b-2 border-[#0057FF]/20">
              <Lock className={ICON_STYLE} />
              <h2 className="text-3xl font-bold text-gray-900">Privacy Policy</h2>
            </div>

            <p className={P_STYLE}>
              At JCP, we are committed to protecting the privacy of our Users. This privacy policy outlines the types of personal information we collect and how we use, share, and protect this information.
            </p>
            <p className={P_STYLE}>
              By using the Site, you agree to the collection, use, and sharing of your information as described in this privacy policy. If you do not agree with our policies and practices, kindly do not use the Site.
            </p>

            {/* Information We Collect */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><Eye className={ICON_STYLE} /> Information We Collect</h2>
              <p className={P_STYLE}>We collect information about you in the following ways:</p>
              <h3 className={H3_STYLE}>Information You Provide to Us</h3>
              <p className={P_STYLE}>
                We collect information that you provide to us directly, such as your name, email address, phone number, and payment information.
              </p>
              <h3 className={H3_STYLE}>Information We Collect Automatically</h3>
              <p className={P_STYLE}>
                When you use the Site, we may automatically collect certain information about your device and your use of the Site. This information may include your IP address, device type, browser type, operating system, device identifier, and the pages you visit on the Site.
              </p>
              <h3 className={H3_STYLE}>Information from Third Parties</h3>
              <p className={P_STYLE}>
                We may receive information about you from third parties, such as social media platforms and other websites that you have visited.
              </p>
            </div>

            {/* How We Use Your Information */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><FileText className={ICON_STYLE} /> How We Use Your Information</h2>
              <p className={P_STYLE}>We use the information we collect about you for the following purposes:</p>
              <ul className={UL_STYLE}>
                <li><strong>To provide, maintain, and improve the Site:</strong> We use your information to operate, maintain, and improve the Site and to provide you with the products and services you request.</li>
                <li><strong>To communicate with you:</strong> We use your information to communicate with you about your account, orders, and other transactions.</li>
                <li><strong>To personalize your experience:</strong> We use your information to personalize your experience on the Site, including by showing you content and ads that may be of interest to you.</li>
                <li><strong>To comply with legal obligations:</strong> We may use your information as required by law, such as to comply with a subpoena or similar legal process.</li>
              </ul>
            </div>

            {/* Sharing Your Information */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><UserCheck className={ICON_STYLE} /> Sharing Your Information</h2>
              <p className={P_STYLE}>We may share your information as follows:</p>
              <ul className={UL_STYLE}>
                <li><strong>With third-party service providers:</strong> We may share your information with third-party service providers who perform services on our behalf, such as payment processors and website hosts.</li>
                <li><strong>With third-party advertisers:</strong> We may share your information with third-party advertisers for the purpose of serving you targeted ads.</li>
                <li><strong>In response to legal requests:</strong> We may share your information in response to a request from law enforcement or in response to a legal requirement.</li>
                <li><strong>In connection with a sale or merger:</strong> If we are involved in a merger, acquisition, or sale of all or a portion of our assets, we may share your information with the other party or parties involved in the transaction.</li>
              </ul>
              <p className={P_STYLE}>
                We take steps to ensure that these third parties protect the security and privacy of your personal information.
              </p>
            </div>

            {/* Your Choices */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><UserCheck className={ICON_STYLE} /> Your Choices</h2>
              <p className={P_STYLE}>You have the following choices regarding your information:</p>
              <ul className={UL_STYLE}>
                <li><strong>Opt-out of marketing communications:</strong> You can opt-out of receiving marketing communications from us by following the unsubscribe instructions in the communications you receive.</li>
                <li><strong>Access and update your information:</strong> You can access and update your account information by logging into your account on the Site.</li>
                <li><strong>Delete your information:</strong> You can request that we delete your information by contacting us at <a href="mailto:jcp@gofynd.com" className="text-[#0057FF] hover:underline font-medium">jcp@gofynd.com</a>. Please note that we may need to retain certain information for legal or business purposes.</li>
              </ul>
            </div>

            {/* Data Security */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><Shield className={ICON_STYLE} /> Data Security</h2>
              <p className={P_STYLE}>
                We have implemented measures designed to secure your personal information from accidental loss and from unauthorised access, use, alteration, and disclosure. However, the internet is not a completely secure environment, and we cannot guarantee the security of your information.
              </p>
            </div>

            {/* Cookies */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><Cookie className={ICON_STYLE} /> Cookies and Tracking Technologies</h2>
              <p className={P_STYLE}>
                We may use cookies and other tracking technologies to collect information about your use of our platform and your device. We use this information to improve our platform and to personalise your experience.
              </p>
            </div>

            {/* Data Protection Rights */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><Lock className={ICON_STYLE} /> Your Data Protection Rights</h2>
              <p className={P_STYLE}>
                You have the right to access, update, and delete your personal information. You can exercise these rights by contacting us as described in this privacy policy.
              </p>
              <p className={P_STYLE}>
                We will respond to requests from customers to exercise their data protection rights in a timely and appropriate manner.
              </p>
              <p className={P_STYLE}>
                We collect and use personal data only as needed to provide our services and to comply with legal obligations. We do not sell personal data to third parties. We process personal data in a fair, lawful, and transparent manner. We take reasonable steps to ensure that personal data is accurate and kept up-to-date. We retain personal data for as long as necessary to provide our services or as required by law.
              </p>
              <p className={P_STYLE}>
                Users have the right to request access to, rectification of, or deletion of their personal data. Users also have the right to object to the processing of their personal data or to request that their personal data be transferred to another controller.
              </p>
            </div>

            {/* Changes */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><FileText className={ICON_STYLE} /> Changes to This Privacy Policy</h2>
              <p className={P_STYLE}>
                We may update this privacy policy from time to time. We will post any changes on this page and encourage you to review our privacy policy regularly.
              </p>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════════
              PART 2: ACCEPTABLE USE POLICY
              ═══════════════════════════════════════════════════════════════ */}
          <div>
            <div className="flex items-center gap-3 mb-8 pb-4 border-b-2 border-[#0057FF]/20">
              <AlertTriangle className={ICON_STYLE} />
              <h2 className="text-3xl font-bold text-gray-900">Acceptable Use Policy</h2>
            </div>

            <h3 className={H3_STYLE}>Purpose</h3>
            <p className={P_STYLE}>
              The purpose of this policy is to outline the acceptable use of our Jio Commerce platform and to protect the integrity and security of our system.
            </p>
            <p className={P_STYLE}>
              Jio Commerce is a platform that enables and assists users to set up online stores, marketplaces, explore solutions around e-commerce, host their own website or marketplaces, and enabling tech at physical retail locations. While we value the free exchange of ideas and products, there are some activities that are incompatible with our mission to create a safe and trustworthy platform for commerce.
            </p>

            {/* Prohibited Activities */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><AlertTriangle className={ICON_STYLE} /> Prohibited Activities</h2>
              <p className={P_STYLE}>The following activities are prohibited on the Jio Commerce Platform:</p>
              <ul className={UL_STYLE}>
                <li><strong>Child exploitation:</strong> You may not offer goods or services, or post or upload materials that exploit or abuse children, including but not limited to images or depictions of child abuse or sexual abuse, or that present children in a sexual manner.</li>
                <li><strong>Harassment, bullying, defamation and threats:</strong> You may not offer goods or services, or post or upload materials, that harass, bully, defame or threaten a specific individual.</li>
                <li><strong>Hateful content:</strong> You may not use the Jio Commerce platform to promote or condone hate or violence against people based on race, ethnicity, colour, national origin, religion, age, gender, sexual orientation, disability, medical condition, veteran status or other forms of discriminatory intolerance.</li>
                <li><strong>Illegal activities:</strong> You may not offer goods or services, or post or upload materials, that contravene or that facilitate or promote activities that contravene, the laws of the jurisdictions in which you operate or do business.</li>
                <li><strong>Intellectual property:</strong> You may not offer goods or services, or post or upload materials, that infringe on the copyright or trademarks of others.</li>
                <li><strong>Malicious and deceptive practices:</strong> You may not use the Jio Commerce platform to transmit malware or host phishing pages. You may not perform activities or upload or distribute materials that harm or disrupt the operation of the platform or other infrastructure of Jio Commerce or others.</li>
                <li><strong>Personal, confidential, and protected health information:</strong> You may not post or upload any materials that contain personally identifiable information, sensitive personal information, or confidential information, such as credit card numbers, confidential national ID numbers, or account passwords unless you have consent from the person to whom the information belongs.</li>
                <li><strong>Restricted items:</strong> You may not offer goods or services that are, or appear to be, restricted by law or regulation.</li>
                <li><strong>Self-harm:</strong> You may not offer goods or services, or post or upload materials, that promote self-harm.</li>
                <li><strong>Spam:</strong> You may not use the Jio Commerce platform to transmit unsolicited commercial electronic messages.</li>
                <li><strong>Terrorist organizations:</strong> You may not offer goods or services, or post or upload materials, that imply or promote support or funding of, or membership in, a terrorist organization.</li>
              </ul>
            </div>

            {/* User Responsibility */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><UserCheck className={ICON_STYLE} /> User Responsibility</h2>
              <p className={P_STYLE}>
                You are responsible for maintaining the confidentiality of any account or login information you use to access our platform. You must immediately notify us if you become aware of any unauthorized use of your account or login information.
              </p>
            </div>

            {/* Termination */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><Shield className={ICON_STYLE} /> Termination of Access</h2>
              <p className={P_STYLE}>
                We reserve the right to terminate or suspend your access to our platform at any time and without notice if we believe that you have violated this policy or any applicable laws.
              </p>
            </div>

            {/* Changes */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><FileText className={ICON_STYLE} /> Changes to This Policy</h2>
              <p className={P_STYLE}>
                We reserve the right to update this policy at any time. Any changes to this policy will be effective immediately upon posting on our platform. We encourage you to review this policy regularly to stay informed of any updates.
              </p>
            </div>

            {/* Enforcement & Contact */}
            <div className={SECTION_STYLE}>
              <h2 className={H2_STYLE}><Mail className={ICON_STYLE} /> Enforcement &amp; Contact</h2>
              <p className={P_STYLE}>
                We reserve the right to remove any materials, suspend or terminate accounts, and block access to the Jio Commerce platform if we determine that a user has violated this Acceptable Use Policy, including activities outside of their use of our platform. Jio Commerce has the right, but not the obligation, to monitor the materials posted on our platform and to remove any materials in our sole discretion. Any failure to enforce this policy, for whatever reason, shall not be construed as a waiver of our right to do so at any time.
              </p>
              <p className={P_STYLE}>
                If you have any questions or concerns about this policy, please contact us at{" "}
                <a href="mailto:jcp@fynd.com" className="text-[#0057FF] hover:underline font-medium">jcp@fynd.com</a>.
              </p>
            </div>
          </div>

        </div>
      </section>
    </SiteLayout>
  );
}
