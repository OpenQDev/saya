import { Layout } from "@/components/layout";

export function LearnMorePage() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="max-w-4xl mx-auto">
          <article className="prose prose-lg max-w-none">
            <header className="text-center mb-12">
              <div className="flex items-center justify-center mb-6">
                <img
                  src="/saya.png"
                  alt="Saya Logo"
                  className="h-12 w-12 object-contain mr-3"
                />
                <h1 className="text-2xl font-bold text-gray-900">
                  Learn more about Saya
                </h1>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Ever wondered how AI can match developers to projects with such
                precision? Let's explore the technology behind Saya's approach
                to developer recruitment.
              </p>
            </header>

            <div className="space-y-12">
              {/* Introduction */}
              <section>
                <p className="text-gray-700 leading-relaxed">
                  Finding the right developer for a project has always been one
                  of the most challenging aspects of software development.
                  Traditional recruitment methods rely heavily on resumes,
                  interviews, and gut feelings—all of which have significant
                  limitations. Saya takes a different approach by leveraging
                  massive datasets and AI to make data-driven matches.
                </p>
              </section>

              {/* Database Foundation */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  The foundation: a massive developer database
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  At the core of Saya's system is what might be the world's
                  largest database of developer contributions, skills, and
                  codebases. It's a comprehensive mapping of the entire
                  developer ecosystem.
                </p>

                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    What's in the database?
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Labeled contributions
                      </h4>
                      <p className="text-sm text-gray-600">
                        Every code contribution is categorized and labeled,
                        allowing the system to understand not just what someone
                        built, but how they approached it.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Dependency configurations
                      </h4>
                      <p className="text-sm text-gray-600">
                        Complete mapping of project dependencies and technology
                        stacks, providing insight into a developer's technical
                        preferences.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Skillset mapping
                      </h4>
                      <p className="text-sm text-gray-600">
                        Detailed skills profiles with proficiency levels derived
                        from actual code analysis rather than self-reported
                        experience.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Seniority indicators
                      </h4>
                      <p className="text-sm text-gray-600">
                        Experience levels determined through code complexity
                        analysis, project scope, and mentorship patterns.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Query Processing */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  From natural language to precise queries
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  When you describe what you're looking for in plain English,
                  Saya's AI doesn't just search for keywords. Instead, it
                  translates your requirements into sophisticated database
                  queries that can find developers based on nuanced criteria.
                </p>

                <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
                  <div className="mb-3 text-gray-400">
                    -- Example: Converting "Need a full stack developer with
                    Kubernetes experience who coded before ChatGPT" to SQL
                  </div>
                  <div>SELECT developers.*, skills.*, contributions.*</div>
                  <div>FROM developers</div>
                  <div>JOIN skills ON developers.id = skills.developer_id</div>
                  <div>
                    JOIN contributions ON developers.id =
                    contributions.developer_id
                  </div>
                  <div>
                    WHERE skills.technology IN ('React', 'Node.js', 'Python')
                  </div>
                  <div>AND skills.technology = 'Kubernetes'</div>
                  <div>AND skills.seniority_level &gt;= 'Mid-level'</div>
                  <div>AND contributions.project_type = 'Full-stack'</div>
                  <div>
                    AND developers.first_contribution_date &lt; '2020-01-01'
                  </div>
                  <div>ORDER BY relevance_score DESC;</div>
                </div>

                <p className="text-gray-600 text-sm">
                  This query finds developers with full stack and Kubernetes
                  experience who started coding before 2020, ensuring they have
                  pre-ChatGPT coding experience and aren't just "vibe coders"
                  who rely heavily on AI tools.
                </p>
              </section>

              {/* AI Agent Analysis */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  The agentic flow: parallelized AI evaluation
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  A SQL query alone isn't enough to find the perfect match. When
                  you have thousands of developers that match your criteria, you
                  need to determine which one fits best. This is where Saya's
                  agentic flow comes into play.
                </p>

                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    One agent per developer evaluation
                  </h3>
                  <p className="text-gray-700 mb-4">
                    For each SQL query, Saya deploys thousands of parallelized
                    AI calls. Each agent is assigned to evaluate one single
                    developer, performing deep analysis to determine if they
                    truly fit your specific requirements.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Individual developer analysis
                      </h4>
                      <p className="text-sm text-gray-600">
                        Each agent examines one developer's code patterns,
                        project history, and technical decisions to assess their
                        fit for your specific project needs.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Third-party database lookups
                      </h4>
                      <p className="text-sm text-gray-600">
                        Agents query multiple people databases to verify the
                        developer's current status, latest skills, job
                        positions, and professional background.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      Verification process
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                      <div className="text-center">
                        <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-1">
                          <span className="text-blue-600 font-bold">S</span>
                        </div>
                        <span className="text-gray-600">
                          Skills verification
                        </span>
                      </div>
                      <div className="text-center">
                        <div className="bg-green-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-1">
                          <span className="text-green-600 font-bold">C</span>
                        </div>
                        <span className="text-gray-600">Current status</span>
                      </div>
                      <div className="text-center">
                        <div className="bg-purple-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-1">
                          <span className="text-purple-600 font-bold">F</span>
                        </div>
                        <span className="text-gray-600">Project fit</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Results and Implications */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  What this means for developer recruitment
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  The result of this comprehensive analysis is a curated list of
                  developers who have been evaluated across multiple dimensions
                  that actually matter for project success. This represents a
                  significant shift from traditional recruitment methods.
                </p>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Key advantages of this approach
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Data-driven decisions
                      </h4>
                      <p className="text-sm text-gray-600">
                        Instead of relying on resumes and interviews alone,
                        decisions are based on actual code contributions and
                        project outcomes.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Reduced bias
                      </h4>
                      <p className="text-sm text-gray-600">
                        The system evaluates developers based on their work
                        rather than factors like education, location, or
                        personal connections.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Better project matches
                      </h4>
                      <p className="text-sm text-gray-600">
                        Developers are matched based on specific project
                        requirements rather than generic skill lists.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        Continuous learning
                      </h4>
                      <p className="text-sm text-gray-600">
                        The system improves over time as it learns from
                        successful matches and project outcomes.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Conclusion */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  The future of developer recruitment
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  While AI-powered developer matching is still evolving, systems
                  like Saya represent a fundamental shift in how we think about
                  talent acquisition in the tech industry. By combining massive
                  datasets with sophisticated AI analysis, we're moving toward a
                  future where finding the right developer for a project becomes
                  more science than art.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The implications extend beyond just matching developers to
                  projects. This approach could help identify skill gaps,
                  predict project success rates, and even inform educational
                  programs by understanding what skills are most valuable in the
                  current market.
                </p>
              </section>
            </div>
          </article>
        </div>
      </div>
    </Layout>
  );
}
