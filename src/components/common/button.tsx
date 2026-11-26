import Link from "next/link";
export default function Button({href,children,secondary=false,light=false}:{href:string;children:React.ReactNode;secondary?:boolean;light?:boolean}) {return <Link href={href} className={`button ${secondary ? "button-outline" : "button-primary"} ${light ? "button-light" : ""}`}>{children}</Link>}
