import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole } = useContext(AppContext);

  return (
   <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  className="input mb-4 w-40 text-black"
>
  <option value="viewer">Viewer</option>
  <option value="admin">Admin</option>
</select>
  );
};

export default RoleSwitcher;