import type { Role } from "@/components/view";

const roles: { value: Role; label: string }[] = [
  { value: "buyer", label: "Shopper" },
  { value: "bakery", label: "Bakery" },
  { value: "florist", label: "Florist" },
];

export function DemoRoles({ role, onChange }: { role: Role; onChange: (role: Role) => void }) {
  return (
    <fieldset className="roles">
      <legend className="roles-legend">Viewing as</legend>
      <div className="roles-options">
        {roles.map(({ value, label }) => (
          <label key={value} className="roles-option">
            <input
              type="radio"
              name="view-role"
              value={value}
              checked={role === value}
              onChange={() => onChange(value)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
