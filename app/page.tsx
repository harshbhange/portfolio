import About from "@/components/sections/about";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import { authClient } from "@/lib/auth-client";

export default async function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </main>
  )
}


// "use client";

// import { useEffect, useState } from "react";

// export default function TestHydration() {
//   const [status, setStatus] = useState("JavaScript not initialized");

//   useEffect(() => {
//     setStatus("JavaScript is working!");
//   }, []);

//   return (
//     <div className="fixed bottom-5 left-5 z-[9999] rounded-lg bg-red-500 p-4 text-white">
//       {status}
//     </div>
//   );
// }