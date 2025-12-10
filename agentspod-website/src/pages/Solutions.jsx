import React from 'react';
import { motion } from 'framer-motion';
import FadeInUp from '../components/FadeInUp';
import { Link } from 'react-router-dom';

// Logo Assets (High resolution, official brands)
const logos = {
    // Infrastructure
    aws: "/logos/aws.svg",
    azure: "/logos/azure.svg",
    gcp: "/logos/gcp.svg",
    redhat: "/logos/redhat.svg",

    // Data
    databricks: "/logos/databricks.svg",
    snowflake: "/logos/snowflake.svg",
    mongodb: "/logos/mongodb.svg",
    pinecone: "/logos/pinecone.png",
    qdrant: "/logos/qdrant.svg",
    weaviate: "/logos/weaviate.svg",
    chroma: "/logos/chroma.svg",

    // Application
    openai: "/logos/openai.svg",
    anthropic: "/logos/anthropic.svg",
    gemini: "/logos/gemini.svg",
    elevenlabs: "/logos/elevenlabs.svg",
    deepgram: "/logos/deepgram.svg",
    cursor: "/logos/cursor.svg",
    copilot: "/logos/copilot.svg",
    replit: "/logos/replit.svg",
    vercel: "/logos/vercel.svg",

    // Orchestration (New)
    langchain: "/logos/langchain.svg",
    crewai: "/logos/crewai.jpg",
    llamaindex: "/logos/llamaindex.jpg",
    autogen: "/logos/microsoft.svg",
    semantickernel: "/logos/microsoft.svg",
    n8n: "/logos/n8n.svg",
    vertexai: "/logos/vertexai.svg",
};

const MarqueeItem = ({ item }) => {
    return (
        <div className="marquee-card">
            <img
                src={item.logo}
                alt={item.name}
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                         parent.style.display = 'flex';
                         parent.style.alignItems = 'center';
                         parent.style.justifyContent = 'center';
                         
                         const span = document.createElement('span');
                         span.textContent = item.name;
                         span.style.color = '#fff';
                         span.style.fontWeight = 'bold';
                         span.style.fontSize = '14px';
                         parent.appendChild(span);
                    }
                }}
            />
        </div>
    );
};

const VerticalMarquee = ({ items, speed = 25 }) => {
    return (
        <div className="marquee-container">
            <div className="gradient-overlay-top" />
            <div
                className="marquee-content marquee-pausable"
                style={{ animation: `scrollUp ${speed}s linear infinite` }}
            >
                {/* First Set */}
                {items.map((item, index) => (
                    <MarqueeItem key={`a-${index}`} item={item} />
                ))}
                {/* Duplicate Set for smooth loop */}
                {items.map((item, index) => (
                    <MarqueeItem key={`b-${index}`} item={item} />
                ))}
            </div>
            <div className="gradient-overlay-bottom" />
        </div>
    );
};

const StackColumn = ({ title, subtitle, items, speed }) => (
    <div style={{ flex: 1, minWidth: '250px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h3 style={{ color: '#FFEA00', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>{title}</h3>
            <p style={{ color: '#fff', fontSize: '16px', fontWeight: '500' }}>{subtitle}</p>
        </div>
        <VerticalMarquee items={items} speed={speed} />
    </div>
);

// Define the 4 stacks (Static Data moved outside component)
const infraStack = [
    { name: "AWS", logo: logos.aws },
    { name: "Azure", logo: logos.azure },
    { name: "Google Cloud", logo: logos.gcp },
    { name: "Red Hat", logo: logos.redhat }
];

const dataStack = [
    { name: "Databricks", logo: logos.databricks },
    { name: "Snowflake", logo: logos.snowflake },
    { name: "MongoDB", logo: logos.mongodb },
    { name: "Pinecone", logo: logos.pinecone },
    { name: "Qdrant", logo: logos.qdrant },
    { name: "Weaviate", logo: logos.weaviate },
    { name: "Chroma", logo: logos.chroma }
];

const orchestrationStack = [
    { name: "LangChain", logo: logos.langchain },
    { name: "CrewAI", logo: logos.crewai },
    { name: "LlamaIndex", logo: logos.llamaindex },
    { name: "Microsoft AutoGen", logo: logos.autogen },
    { name: "Semantic Kernel", logo: logos.semantickernel },
    { name: "Google Vertex AI Agent", logo: logos.vertexai },
    { name: "n8n", logo: logos.n8n }
];

const appStack = [
    { name: "OpenAI", logo: logos.openai },
    { name: "Anthropic", logo: logos.anthropic },
    { name: "Gemini", logo: logos.gemini },
    { name: "Cursor", logo: logos.cursor },
    { name: "GitHub Copilot", logo: logos.copilot },
    { name: "Vercel", logo: logos.vercel },
    { name: "Deepgram", logo: logos.deepgram },
    { name: "ElevenLabs", logo: logos.elevenlabs }
];

const Solutions = () => {
    return (
        <div className="page-container" style={{ paddingTop: '0' }}>

            {/* 1. HERO SECTION */}
            <div style={{
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                background: 'radial-gradient(circle at 50% 30%, rgba(255, 234, 0, 0.03) 0%, #000 70%)',
                padding: '120px 0 60px'
            }}>
                <div className="container">
                    <FadeInUp>
                        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                            <h1 className="hero-title" style={{ fontSize: '64px', lineHeight: '1.1', marginBottom: '32px' }}>
                                Technology Partnerships: <br />
                                <span className="text-gradient">Powering Enterprise AI</span>
                            </h1>
                            <p className="hero-subtitle" style={{ fontSize: '20px', color: '#aaa', lineHeight: '1.6', marginBottom: '40px' }}>
                                Achieving breakthrough AI results demands a world-class technology ecosystem. We have architected a complete 4-layer stack ensuring resilience, scalability, and cutting-edge intelligence.
                            </p>
                            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                <button className="btn btn-primary" style={{ padding: '16px 32px' }}>Leverage Our Ecosystem</button>
                                <Link to="/contact" className="btn" style={{ border: '1px solid #333', padding: '16px 32px', color: '#fff' }}>Contact Sales</Link>
                            </div>
                        </div>
                    </FadeInUp>
                </div>
            </div>

            {/* 2. FOUR-LAYER TECH STACK VISUALIZER */}
            <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="container">
                    <FadeInUp>
                        <div className="tech-stack-grid" style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '24px',
                            justifyContent: 'center'
                        }}>
                            <StackColumn
                                title="Foundation Layer"
                                subtitle="Cloud Infrastructure"
                                items={infraStack}
                                speed={20}
                            />
                            <StackColumn
                                title="Data Layer"
                                subtitle="Optimized Intelligence"
                                items={dataStack}
                                speed={35}
                            />
                            <StackColumn
                                title="Orchestration Layer"
                                subtitle="Agentic Frameworks"
                                items={orchestrationStack}
                                speed={30}
                            />
                            <StackColumn
                                title="Application Layer"
                                subtitle="Generative & Voice AI"
                                items={appStack}
                                speed={45}
                            />
                        </div>
                    </FadeInUp>
                </div>
            </section>

            {/* 3. HOW WE WORK: THE 4-LAYER SYNERGY */}
            <section style={{ padding: '120px 0', background: 'linear-gradient(180deg, rgba(255,234,0,0.02) 0%, rgba(0,0,0,0) 100%)' }}>
                <div className="container">
                    <FadeInUp>
                        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                            <h2 style={{ fontSize: '42px', color: '#fff', marginBottom: '24px' }}>How We Work</h2>
                            <p style={{ fontSize: '20px', color: '#888', maxWidth: '800px', margin: '0 auto' }}>
                                We don't just stack technologies; we engineer a cohesive nervous system for your enterprise.
                                Here is how our four layers converge to deliver autonomous, intelligent action.
                            </p>
                        </div>

                        <div className="how-we-work-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '2px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '24px',
                            overflow: 'hidden'
                        }}>

                            {/* Layer 1: Foundation */}
                            <div style={{ background: '#0a0a0a', padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ color: '#666', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 'bold' }}>Layer 01</div>
                                <h3 style={{ color: '#fff', fontSize: '24px' }}>Foundation</h3>
                                <p style={{ color: '#aaa', lineHeight: '1.6', fontSize: '15px' }}>
                                    **The Bedrock of Scale.** We leverage hyperscale cloud infrastructure (AWS, Azure, GCP) to provide the limitless compute and GPU availability required for modern AI workloads.
                                </p>
                                <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', opacity: 0.6 }}>
                                    <img src={logos.aws} alt="AWS" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                    <img src={logos.gcp} alt="GCP" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                </div>
                            </div>

                            {/* Layer 2: Data */}
                            <div style={{ background: '#0a0a0a', padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ color: '#666', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 'bold' }}>Layer 02</div>
                                <h3 style={{ color: '#fff', fontSize: '24px' }}>Data Intelligence</h3>
                                <p style={{ color: '#aaa', lineHeight: '1.6', fontSize: '15px' }}>
                                    **The Context Engine.** Raw data is transformed into vector-ready intelligence. We use platforms like Pinecone and Snowflake to create RAG pipelines, giving AI agents long-term memory and access to your proprietary corporate knowledge base.
                                </p>
                                <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', opacity: 0.6 }}>
                                    <img src={logos.snowflake} alt="Snowflake" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                    <img src={logos.pinecone} alt="Pinecone" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                </div>
                            </div>

                            {/* Layer 3: Orchestration */}
                            <div style={{ background: '#0a0a0a', padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ color: '#FFEA00', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 'bold' }}>Layer 03</div>
                                <h3 style={{ color: '#FFEA00', fontSize: '24px' }}>Orchestration</h3>
                                <p style={{ color: '#fff', lineHeight: '1.6', fontSize: '15px' }}>
                                    **The Agentic Brain.** This is where the magic happens. Using frameworks like CrewAI and LangChain, we design autonomous agents that can plan, reason, and execute complex workflows. It’s the control plane that connects static data to dynamic action.
                                </p>
                                <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', opacity: 0.8 }}>
                                    <img src={logos.langchain} alt="LangChain" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                    <img src={logos.crewai} alt="CrewAI" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                    <img src={logos.n8n} alt="n8n" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                </div>
                            </div>

                            {/* Layer 4: Application */}
                            <div style={{ background: '#0a0a0a', padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ color: '#666', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 'bold' }}>Layer 04</div>
                                <h3 style={{ color: '#fff', fontSize: '24px' }}>Application</h3>
                                <p style={{ color: '#aaa', lineHeight: '1.6', fontSize: '15px' }}>
                                    **The Human Interface.** The final mile where users interact with intelligence. We build seamless Generative UI and Voice interfaces (via ElevenLabs and OpenAI) that feel natural, responsive, and deeply integrated into your daily workflows.
                                </p>
                                <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', opacity: 0.6 }}>
                                    <img src={logos.openai} alt="OpenAI" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                    <img src={logos.elevenlabs} alt="ElevenLabs" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                    <img src={logos.vercel} alt="Vercel" style={{ height: '20px', filter: 'grayscale(100%) invert(1)' }} />
                                </div>
                            </div>

                        </div>
                    </FadeInUp>
                </div>
            </section>


        </div>
    );
};

export default Solutions;
