/* content.js - all the words on this page. Colors and pictures per app are in look.js. */
(function () {
  "use strict";
  window.CONTENT = {
    hub: { name: "Kareem Bullard", line: "16 small apps that run right in your browser. Swipe through them, or take one on its own.", currency: "€" },
    /* the "Work with me" button. link: any https address (contact form, booking page, profile). */
    owner: {
      name: "Kareem Bullard",
      line: "I turn messy lists and spreadsheets into small tools people like to use: business analysis, Power BI and automation.",
      link: "https://github.com/kareembullard", linkText: "Open my GitHub profile"
    },
    /* color = main, light partner, deep night shade */
    colors: {
      red: ["#d92b3a", "#ff8a5c", "#3d0a14"], orange: ["#f0741a", "#ffc15a", "#3f1a04"], gold: ["#e0a100", "#ffe27a", "#3a2a00"], green: ["#1f9d55", "#9be7a0", "#06301a"],
      blue: ["#1f8fe0", "#8fd8ff", "#04243f"], indigo: ["#4b49d6", "#a5a8ff", "#0d0c3b"], violet: ["#9a3fd1", "#f0b3ff", "#270a3d"]
    },
    /* id = the name of the app's own repo */
    apps: [
      { id: "snippet-launcher-web", name: "Snippet & Shortcut Launcher", emoji: "⌨️", tag: "564 shortcuts, prompts and snippets, one key to copy", solves: "The same text gets typed again and again" },
      { id: "food-inventory-web", name: "Food Inventory", emoji: "🥫", tag: "What is in the kitchen, and what goes off first", solves: "Food gets thrown away because nobody saw it" },
      { id: "quick-capture-web", name: "Quick Capture", emoji: "📝", tag: "Pick a type, write it down, done", solves: "Good ideas get lost before they are written down" },
      { id: "journal-web", name: "Journal", emoji: "📔", tag: "Habits, mood and a look back at the week", solves: "The week is over and nobody knows where it went" },
      { id: "powerbi-quiz", name: "Quiz Arcade", emoji: "🎮", tag: "Timed quizzes on Power BI and good habits", solves: "Training gets read once and forgotten" },
      { id: "ai-studio-renamer", name: "AI Studio Renamer", emoji: "🎙️", tag: "Gives each file the name of the voice memo before it", solves: "A folder full of files called Untitled" },
      { id: "pm-dashboard", name: "PM Dashboard", emoji: "📋", tag: "Phases, tasks, time and a project wiki", solves: "The plan is in one place and the work in another" },
      { id: "agency-dashboard", name: "Agency Dashboard", emoji: "📊", tag: "Every client project on one screen", solves: "Every project has its own list, and nobody sees the whole picture" },
      { id: "asset-hub-web", name: "Asset Management System", emoji: "🗂️", tag: "A full catalog with projects, sales and workflows", solves: "Nobody knows which files are ready to use" },
      { id: "sprint-planner-web", name: "Agile Sprint Manager", emoji: "🏃", tag: "Backlog, board, team and velocity", solves: "The team is busy, but nobody sees if it will fit" },
      { id: "landlord-risk-manager-web", name: "Property Risk Manager", emoji: "🏠", tag: "Which tenant or address needs attention first", solves: "Problems show up when the rent is already late" },
      { id: "learning-hub-web", name: "Learning & Media Tracker", emoji: "🎧", tag: "Podcasts, courses and books in one library", solves: "Twenty courses started, none finished" },
      { id: "ai-wealth-framework-web", name: "AI Business Framework", emoji: "🧠", tag: "Four steps from an idea to an offer", solves: "Lots of ideas, no order to do them in" },
      { id: "rss-feed-reader-web", name: "RSS Feed Reader", emoji: "📰", tag: "Your feeds, a saved list and a calm page to read", solves: "The news finds you, instead of the other way around" },
      { id: "flourishing-life-web", name: "Personal Growth Tracker", emoji: "🌱", tag: "A 14-step journey with habits and well-being scores", solves: "Good plans fade after a week" },
      { id: "phase-system-manager-web", name: "Phase System Manager", emoji: "🧭", tag: "17 phases that take a task from idea to done", solves: "Every task looks equally important" }
    ],
    lanes: [
      { id: "personal", name: "Personal Systems Suite", line: "Tools I use to run my own days", apps: ["snippet-launcher-web", "food-inventory-web", "quick-capture-web", "journal-web"] },
      { id: "utilities", name: "Quizzes & Utilities", line: "Small and quick", apps: ["powerbi-quiz", "ai-studio-renamer"] },
      { id: "dashboards", name: "Project Dashboards", line: "See where things stand", apps: ["pm-dashboard", "agency-dashboard"] },
      { id: "showcase", name: "Showcase Demos", line: "Bigger ideas, made-up data", apps: ["asset-hub-web", "sprint-planner-web", "landlord-risk-manager-web", "learning-hub-web", "ai-wealth-framework-web", "rss-feed-reader-web", "flourishing-life-web", "phase-system-manager-web"] }
    ],
    certifications: [["Microsoft Power BI - PL-300", "Certified"], ["Azure Administrator Associate - AZ-104", "Certified"], ["Azure Fundamentals - AZ-900", "Certified"], ["CompTIA Security+ - SY0-601", "Certified"], ["CompTIA A+ - 220-1001", "Certified"], ["CompTIA A+ - 220-1002", "Certified"], ["CompTIA Project+ - PK0-004", "Certified"]],
    skills: [["Airtable", "Expert"], ["Google Keep", "Expert"], ["Planning", "Expert"], ["Notion", "Advanced"], ["TickTick", "Advanced"], ["Adobe Acrobat", "Advanced"], ["Milanote", "Advanced"], ["SlideShare", "Advanced"], ["Whimsical", "Advancing"], ["Make.com", "Advancing"], ["ProxMox", "Advancing"], ["Claude", "Advancing"], ["ChatGPT", "Advancing"], ["Microsoft Excel", "Advancing"], ["Microsoft Word", "Advancing"], ["Microsoft Outlook", "Advancing"], ["Microsoft PowerPoint", "Advanced"], ["PMP (Agile & Scrum)", "Advancing"]]
  };
  window.CONTENT.apps.forEach(function (a) { a.color = window.Look.apps[a.id][0]; a.url = "https://kareembullard.github.io/" + a.id + "/"; });
})();
