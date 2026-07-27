export function SectionHeading({ command }: { command: string }) {
  return (
    <h2 className="text-base font-semibold text-term-fg">
      <span aria-hidden="true" className="select-none text-term-accent">
        ${' '}
      </span>
      {command}
    </h2>
  )
}

export function Divider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-3xl px-6 select-none">
      <div className="overflow-hidden text-sm leading-none whitespace-nowrap text-term-border">
        {'─'.repeat(200)}
      </div>
    </div>
  )
}
