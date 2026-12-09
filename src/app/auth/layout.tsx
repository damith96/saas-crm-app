import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid max-h-screen w-full lg:grid-cols-2">
      {/* Left side - Image and branding */}
      <div className="relative hidden max-h-screen overflow-hidden bg-slate-950 p-8 text-white lg:flex lg:flex-col lg:p-12 xl:p-16">
        {/* Background image */}
        <Image
          src="/images/auth-background.png"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-slate-950/65" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/30 to-slate-950/90" />

        {/* Purple ambient glow */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />

        {/* Branding */}
        <Link
          href="/auth/login"
          className="relative z-10 inline-flex w-fit items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-lg font-bold shadow-lg shadow-violet-500/20">
            V
          </div>

          <div>
            <div className="text-xl font-semibold tracking-wide">VERTEX</div>

            <div className="text-xs font-medium tracking-widest text-slate-300">
              CRM
            </div>
          </div>
        </Link>

        {/* Main message */}
        <div className="relative z-10 my-auto max-w-lg py-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            Customer Relationship Management
          </div>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Customer relationships,{" "}
            <span className="bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
              simplified.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-slate-200/80">
            Manage leads, close deals, and build stronger customer relationships
            with Vertex CRM.
          </p>

          {/* Feature highlights */}
          <div className="mt-9 flex flex-wrap gap-3">
            {[
              "Manage customers",
              "Track opportunities",
              "Grow your business",
            ].map((item) => (
              <div
                key={item}
                className="rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-md"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom text */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/15 pt-6">
          <p className="text-xs text-slate-300">
            One workspace. Stronger customer relationships.
          </p>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Vertex CRM
          </p>
        </div>
      </div>

      {/* Right side - Auth pages */}
      {/* <main className="flex max-h-screen items-center justify-center bg-white px-5 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-md">{children}</div>
      </main> */}
      <main className="overflow-auto max-h-screen">{children}</main>
    </div>
  );
}

// export default function AuthLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="grid min-h-screen w-full md:grid-cols-2">
//       <div className="relative hidden overflow-hidden bg-slate-950 p-8 text-white lg:flex lg:flex-col lg:p-12 xl:p-16">
//         {/* Background decoration */}
//         <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
//         <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />

//         {/* Branding */}
//         <div className="relative z-10">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-lg font-bold">
//               V
//             </div>

//             <div>
//               <div className="text-xl font-semibold tracking-wide">VERTEX</div>

//               <div className="text-xs font-medium tracking-widest text-slate-400">
//                 CRM
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Main message */}
//         <div className="relative z-10 mt-20 max-w-md">
//           <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
//             Customer Relationship Management
//           </div>

//           <h1 className="text-4xl font-semibold leading-tight tracking-tight">
//             Customer relationships,{" "}
//             <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
//               simplified.
//             </span>
//           </h1>

//           <p className="mt-5 text-base leading-7 text-slate-400">
//             Manage leads, close deals, and build stronger customer relationships
//             with Vertex CRM.
//           </p>
//         </div>

//         {/* Dashboard Preview */}
//         <div className="relative z-10 mt-auto pt-10">
//           <div className="overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl shadow-black/30">
//             {/* Fake dashboard header */}
//             <div className="flex items-center justify-between border-b bg-slate-50 px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <div className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-950 text-[10px] font-bold text-white">
//                   V
//                 </div>

//                 <span className="text-xs font-semibold text-slate-800">
//                   VERTEX
//                 </span>
//               </div>

//               <div className="h-6 w-32 rounded-md border bg-white" />
//             </div>

//             <div className="flex">
//               {/* Fake sidebar */}
//               <div className="hidden w-32 border-r bg-slate-50 p-3 sm:block">
//                 <div className="space-y-2">
//                   {[
//                     "Dashboard",
//                     "Companies",
//                     "Contacts",
//                     "Leads",
//                     "Deals",
//                     "Tasks",
//                   ].map((item, index) => (
//                     <div
//                       key={item}
//                       className={`rounded-md px-2 py-1.5 text-[9px] ${
//                         index === 0
//                           ? "bg-slate-200 font-medium text-slate-900"
//                           : "text-slate-500"
//                       }`}
//                     >
//                       {item}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Fake dashboard content */}
//               <div className="flex-1 p-4">
//                 <div className="text-sm font-semibold text-slate-900">
//                   Dashboard
//                 </div>

//                 <div className="mt-3 grid grid-cols-3 gap-2">
//                   {[
//                     ["Total Deals", "128"],
//                     ["Open Deals", "32"],
//                     ["Revenue", "$24.5k"],
//                   ].map(([label, value]) => (
//                     <div key={label} className="rounded-lg border bg-white p-2">
//                       <div className="text-[8px] text-slate-400">{label}</div>

//                       <div className="mt-1 text-xs font-semibold text-slate-900">
//                         {value}
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Fake chart */}
//                 <div className="mt-3 rounded-lg border p-3">
//                   <div className="text-[9px] font-medium text-slate-700">
//                     Deals Overview
//                   </div>

//                   <div className="mt-3 flex h-20 items-end gap-1">
//                     {[30, 42, 35, 55, 48, 65, 58, 78, 70, 88].map(
//                       (height, index) => (
//                         <div
//                           key={index}
//                           className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500 to-violet-400"
//                           style={{ height: `${height}%` }}
//                         />
//                       ),
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <main>{children}</main>
//     </div>
//   );
// }
