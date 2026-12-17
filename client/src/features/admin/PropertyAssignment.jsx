import { useAdminData } from './adminData';
import { RequestState } from './AdminPage';

export default function PropertyAssignment({ property }) {
  const owners = useAdminData('users?role=landlord');
  const settings = useAdminData('settings');
  return <div className="grid gap-4 md:grid-cols-2 my-4">
    <RequestState request={owners}>{rows => <label>Landlord
      <select className="w-full rounded" name="landlord" defaultValue={property?.landlord?._id || ''}>
        <option value="">Unassigned</option>
        {rows.map(row => <option key={row._id} value={row._id}>{row.name} · {row.email}</option>)}
      </select>
    </label>}</RequestState>
    <RequestState request={settings}>{data => <label>Custom category
      <select className="w-full rounded" name="customCategory" defaultValue={property?.category || ''}>
        <option value="">Uncategorised</option>
        {data.categories?.map(name => <option key={name}>{name}</option>)}
      </select>
    </label>}</RequestState>
    <label>Floor plan (PDF or image)
      <input name="floorPlan" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" />
    </label>
  </div>;
}
