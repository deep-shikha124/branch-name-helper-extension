console.log("Trying to detect Jira issue...");

let ticketId = "";
let title = "";

if (window.location.href.includes("atlassian.net/browse")) {
  // Ticket ID from URL
  ticketId = window.location.pathname.split("/browse/")[1];

  // Jira title (new UI safe selector)
  const titleElement =
    document.querySelector('[data-testid="issue.views.issue-base.foundation.summary.heading"]');

  title = titleElement ? titleElement.innerText : "";

  console.log("Detected Jira ticket:", ticketId, title);
}

chrome.runtime.sendMessage({
  ticketId,
  title
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "GET_ISSUE") {
    sendResponse({
      ticketId,
      title
    });
  }
});

