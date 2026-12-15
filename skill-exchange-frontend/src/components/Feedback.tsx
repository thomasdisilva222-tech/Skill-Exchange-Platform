export function ErrorBox({ message }: { message: string }) {
  if (!message) return null;
  return <div className="alert alert-error">{message}</div>;
}

export function Loading({ text = 'Loading...' }: { text?: string }) {
  return <p className="muted">{text}</p>;
}

export function Empty({ text }: { text: string }) {
  return <div className="empty">{text}</div>;
}
