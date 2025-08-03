import { Navbar } from "../components/Navbar";
import { StarBackground } from "../components/StarBackround";
import { ThemeToggle } from "../components/ThemeToggle"

export const Home = () => {
    return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <ThemeToggle />
        <StarBackground />
        <Navbar />


    </div>);  
}
