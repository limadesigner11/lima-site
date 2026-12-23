export default function Badge({ children }: { children: React.ReactNode }) {
  return <span className="badge"><i aria-hidden />{children}</span>
}
