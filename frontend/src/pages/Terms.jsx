import Container from "../Components/layout/Container";

const sections = [
  {
    title: "1. About CareerConnect",
    paragraphs: [
      "CareerConnect is a job portal and recruitment management system that helps job seekers discover opportunities and helps employers publish vacancies and review applications. The platform provides a connection service; CareerConnect is not the employer, recruitment decision-maker, or a party to an employment agreement between a job seeker and an employer.",
    ],
  },
  {
    title: "2. Accounts and eligibility",
    paragraphs: [
      "You must provide accurate, current information when registering and keep your login credentials secure. You are responsible for activity carried out through your account and should promptly notify the platform administrator if you believe your account has been accessed without permission.",
      "Choose the account role that describes how you use the service. Job seekers may create profiles and apply for listed jobs. Employers may maintain company information, publish job listings, and review applications. Administrators may manage accounts and platform content.",
    ],
  },
  {
    title: "3. Job seeker responsibilities",
    paragraphs: [
      "You are responsible for the accuracy of your profile, resume, contact details, and application messages. Only submit information that you are entitled to share, and do not impersonate another person or misrepresent your experience or qualifications.",
      "Submitting an application shares the application information you provide with the employer responsible for that vacancy so they can consider your candidacy. Applying does not guarantee an interview, offer, or employment.",
    ],
  },
  {
    title: "4. Employer responsibilities",
    paragraphs: [
      "Employers must ensure that job listings and company details are accurate, lawful, and not misleading. Listings should describe genuine opportunities and include truthful information about duties, location, employment type, compensation where provided, and application deadlines.",
      "Employers are responsible for how they evaluate applicants, communicate with them, and use information received through applications. You must handle applicant information lawfully and only for legitimate recruitment purposes.",
    ],
  },
  {
    title: "5. Acceptable use",
    paragraphs: [
      "You may not use CareerConnect to post fraudulent, discriminatory, unlawful, or deceptive content; harass or harm others; send spam; attempt to gain unauthorized access; interfere with the platform; or collect information about users without permission.",
      "Do not upload malware or content that violates another person's privacy, intellectual property, or other rights. We may review reported content and take reasonable action when these terms or applicable requirements are breached.",
    ],
  },
  {
    title: "6. Listings and third-party decisions",
    paragraphs: [
      "Employers are responsible for their listings and hiring decisions. CareerConnect does not guarantee that a listing is current, that an employer will respond, or that any job or applicant is suitable. Please verify important details directly with the employer and use care when sharing sensitive information.",
    ],
  },
  {
    title: "7. Content and platform availability",
    paragraphs: [
      "You retain rights to content you submit. You allow CareerConnect to host and display that content as needed to operate the service, including showing job listings to visitors and sharing application materials with the relevant employer.",
      "We may update, suspend, or remove platform features or content to maintain the service, address misuse, or comply with applicable requirements. We aim to keep the service available but cannot promise uninterrupted access.",
    ],
  },
  {
    title: "8. Account suspension or closure",
    paragraphs: [
      "You may stop using the service at any time. CareerConnect may restrict or suspend an account or remove content when there is a reasonable concern about misuse, inaccurate or harmful content, security, or a breach of these terms. Where practical, we will take the circumstances into account and provide information about the action.",
    ],
  },
  {
    title: "9. Disclaimers and liability",
    paragraphs: [
      "CareerConnect is provided on an available basis. To the extent permitted by applicable law, the platform does not warrant that listings, user-submitted information, or hiring outcomes will be complete, accurate, suitable, or uninterrupted. Nothing in these terms excludes a right or liability that cannot lawfully be excluded.",
      "To the extent permitted by applicable law, CareerConnect is not responsible for indirect loss arising from your use of the platform or from interactions between job seekers and employers. You remain responsible for your own decisions and for verifying information relevant to an application or hiring decision.",
    ],
  },
  {
    title: "10. Changes and contact",
    paragraphs: [
      "These terms may be updated as the platform changes. The current version will be published on this page with its updated date. Continued use of CareerConnect after an update means you accept the revised terms, subject to applicable law.",
      "For questions or concerns about these terms, contact the CareerConnect administrator through the contact details provided by the platform owner.",
    ],
  },
];

export default function Terms() {
  return (
    <Container className="py-8 sm:py-12">
      <article className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <p className="text-sm font-semibold text-blue-700">CareerConnect</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: December 11, 2026</p>
        <p className="mt-5 leading-7 text-slate-700">
          These terms explain the rules for using CareerConnect. By creating an
          account or using the platform, you agree to follow them. If you do not
          agree, do not use the service.
        </p>

        <div className="mt-7 space-y-6">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-2 leading-7 text-slate-700">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </Container>
  );
}
