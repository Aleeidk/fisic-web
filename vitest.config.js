export default {
  test: {
    environment: "jsdom",
    include: ["src/test/**/*.vitest.test.js"],
    globals: {
      "ts-jest": false,
    },
    alias: {
      "@": "/src",
    },
  },
  resolve: {
    alias: [
      {
        find: "lessonTranscripts.js",
        replacement: "./src/infrastructure/lesson/lessonTranscripts.js",
      },
    ],
    extensions: [".js", ".json"],
  },
  // Handle JSON imports
  server: {
    deps: {
      config: {
        transform: false,
      },
    },
  },
  // Mock for JSON imports
  mocks: {
    json: (imported) => imported,
  },
};
