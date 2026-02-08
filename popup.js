document.addEventListener("DOMContentLoaded", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { type: "GET_ISSUE" }, (response) => {
      if (!response) {
        showError();
        return;
      }

      const { ticketId, title } = response;

      document.getElementById("ticket").innerText = ticketId || "N/A";
      document.getElementById("title").innerText = title || "N/A";

      if (ticketId && title) {
        document.getElementById("branch").value =
          generateBranchName("feature", ticketId, title);
      }
    });
  });
});

function generateBranchName(type, ticketId, title) {
  const cleanTitle = title
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, "-");

  return `${type}/${ticketId}-${cleanTitle}`;
}

function showError() {
  document.getElementById("ticket").innerText = "Not a Jira/GitHub issue";
  document.getElementById("title").innerText = "-";
}
