/** Cross-component channel: any button on the page can open the chat assistant. */
export const OPEN_CHAT_EVENT = "snc:open-chat";

export function openChat() {
  window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
}
