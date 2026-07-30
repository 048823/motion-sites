const TICK_COUNT = 61

function buildTicks(keyPrefix: string) {
  return Array.from({ length: TICK_COUNT }, (_, i) => {
    const isMajor = i % 5 === 0
    return (
      <div
        key={`${keyPrefix}-${i}`}
        className="flex-shrink-0 rounded-full"
        style={{
          width: '1px',
          height: isMajor ? '26px' : '18px',
          backgroundColor: 'rgba(239, 206, 150, 0.5)',
          marginRight: '10px',
        }}
      />
    )
  })
}

export default function RulerTicker() {
  return (
    <div
      className="relative max-w-[620px] h-[40px] mt-2 overflow-hidden"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
      }}
    >
      <div className="animate-ticker flex items-center h-full" style={{ width: 'max-content' }}>
        {buildTicks('a')}
        {buildTicks('b')}
      </div>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ width: '2px', height: '40px', backgroundColor: '#EFCE96' }}
      />
    </div>
  )
}
