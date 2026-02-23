// Mock user + activity data
const dashboardData = {
  user: {
    name: "Mpho",
  },
  stats: {
    matchedJobs: 12,
    applicationsSent: 5,
    drafts: 3,
  },
  activity: [
    "Z83 generated for Administration Officer – DPSA",
    "Matched to 3 new vacancies (ICT & Admin)",
    "Profile updated (Qualifications)",
    "Draft saved for Registry Clerk – DOJ",
  ],
};

// Populate header
document.getElementById("userName").innerText = dashboardData.user.name;

// Populate stats
document.getElementById("matchedJobs").innerText =
  dashboardData.stats.matchedJobs;
document.getElementById("applicationsSent").innerText =
  dashboardData.stats.applicationsSent;
document.getElementById("drafts").innerText =
  dashboardData.stats.drafts;

// Populate activity list
const activityList = document.getElementById("activityList");
dashboardData.activity.forEach((item) => {
  const li = document.createElement("li");
  li.innerText = item;
  activityList.appendChild(li);
});