export const codeExamples = {
    "App.jsx": `
        import { useState } from "react";
        import { CodeFlow } from "@codeflow/ai";

        function App(){
            const [project, setProject] = useState("");

            const generateStructure = async () => {
                const result = await CodeFlow.create(project);    
            };

            return (
                <div className="app-container">
                    <ProjectBuilder 
                        onChange={setProject}
                        onGenerate={generateStructure}
                    />
                </div>
            );
        };
    `,

    "Hero.jsx": `
        import { useState } from "react";
        import { CodeFlow } from "@codeflow/ai";

        function Hero(){
            const [headline, setHeadline] = useState("");

            const generateHeadline = async () => {
                const suggestion = await CodeFlow.write(headline);    
            };

            return (
                <section className="hero">
                    <HeroEditor 
                        onChange={setHeadline}
                        onAI={generateHeadline}
                    />
                </section>
            );
        };
    `,

    "Navbar.jsx": `
        import { useState } from "react";
        import { CodeFlow } from "@codeflow/ai";

        function Navbar(){
            const [menu, setMenu] = useState("");

            const generateMenu = async () => {
                const items = await CodeFlow.menu(menu);    
            };

            return (
                <nav className="navbar">
                    <MenuBuilder 
                        onChange={setMenu}
                        onAI={generateMenu}
                    />
                </nav>
            );
        };
    `
}

