export type Block = { p: string } | { h: string } | { ul: string[] }

export type Clause = { title: string; blocks: Block[] }

export const privacyMeta = {
  entity: "Duodecimal Tech LLP",
  updated: "October, 2026",
}

export const privacy: Clause[] = [
  {
    title: "Introduction",
    blocks: [
      { p: "This Privacy Policy (the \"Policy\") sets out the manner in which Duodecimal Tech LLP, a limited liability partnership constituted under the laws of India and having its office at Hyderabad, Telangana, India (\"Duodecimal\", the \"Company\", \"we\", \"us\" or \"our\"), collects, uses, discloses, stores, transfers and otherwise processes Personal Data in connection with its website, applications, products, services, application programming interfaces and other offerings (collectively, the \"Services\")." },
      { p: "The Company is committed to processing Personal Data lawfully, fairly and transparently, and in accordance with the Digital Personal Data Protection Act, 2023 and the rules made thereunder (together, the \"DPDP Act\"), the Information Technology Act, 2000, and all other laws, rules and regulations for the time being in force in India that apply to the Company (collectively, \"Applicable Law\")." },
      { p: "In this Policy, \"Personal Data\" means any data about an individual who is identifiable by or in relation to such data, and \"Data Principal\" means the individual to whom the Personal Data relates. Capitalised terms not defined in this Policy have the meanings given to them under Applicable Law." },
      { p: "You are requested to read this Policy carefully before accessing or using the Services. If you do not agree with any part of this Policy, you must discontinue use of the Services." },
    ],
  },
  {
    title: "1. Scope and Roles of the Parties",
    blocks: [
      { p: "1.1 Applicability. This Policy applies to all visitors, users, customers and other individuals who access or use the Services." },
      { p: "1.2 Exclusions. This Policy does not apply to any third-party website, product or service that is not owned or controlled by the Company, whether or not it is linked to, or accessible through, the Services." },
      { p: "1.3 Processing on behalf of an organisation. Where an organisation makes the Services available to its users, that organisation determines the purpose and means of processing the Personal Data of such users and acts as the Data Fiduciary. In such cases, the Company acts as a Data Processor and processes Personal Data solely on behalf of, and in accordance with the lawful instructions of, that organisation and the agreement between the Company and that organisation. The organisation is responsible for providing notice to, and obtaining any consent required from, the Data Principals concerned." },
      { p: "1.4 Direct use of the Services. Where an individual uses the Company's own products or Services directly, the Company acts as the Data Fiduciary in respect of the Personal Data processed for that use." },
      { p: "1.5 Clarification of roles. If you are uncertain which of the above applies to you, you may contact the Company using the details in Section 15." },
    ],
  },
  {
    title: "2. Personal Data Processed",
    blocks: [
      { p: "Depending on the manner in which you interact with the Services, the Company may process the following categories of Personal Data." },
      { h: "2.1 Data Provided by You" },
      { ul: [
        "Name, email address and telephone number",
        "Organisation or company details and designation",
        "Account and authentication information, including one-time passcodes (OTP) used for sign-in",
        "Communications with the Company, enquiries and feedback",
        "Files, documents or other content that you elect to submit",
      ] },
      { h: "2.2 Data Collected Automatically" },
      { ul: [
        "Internet Protocol (IP) address, device information, browser type, operating system and language preferences",
        "Date and time of access, pages viewed and usage statistics",
        "Log files and diagnostic information",
        "Information collected through cookies and similar technologies (see Section 4)",
      ] },
      { h: "2.3 Data Generated Through Use of the Services" },
      { ul: [
        "Inputs, requests, uploaded content and generated outputs",
        "Interaction history, service preferences and usage metrics",
        "Technical metadata",
      ] },
      { h: "2.4 Data Received from an Organisation" },
      { p: "Where an organisation makes the Services available to you, it may furnish to the Company information relating to you, such as your name, contact details, role and any identifiers assigned to you by that organisation. The Company may assign a unique identifier to you so that your records remain correctly associated." },
      { h: "2.5 Data Accessed Through Device Permissions" },
      { p: "Where an application or Service requests access to certain device features, such access is requested only when a feature requires it and is used only for the purpose stated at the time of the request:" },
      { ul: [
        "Camera: used solely to capture images or video that you elect to provide for the feature in use.",
        "Location: used solely to provide location-related functionality that you request, and only while that feature is in use.",
        "Notifications: where you permit notifications, a notification token is stored to enable the Company to send you announcements, reminders and service messages.",
        "Files and storage: used solely when you elect to upload, save or share content.",
      ] },
      { p: "You may withdraw any such permission at any time through your device settings. Features that depend on a permission may not function without it." },
    ],
  },
  {
    title: "3. Purposes and Basis of Processing",
    blocks: [
      { p: "The Company processes Personal Data only for lawful purposes, and only on the basis of your consent or another ground recognised as a lawful use under Applicable Law, including compliance with legal obligations. Where an organisation is the Data Fiduciary, that organisation is responsible for establishing the lawful basis for its own purposes." },
      { p: "The Company may process Personal Data for the following purposes:" },
      { ul: [
        "Providing, operating and maintaining the Services",
        "Creating and authenticating accounts and users",
        "Sending notifications that you have permitted, and communicating service updates and important notices",
        "Responding to enquiries and support requests",
        "Processing transactions, where applicable",
        "Monitoring, safeguarding and improving the security, functionality and performance of the Services",
        "Detecting, investigating and preventing fraud, abuse or misuse",
        "Analysing usage and developing new features and services",
        "Complying with Applicable Law and responding to lawful requests of competent authorities",
        "Establishing, exercising or defending legal claims and protecting the rights, property and safety of the Company, its users and others",
      ] },
      { p: "The Company shall not process Personal Data for any purpose that is incompatible with the foregoing without informing you and, where required by Applicable Law, obtaining your consent." },
    ],
  },
  {
    title: "4. Cookies and Similar Technologies",
    blocks: [
      { p: "The Company may use cookies, web beacons, local storage and similar technologies for the purposes of operating the Services, retaining your preferences, securing the Services, and measuring and improving performance. Where required by Applicable Law, the Company shall seek your consent before deploying technologies that are not strictly necessary for the operation of the Services." },
      { p: "You may manage or disable cookies through your browser or device settings. Please note that doing so may affect the functioning of the Services." },
    ],
  },
  {
    title: "5. Disclosure of Personal Data",
    blocks: [
      { p: "The Company may disclose Personal Data only to the extent reasonably necessary, and only to the following categories of recipients:" },
      { ul: [
        "The organisation that makes the Services available to you, in accordance with the roles it assigns",
        "Service providers and Data Processors engaged by the Company, who are bound by written obligations to safeguard Personal Data and to process it only for the services rendered to the Company",
        "Business partners that support the delivery of the Services",
        "Professional advisers, including legal counsel, auditors and insurers, subject to duties of confidentiality",
        "Affiliates of the Company",
        "Regulatory, judicial and governmental authorities, and law enforcement agencies, where required or permitted by Applicable Law, or where necessary to protect rights, property or safety",
        "Successors or assigns, in connection with a merger, acquisition, financing, restructuring or transfer of assets, subject to the terms of this Policy",
      ] },
      { p: "The Company does not sell Personal Data and does not use Personal Data for advertising." },
    ],
  },
  {
    title: "6. Security Safeguards",
    blocks: [
      { p: "The Company implements reasonable security safeguards, including appropriate administrative, technical and organisational measures, to protect Personal Data in its possession or under its control against unauthorised access, alteration, disclosure, loss or destruction." },
      { p: "Notwithstanding the foregoing, no method of electronic transmission or storage is entirely secure, and the Company cannot guarantee absolute security. You are responsible for maintaining the confidentiality of your credentials and passcodes." },
      { p: "Personal Data Breach. In the event of a Personal Data breach affecting you, the Company shall give intimation to the Data Protection Board of India and to affected Data Principals in the manner and within the time prescribed by Applicable Law. Where the Company acts as a Data Processor, it shall inform the relevant Data Fiduciary without undue delay to enable it to discharge its obligations." },
    ],
  },
  {
    title: "7. Retention and Erasure",
    blocks: [
      { p: "The Company retains Personal Data only for as long as is necessary to fulfil the purposes set out in this Policy, to perform its contractual obligations, to resolve disputes, to enforce its rights, and to comply with Applicable Law. Thereafter, Personal Data is erased or anonymised. Certain information, including certain logs, may be retained for such minimum period as Applicable Law requires." },
      { ul: [
        "Data processed on behalf of an organisation is retained for the period instructed by that organisation and as provided in the agreement between the Company and that organisation. Such data is erased only upon the organisation's instruction, unless Applicable Law requires otherwise. On cessation of use of the Services by an organisation, the Company shall return such data in a usable format or continue to hold it, as the applicable agreement provides.",
        "Account information in the Company's own products is retained while the account remains active and is erased or anonymised within a reasonable period after closure of the account, unless retention is required by Applicable Law.",
      ] },
    ],
  },
  {
    title: "8. Cross-Border Transfers",
    blocks: [
      { p: "Personal Data may be processed or stored in jurisdictions outside India. Any such transfer shall be made in accordance with the DPDP Act and subject to any restriction notified by the Central Government, and the Company shall implement appropriate contractual and security safeguards in respect of such transfer." },
    ],
  },
  {
    title: "9. Rights of Data Principals",
    blocks: [
      { p: "Subject to Applicable Law, a Data Principal has the right to:" },
      { ul: [
        "Access a summary of the Personal Data being processed and the processing activities undertaken, together with the identities of the Data Fiduciaries and Data Processors with whom the Personal Data has been shared",
        "Correction, completion and updating of Personal Data",
        "Erasure of Personal Data, where it is no longer necessary for the purpose for which it was processed or consent has been withdrawn, unless retention is required by Applicable Law",
        "Withdrawal of consent at any time. Withdrawal shall be as easy as the giving of consent, shall not affect the lawfulness of processing undertaken before withdrawal, and may result in the Company being unable to provide features that depend on such consent",
        "Grievance redressal in respect of any act or omission of the Company relating to the Data Principal's Personal Data or rights (see Section 15)",
        "Nomination of another individual to exercise these rights in the event of death or incapacity",
      ] },
      { p: "Depending on your place of residence, additional rights may be available to you under local law." },
      { p: "Exercise of rights. Where you access the Services through an organisation, you are requested to address your request to that organisation in the first instance, as it controls your records. The Company shall forward any such request it receives to the relevant organisation and shall reasonably support its response. In respect of the Company's own products, you may delete your account within the application or by writing to the Company at the address specified in Section 15. The Company may require reasonable verification of identity before acting on any request." },
      { p: "If you are dissatisfied with the Company's response, you may approach the Data Protection Board of India, after having exhausted the grievance redressal process described in Section 15." },
    ],
  },
  {
    title: "10. Duties of Data Principals",
    blocks: [
      { p: "When using the Services, you shall furnish accurate information, shall not impersonate any other person, shall not suppress any material information or furnish false particulars, and shall not register a false or frivolous grievance or complaint. You are solely responsible for ensuring that you hold the necessary rights and permissions to submit any information, including information relating to other individuals, through the Services." },
    ],
  },
  {
    title: "11. Third-Party Services",
    blocks: [
      { p: "The Services may contain links to, integrate with, or rely upon third-party products or services. The Company does not control, and is not responsible for, the privacy practices, security or content of such third parties. You are advised to review the privacy policies of such third parties before providing any information to them." },
    ],
  },
  {
    title: "12. Children",
    blocks: [
      { p: "The Services are not directed at children (individuals below eighteen years of age) unless expressly stated otherwise. The Company does not knowingly process the Personal Data of a child without verifiable consent of the parent or lawful guardian, where required by Applicable Law." },
      { p: "Where an organisation makes the Services available to any individual below eighteen years of age, that organisation is responsible for obtaining verifiable consent of the parent or lawful guardian, where required by Applicable Law. The Company does not undertake tracking or behavioural monitoring of children, does not build profiles of children for advertising, and does not direct advertising at children." },
      { p: "If the Company becomes aware that Personal Data of a child has been collected in contravention of Applicable Law, it shall take reasonable steps to erase such data." },
    ],
  },
  {
    title: "13. Artificial Intelligence and Automated Processing",
    blocks: [
      { p: "Certain Services may use artificial intelligence, machine learning or other automated technologies to provide the functionality requested by you. Inputs submitted through such Services may be processed to generate outputs, maintain security and deliver requested features." },
      { p: "The Company does not use Personal Data to train artificial intelligence models." },
      { p: "Outputs generated by automated technologies may be inaccurate or incomplete, and you should independently review them before relying on them. Decisions that significantly affect Data Principals are not taken solely by automated means." },
    ],
  },
  {
    title: "14. Amendments to this Policy",
    blocks: [
      { p: "The Company may amend this Policy from time to time to reflect changes in the Services, Applicable Law or its practices. The amended Policy shall be published on this page with a revised \"Last Updated\" date and shall take effect upon publication unless stated otherwise. Where an amendment is material, the Company shall provide reasonable notice and, where Applicable Law so requires, shall seek fresh consent. You are advised to review this Policy periodically." },
    ],
  },
  {
    title: "15. Contact and Grievance Redressal",
    blocks: [
      { p: "For any query, request to exercise your rights, or grievance relating to this Policy or the Company's processing of Personal Data, you may contact:" },
      { ul: [
        "Duodecimal Tech LLP",
        "Email: founders@duodecimal.in",
        "Address: Hyderabad, Telangana, India",
        "Website: www.duodecimal.in",
      ] },
      { p: "The Company shall acknowledge each grievance within forty-eight (48) hours of receipt and shall endeavour to resolve it within thirty (30) days, and in any event within the period prescribed by Applicable Law. If you remain dissatisfied, you may approach the Data Protection Board of India." },
    ],
  },
  {
    title: "16. Governing Law, Jurisdiction and General",
    blocks: [
      { p: "16.1 Governing law and jurisdiction. This Policy shall be governed by and construed in accordance with the laws of India. Subject to any mandatory right available to you under Applicable Law, the courts at Hyderabad, Telangana shall have exclusive jurisdiction over any dispute arising out of or in connection with this Policy." },
      { p: "16.2 Limitation. To the fullest extent permitted by Applicable Law, the Company shall not be liable for any loss arising from circumstances beyond its reasonable control, including unauthorised access to Personal Data despite the safeguards described in this Policy, or from acts or omissions of any organisation acting as Data Fiduciary or of any third party. Nothing in this Policy excludes any liability that cannot be excluded under Applicable Law." },
      { p: "16.3 Severability and waiver. If any provision of this Policy is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. Failure by the Company to enforce any provision shall not constitute a waiver of that provision." },
      { p: "16.4 Interpretation. Headings are for convenience only and do not affect the interpretation of this Policy." },
    ],
  },
  {
    title: "17. Consent and Acknowledgement",
    blocks: [
      { p: "By accessing or using the Services and, where the Company so requests, by expressly agreeing through a checkbox, button or other clear affirmative action, you acknowledge that you have read and understood this Policy and, where processing is based on consent, you consent to the processing of your Personal Data for the purposes described herein. You may withdraw your consent at any time in the manner described in Section 9." },
    ],
  },
]
