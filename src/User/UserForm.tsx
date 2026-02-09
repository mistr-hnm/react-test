import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { userValidation, type userType } from "../validations/user";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form";
import { createUser } from "../store/userSlice";
import type { AppDispatch, RootState } from "../store/store";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../zustand/useUserStore";

 
 
export default function UserForm() {
  
  const dispatch = useDispatch<AppDispatch>();
  const { loading , error } = useSelector((state: RootState) => state.users);

  const { createUser : createZUser, loading : zloading, error : zerror } = useUserStore();

  const navigate = useNavigate();

 
  const form = useForm({
    resolver: zodResolver(userValidation),
    defaultValues: {
      name: "",
      email: "",
      age: 0,
      gender: "Male",
    },
  });

   
  const onSubmit = async (values: userType) => {
  try {
    const resultAction = await dispatch(createUser(values));
    
    // Check if the action was fulfilled
    if (createUser.fulfilled.match(resultAction)) {
      form.reset(); // Reset form on success
      
      alert("User created successfully!");
      navigate("/");
    } else {
      alert("Failed to create user: " + resultAction.error.message);
    }
  } catch (err) {
    console.error(err);
    alert("Unexpected error occurred");
  }
};

  const onZSubmit = async (values: userType) => {
    await createZUser(values);
    const currentError = useUserStore.getState().error;
    if (!currentError) {
      form.reset();
      navigate("/");
    } else {
      alert("Failed to create user: " + currentError);
    }
  };

  
  return (
    
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-sm bg-card">
      <h2 className="text-2xl font-semibold mb-6 text-center text-foreground">User Registration</h2>
      {/* {error && <p className="text-red-500 text-sm">{error}</p>} */}
      {error && <p className="text-red-500 text-sm">{zerror}</p>}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onZSubmit)} className="space-y-6 text-left">
          
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage /> {/* Zod error message appears here */}
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="john@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="25" 
                    {...field} 
                    // Fix: If field.value is empty/object, default to empty string
                    value={field.value ?? ""}
                    // Ensure the event is passed correctly
                    onChange={(e) => field.onChange(e.target.value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Gender</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-row space-x-4 space-y-0"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Male" id="male" />
                      <Label htmlFor="male" className="font-normal cursor-pointer">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Female" id="female" />
                      <Label htmlFor="female" className="font-normal cursor-pointer">Female</Label>
                    </div>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <Button type="submit" disabled={loading} className="w-full">
            Register User
          </Button> */}
          <Button type="submit" disabled={zloading} className="w-full">
            Register User
          </Button>
        </form>
      </Form>
    </div>
  );
}