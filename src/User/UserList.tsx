import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Button } from "../components/ui/button";
// import { useSelector } from "react-redux"; // Or useStore if using Zustand
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { userType } from "../validations/user";
import type { AppDispatch, RootState } from "../store/store";
import { useEffect } from "react";
import { fetchUsers } from "../store/userSlice";
import { useUserStore } from "../zustand/useUserStore";

export default function UserList() {
  // Assuming your Redux state has a 'users' slice
  const dispatch = useDispatch<AppDispatch>();
  const { items: users, loading, error } = useSelector((state: RootState) => state.users);

  const { users : zusers , fetchUsers : fetchZUsers,  loading : zloading, error : zerror }  = useUserStore();

   // Fetch users on mount
  // useEffect(() => {
  //   dispatch(fetchUsers());
  // }, [dispatch]);

  useEffect(() => {
    fetchZUsers();
  }, [fetchZUsers]);
  
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Users</h2>
      </div>

      {zerror && <p className="text-red-500">{zerror}</p>}
      {zloading && <p>Loading users...</p>}

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {zusers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  No users found. <Link to="/create" className="text-primary underline">Add one?</Link>
                </TableCell>
              </TableRow>
            ) : (
              zusers.map((user : any) => (
                <TableRow key={user.email}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.age}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}