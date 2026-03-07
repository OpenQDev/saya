import { Layout } from "@/components/layout";

export function IntroducingSayaPage() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-5">
            <img
              src="/saya.png"
              alt="Saya Logo"
              className="h-16 w-16 object-contain mr-4"
            />
            <h1 className="text-4xl font-bold text-gray-900 -mb-2">
              Introducing Saya
            </h1>
          </div>

          <div className="prose prose-lg mx-auto text-gray-700">
            <p className="text-xl mb-6">
              Saya helps companies to find the right developers.
            </p>

            <div className="text-left mb-8">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                How do companies find developers today?
              </h3>
              <p className="text-gray-600 mb-4">
                Most companies use LinkedIn. Recruiters search through profiles
                and look for keywords, experience, and location. They send
                messages to people who seem to fit, but they don't really check
                if these developers can actually do the job.
              </p>

              <p className="text-gray-600 mb-6">
                This is a problem. Recruiters ignore the best way to check if
                someone is a good developer - their actual code. They don't look
                at open source projects or GitHub profiles. This means they miss
                great developers and hire people who aren't as good as they
                seem.
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-[#89E03D] mb-8">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                How Saya is different
              </h3>
              <p className="text-gray-600">
                Saya analyzes real code that developers have written. It
                examines their open source work and uses AI to find the best
                matches for your job. Instead of just reading LinkedIn profiles,
                Saya performs deep research to find developers who fit to the
                team. This enables you to find developers with very specific
                skillsets like developers who have worked with TypeScript and
                Next.js, built microservices with Docker and Kubernetes, or
                integrated APIs like Stripe, AWS services, or GraphQL in their
                projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
