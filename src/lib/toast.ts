export function toast(message: string, description?: string) {
  window.dispatchEvent(new CustomEvent('aether-toast', { detail: { message, description } }));
}
