export default function Footer() {
  return (
    <footer className="border-t border-borderc px-6 py-10 md:px-12 flex flex-col md:flex-row items-center justify-between gap-3 relative overflow-hidden">
      <span className="absolute -bottom-10 left-1/4 w-40 h-40 bg-lime/5 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="text-[13px] text-muted relative">© 2025 Graphixflow. All rights reserved.</div>
      <div className="text-[13px] text-muted relative flex items-center gap-2">
        Made with craft in India
        <span className="inline-block w-2 h-2 rounded-full bg-lime animate-pulse" />
      </div>
    </footer>
  );
}
