const api = typeof chrome !== "undefined" ? chrome : browser;

api.runtime.onInstalled.addListener(() => {
  api.contextMenus.create({
    id: "copy-title-url",
    title: "タイトルとURLをコピー",
    contexts: ["all"]
  });
});

api.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "copy-title-url") {
    const decodedUrl = decodeURI(tab.url);
    const textToCopy = `${tab.title}\n${decodedUrl}`;

    api.scripting.executeScript({
      target: { tabId: tab.id },
      func: (text) => {
        // クリップボードへのコピー（Fallback付き）
        const fallbackCopy = (content) => {
          const textArea = document.createElement("textarea");
          textArea.value = content;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
        };

        navigator.clipboard.writeText(text)
          .then(() => alert("コピー完了！\n" + text))
          .catch(() => {
            fallbackCopy(text);
            alert("コピー完了！(予備方式)\n" + text);
          });
      },
      args: [textToCopy]
    });
  }
});