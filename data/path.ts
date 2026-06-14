import { PathStage } from "@/lib/types";

// The guided backend roadmap: core-Java reps first (runnable), then Spring Boot
// concepts in a sensible learning order, ending full-stack. Steps reference
// lessons/challenges by slug; milestones are sign-posts.
export const pathStages: PathStage[] = [
  {
    slug: "java",
    title: "Java Foundations",
    icon: "☕",
    goal: "Learn the core Java syntax every backend leans on — types, control flow, loops, strings, arrays — and confirm the editor runs your code.",
    steps: [
      { ref: { kind: "challenge", slug: "sum-two-ints" }, why: "Warm-up: confirm compile + run + grading work." },
      { ref: { kind: "lesson", slug: "java-types-variables" }, why: "Primitives vs references, and the integer-division gotcha." },
      { ref: { kind: "lesson", slug: "java-control-flow" }, why: "if/switch/loops — how code decides and repeats." },
      { ref: { kind: "challenge", slug: "fizzbuzz" }, why: "Branching + the modulo operator in practice." },
      { ref: { kind: "challenge", slug: "factorial" }, why: "Loops + accumulation (and why long, not int)." },
      { ref: { kind: "challenge", slug: "reverse-string" }, why: "Strings + StringBuilder." },
      { ref: { kind: "challenge", slug: "is-palindrome" }, why: "The two-pointer pattern." },
      { ref: { kind: "challenge", slug: "max-in-array" }, why: "Array scanning + a classic seed bug." },
      { ref: { kind: "challenge", slug: "count-vowels" }, why: "Character iteration." },
    ],
  },
  {
    slug: "java-oop",
    title: "Java OOP, Collections & Streams",
    icon: "🧩",
    goal: "Think in objects and use the data structures + functional tools real backends rely on every day.",
    steps: [
      { ref: { kind: "lesson", slug: "java-classes-objects" }, why: "Classes, objects, and encapsulation." },
      { ref: { kind: "lesson", slug: "java-inheritance-polymorphism" }, why: "Specialize behavior; dynamic dispatch." },
      { ref: { kind: "lesson", slug: "java-interfaces" }, why: "Contracts you can swap — the basis of DI." },
      { ref: { kind: "lesson", slug: "java-collections" }, why: "List, Set, Map — pick by the question you ask." },
      { ref: { kind: "challenge", slug: "sum-list" }, why: "Iterate a List." },
      { ref: { kind: "challenge", slug: "count-distinct" }, why: "Reach for a Set to dedup." },
      { ref: { kind: "lesson", slug: "java-generics" }, why: "Type-safe, reusable code." },
      { ref: { kind: "challenge", slug: "generic-last" }, why: "Write a generic method." },
      { ref: { kind: "lesson", slug: "java-streams-lambdas" }, why: "Describe transforms instead of looping." },
      { ref: { kind: "challenge", slug: "sum-even-squares" }, why: "filter → map → reduce in a stream." },
      { ref: { kind: "lesson", slug: "java-exceptions" }, why: "Handle failure with try/catch/throw." },
      { ref: { kind: "challenge", slug: "safe-parse" }, why: "Catch a specific exception, fall back cleanly." },
      { ref: { kind: "lesson", slug: "java-optional" }, why: "Kill NullPointerExceptions with Optional." },
      { ref: { kind: "lesson", slug: "java-enums-records" }, why: "Type-safe constants + immutable data carriers." },
      { ref: { kind: "lesson", slug: "java-equals-hashcode" }, why: "Value equality so Set/Map behave." },
      { ref: { kind: "milestone", text: "Solid on core Java — language, OOP, collections, generics, and streams. Spring builds directly on all of it. (Spring itself you build in your own project; Java/Spring can't run in this sandbox.)" } },
    ],
  },
  {
    slug: "web",
    title: "Web & APIs",
    icon: "🌐",
    goal: "Understand how a server works and build your first Spring Boot REST endpoints.",
    steps: [
      { ref: { kind: "lesson", slug: "rest-and-http" }, why: "How clients and servers talk." },
      { ref: { kind: "lesson", slug: "spring-boot-intro" }, why: "Boot a runnable app in one file." },
      { ref: { kind: "lesson", slug: "dependency-injection" }, why: "Beans, layering, and how Spring wires them." },
      { ref: { kind: "lesson", slug: "rest-controller" }, why: "Serve JSON; read path/query/body." },
    ],
  },
  {
    slug: "robust",
    title: "Robust APIs",
    icon: "✅",
    goal: "Reject bad input and turn errors into clean, consistent responses.",
    steps: [
      { ref: { kind: "lesson", slug: "validation-and-errors" }, why: "@Valid + a single global exception handler." },
    ],
  },
  {
    slug: "sql",
    title: "SQL & Databases",
    icon: "🛢️",
    goal: "Speak the language of relational data — query, filter, sort, aggregate, and join — before letting an ORM write it for you. Every query here runs for real on SQLite in your browser.",
    steps: [
      { ref: { kind: "sql", slug: "select-all" }, why: "Warm-up: confirm the in-browser database runs your SQL." },
      { ref: { kind: "sql", slug: "filter-where" }, why: "WHERE filters rows." },
      { ref: { kind: "sql", slug: "sort-order-by" }, why: "ORDER BY sorts the result." },
      { ref: { kind: "sql", slug: "count-rows" }, why: "Aggregates: COUNT + column aliases." },
      { ref: { kind: "sql", slug: "group-by" }, why: "GROUP BY: one row per bucket." },
      { ref: { kind: "sql", slug: "join-tables" }, why: "JOIN follows a foreign key to the related row." },
      { ref: { kind: "sql", slug: "group-join-having" }, why: "The full pipeline: join + group + HAVING + order." },
      { ref: { kind: "sql", slug: "create-index" }, why: "Indexes turn scans into fast seeks." },
      { ref: { kind: "milestone", text: "You can read and write real SQL. JPA next just generates exactly this — knowing the SQL underneath is what lets you spot the N+1 problem and fix slow queries." } },
    ],
  },
  {
    slug: "data",
    title: "Data & Persistence",
    icon: "🗄️",
    goal: "Store data with JPA, keep it consistent with transactions, and version the schema.",
    steps: [
      { ref: { kind: "lesson", slug: "jpa-and-entities" }, why: "Entities, repositories, derived queries — the SQL you just learned, generated." },
      { ref: { kind: "lesson", slug: "transactions" }, why: "All-or-nothing writes with @Transactional." },
      { ref: { kind: "lesson", slug: "flyway-migrations" }, why: "Version-control your database schema." },
    ],
  },
  {
    slug: "security",
    title: "Security",
    icon: "🔐",
    goal: "Lock down your endpoints with Spring Security and stateless JWT auth.",
    steps: [
      { ref: { kind: "lesson", slug: "spring-security-jwt" }, why: "Guard endpoints; validate JWTs." },
    ],
  },
  {
    slug: "scale",
    title: "Scale & Flexible APIs",
    icon: "⚡",
    goal: "Speed reads with caching and offer flexible queries with GraphQL.",
    steps: [
      { ref: { kind: "lesson", slug: "caching-redis" }, why: "Cache expensive reads with Redis." },
      { ref: { kind: "lesson", slug: "graphql-basics" }, why: "One endpoint, client-shaped responses." },
    ],
  },
  {
    slug: "fullstack",
    title: "Go Full-Stack",
    icon: "🔗",
    goal: "Wire a frontend to your backend — you're now full-stack.",
    steps: [
      { ref: { kind: "lesson", slug: "connect-frontend" }, why: "Call your API from React; handle CORS." },
      { ref: { kind: "milestone", text: "Build a tiny full app: a React list backed by a Spring REST (or GraphQL) API with a database. That's the whole loop." } },
    ],
  },
];
