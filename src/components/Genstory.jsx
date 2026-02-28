import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Database, Award, Users, CheckCircle, Maximize2 } from 'lucide-react';
import ImageModal from './ImageModal';
import './Genstory.scss';

const Genstory = () => {
    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        imageSrc: '',
        imageAlt: ''
    });

    const openModal = (src, alt) => {
        setModalConfig({ isOpen: true, imageSrc: src, imageAlt: alt });
    };

    const closeModal = () => {
        setModalConfig({ ...modalConfig, isOpen: false });
    };

    const highlights = [
        { icon: <Shield size={20} />, title: 'Đối tác Vingroup', desc: 'Giải mã gen và ADN cho tập đoàn lớn nhất Việt Nam với độ chính xác cao.' },
        { icon: <Award size={20} />, title: 'Giải Quốc Tế', desc: 'Đạt giải tại Hackathon quốc tế "Data for Life" về giải pháp dữ liệu.' },
        { icon: <Database size={20} />, title: 'Phân Tích Di Truyền', desc: 'Sử dụng AI & Big Data để đánh giá rủi ro sức khỏe từ dữ liệu biến thể ADN.' },
    ];

    return (
        <section id="projects" className="genstory-section">
            <div className="container">
                <div className="section-header">
                    <span className="subtitle">Dự Án Tiêu Biểu</span>
                    <h2 className="section-title">Nền tảng Di truyền <span className="text-secondary">GeneStory AI</span></h2>
                </div>

                <div className="genstory-grid">
                    <motion.div
                        className="genstory-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3>Công nghệ tiên phong trong giải mã gen và sức khỏe dự phòng.</h3>
                        <p>
                            GeneStory là một hệ sinh thái y tế kỹ thuật cao, kết nối dữ liệu di truyền với các chỉ số
                            lâm sàng để đưa ra đánh giá rủi ro bệnh lý chính xác. Hệ thống hỗ trợ đắc lực cho y học
                            cá thể hóa tại Việt Nam.
                        </p>

                        <div className="tech-stack">
                            <span>ASP.NET Core</span>
                            <span>EF Core</span>
                            <span>SignalR</span>
                            <span>AI Chatbot</span>
                            <span>Serilog</span>
                            <span>SQL Server</span>
                        </div>

                        <div className="hightlights-list">
                            {highlights.map((item, idx) => (
                                <div key={idx} className="highlight-item">
                                    <div className="icon-box">{item.icon}</div>
                                    <div className="content">
                                        <h4>{item.title}</h4>
                                        <p>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="genstory-preview"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="preview-container">
                            <div className="main-preview">
                                <div className="app-mockup">
                                    <div className="mockup-header">
                                        <div className="dots">
                                            <span></span><span></span><span></span>
                                        </div>
                                    </div>
                                    <div className="mockup-content">
                                        <div
                                            className="project-image-wrapper clickable"
                                            onClick={() => openModal('/assets/genstory_dashboard.jpg', 'Bảng điều khiển Genstory')}
                                        >
                                            <img src="/assets/genstory_dashboard.jpg" alt="Bảng điều khiển Genstory" className="real-project-img" />
                                            <div className="click-overlay">
                                                <Maximize2 size={32} />
                                                <span>Xem Toàn Màn Hình</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <motion.div
                                className="floating-award-real clickable"
                                whileHover={{ scale: 1.05 }}
                                onClick={() => openModal('/assets/genstory_award.jpg', 'Lễ trao giải Data for Life')}
                            >
                                <img src="/assets/genstory_award.jpg" alt="Gian hàng giải thưởng Data for Life" />
                                <div className="award-badge">
                                    <Award size={20} />
                                    <span>Giải Nhì Data for Life</span>
                                </div>
                                <div className="click-indicator">
                                    <Maximize2 size={16} />
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <ImageModal
                isOpen={modalConfig.isOpen}
                onClose={closeModal}
                imageSrc={modalConfig.imageSrc}
                imageAlt={modalConfig.imageAlt}
            />
        </section>
    );
};

export default Genstory;
