export default function EbookPage() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-neutral-950">
      <div className="px-4 py-4 flex items-center border-b border-neutral-800">
        <h1 className="text-white font-semibold text-lg">E-Book 50 Dias</h1>
      </div>
      <div className="flex-1">
        <iframe
          src="/ebook-50-dias.pdf"
          className="w-full"
          style={{ height: 'calc(100dvh - 60px)' }}
          title="E-Book 50 Dias"
        />
      </div>
    </div>
  )
}
