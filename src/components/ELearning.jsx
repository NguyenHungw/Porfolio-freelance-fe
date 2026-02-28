import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Users, Zap, Maximize2, Server, Globe, Bell } from 'lucide-react';
import ImageModal from './ImageModal';
import './ELearning.scss';

const ELearning = () => {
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
        {
            icon: <Shield size={20} />,
            title: 'Hệ thống Chính phủ',
            desc: 'Nền tảng chính thức cho công tác phổ biến giáo dục pháp luật tại Hà Nội.'
        },
        {
            icon: <Zap size={20} />,
            title: 'Xử lý Real-time',
            desc: 'Sử dụng SignalR cho Expert Chat và thông báo tức thời cho học viên.'
        },
        {
            icon: <Server size={20} />,
            title: 'Tự động hóa Job',
            desc: 'Quản lý lịch nhắc nhở, đồng bộ dữ liệu VBPL tự động qua Hangfire.'
        },
    ];

    return (
        <section id="elearning" className="elearning-section">
            <div className="container">
                <div className="section-header">
                    <span className="subtitle">Dự Án Khối Nhà Nước</span>
                    <h2 className="section-title">Hệ Thống <span className="text-accent">eLearning V2</span> Quốc Gia</h2>
                </div>

                <div className="elearning-grid">
                    <motion.div
                        className="elearning-preview"
                        initial={{ opacity: 0, x: -30 }}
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
                                        <div className="mockup-url">gdpl.hanoi.gov.vn</div>
                                    </div>
                                    <div className="mockup-content">
                                        <div
                                            className="project-image-wrapper clickable"
                                            onClick={() => openModal('/assets/elearning_main.jpg', 'Giao diện chính Hệ thống Phổ biến Giáo dục Pháp luật')}
                                        >
                                            <img src="/assets/elearning_main.jpg" alt="eLearning Dashboard" className="real-project-img" />
                                            <div className="click-overlay">
                                                <Maximize2 size={32} />
                                                <span>Xem Chi Tiết Hệ Thống</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <motion.div
                                className="secondary-preview-grid"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="preview-small clickable" onClick={() => openModal('/assets/elearning_contest.jpg', 'Giao diện cuộc thi trực tuyến')}>
                                    <img src="/assets/elearning_contest.jpg" alt="Contest Page" />
                                    <div className="small-overlay">Cuộc thi</div>
                                </div>
                                <div className="preview-small clickable" onClick={() => openModal('/assets/elearning_admin.jpg', 'Hệ thống báo cáo quản trị tổng quát')}>
                                    <img src="/assets/elearning_admin.jpg" alt="Admin Dashboard" />
                                    <div className="small-overlay">Quản trị</div>
                                </div>
                            </motion.div>

                            <motion.div
                                className="floating-stat-card clickable"
                                whileHover={{ scale: 1.05 }}
                                onClick={() => openModal('/assets/elearning_mobile.jpg', 'Giao diện di động eLearning')}
                            >
                                <Users size={20} />
                                <div className="stat-info">
                                    <span className="stat-label">Người dùng</span>
                                    <span className="stat-value">50,000+</span>
                                </div>
                            </motion.div>

                            <motion.div
                                className="floating-tech-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <Globe size={18} />
                                <span>Keycloak SSO / ASP.NET 8</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="elearning-info"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="gov-tag">
                            <Shield size={14} /> Chính phủ số
                        </div>
                        <h3>Nền tảng đào tạo & Phổ biến pháp luật trực tuyến.</h3>
                        <p>
                            Giải pháp eLearning hiện đại phục vụ khối cơ quan nhà nước, tích hợp thi trực tuyến,
                            thảo luận cùng chuyên gia và quản lý hồ sơ cán bộ tập trung. Hệ thống đáp ứng tiêu chuẩn
                            bảo mật khắt khe và khả năng mở rộng cao.
                        </p>

                        <div className="tech-stack">
                            <span>ASP.NET Core 8</span>
                            <span>Keycloak IAM</span>
                            <span>SQL Server</span>
                            <span>Hangfire</span>
                            <span>SignalR</span>
                            <span>AutoMapper</span>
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

export default ELearning;
