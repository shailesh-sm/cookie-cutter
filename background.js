// background.js

// Function to open the side panel for the current tab
async function openSidePanel(tab) {
    if (tab && tab.id) {
      await chrome.sidePanel.open({ tabId: tab.id });
      // Optional: Keep panel open across navigations for the same tab
      // await chrome.sidePanel.setOptions({
      //   tabId: tab.id,
      //   path: 'index.html', // Ensure it points to your UI file
      //   enabled: true
      // });
    } else {
      console.error("Could not get active tab ID to open side panel.");
    }
  }

  // Add a listener for when the extension action icon is clicked
  chrome.action.onClicked.addListener(async (tab) => {
    // Check if the side panel API exists
    if (chrome.sidePanel) {
        // Open the side panel for the current tab
         await openSidePanel(tab);
    } else {
      console.error("Side Panel API not available.");
      // Fallback behavior (optional): Open in a new tab if side panel isn't supported?
      // chrome.tabs.create({ url: chrome.runtime.getURL("index.html") });
    }
  });

  // Optional: Set rules to automatically enable the side panel on specific sites
  // chrome.runtime.onInstalled.addListener(() => {
  //   chrome.sidePanel.setOptions({
  //       tabId, // Needs a specific tab ID or leave undefined for global rules? Check docs.
  //       path: 'index.html',
  //       enabled: true
  //   });
  //   // Example rule: Enable on example.com
  //   chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }) // Default behavior
  //      .catch((error) => console.error(error));
  // });
