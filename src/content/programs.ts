export type Track = "Web" | "Mobile";

export type Program = {
  id: string;
  track: Track;
  name: string;
  summary: string;
  level: string;
  duration: string;
  learn: string;
  project: string;
};

export const programs: Program[] = [
  {
    id: "web-beginners",
    track: "Web",
    name: "Web Development for Beginners",
    summary: "Learn HTML, CSS and JavaScript and build your first real website.",
    level: "No experience needed",
    duration: "6 weeks",
    learn:
      "how websites work, HTML, CSS, responsive layouts, JavaScript basics, Git and GitHub basics, and publishing a site online",
    project: "a personal or small-business website built from scratch",
  },
  {
    id: "react",
    track: "Web",
    name: "Frontend Development with React",
    summary: "Build modern, interactive websites and web apps with React.",
    level: "Basic web knowledge",
    duration: "8 weeks",
    learn:
      "modern JavaScript, React components, props and state, hooks, routing, forms, calling APIs and deployment",
    project: "a small dashboard or content app that uses real API data",
  },
  {
    id: "fullstack",
    track: "Web",
    name: "Full Stack Web Development",
    summary: "Build a complete web app, from the screens to the database behind it.",
    level: "Beginner to intermediate",
    duration: "12 weeks",
    learn:
      "frontend with React or Next.js, backend with Node.js, REST APIs, a database, login basics and deployment",
    project: "a complete application with login, data storage and a live deployment",
  },
  {
    id: "flutter",
    track: "Mobile",
    name: "Mobile App Development with Flutter",
    summary: "Create one app that runs on both Android and iOS.",
    level: "Basic programming helpful",
    duration: "8 weeks",
    learn:
      "Dart, Flutter widgets and layouts, navigation, state management, calling APIs, Firebase basics and building the app for Android",
    project: "a working mobile app",
  },
  {
    id: "android",
    track: "Mobile",
    name: "Android App Development",
    summary: "Design and build your first Android app and prepare it for the Play Store.",
    level: "Beginner friendly",
    duration: "8 weeks",
    learn:
      "Android Studio, screens and layouts, navigation, local data storage, calling APIs and app packaging",
    project: "a working Android app",
  },
];

export const careerPoints = [
  "Beginner friendly",
  "Real project experience",
  "Mentor-led sessions",
  "Certificate on completion",
];
