function checkIfBadWebsite(listOfWebs, url) {
    returnVal = false;
    for (const i of listOfWebs) {
        console.log(i);
        console.log(listOfWebs);
        if (url.startsWith(i)) {
            returnVal = true;
        }
    }
    return returnVal;
}
async function getCurrentTab() {
    let queryOptions = { active: true, lastFocusedWindow: true};
    let [tab] = await chrome.tabs.query(queryOptions);
    listOfWebs = [
        "https://www.reddit.com",
        "https://www.instagram.com",
        "https://www.tiktok.com"
    ];
    if (checkIfBadWebsite(listOfWebs, tab.url)) {
        chrome.tabs.remove(tab.id);
    }
    console.log(tab.url);
}

chrome.tabs.onCreated.addListener((tab) => {
    getCurrentTab();
});
chrome.tabs.onUpdated.addListener((tab) => {
    getCurrentTab();
});