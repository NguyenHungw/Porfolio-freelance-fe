import React from 'react';
import { motion } from 'framer-motion';
import {
    SiDotnet,
    SiReact,
    SiAngular,
    SiPhp,
    SiHtml5,
    SiCss3,
    SiJquery,
    SiJavascript,
    SiAdobephotoshop,
    SiAdobeillustrator,
    SiGimp,
    SiFigma,
    SiAdobepremierepro,
    SiAdobeaftereffects,
    SiTiktok,
    SiGoogleads,
    SiPython,
    SiLua,
    SiMongodb,
    SiPostgresql,
    SiMysql
} from 'react-icons/si';
import { Zap, Layers, Cpu, Workflow, Boxes, GitMerge, Database } from 'lucide-react';
import './Skills.scss';

const Skills = () => {
    const skillGroups = [
        {
            category: 'Backend & Database',
            skills: [
                { name: 'C#', icon: <SiDotnet />, color: '#512BD4' },
                { name: 'Python', icon: <SiPython />, color: '#3776AB' },
                { name: 'SQL Server', icon: <Database />, color: '#CC2927' },
                { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
                { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
                { name: 'PHP', icon: <SiPhp />, color: '#777BB4' },
            ]
        },
        {
            category: 'Frontend',
            skills: [
                { name: 'React', icon: <SiReact />, color: '#61DAFB' },
                { name: 'Angular', icon: <SiAngular />, color: '#DD0031' },
                { name: 'Javascript', icon: <SiJavascript />, color: '#F7DF1E' },
                { name: 'Html/Css', icon: <div className="dual-icon"><SiHtml5 color="#E34F26" /><SiCss3 color="#1572B6" /></div> },
                { name: 'Jquery', icon: <SiJquery />, color: '#0769AD' },
            ]
        },
        {
            category: 'Architecture & System',
            skills: [
                { name: 'Clean Arch', icon: <Boxes />, color: '#10B981' },
                { name: 'Microservices', icon: <GitMerge />, color: '#6366F1' },
                { name: 'Layered', icon: <Layers />, color: '#F43F5E' },
                { name: '3-Layered', icon: <Workflow />, color: '#FBBF24' },
                { name: 'Hệ thống', icon: <Cpu />, color: '#94A3B8' },
            ]
        },
        {
            category: 'Design & Marketing',
            skills: [
                { name: 'Photoshop', icon: <SiAdobephotoshop />, color: '#31A8FF' },
                { name: 'Illustrator', icon: <SiAdobeillustrator />, color: '#FF9A00' },
                { name: 'Figma', icon: <SiFigma />, color: '#F24E1E' },
                { name: 'Premiere', icon: <SiAdobepremierepro />, color: '#9999FF' },
                { name: 'TikTok Ads', icon: <SiTiktok />, color: '#EE1D52' },
                { name: 'Google Ads', icon: <SiGoogleads />, color: '#4285F4' },
            ]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <div className="section-header">
                    <span className="subtitle">Năng lực Chuyên môn</span>
                    <h2 className="section-title">Kỹ năng & <span className="text-secondary">Chuyên môn</span></h2>
                </div>

                <motion.div
                    className="unified-skills-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="card-ambient-glow"></div>

                    <div className="skills-rows-container">
                        {skillGroups.map((group, gIdx) => (
                            <div key={gIdx} className="skill-row">
                                <span className="row-label">{group.category}</span>
                                <div className="skills-wall">
                                    {group.skills.map((skill, sIdx) => (
                                        <motion.div
                                            key={skill.name}
                                            className="skill-item"
                                            whileHover={{ scale: 1.05, y: -5 }}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: (gIdx * 5 + sIdx) * 0.03 }}
                                        >
                                            <div
                                                className="skill-icon-wrapper"
                                                style={{ '--brand-color': skill.color }}
                                            >
                                                {React.cloneElement(skill.icon, {
                                                    size: 28,
                                                    color: skill.name === 'Html/Css' ? undefined : skill.color
                                                })}
                                            </div>
                                            <div className="skill-info">
                                                <span className="skill-name">{skill.name}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
