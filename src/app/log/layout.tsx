import { LogFlowProvider } from "@/lib/log-flow";

export default function LogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LogFlowProvider>{children}</LogFlowProvider>;
}
