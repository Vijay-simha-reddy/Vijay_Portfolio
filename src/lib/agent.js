import { useEffect, useState } from 'react';
import { AGENT } from '../content';

const SCRIPT_ID = 'nexora-widget';

// The widget mounts itself in an open shadow root at the end of <body>.
const findWidget = () => {
  for (const el of document.body.children) {
    if (el.shadowRoot?.querySelector('.launcher')) return el.shadowRoot;
  }
  return null;
};

// Loads the Nexora chat button once and reports whether it is on the page.
// It stays false if the server is down or this domain is not allowed.
export function useAgent() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (findWidget()) {
      setReady(true);
      return undefined;
    }
    const observer = new MutationObserver(() => {
      if (findWidget()) {
        setReady(true);
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true });

    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.src = AGENT.script;
      script.async = true;
      script.dataset.agentId = AGENT.id;
      document.body.appendChild(script);
    }
    return () => observer.disconnect();
  }, []);

  return ready;
}

// Opens the chat and, when the visitor typed a question, sends it.
export function askAgent(question) {
  const widget = findWidget();
  if (!widget) return false;
  if (!widget.querySelector('.panel')?.classList.contains('open')) {
    widget.querySelector('.launcher').click();
  }
  const input = widget.querySelector('textarea');
  if (question && input) {
    input.value = question;
    input.form.requestSubmit();
  }
  return true;
}
