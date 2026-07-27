import { skillGroups } from '../data/skills'

export function Skills() {
  const hard = skillGroups.filter((g) => g.kind === 'hard')
  const soft = skillGroups.filter((g) => g.kind === 'soft')

  return (
    <section id="skills" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-gray-900">Skills</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-medium tracking-wide text-gray-500 uppercase">Hard skills</h3>
          {hard.map((group) => (
            <div key={group.label} className="mt-4">
              <h4 className="font-medium text-gray-900">{group.label}</h4>
              <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-sm font-medium tracking-wide text-gray-500 uppercase">Soft skills</h3>
          {soft.map((group) => (
            <ul key={group.label} className="mt-4 list-disc space-y-1 pl-5 text-sm text-gray-600">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
