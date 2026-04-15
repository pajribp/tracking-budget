import { redirect } from "next/navigation";
import { auth } from "@/auth";
import Dashboard from "@/app/dashboard/page";
import Login from "@/app/login/page";

export default async function Home() {
  const session = await auth();
  
  if (!session) {
    return <Login />;
  }
  
  redirect("/dashboard");
}
