import { roles, sections, ui } from "@/content";
import type { Role } from "@/content";
import { formatRange } from "@/lib/dates";
import { Bullet } from "../Bullet";
import { Panel } from "../Panel";
import { Reveal } from "../Reveal";
import { RichText } from "../RichText";
import { SectionShell } from "../SectionShell";
import { Tag } from "../Tag";

function RoleBody({ role }: { role: Role }) {
  if (role.stints !== undefined) {
    return (
      <div className="role__stints">
        {role.stints.map((stint, index) => (
          <div key={index} className="role__stint">
            <p className="text-h4 role__stint-title">
              <RichText value={stint.title} />
            </p>
            <p className="role__stint-when mono">
              {formatRange(stint.start, stint.end)}
            </p>
            <ul className="bullet-list role__bullets">
              {stint.bullets.map((bullet, bulletIndex) => (
                <Bullet key={bulletIndex}>
                  <RichText value={bullet} />
                </Bullet>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="bullet-list role__bullets">
      {role.bullets.map((bullet, index) => (
        <Bullet key={index}>
          <RichText value={bullet} />
        </Bullet>
      ))}
    </ul>
  );
}

/**
 * One Panel per role. Mockingbird leads and carries the own-venture marker.
 * Intellect Systems renders as one card with two titled stint groups.
 */
export function Experience() {
  return (
    <SectionShell id="experience" meta={sections.experience} ground="tinted">
      <div className="role-stack">
        {roles.map((role, index) => (
          <Reveal key={role.id} index={index}>
            <Panel as="article" className="role">
              <header className="role__head">
                <div>
                  <h3 className="text-h3 role__org">{role.org}</h3>
                  {role.stints === undefined && (
                    <p className="role__title mono">
                      <RichText value={role.title} />
                    </p>
                  )}
                </div>
                <div className="role__meta">
                  {role.own === true && (
                    <p className="role__own mono">{ui.ownVenture}</p>
                  )}
                  <p className="role__when mono">
                    {role.whenLabel !== undefined ? (
                      <RichText value={role.whenLabel} />
                    ) : role.start !== null ? (
                      formatRange(role.start, role.end)
                    ) : null}
                  </p>
                  <p className="role__location mono">{role.location}</p>
                </div>
              </header>

              <RoleBody role={role} />

              <ul className="tag-list role__tags">
                {role.tags.map((tag, tagIndex) => (
                  <Tag key={tagIndex}>
                    <RichText value={tag} />
                  </Tag>
                ))}
              </ul>
            </Panel>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
