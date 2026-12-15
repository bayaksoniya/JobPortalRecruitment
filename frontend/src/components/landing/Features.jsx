import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Job search",
    description: "Find jobs by keyword, location or category in seconds.",
  },
  {
    title: "Online applications",
    description: "Upload your resume and apply without emails or office visits.",
  },
  {
    title: "Application tracking",
    description: "Companies mark applicants as pending, shortlisted or rejected.",
  },
  {
    title: "Admin control",
    description: "Admins manage users, jobs and categories and remove fake posts.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything hiring needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One portal for job seekers, companies and admins, built to work well
          on a phone first.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}