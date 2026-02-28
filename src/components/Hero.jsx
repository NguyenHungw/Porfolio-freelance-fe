import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Layout } from 'lucide-react';
import './Hero.scss';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="badge-wrapper">
                        <span className="hero-badge">Sẵn sàng cho dự án mới</span>
                    </div>

                    <h1 className="hero-title">
                        Xin chào, Tôi là <br />
                        Nguyễn Tiến Hưng
                    </h1>

                    <p className="hero-description">
                        Nhà phát triển Full-stack chuyên về xây dựng các ứng dụng web mở rộng với công nghệ hiện đại.
                        Đam mê công nghệ và sản phẩm số
                    </p>

                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-white">
                            Xem Dự Án <ArrowRight size={18} />
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            Trao Đổi Ngay
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-tech-list"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="tech-item">
                        <Code size={20} /> <span>React / SCSS</span>
                    </div>
                    <div className="tech-item">
                        <Database size={20} /> <span>ASP.NET Core</span>
                    </div>
                    <div className="tech-item">
                        <Layout size={20} /> <span>Clean Code</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
